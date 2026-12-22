import { describe, expect, it } from 'vitest';
import { cleanErrorText } from './monitoring';

describe('cleanErrorText', () => {
  it('bỏ email và tham số trên URL', () => {
    expect(cleanErrorText('Failed for an.nguyen@example.com at https://api.example.com/x?token=abc#frag now')).toBe(
      'Failed for [email] at https://api.example.com/x now',
    );
  });
  it('rút gọn đường dẫn của web và giữ số dòng', () => {
    expect(cleanErrorText('https://marketing2student.com/assets/index-abc.js:1:200')).toBe('/assets/index-abc.js:1:200');
  });
  it('cắt còn 100 ký tự', () => {
    expect(cleanErrorText('x'.repeat(500))).toHaveLength(100);
  });
});
