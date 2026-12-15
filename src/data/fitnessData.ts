import type {
  Benefit,
  ClassSession,
  DayOfWeek,
  MembershipPlan,
  Program,
  Testimonial,
  Trainer,
} from '../types';

export const HERO_IMAGE = {
  url: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1600&q=85',
  alt: 'Athletic member training with heavy dumbbell in a dark luxury gym',
};

export const ABOUT_IMAGE = {
  url: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=1200&q=85',
  alt: 'Focused athlete training inside FORME FITNESS studio',
};

export const FINAL_CTA_IMAGE = {
  url: 'https://images.unsplash.com/photo-1689877020200-403d8542d95d?auto=format&fit=crop&w=1600&q=80',
  alt: 'Modern dark gym floor equipped with racks and performance machines',
};

export const HERO_STATS = [
  { value: '500', suffix: '+', label: 'Active Members' },
  { value: '12', suffix: '', label: 'Expert Trainers' },
  { value: '20', suffix: '+', label: 'Weekly Classes' },
];

export const PROGRAMS: Program[] = [
  {
    id: 'strength-training',
    title: 'STRENGTH TRAINING',
    description:
      'Build power, improve endurance, and develop functional strength.',
    duration: '60 min',
    level: 'All Levels',
    image:
      'https://images.unsplash.com/photo-1556817411-31ae72fa3ea0?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Athlete preparing to lift a loaded barbell on dark gym floor',
    tag: 'FOUNDATION',
    highlights: [
      'Compound barbell & kettlebell progressions',
      'Form mastery with low coach-to-member ratios',
      'Trackable 6-week strength cycles',
    ],
    featured: true,
  },
  {
    id: 'hiit-conditioning',
    title: 'HIIT & CONDITIONING',
    description:
      'Push your limits with high-intensity workouts designed to maximize performance.',
    duration: '45 min',
    level: 'Intermediate',
    image:
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Athlete performing intense battle rope conditioning intervals',
    tag: 'METABOLIC',
    highlights: [
      'Heart-rate zone metabolic conditioning',
      'Sleds, battle ropes, ergs & plyometrics',
      'High-output energy in 45 focused minutes',
    ],
  },
  {
    id: 'yoga-mobility',
    title: 'YOGA & MOBILITY',
    description:
      'Improve flexibility, balance, and recovery through mindful movement.',
    duration: '50 min',
    level: 'All Levels',
    image:
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Athletic mobility and yoga flow practice in a calm studio space',
    tag: 'RECOVERY',
    highlights: [
      'Joint resilience & end-range control',
      'Breathwork & nervous system down-regulation',
      'Designed to complement heavy strength days',
    ],
  },
  {
    id: 'personal-training',
    title: 'PERSONAL TRAINING',
    description:
      'One-on-one coaching with personalized training plans built around your goals.',
    duration: '60 min',
    level: 'Customized',
    image:
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Focused indoor studio personal training movement session',
    tag: '1-ON-1 COACHING',
    highlights: [
      'Movement & biomechanics assessment',
      'Bespoke weekly programming & check-ins',
      'Flexible scheduling with dedicated coaches',
    ],
  },
];

export const BENEFITS: Benefit[] = [
  {
    number: '01',
    title: 'EXPERT COACHES',
    description:
      'Get guidance from experienced trainers who understand your goals.',
    iconName: 'award',
  },
  {
    number: '02',
    title: 'PREMIUM EQUIPMENT',
    description:
      'Train with modern equipment in a thoughtfully designed space.',
    iconName: 'dumbbell',
  },
  {
    number: '03',
    title: 'COMMUNITY ENERGY',
    description:
      'Surround yourself with people who motivate you to keep moving.',
    iconName: 'flame',
  },
  {
    number: '04',
    title: 'PERSONALIZED PLANS',
    description:
      'Training that adapts to your experience, pace, and fitness goals.',
    iconName: 'sliders',
  },
];

