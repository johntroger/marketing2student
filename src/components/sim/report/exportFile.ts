import type { SimReportDoc } from './types';
import { reportHtmlFile } from './html';
import { buildDocx } from './docx';
import { buildXlsx } from './xlsx';

/** Mọi file được tạo và tải ngay trong trình duyệt; không có yêu cầu mạng nào được gửi. */
export type ExportFormat = 'docx' | 'xlsx' | 'html';

const MIME: Record<ExportFormat, string> = {
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  html: 'text/html;charset=utf-8',
};

async function svgToPng(svg: string, w: number, h: number): Promise<Uint8Array> {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const img = new Image();
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('svg'));
      img.src = url;
    });
    const canvas = document.createElement('canvas');
    canvas.width = w * 2;
    canvas.height = h * 2;
    canvas.getContext('2d')!.drawImage(img, 0, 0, w * 2, h * 2);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!blob) throw new Error('png');
    return new Uint8Array(await blob.arrayBuffer());
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function downloadReport(doc: SimReportDoc, format: ExportFormat): Promise<string> {
  const data = format === 'docx' ? await buildDocx(doc, svgToPng) : format === 'xlsx' ? buildXlsx(doc) : reportHtmlFile(doc);
  const url = URL.createObjectURL(new Blob([data], { type: MIME[format] }));
  const a = document.createElement('a');
  const d = new Date();
  const p2 = (v: number) => String(v).padStart(2, '0');
  a.href = url;
  a.download = `${doc.fileBase}-${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}-${p2(d.getHours())}${p2(d.getMinutes())}.${format}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Safari cần URL còn sống một lúc sau khi bấm.
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  return a.download;
}

/** Mở hộp thoại in của trình duyệt trên riêng bản báo cáo, để chọn "Lưu dưới dạng PDF". */
export function printReport(doc: SimReportDoc): void {
  document.getElementById('sim-report-print')?.remove();
  const frame = document.createElement('iframe');
  frame.id = 'sim-report-print';
  frame.title = doc.title;
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
  frame.onload = () => {
    frame.contentWindow?.focus();
    frame.contentWindow?.print();
  };
  frame.srcdoc = reportHtmlFile(doc);
  document.body.appendChild(frame);
}
