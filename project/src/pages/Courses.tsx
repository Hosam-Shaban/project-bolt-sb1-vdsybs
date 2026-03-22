import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Clock, Star } from 'lucide-react';

// Fallback if data/courses doesn't exist or needs structure update
const mockCourses = [
    {
        id: 1,
        title: "Noorani Qaida",
        description: "Learn the basics of Arabic letters and pronunciation rules.",
        level: "Beginner",
        duration: "3 Months",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1584286595398-a59f21d313f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "Foundation"
    },
    {
        id: 2,
        title: "Tajweed Mastery",
        description: "Master the rules of recitation with practical application.",
        level: "Intermediate",
        duration: "6 Months",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "Tajweed"
    },
    {
        id: 3,
        title: "Quran Memorization",
        description: "Structured Hifz program with personal mentor.",
        level: "Advanced",
        duration: "Flexible",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1596920566829-d7b3cae44dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "Hifz"
    },
    {
        id: 4,
        title: "Arabic Language",
        description: "Learn Arabic from scratch to advanced level.",
        level: "All Levels",
        duration: "12 Months",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1555677284-6a6f971554a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        category: "Language"
    }
];

export default function Courses() {
    const { t } = useLanguage();
    const [activeCategory, setActiveCategory] = useState('All');

    const categories = ['All', 'Foundation', 'Tajweed', 'Hifz', 'Language'];

    const filteredCourses = activeCategory === 'All'
        ? mockCourses
        : mockCourses.filter(c => c.category === activeCategory);

    return (
        <div className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('courses')}</h1>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${activeCategory === category
                                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Course Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map((course) => (
                        <div key={course.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden group">
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-emerald-600 dark:text-emerald-400">
                                    {course.category}
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded">
                                            {course.level}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-1 rtl:space-x-reverse text-yellow-500">
                                        <Star className="w-4 h-4 fill-current" />
                                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{course.rating}</span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                    {course.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-2">
                                    {course.description}
                                </p>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-700">
                                    <div className="flex items-center space-x-2 rtl:space-x-reverse text-gray-500 dark:text-gray-400">
                                        <Clock className="w-4 h-4" />
                                        <span className="text-sm">{course.duration}</span>
                                    </div>
                                    <button className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm hover:text-emerald-700 dark:hover:text-emerald-300">
                                        Learn More →
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
