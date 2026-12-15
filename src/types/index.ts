export type DayOfWeek =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday';

export interface Program {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  image: string;
  imageAlt: string;
  tag: string;
  highlights: string[];
  featured?: boolean;
}

export interface Benefit {
  number: string;
  title: string;
  description: string;
  iconName: 'award' | 'dumbbell' | 'flame' | 'sliders';
}

export interface Trainer {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  image: string;
  imageAlt: string;
  experience: string;
  socials: {
    instagram: string;
    linkedin: string;
  };
}

export interface ClassSession {
  id: string;
  name: string;
  day: DayOfWeek;
  time: string;
  trainer: string;
  duration: string;
  level: 'All Levels' | 'Intermediate' | 'Advanced' | 'Beginner Friendly';
  spotsLeft: number;
  category: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  memberSince: string;
  program: string;
}

export type ModalPayload =
  | { type: 'class'; session: ClassSession }
  | { type: 'membership'; plan: MembershipPlan }
  | { type: 'tour' }
  | { type: 'program'; program: Program }
  | { type: 'join' };
