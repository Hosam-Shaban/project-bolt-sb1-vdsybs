import React from 'react';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Testimonials() {
    const { t } = useLanguage();

    const testimonials = [
        {
            name: "Ahmed Hassan",
            role: "Student, USA",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
            text: "The best platform for learning Quran. My tajweed has improved significantly in just 3 months. The teachers are very patient and knowledgeable.",
            rating: 5
        },
        {
            name: "Sarah Williams",
            role: "Student, UK",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
            text: "I was looking for a flexible way to learn Arabic, and this surpassed my expectations. The interactive classes make a huge difference.",
            rating: 5
        },
        {
            name: "Omar Farooq",
            role: "Parent, Canada",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80",
            text: "My children love their Quran classes. The platform is easy to use and the progress tracking helps me stay updated with their learning.",
            rating: 5
        }
    ];

    return (
        <section className="py-20 bg-emerald-50 dark:bg-gray-800/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        {t('communitySupport')}
                    </h2>
                    <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative"
                        >
                            <Quote className="absolute top-8 right-8 w-8 h-8 text-emerald-100 dark:text-emerald-900/50" />

                            <div className="flex items-center space-x-4 rtl:space-x-reverse mb-6">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-14 h-14 rounded-full object-cover ring-2 ring-emerald-100 dark:ring-emerald-900"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white">{item.name}</h4>
                                    <p className="text-sm text-emerald-600 dark:text-emerald-400">{item.role}</p>
                                </div>
                            </div>

                            <div className="flex mb-4">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                                ))}
                            </div>

                            <p className="text-gray-600 dark:text-gray-300 italic leading-relaxed">
                                "{item.text}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
