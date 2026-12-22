import { describe, expect, it } from 'vitest';
import { categories } from '../../data/categories';
import {
  buildBalancedQuizSession,
  CORE_FLASHCARDS,
  CORE_PRACTICE_QUESTIONS,
  previewSrsInterval,
} from '../practiceEngine';

const VI_DIACRITIC_RE = /[ăâđêôơưĂÂĐÊÔƠƯáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/;
const CJK_RE = /[\u4e00-\u9fff]/;

describe('Practice Arena data bank & trilingual integrity', () => {
  it('covers all 10 Marketing categories in CORE_PRACTICE_QUESTIONS and CORE_FLASHCARDS', () => {
    const qDomains = new Set(CORE_PRACTICE_QUESTIONS.map((q) => q.domain));
    const fDomains = new Set(CORE_FLASHCARDS.map((f) => f.domain));
    for (const cat of categories) {
      expect(qDomains.has(cat.slug)).toBe(true);
      expect(fDomains.has(cat.slug)).toBe(true);
    }
  });

  it('has complete, leak-free EN and ZH fields on all CORE_PRACTICE_QUESTIONS', () => {
    for (const q of CORE_PRACTICE_QUESTIONS) {
      expect(q.options).toHaveLength(4);
      expect(q.optionsEn).toHaveLength(4);
      expect(q.optionsZh).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);

      const enStrings = [q.promptEn || '', q.explanationEn || '', ...(q.optionsEn || [])];
      for (const s of enStrings) {
        expect(s.trim().length).toBeGreaterThan(0);
        expect(VI_DIACRITIC_RE.test(s)).toBe(false);
        expect(CJK_RE.test(s)).toBe(false);
      }

      const zhStrings = [q.promptZh || '', q.explanationZh || '', ...(q.optionsZh || [])];
      for (const s of zhStrings) {
        expect(s.trim().length).toBeGreaterThan(0);
        expect(VI_DIACRITIC_RE.test(s)).toBe(false);
      }
    }
  });

  it('has complete, leak-free EN and ZH fields (including pitfalls) on all CORE_FLASHCARDS', () => {
    for (const c of CORE_FLASHCARDS) {
      const enStrings = [
        c.termEn || c.term,
        c.englishNameEn || '',
        c.definitionEn || '',
        c.formulaOrExampleEn || '',
        c.pitfallEn || '',
      ];
      for (const s of enStrings) {
        expect(s.trim().length).toBeGreaterThan(0);
        expect(VI_DIACRITIC_RE.test(s)).toBe(false);
        expect(CJK_RE.test(s)).toBe(false);
      }

      const zhStrings = [
        c.termZh || c.term,
        c.englishNameZh || '',
        c.definitionZh || '',
        c.formulaOrExampleZh || '',
        c.pitfallZh || '',
      ];
      for (const s of zhStrings) {
        expect(s.trim().length).toBeGreaterThan(0);
        expect(VI_DIACRITIC_RE.test(s)).toBe(false);
      }
    }
  });

  it('builds a balanced multi-category quiz session of 10 unique questions', () => {
    const session = buildBalancedQuizSession(CORE_PRACTICE_QUESTIONS, 'all', 'all', 2, 10);
    expect(session).toHaveLength(10);
    const uniqueIds = new Set(session.map((q) => q.id));
    expect(uniqueIds.size).toBe(10);
    const uniqueDomains = new Set(session.map((q) => q.domain));
    expect(uniqueDomains.size).toBeGreaterThanOrEqual(5);
  });

  it('computes SM-2 preview intervals properly', () => {
    expect(previewSrsInterval(undefined, 1)).toBeTruthy();
    expect(previewSrsInterval(undefined, 4)).toBeTruthy();
    expect(
      previewSrsInterval(
        {
          slug: 'test',
          repetition: 2,
          intervalDays: 10,
          easeFactor: 2.5,
          lastReviewedAt: new Date().toISOString(),
          nextReviewDate: new Date().toISOString(),
        },
        5,
      ),
    ).toBeTruthy();
  });
});
