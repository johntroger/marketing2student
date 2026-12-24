import { getLanguage } from '../../../i18n/i18nService';
import type { SimLabMeta } from '../../../services/simEconomyService';
import { fmtM, fmtPct } from '../budget/format';
import { simL, simLocale } from '../simText';
import { analyzeCampaign, analyzeKnobs, type CampaignAnalysis, type KnobResult } from './analyze';
import { divergingBars, periodChart } from './charts';
import type { Block, CampaignInput, Cell, Kpi, LabReportInput, PlanInput, ProcessInfo, SimReportDoc } from './types';

const m = (v: number): Cell => ({ n: Math.round(v * 100) / 100, s: fmtM(v, 1) });
const signed = (v: number) => `${v > 0 ? '+' : ''}${fmtM(v, 1)}`;
const sm = (v: number): Cell => ({ n: Math.round(v * 100) / 100, s: signed(v) });
/** Viết thường chữ đầu khi nhãn nằm giữa câu, giữ nguyên tên riêng và chữ viết tắt phía sau. */
const low = (s: string) => (/^.\p{Ll}/u.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const quoted = (s: string) => `“${s}”`;
const join = (xs: string[]) => xs.join(simL(', ', ', ', '、'));

/** Điểm quy đổi: 100 điểm ứng với toàn bộ khoảng cách từ phương án gốc tới tham chiếu. */
const points = (v: number, a: CampaignAnalysis) => Math.round((v / a.spanM) * 1000) / 10;
const num1 = (v: number) => v.toLocaleString(simLocale(), { maximumFractionDigits: 1 });

function campaignBlocks<D>(c: CampaignInput<D>, a: CampaignAnalysis): Block[] {
  const you = simL('Bài của bạn', 'Your plan', '你的方案');
  const ref = simL('Tham chiếu', 'Reference', '参考方案');
  const out: Block[] = [];
  out.push({ t: 'h', text: simL(`Kết quả chiến dịch: hạng ${c.grade} (${Math.round(c.score)}/100)`, `Campaign result: grade ${c.grade} (${Math.round(c.score)}/100)`, `战役结果：评级 ${c.grade}（${Math.round(c.score)}/100）`) });
  out.push({ t: 'p', muted: true, text: c.scope });
  out.push({
    t: 'kpis',
    items: [
      { label: `${you}: ${c.valueLabel}`, value: fmtM(a.mineM, 1), tone: a.mineM >= c.baseM ? 'plain' : 'bad' },
      { label: ref, value: fmtM(a.refM, 1), note: simL('biết trước mọi biến cố', 'knows every event in advance', '预知全部事件') },
      { label: c.baseLabel, value: fmtM(c.baseM, 1) },
      {
        label: a.gapM > 0 ? simL('Còn bỏ lỡ', 'Left on the table', '尚未获取') : simL('Vượt tham chiếu', 'Above reference', '超出参考'),
        value: fmtM(Math.abs(a.gapM), 1),
        tone: a.gapM > a.spanM * 0.25 ? 'bad' : a.gapM > a.spanM * 0.1 ? 'warn' : 'good',
      },
    ],
  });

  const chart = periodChart(c.periods, { mine: you, ref });
  const pTitle = simL(`Lợi nhuận theo từng ${c.periodWord}`, `Profit by ${c.periodWord}`, `各${c.periodWord}利润`);
  out.push({ t: 'chart', title: pTitle, ...chart, alt: c.periods.map((p) => `${p.label}: ${fmtM(p.mineM, 1)} / ${fmtM(p.refM, 1)}`).join('; ') });
  const tailMine = a.mineM - c.periods.reduce((s, p) => s + p.mineM, 0);
  const tailRef = a.refM - c.periods.reduce((s, p) => s + p.refM, 0);
  const hasTail = Math.abs(tailMine) > 0.05 || Math.abs(tailRef) > 0.05;
  out.push({
    t: 'table',
    table: {
      title: simL(`Bảng theo ${c.periodWord}`, `Table by ${c.periodWord}`, `各${c.periodWord}明细`),
      cols: [
        { label: simL('Kỳ', 'Period', '周期') },
        { label: simL('Bối cảnh', 'Event', '市场事件') },
        { label: you, num: true },
        { label: ref, num: true },
        { label: simL('Nếu sửa riêng kỳ này', 'If only this period is fixed', '仅修正该期'), num: true },
      ],
      rows: [
        ...c.periods.map((p, i): Cell[] => [p.label, p.event, m(p.mineM), m(p.refM), sm(a.periodGain[i])]),
        ...(hasTail ? [[c.tailLabel, '', m(tailMine), m(tailRef), ''] as Cell[]] : []),
        [simL('Tổng', 'Total', '合计'), '', m(a.mineM), m(a.refM), ''],
      ],
      note: simL(
        'Cột cuối là thay đổi của cả chiến dịch khi chỉ thay quyết định ở kỳ đó, tính cả ảnh hưởng dây chuyền sang các kỳ sau. Các dòng không cộng dồn được.',
        'The last column is the change in the whole campaign when only that period’s decisions are replaced, knock-on effects included. Rows do not add up.',
        '最后一列为仅替换该期决策时整个战役的变化（含后续连锁影响），各行不可相加。',
      ),
    },
  });

  const order = c.levers.map((_, i) => i).sort((x, y) => a.phi[y] - a.phi[x]);
  if (a.gapM > a.spanM * 0.005) {
    out.push({ t: 'h', text: simL('Vì sao chưa đạt mức tham chiếu', 'Why you fell short of the reference', '与参考方案差距的来源') });
    out.push({
      t: 'p',
      text: simL(
        `Khoảng cách ${fmtM(a.gapM, 1)} được chia cho từng nhóm quyết định bằng giá trị Shapley: máy chạy lại chiến dịch với mọi tổ hợp giữa quyết định của bạn và của tham chiếu (${1 << c.levers.length} lần), rồi lấy đóng góp trung bình. Các phần cộng lại đúng bằng khoảng cách.`,
        `The ${fmtM(a.gapM, 1)} gap is split across decision groups with Shapley values: the campaign is re-run for every combination of your decisions and the reference’s (${1 << c.levers.length} runs) and contributions are averaged. The parts add up exactly to the gap.`,
        `使用 Shapley 值将 ${fmtM(a.gapM, 1)} 的差距分摊到各决策组：对你与参考方案决策的所有组合重新模拟（${1 << c.levers.length} 次）并取平均贡献，各部分之和恰等于总差距。`,
      ),
    });
    const bars = divergingBars(order.map((i) => ({ label: c.levers[i].label, bars: [{ v: a.phi[i], good: a.phi[i] <= 0, tip: fmtM(a.phi[i], 1) }] })));
    out.push({
      t: 'chart',
      title: simL('Giá trị bỏ lỡ theo nhóm quyết định (đỏ: bỏ lỡ, xanh: tốt hơn tham chiếu)', 'Value missed by decision group (red: missed, blue: better than reference)', '各决策组错失价值（红：错失，蓝：优于参考）'),
      ...bars,
      alt: order.map((i) => `${c.levers[i].label}: ${fmtM(a.phi[i], 1)}`).join('; '),
    });
    out.push({
      t: 'table',
      table: {
        title: simL('Nguyên nhân và khung lý thuyết', 'Causes and frameworks', '原因与理论框架'),
        cols: [
          { label: simL('Nhóm quyết định', 'Decision group', '决策组') },
          { label: simL('Giá trị bỏ lỡ', 'Value missed', '错失价值'), num: true },
          { label: simL('Quy ra điểm', 'In points', '折合分数'), num: true },
          { label: simL('Khung lý thuyết', 'Framework', '理论框架') },
        ],
        rows: order.map((i) => [c.levers[i].label, m(a.phi[i]), { n: points(a.phi[i], a), s: num1(points(a.phi[i], a)) }, c.levers[i].theory]),
        note: simL(
          'Số âm nghĩa là ở nhóm đó bạn quyết định tốt hơn tham chiếu. Điểm tính trước khi áp dụng luật chiến dịch (phí nghiên cứu, trần hạng B).',
          'A negative number means you beat the reference on that group. Points are before campaign rules (research fee, grade-B cap).',
          '负数表示该组决策优于参考方案。分数未计入战役规则（调研费、B 级上限）。',
        ),
      },
    });
    if (a.next) {
      const names = join(a.next.levers.map((i) => c.levers[i].label));
      out.push({
        t: 'p',
        text:
          simL(
            `Đường ngắn nhất lên hạng ${a.next.grade}: sửa ${a.next.levers.length} nhóm quyết định (${names}), điểm sẽ là khoảng ${a.next.score}/100.`,
            `Shortest path to grade ${a.next.grade}: fix ${a.next.levers.length} decision group(s) (${names}) for about ${a.next.score}/100.`,
            `升至 ${a.next.grade} 级的最短路径：修正 ${a.next.levers.length} 个决策组（${names}），预计得分约 ${a.next.score}/100。`,
          ) +
          (a.next.blockedByOptimizer
            ? simL(
                ' Lượt này đã dùng Tối ưu tham chiếu nên hạng tối đa là B; cần chơi lại mà không dùng nút đó.',
                ' This run used the Quant Optimizer, so the grade is capped at B; replay without it.',
                ' 本次使用过参考优化器，评级上限为 B；请在不使用的情况下重玩。',
              )
            : ''),
      });
    }
  }

  if (a.costly.length) {
    out.push({
      t: 'table',
      table: {
        title: simL('Những quyết định đắt giá nhất', 'Your most expensive decisions', '代价最高的决策'),
        cols: [
          { label: simL('Kỳ', 'Period', '周期') },
          { label: simL('Quyết định', 'Decision', '决策') },
          { label: simL('Bạn chọn', 'You chose', '你的选择') },
          { label: ref },
          { label: simL('Bỏ lỡ', 'Missed', '错失'), num: true },
        ],
        rows: a.costly.map((x) => [`${c.periods[x.period].label}: ${c.periods[x.period].event}`, c.levers[x.lever].label, x.mine, x.ref, m(x.gainM)]),
        note: simL('Mỗi dòng là một lần chạy lại chỉ thay đúng một quyết định, giữ nguyên mọi thứ khác.', 'Each row is a re-run that changes that single decision and nothing else.', '每行仅替换一个决策，其余保持不变后重新模拟。'),
      },
    });
    out.push({
      t: 'table',
      table: {
        title: simL('Bản đồ nhiệt quyết định', 'Decision heatmap', '决策热力图'),
        cols: [{ label: simL('Kỳ', 'Period', '周期') }, ...c.levers.map((l) => ({ label: l.label, num: true }))],
        rows: a.cells.map((row, p) => [c.periods[p].label, ...row.map((v): Cell => (v === null ? '=' : m(v)))]),
        shade: a.cells.map((row) => {
          const max = Math.max(1e-9, ...a.cells.flat().map((v) => Math.abs(v ?? 0)));
          return [null, ...row.map((v) => (v === null ? null : v / max))];
        }),
        note: simL('Đỏ: đổi theo tham chiếu sẽ lợi thêm. Xanh: bạn đang chọn tốt hơn. Dấu “=”: hai bên như nhau.', 'Red: switching to the reference would gain. Blue: your choice is better. “=”: same choice.', '红：改用参考更优；蓝：你的选择更优；“=”：两者一致。'),
      },
    });
  }
  if (a.strong.length) {
    out.push({
      t: 'list',
      items: a.strong.map((x) =>
        simL(
          `Làm tốt ở ${c.periods[x.period].label}, ${low(c.levers[x.lever].label)}: bạn chọn ${x.mine}, tham chiếu chọn ${x.ref}; giữ như bạn hơn ${fmtM(-x.gainM, 1)}.`,
          `Good call in ${c.periods[x.period].label} on ${low(c.levers[x.lever].label)}: you chose ${x.mine}, the reference ${x.ref}; yours is worth ${fmtM(-x.gainM, 1)} more.`,
          `${c.periods[x.period].label}「${c.levers[x.lever].label}」决策出色：你选 ${x.mine}，参考选 ${x.ref}；你的选择多 ${fmtM(-x.gainM, 1)}。`,
        ),
      ),
    });
  }

  const l = a.luck;
  const verdict =
    l.percentile >= 80
      ? simL('khá may mắn', 'fairly lucky', '较为幸运')
      : l.percentile <= 20
        ? simL('kém may mắn', 'unlucky', '运气欠佳')
        : simL('không đáng kể', 'close to neutral', '基本中性');
  out.push({ t: 'h', text: simL('May rủi hay năng lực?', 'Luck or skill?', '运气还是能力？') });
  out.push({
    t: 'p',
    text: simL(
      `Kết quả thực tế ${fmtM(c.realizedM, 1)}, lệch ${signed(l.diffM)} so với kỳ vọng của chính kế hoạch đó. Chạy lại kế hoạch 200 lần với biến động ngẫu nhiên khác nhau, 80% số lần rơi trong khoảng ${fmtM(l.p10, 1)} đến ${fmtM(l.p90, 1)}; lần của bạn đứng ở bách phân vị ${l.percentile}, tức yếu tố may rủi ${verdict}. Điểm số chấm theo giá trị kỳ vọng nên không bị may rủi ảnh hưởng.`,
      `Realized result ${fmtM(c.realizedM, 1)}, ${signed(l.diffM)} versus the same plan’s expected value. Re-running the plan 200 times with different random noise, 80% of runs land between ${fmtM(l.p10, 1)} and ${fmtM(l.p90, 1)}; yours sits at percentile ${l.percentile}, so luck was ${verdict}. The grade uses expected value, so luck does not affect it.`,
      `实际结果 ${fmtM(c.realizedM, 1)}，与该方案期望值相差 ${signed(l.diffM)}。以不同随机波动重跑 200 次，80% 落在 ${fmtM(l.p10, 1)} 至 ${fmtM(l.p90, 1)}；你位于第 ${l.percentile} 百分位，运气因素${verdict}。评分基于期望值，不受运气影响。`,
    ),
  });
  return out;
}

function planBlocks(p: PlanInput, knobs: KnobResult[]): Block[] {
  const out: Block[] = [{ t: 'h', text: simL('Phương án đang thiết lập', 'Current plan', '当前方案') }];
  out.push({ t: 'list', items: p.context.map(([k, v]) => `${k}: ${v}`) });
  out.push({ t: 'kpis', items: p.kpis });
  p.tables.forEach((table) => out.push({ t: 'table', table }));
  if (p.findings.length) {
    out.push({ t: 'h', text: simL('Chẩn đoán phương án', 'Plan diagnosis', '方案诊断') });
    const rank = { bad: 0, warn: 1, good: 2, plain: 3 };
    [...p.findings].sort((x, y) => rank[x.tone] - rank[y.tone]).forEach((finding) => out.push({ t: 'finding', finding }));
  }
  if (p.knobs === null) {
    out.push({
      t: 'p',
      muted: true,
      text: simL(
        'Đang trong chiến dịch nên báo cáo không gợi ý hướng chỉnh. Chốt xong kỳ cuối rồi tạo lại báo cáo để xem phân tích đầy đủ.',
        'A campaign is running, so the report gives no tuning hints. Finish the last period and rebuild the report for the full analysis.',
        '战役进行中，报告不提供调整提示。完成最后一期后重新生成即可查看完整分析。',
      ),
    });
  } else if (knobs.length) {
    const top = knobs.slice(0, 8);
    out.push({ t: 'h', text: simL('Độ nhạy: yếu tố nào đáng chỉnh trước', 'Sensitivity: what to adjust first', '敏感度：优先调整哪些因素') });
    out.push({
      t: 'p',
      text: simL(
        `Mỗi yếu tố được chỉnh một bước nhỏ lên và xuống, giữ nguyên phần còn lại, rồi tính lại ${p.objectiveLabel} (hiện là ${fmtM(p.objectiveM, 1)}).`,
        `Each lever is nudged one small step up and down with the rest unchanged, then ${p.objectiveLabel} is recomputed (now ${fmtM(p.objectiveM, 1)}).`,
        `逐项小幅上调与下调、其余不变，重新计算${p.objectiveLabel}（当前 ${fmtM(p.objectiveM, 1)}）。`,
      ),
    });
    const bars = divergingBars(
      top.map((k) => ({
        label: k.label,
        bars: [k.down && { v: k.down.deltaM, good: false, tip: k.down.label }, k.up && { v: k.up.deltaM, good: true, tip: k.up.label }].filter((x): x is { v: number; good: boolean; tip: string } => Boolean(x)),
      })),
    );
    out.push({ t: 'chart', title: simL('Thay đổi khi chỉnh một bước', 'Change from a one-step nudge', '单步调整的变化'), ...bars, alt: top.map((k) => `${k.label}: ${signed(k.up?.deltaM ?? 0)} / ${signed(k.down?.deltaM ?? 0)}`).join('; ') });
    out.push({
      t: 'table',
      table: {
        title: simL('Bảng độ nhạy', 'Sensitivity table', '敏感度表'),
        cols: [
          { label: simL('Yếu tố', 'Lever', '因素') },
          { label: simL('Hiện tại', 'Current', '当前') },
          { label: simL('Bước có lợi nhất', 'Best step', '最有利调整') },
          { label: simL('Được thêm', 'Gain', '增加'), num: true },
          { label: simL('Bước có hại nhất', 'Worst step', '最不利调整') },
          { label: simL('Mất đi', 'Loss', '减少'), num: true },
        ],
        rows: knobs.map((k) => [k.label, k.current, k.up?.label ?? '–', k.up ? sm(k.up.deltaM) : '–', k.down?.label ?? '–', k.down ? sm(k.down.deltaM) : '–']),
      },
    });
  }
  return out;
}

function processItems(p: ProcessInfo): string[] {
  const yn = (v: boolean) => (v ? simL('có', 'yes', '是') : simL('không', 'no', '否'));
  const items = [
    `${simL('Dùng Tối ưu tham chiếu ở Sandbox', 'Used the Quant Optimizer in Sandbox', '沙盒中使用参考优化器')}: ${yn(p.optimizer)}`,
    `${simL('Mở Nghiên cứu thị trường', 'Opened Market Research', '打开市场调研')}: ${yn(p.research)}`,
  ];
  if (p.campaignFlags) {
    items.push(
      `${simL('Áp dụng cho chiến dịch', 'Applied to the campaign', '计入战役')}: ${simL('tối ưu', 'optimizer', '优化器')} ${yn(p.campaignFlags.optimizer)}, ${simL('nghiên cứu', 'research', '调研')} ${yn(p.campaignFlags.research)}`,
    );
  }
  items.push(`${simL('Nhiệm vụ lý thuyết đạt', 'Theory missions completed', '完成理论任务')}: ${p.missionsDone}/${p.missionsTotal}`);
  if (p.quizSolved !== undefined) items.push(`${simL('Bài tính tay', 'Hand-calculation quiz', '手算题')}: ${p.quizSolved ? simL('đã giải', 'solved', '已完成') : simL('chưa giải', 'not solved', '未完成')}`);
  return items;
}

export function buildReport<D>(lab: SimLabMeta, input: LabReportInput<D>, now = new Date()): SimReportDoc {
  const { process } = input;
  // Trong chiến dịch chỉ chẩn đoán, không gợi ý cách sửa.
  const plan: PlanInput = input.plan.knobs ? input.plan : { ...input.plan, findings: input.plan.findings.map((f) => ({ ...f, action: undefined })) };
  const c = input.campaign === 'unavailable' ? null : input.campaign;
  const flags = process.campaignFlags ?? { optimizer: false, research: false };
  const a = c ? analyzeCampaign(c, flags) : null;
  const knobs = plan.knobs ? analyzeKnobs(plan.knobs, plan.objectiveM) : [];

  // Tóm tắt và khuyến nghị lấy từ đúng các phép tính ở dưới, xếp theo số tiền.
  const summary: string[] = [];
  const recs: string[] = [];
  if (c && a) {
    const share = Math.round(((a.mineM - c.baseM) / a.spanM) * 100);
    summary.push(
      simL(
        `Chiến dịch đạt hạng ${c.grade} (${Math.round(c.score)}/100): ${c.valueLabel} ${fmtM(a.mineM, 1)}, tức thu được ${share}% phần giá trị mà kế hoạch tham chiếu tạo thêm so với ${low(c.baseLabel)}.`,
        `The campaign earned grade ${c.grade} (${Math.round(c.score)}/100): ${c.valueLabel} of ${fmtM(a.mineM, 1)}, capturing ${share}% of what the reference plan adds over ${low(c.baseLabel)}.`,
        `战役评级 ${c.grade}（${Math.round(c.score)}/100）：${c.valueLabel} ${fmtM(a.mineM, 1)}，获得参考方案相对“${c.baseLabel}”新增价值的 ${share}%。`,
      ),
    );
    const top = c.levers.map((_, i) => i).filter((i) => a.phi[i] > a.spanM * 0.01).sort((x, y) => a.phi[y] - a.phi[x]);
    if (top.length) {
      const i = top[0];
      summary.push(
        simL(
          `Nguyên nhân lớn nhất là ${low(c.levers[i].label)}: bỏ lỡ ${fmtM(a.phi[i], 1)}, khoảng ${num1(points(a.phi[i], a))} điểm.`,
          `The biggest cause is ${low(c.levers[i].label)}: ${fmtM(a.phi[i], 1)} missed, about ${num1(points(a.phi[i], a))} points.`,
          `最大原因是「${c.levers[i].label}」：错失 ${fmtM(a.phi[i], 1)}，约 ${num1(points(a.phi[i], a))} 分。`,
        ),
      );
      top.slice(0, 3).forEach((j) =>
        recs.push(
          simL(
            `${c.levers[j].label} (bỏ lỡ ${fmtM(a.phi[j], 1)}): ${c.levers[j].advice}`,
            `${c.levers[j].label} (${fmtM(a.phi[j], 1)} missed): ${c.levers[j].advice}`,
            `${c.levers[j].label}（错失 ${fmtM(a.phi[j], 1)}）：${c.levers[j].advice}`,
          ),
        ),
      );
    }
    if (a.costly[0]) {
      const x = a.costly[0];
      summary.push(
        simL(
          `Quyết định đắt giá nhất: ${low(c.levers[x.lever].label)} ở ${c.periods[x.period].label}, bạn chọn ${x.mine} trong khi tham chiếu chọn ${x.ref}.`,
          `Most expensive single decision: ${low(c.levers[x.lever].label)} in ${c.periods[x.period].label}; you chose ${x.mine}, the reference ${x.ref}.`,
          `代价最高的单项决策：${c.periods[x.period].label}的「${c.levers[x.lever].label}」，你选 ${x.mine}，参考选 ${x.ref}。`,
        ),
      );
      if (c.periods[x.period].lesson) recs.push(`${c.periods[x.period].event}: ${c.periods[x.period].lesson}`);
    }
  }
  summary.push(
    simL(
      `Phương án đang thiết lập cho ${plan.objectiveLabel} ${fmtM(plan.objectiveM, 1)}.`,
      `The current plan yields ${plan.objectiveLabel} of ${fmtM(plan.objectiveM, 1)}.`,
      `当前方案的${plan.objectiveLabel}为 ${fmtM(plan.objectiveM, 1)}。`,
    ),
  );
  const bad = plan.findings.filter((f) => f.tone === 'bad' || f.tone === 'warn');
  if (bad.length) summary.push(`${simL('Điểm cần chú ý', 'Watch out for', '需关注')}: ${bad.slice(0, 2).map((f) => f.title).join('; ')}.`);
  knobs
    .filter((k) => k.up)
    .sort((x, y) => y.up!.deltaM - x.up!.deltaM)
    .slice(0, 2)
    .forEach((k) =>
      recs.push(
        simL(
          `Phương án hiện tại: chỉnh ${quoted(k.label)} từ ${k.current} sang ${k.up!.label} thì ${plan.objectiveLabel} thay đổi ${signed(k.up!.deltaM)}.`,
          `Current plan: moving ${quoted(k.label)} from ${k.current} to ${k.up!.label} changes ${plan.objectiveLabel} by ${signed(k.up!.deltaM)}.`,
          `当前方案：将「${k.label}」从 ${k.current} 调至 ${k.up!.label}，${plan.objectiveLabel}变化 ${signed(k.up!.deltaM)}。`,
        ),
      ),
    );
  bad.filter((f) => f.action).slice(0, 2).forEach((f) => recs.push(`${f.title}: ${f.action}`));

  const blocks: Block[] = [
    { t: 'h', text: simL('Tóm tắt', 'Summary', '摘要') },
    { t: 'list', items: summary },
    ...(c && a ? campaignBlocks(c, a) : []),
    ...(input.campaign === 'unavailable'
      ? ([
          {
            t: 'p',
            muted: true,
            text: simL(
              'Chiến dịch này được lưu từ phiên bản cũ của trang nên thiếu dữ liệu để phân tích từng quyết định. Chạy lại một chiến dịch để có phần này.',
              'This campaign was saved by an older version of the page and lacks the data to analyse each decision. Run a new campaign to get this part.',
              '该战役由旧版页面保存，缺少逐项决策分析所需数据。重新运行一次战役即可获得此部分。',
            ),
          },
        ] as Block[])
      : []),
    ...planBlocks(plan, knobs),
    ...(recs.length ? ([{ t: 'h', text: simL('Khuyến nghị', 'Recommendations', '建议') }, { t: 'list', ordered: true, items: recs }] as Block[]) : []),
    { t: 'h', text: simL('Quá trình làm bài', 'Work process', '作业过程') },
    { t: 'list', items: processItems(process) },
    { t: 'h', text: simL('Phương pháp và giới hạn', 'Method and limits', '方法与局限') },
    { t: 'p', text: input.method },
    {
      t: 'p',
      text: simL(
        'Kế hoạch tham chiếu là một phương án mạnh do máy tìm, không chắc là tốt nhất tuyệt đối. Mọi con số đến từ mô phỏng giảng dạy với tham số giả định, không phải dữ liệu doanh nghiệp thật. Nhận xét trong báo cáo do quy tắc tính toán cố định tạo ra, không dùng AI.',
        'The reference is a strong plan found by search, not a proven global optimum. All numbers come from a teaching simulation with assumed parameters, not real company data. Comments are produced by fixed calculation rules, not by AI.',
        '参考方案由算法搜索得出，并非已证明的全局最优。所有数字来自采用假设参数的教学模拟，并非真实企业数据。报告评语由固定计算规则生成，未使用 AI。',
      ),
    },
  ];

  const lang = getLanguage();
  return {
    title: simL('Báo cáo phân tích mô phỏng', 'Simulation analysis report', '模拟分析报告'),
    subtitle: simL(lab.titleVi, lab.titleEn, lab.titleZh),
    meta: [
      [simL('Thời điểm tạo', 'Created', '生成时间'), now.toLocaleString(simLocale(), { dateStyle: 'medium', timeStyle: 'short' })],
      [simL('Nguồn', 'Source', '来源'), `marketing2student.com/mo-phong-marketing/${lab.slug}`],
    ],
    fileBase: input.fileBase,
    lang,
    blocks,
  };
}

/** Tiện ích cho adapter. */
export const kpi = (label: string, value: string, tone?: Kpi['tone'], note?: string): Kpi => ({ label, value, tone, note });
export const pct = (v: number, d: 0 | 1 = 0) => fmtPct(v, d);
export const numCell = (n: number, s: string): Cell => ({ n: Math.round(n * 1000) / 1000, s });
