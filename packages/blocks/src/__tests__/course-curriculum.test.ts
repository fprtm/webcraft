import { describe, it, expect } from 'vitest';
import type { CourseCurriculumData } from '../course-curriculum/types';

describe('CourseCurriculumData shape', () => {
  it('accepts valid course data', () => {
    const data: CourseCurriculumData = {
      heading: 'Kurikulum Kursus',
      modules: [
        {
          title: 'Modul 1',
          lessons: ['Pengenalan', 'Dasar-dasar'],
          duration: '2 jam',
          outcomes: ['Memahami konsep dasar'],
        },
      ],
      totalLessons: 2,
      totalDuration: '2 jam',
      ctaLabel: 'Daftar',
      ctaHref: '/daftar',
    };
    expect(data.modules).toHaveLength(1);
    expect(data.modules[0]?.lessons).toHaveLength(2);
  });

  it('requires modules array', () => {
    const data: CourseCurriculumData = { modules: [] };
    expect(data.modules).toHaveLength(0);
  });
});
