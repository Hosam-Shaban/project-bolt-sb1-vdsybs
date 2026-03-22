import { Course } from '../types';

export const courses: Course[] = [
  {
    id: '1',
    title: 'Quran Memorization for Beginners',
    description: 'Start your journey of memorizing the Quran with proper techniques and guidance.',
    level: 'beginner',
    category: 'quran',
    imageUrl: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: 'Advanced Tajweed Rules',
    description: 'Master the rules of Quranic recitation with expert instruction.',
    level: 'advanced',
    category: 'tajweed',
    imageUrl: 'https://images.unsplash.com/photo-1633113093730-47449a1a9c6e?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Islamic Ethics in Modern Life',
    description: 'Learn how to apply Islamic principles in contemporary situations.',
    level: 'intermediate',
    category: 'ethics',
    imageUrl: 'https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&q=80&w=800',
  },
];