export const TRAINERS: Trainer[] = [
  {
    id: 'alex-morgan',
    name: 'ALEX MORGAN',
    specialty: 'Strength & Conditioning Coach',
    bio: 'Helping members build strength, discipline, and confidence.',
    image:
      'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Portrait of Alex Morgan, Strength and Conditioning Coach',
    experience: '8+ YRS EXP',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'priya-sharma',
    name: 'PRIYA SHARMA',
    specialty: 'Yoga & Mobility Coach',
    bio: 'Making movement, balance, and recovery part of everyday life.',
    image:
      'https://images.unsplash.com/photo-1593431763017-c689a61b729a?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Portrait of Priya Sharma, Yoga and Mobility Coach',
    experience: '7+ YRS EXP',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'jordan-lee',
    name: 'JORDAN LEE',
    specialty: 'HIIT & Performance Coach',
    bio: 'Turning energy into performance through smart training.',
    image:
      'https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Portrait of Jordan Lee, HIIT and Performance Coach',
    experience: '6+ YRS EXP',
    socials: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
];

export const SCHEDULE_DAYS: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const CLASS_SCHEDULE: ClassSession[] = [
  // Monday
  {
    id: 'mon-1',
    name: 'Barbell Foundations',
    day: 'Monday',
    time: '06:30 AM',
    trainer: 'Alex Morgan',
    duration: '60 min',
    level: 'All Levels',
    spotsLeft: 5,
    category: 'Strength',
  },
  {
    id: 'mon-2',
    name: 'Metabolic Burn 45',
    day: 'Monday',
    time: '08:00 AM',
    trainer: 'Jordan Lee',
    duration: '45 min',
    level: 'Intermediate',
    spotsLeft: 3,
    category: 'HIIT',
  },
  {
    id: 'mon-3',
    name: 'Athletic Mobility Flow',
    day: 'Monday',
    time: '06:30 PM',
    trainer: 'Priya Sharma',
    duration: '50 min',
    level: 'All Levels',
    spotsLeft: 7,
    category: 'Mobility',
  },
  // Tuesday
  {
    id: 'tue-1',
    name: 'Engine & Conditioning',
    day: 'Tuesday',
    time: '07:00 AM',
    trainer: 'Jordan Lee',
    duration: '45 min',
    level: 'Intermediate',
    spotsLeft: 4,
    category: 'HIIT',
  },
  {
    id: 'tue-2',
    name: 'Upper Body Power',
    day: 'Tuesday',
    time: '05:30 PM',
    trainer: 'Alex Morgan',
    duration: '60 min',
    level: 'All Levels',
    spotsLeft: 6,
    category: 'Strength',
  },
  {
    id: 'tue-3',
    name: 'Evening Decompress Yoga',
    day: 'Tuesday',
    time: '07:15 PM',
    trainer: 'Priya Sharma',
    duration: '50 min',
    level: 'Beginner Friendly',
    spotsLeft: 8,
    category: 'Yoga',
  },
  // Wednesday
  {
    id: 'wed-1',
    name: 'Posterior Chain & Core',
    day: 'Wednesday',
    time: '06:30 AM',
    trainer: 'Alex Morgan',
    duration: '60 min',
    level: 'Intermediate',
    spotsLeft: 4,
    category: 'Strength',
  },
  {
    id: 'wed-2',
    name: 'Midweek Mobility Reset',
    day: 'Wednesday',
    time: '12:30 PM',
    trainer: 'Priya Sharma',
    duration: '50 min',
    level: 'All Levels',
    spotsLeft: 9,
    category: 'Mobility',
  },
  {
    id: 'wed-3',
    name: 'Velocity Intervals',
    day: 'Wednesday',
    time: '06:45 PM',
    trainer: 'Jordan Lee',
    duration: '45 min',
    level: 'Advanced',
    spotsLeft: 2,
    category: 'HIIT',
  },
  // Thursday
  {
    id: 'thu-1',
    name: 'Kettlebell & Conditioning',
    day: 'Thursday',
    time: '07:00 AM',
    trainer: 'Jordan Lee',
    duration: '45 min',
    level: 'All Levels',
    spotsLeft: 5,
    category: 'Conditioning',
  },
  {
    id: 'thu-2',
    name: 'Spine & Hip Longevity',
    day: 'Thursday',
    time: '05:45 PM',
    trainer: 'Priya Sharma',
    duration: '50 min',
    level: 'All Levels',
    spotsLeft: 6,
    category: 'Yoga',
  },
  {
    id: 'thu-3',
    name: 'Lower Body Strength',
    day: 'Thursday',
    time: '07:15 PM',
    trainer: 'Alex Morgan',
    duration: '60 min',
    level: 'Intermediate',
    spotsLeft: 3,
    category: 'Strength',
  },
  // Friday
  {
    id: 'fri-1',
    name: 'Full-Body Athletic Lift',
    day: 'Friday',
    time: '06:30 AM',
    trainer: 'Alex Morgan',
    duration: '60 min',
    level: 'All Levels',
    spotsLeft: 4,
    category: 'Strength',
  },
  {
    id: 'fri-2',
    name: 'Friday Finisher HIIT',
    day: 'Friday',
    time: '06:00 PM',
    trainer: 'Jordan Lee',
    duration: '45 min',
    level: 'Intermediate',
    spotsLeft: 2,
    category: 'HIIT',
  },
  // Saturday
  {
    id: 'sat-1',
    name: 'Team Turf Conditioning',
    day: 'Saturday',
    time: '08:00 AM',
    trainer: 'Jordan Lee & Alex Morgan',
    duration: '60 min',
    level: 'All Levels',
    spotsLeft: 7,
    category: 'Community',
  },
  {
    id: 'sat-2',
    name: 'Weekend Restore & Breath',
    day: 'Saturday',
    time: '10:00 AM',
    trainer: 'Priya Sharma',
    duration: '50 min',
    level: 'All Levels',
    spotsLeft: 10,
    category: 'Recovery',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'starter',
    name: 'STARTER',
    price: '₹999',
    period: 'month',
    description: 'Essential open-gym access to build your daily baseline.',
    features: [
      'Gym access',
      'Basic equipment access',
      'Locker access',
      'Community workouts',
    ],
    cta: 'GET STARTED',
  },
  {
    id: 'pro',
    name: 'PRO',
    price: '₹1,799',
    period: 'month',
    description: 'Complete coaching classes and structured progression.',
    features: [
      'Everything in Starter',
      'Group fitness classes',
      'Fitness assessment',
      'Personalized workout plan',
    ],
    cta: 'CHOOSE PRO',
    popular: true,
  },
  {
    id: 'elite',
    name: 'ELITE',
    price: '₹2,999',
    period: 'month',
    description: 'Private coaching, priority access, and full recovery guidance.',
    features: [
      'Everything in Pro',
      'Personal training sessions',
      'Priority class booking',
      'Nutrition guidance',
    ],
    cta: 'GO ELITE',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'riya',
    quote:
      'Joining FORME completely changed my relationship with fitness. The trainers keep me motivated and consistent.',
    author: 'Riya M.',
    memberSince: 'PRO MEMBER',
    program: 'Strength & Mobility',
  },
  {
    id: 'arjun',
    quote:
      'The atmosphere is incredible. Every session feels challenging but rewarding.',
    author: 'Arjun K.',
    memberSince: 'ELITE MEMBER',
    program: 'HIIT & Conditioning',
  },
  {
    id: 'sneha',
    quote:
      'I started as a complete beginner. Now training is my favorite part of the day.',
    author: 'Sneha P.',
    memberSince: 'STARTER TO PRO',
    program: 'Strength Foundations',
  },
];
