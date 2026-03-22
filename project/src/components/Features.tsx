import React from 'react';
import { Clock, Users, Video, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Features() {
    const { t } = useLanguage();

    const features = [
        {
            icon: Clock,
            title: 'flexibleLearning',
            desc: 'flexibleDesc',
            color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
        },
        {
            icon: Users,
            title: 'expertTeachers',
            desc: 'expertDesc',
            color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
        },
        {
            icon: Video,
            title: 'interactiveSessions',
            desc: 'interactiveDesc',
            color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400'
        },
        {
            icon: Globe,
            title: 'communitySupport',
            desc: 'communityDesc',
            color: 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400'
        }
    ];

    return (
        <section className="py-20 bg-white dark:bg-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        {t('whyChooseUs')}
                    </h2>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700"
                        >
                            <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6`}>
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                {t(feature.title)}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                {t(feature.desc)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
