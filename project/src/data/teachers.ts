export interface Teacher {
    id: string;
    name: string;
    specialty: string;
    bio: string;
    rating: number;
    students: number;
    imageUrl: string;
}

export const teachers: Teacher[] = [
    {
        id: '1',
        name: 'Sheikh Abdullah',
        specialty: 'Tajweed & Hifz',
        bio: 'Certified Quran teacher with 10 years of experience in teaching Tajweed and Hifz.',
        rating: 4.9,
        students: 150,
        imageUrl: 'https://images.unsplash.com/photo-1566753323558-f4e0952af115?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: '2',
        name: 'Ustadha Fatima',
        specialty: 'Quran Recitation',
        bio: 'Dedicated teacher passionate about helping sisters improve their Quran recitation.',
        rating: 4.8,
        students: 120,
        imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: '3',
        name: 'Sheikh Osman',
        specialty: 'Islamic Studies',
        bio: 'Graduate of Al-Azhar University specializing in Fiqh and Islamic History.',
        rating: 5.0,
        students: 200,
        imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    },
];
