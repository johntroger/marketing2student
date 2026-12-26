import{s}from"./ReportExporter-bmR1ehXI.js";import"./vendor-react-D3eR_8BD.js";import"./index-pSQcjgAQ.js";import"./vendor-viem-BEUm3zGO.js";import"./data-stats-Bn-ptKpI.js";import"./data-core-CLRkb29W.js";import"./data-tool-facets-DzvpCnSW.js";import"./vendor-icons-BLFCXA-B.js";const t=i=>i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),f=i=>typeof i=="string"?i:i.s;function h(i){if(i==null||Math.abs(i)<.03)return null;const e=i>0?[251,113,133]:[56,189,248],r=Math.min(1,Math.abs(i))*.75;return e.map(a=>Math.round(255+(a-255)*r).toString(16).padStart(2,"0")).join("")}function L(i,e){const r=[];e.name.trim()&&r.push([s("Người làm","Prepared by","作者"),e.name.trim()]),e.studentId.trim()&&r.push([s("Mã số sinh viên","Student ID","学号"),e.studentId.trim()]),e.className.trim()&&r.push([s("Lớp / học phần","Class / course","班级 / 课程"),e.className.trim()]);const a=e.reflection.trim();return{...i,meta:[...r,...i.meta],blocks:a?[...i.blocks,{t:"h",text:s("Nhận định của người làm","Author’s own reflection","作者自评")},...a.split(/\n+/).map(n=>({t:"p",text:n}))]:i.blocks}}function g(i){const e=i.cols.map(a=>`<th${a.num?' class="n"':""}>${t(a.label)}</th>`).join(""),r=i.rows.map((a,n)=>`<tr>${a.map((c,o)=>{var l,m,d;const p=h((m=(l=i.shade)==null?void 0:l[n])==null?void 0:m[o]);return`<td${(d=i.cols[o])!=null&&d.num?' class="n"':""}${p?` style="background:#${p}"`:""}>${t(f(c))}</td>`}).join("")}</tr>`).join("");return`<h3>${t(i.title)}</h3><div class="scroll"><table><thead><tr>${e}</tr></thead><tbody>${r}</tbody></table></div>${i.note?`<p class="muted">${t(i.note)}</p>`:""}`}function u(i){switch(i.t){case"h":return`<h2>${t(i.text)}</h2>`;case"p":return`<p${i.muted?' class="muted"':""}>${t(i.text)}</p>`;case"list":{const e=i.ordered?"ol":"ul";return`<${e}>${i.items.map(r=>`<li>${t(r)}</li>`).join("")}</${e}>`}case"kpis":return`<div class="kpis">${i.items.map(e=>`<div class="kpi ${e.tone??"plain"}"><span>${t(e.label)}</span><b>${t(e.value)}</b>${e.note?`<small>${t(e.note)}</small>`:""}</div>`).join("")}</div>`;case"table":return g(i.table);case"chart":return`<h3>${t(i.title)}</h3><div class="scroll chart" role="img" aria-label="${t(i.alt)}">${i.svg}</div>`;case"finding":{const e=i.finding,r=s("Nên làm","Do this","建议");return`<div class="finding ${e.tone}"><b>${t(x(e.tone))}${t(e.title)}</b><p>${t(e.evidence)}</p>${e.action?`<p><strong>${t(r)}:</strong> ${t(e.action)}</p>`:""}${e.theory?`<p class="muted">${t(s("Khung lý thuyết","Framework","理论框架"))}: ${t(e.theory)}</p>`:""}</div>`}}}const x=i=>i==="good"?`✓ ${s("Làm tốt","Strength","做得好")}: `:i==="bad"?`✕ ${s("Cần sửa","Fix","需改进")}: `:i==="warn"?`! ${s("Lưu ý","Watch","注意")}: `:"",b=i=>`<header><h1>${t(i.title)}</h1><p class="sub">${t(i.subtitle)}</p><dl>${i.meta.map(([e,r])=>`<div><dt>${t(e)}</dt><dd>${t(r)}</dd></div>`).join("")}</dl></header>${i.blocks.map(u).join(`
`)}`,$=`
.simrep{font:14px/1.6 "Plus Jakarta Sans",Arial,Helvetica,sans-serif;color:#1e293b;overflow-wrap:anywhere}
.simrep h1{font-size:22px;line-height:1.3;font-weight:800;margin:0 0 4px;color:#0f172a}
.simrep h2{font-size:17px;font-weight:800;margin:28px 0 8px;padding-top:12px;border-top:1px solid #e2e8f0;color:#0f172a}
.simrep h3{font-size:14px;font-weight:700;margin:18px 0 6px;color:#0f172a}
.simrep p{margin:6px 0}.simrep .sub{color:#475569}
.simrep .muted{color:#64748b;font-size:12.5px}
.simrep ul,.simrep ol{margin:6px 0;padding-left:22px}.simrep ul{list-style:disc}.simrep ol{list-style:decimal}.simrep li{margin:4px 0}
.simrep dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:4px 20px;margin:12px 0 0}
.simrep dt{font-size:11.5px;color:#64748b}.simrep dd{margin:0;font-weight:600}
.simrep .scroll{overflow-x:auto}
.simrep table{border-collapse:collapse;width:100%;font-size:12.5px;overflow-wrap:normal}
.simrep th,.simrep td{border:1px solid #e2e8f0;padding:6px 8px;text-align:left;vertical-align:top}
.simrep th{background:#f1f5f9;font-weight:700}.simrep .n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.simrep .chart svg{display:block;width:100%;min-width:560px;max-width:860px;height:auto}
.simrep .kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:10px 0}
.simrep .kpi{border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc}
.simrep .kpi span,.simrep .kpi small{display:block;font-size:11.5px;color:#64748b}
.simrep .kpi b{display:block;font-size:18px;color:#0f172a}
.simrep .kpi.good b{color:#047857}.simrep .kpi.bad b{color:#be123c}.simrep .kpi.warn b{color:#b45309}
.simrep .finding{border:1px solid #e2e8f0;border-radius:10px;padding:10px 14px;margin:8px 0;background:#f8fafc}
.simrep .finding.good{background:#ecfdf5;border-color:#a7f3d0}.simrep .finding.bad{background:#fff1f2;border-color:#fecdd3}.simrep .finding.warn{background:#fffbeb;border-color:#fde68a}
`;function M(i){return`<!DOCTYPE html>
<html lang="${i.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t(i.title)}</title>
<style>body{margin:0;background:#fff}.simrep{max-width:860px;margin:0 auto;padding:28px 20px}${$}
@page{size:A4;margin:14mm}
@media print{.simrep{padding:0;max-width:none;font-size:11.5px;-webkit-print-color-adjust:exact;print-color-adjust:exact}.simrep .scroll{overflow:visible}.simrep .chart svg{min-width:0}.simrep table{font-size:10px}.simrep .n{white-space:normal}.simrep h2,.simrep h3{break-after:avoid}.simrep tr,.simrep .finding,.simrep .kpi,.simrep .chart{break-inside:avoid}}</style></head>
<body><main class="simrep">${b(i)}</main></body></html>`}export{$ as REPORT_CSS,f as cellText,t as esc,x as findingPrefix,b as reportBodyHtml,M as reportHtmlFile,h as shadeHex,L as withAuthor};
