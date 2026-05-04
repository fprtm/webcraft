export interface CourseModule {
  title: string;
  lessons: string[];
  duration?: string;
  outcomes?: string[];
}

export interface CourseCurriculumData {
  heading?: string;
  subheading?: string;
  modules: CourseModule[];
  totalDuration?: string;
  totalLessons?: number;
  ctaLabel?: string;
  ctaHref?: string;
}
