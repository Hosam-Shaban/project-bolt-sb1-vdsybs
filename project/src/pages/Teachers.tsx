import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Star, Award } from 'lucide-react';

const teachers = [
    {
        id: 1,
        name: "Sheikh Abdullah",
        role: "Quran Recitation Expert",
        bio: "Certified in 10 Qira'at with 15 years of teaching experience. Graduate of Al-Azhar University.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        rating: 5.0,
        students: 1200
    },
    {
        id: 2,
        name: "Ustadha Fatima",
        role: "Tajweed Specialist",
        bio: "Specializes in teaching Tajweed to non-native speakers. Ijaza in Hafs an Asim.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        rating: 4.9,
        students: 850
    },
    {
        id: 3,
        name: "Sheikh Ahmed",
        role: "Hifz Mentor",
        bio: "Dedicated Hifz teacher focusing on memorization techniques and revision strategies.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        rating: 5.0,
        students: 950
    },
    {
        id: 4,
        name: "Ustadha Aisha",
        role: "Arabic Language Instructor",
        bio: "Expert in Classical Arabic and Grammar. Masters degree in Arabic Linguistics.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
        rating: 4.8,
        students: 700
    }
];

export default function Teachers() {
    const { t } = useLanguage();

    return (
        <div className="py-16 bg-white dark:bg-gray-900 transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('teachers')}</h1>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Learn from our team of qualified and experienced teachers who are dedicated to helping you achieve your learning goals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teachers.map((teacher) => (
                        <div key={teacher.id} className="bg-gray-50 dark:bg-gray-800 rounded-2xl overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
                            <div className="relative pt-[100%]">
                                <img
                                    src={teacher.image}
                                    alt={teacher.name}
                                    className="absolute top-0 left-0 w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-6 text-center">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{teacher.name}</h3>
                                <p className="text-emerald-600 dark:text-emerald-400 font-medium text-sm mb-4">{teacher.role}</p>
                                <div className="flex justify-center items-center space-x-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                                    <div className="flex items-center space-x-1">
                                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                        <span>{teacher.rating}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <Award className="w-4 h-4" />
                                        <span>{teacher.students} Students</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                                    {teacher.bio}
                                </p>
                                <button className="w-full bg-white dark:bg-gray-700 text-emerald-600 dark:text-emerald-400 border border-emerald-600 dark:border-emerald-500 font-semibold py-2 rounded-lg hover:bg-emerald-50 dark:hover:bg-gray-600 transition-colors">
                                    View Profile
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
