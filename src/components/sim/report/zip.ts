/** Đóng gói ZIP không nén: đủ cho .docx và .xlsx mà không cần thêm thư viện. */
export interface ZipEntry {
  name: string;
  data: string | Uint8Array;
}

const TABLE = Uint32Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(data: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i += 1) c = TABLE[(c ^ data[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function zip(entries: ZipEntry[]): Uint8Array<ArrayBuffer> {
  const enc = new TextEncoder();
  const files = entries.map((e) => {
    const data = typeof e.data === 'string' ? enc.encode(e.data) : e.data;
    return { name: enc.encode(e.name), data, crc: crc32(data) };
  });
  const total = files.reduce((s, f) => s + 30 + 46 + 2 * f.name.length + f.data.length, 22);
  const out = new Uint8Array(total);
  const view = new DataView(out.buffer);
  let at = 0;
  const u16 = (v: number) => { view.setUint16(at, v, true); at += 2; };
  const u32 = (v: number) => { view.setUint32(at, v, true); at += 4; };
  const bytes = (b: Uint8Array) => { out.set(b, at); at += b.length; };
  // Phần chung của local header và central directory; ngày cố định 1980-01-01, tên file mã UTF-8.
  const common = (f: (typeof files)[number]) => {
    u16(20); u16(0x0800); u16(0); u16(0); u16(0x21);
    u32(f.crc); u32(f.data.length); u32(f.data.length);
    u16(f.name.length); u16(0);
  };
  const offsets = files.map((f) => {
    const offset = at;
    u32(0x04034b50); common(f); bytes(f.name); bytes(f.data);
    return offset;
  });
  const start = at;
  files.forEach((f, i) => {
    u32(0x02014b50); u16(20); common(f); u16(0); u16(0); u16(0); u32(0); u32(offsets[i]); bytes(f.name);
  });
  const size = at - start;
  u32(0x06054b50); u16(0); u16(0); u16(files.length); u16(files.length); u32(size); u32(start); u16(0);
  return out;
}
