import React from 'react';
import { BookOpen, Users, Award, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Hero() {
  const { t, dir } = useLanguage();

  return (
    <div className="relative bg-white dark:bg-gray-900 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-100 dark:bg-emerald-900/40 rounded-l-full blur-3xl transform translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-blue-100 dark:bg-blue-900/40 rounded-r-full blur-3xl transform -translate-x-1/3"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: dir === 'ltr' ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-start"
          >
            <div className="inline-flex items-center space-x-2 rtl:space-x-reverse bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-4 py-2 rounded-full mb-6 text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Online Quran Academy</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white leading-tight">
              {t('heroTitle').split(' ').map((word, i) => (
                <span key={i} className={i === 1 || i === 2 ? "text-emerald-600 dark:text-emerald-500" : ""}>
                  {word}{' '}
                </span>
              ))}
            </h1>

            <p className="text-lg md:text-xl mb-8 text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/register"
                className="w-full sm:w-auto bg-emerald-600 text-white px-8 py-3.5 rounded-xl text-lg font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2 rtl:space-x-reverse"
              >
                <span>{t('startJourney')}</span>
                <Play className="w-5 h-5 fill-current" />
              </Link>
              <Link
                to="/courses"
                className="w-full sm:w-auto border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 px-8 py-3.5 rounded-xl text-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
              >
                {t('viewAllCourses')}
              </Link>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-80">
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
                <span className="text-gray-600 dark:text-gray-400 font-medium">20+ Courses</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
                <span className="text-gray-600 dark:text-gray-400 font-medium">10k+ Students</span>
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-500" />
                <span className="text-gray-600 dark:text-gray-400 font-medium">Certified</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 relative hidden md:block"
          >
            <div className="absolute inset-0 bg-emerald-500 rounded-[2rem] rotate-3 opacity-10"></div>
            <img
              src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Quran Study"
              className="rounded-[2rem] shadow-2xl relative z-10 w-full object-cover h-[500px]"
            />
            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl z-20 max-w-xs border border-gray-100 dark:border-gray-700"
            >
              <div className="flex items-center space-x-4 rtl:space-x-reverse mb-3">
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-emerald-600 dark:text-emerald-500" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">Certified</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Expert Instruction</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Join thousands of students achieving their goals.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}