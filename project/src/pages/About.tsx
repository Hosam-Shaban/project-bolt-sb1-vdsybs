import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Book, Globe, Users } from 'lucide-react';

export default function About() {
    const { t } = useLanguage();

    return (
        <div className="py-16 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">{t('about')}</h1>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
                    <p className="mt-8 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        {t('heroSubtitle')}
                    </p>
                </div>

                {/* Story Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1584286595398-a59f21d313f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                            alt="Quran Study"
                            className="rounded-2xl shadow-xl"
                        />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Mission</h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                            We are dedicated to making Quranic education accessible to everyone, everywhere.
                            Our mission is to connect students with qualified teachers to preserve the tradition of proper Tajweed and Recitation.
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                            Founded in 2024, QuranTeach has grown from a small group of students to a global community.
                            We leverage modern technology to provide a seamless learning experience while maintaining the sanctity of traditional teaching methods.
                        </p>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center py-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl mb-20">
                    <div className="p-6">
                        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Book className="w-6 h-6" />
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">50+</h3>
                        <p className="text-gray-600 dark:text-gray-400">Courses</p>
                    </div>
                    <div className="p-6">
                        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="w-6 h-6" />
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">10,000+</h3>
                        <p className="text-gray-600 dark:text-gray-400">Students</p>
                    </div>
                    <div className="p-6">
                        <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Globe className="w-6 h-6" />
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">120+</h3>
                        <p className="text-gray-600 dark:text-gray-400">Countries</p>
                    </div>
                </div>

                {/* Values */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Our Values</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl border border-gray-100 dark:border-gray-700">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Excellence (Ihsan)</h3>
                        <p className="text-gray-600 dark:text-gray-300">Striving for perfection in everything we do, especially in teaching the Book of Allah.</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl border border-gray-100 dark:border-gray-700">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Integrity (Amanah)</h3>
                        <p className="text-gray-600 dark:text-gray-300">Upholding the trust placed in us by students and parents to provide authentic knowledge.</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl border border-gray-100 dark:border-gray-700">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Accessibility</h3>
                        <p className="text-gray-600 dark:text-gray-300">Ensuring that financial or geographical barriers do not prevent anyone from learning.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
