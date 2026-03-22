import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'ar';
type Direction = 'ltr' | 'rtl';

interface LanguageContextType {
    language: Language;
    dir: Direction;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
    en: {
        'home': 'Home',
        'courses': 'Courses',
        'teachers': 'Teachers',
        'about': 'About',
        'contact': 'Contact',
        'signIn': 'Sign In',
        'heroTitle': 'Master the Quran with Expert Guidance',
        'heroSubtitle': 'Join our global community of learners and start your journey to Quranic excellence with qualified scholars.',
        'startJourney': 'Start Your Journey',
        'learnMore': 'Learn More',
        'featuredCourses': 'Featured Courses',
        'viewAllCourses': 'View All Courses',
        'whyChooseUs': 'Why Choose Us?',
        'flexibleLearning': 'Flexible Learning',
        'flexibleDesc': 'Study at your own pace with 24/7 access to course materials',
        'expertTeachers': 'Expert Teachers',
        'expertDesc': 'Learn from qualified scholars and experienced educators',
        'interactiveSessions': 'Interactive Sessions',
        'interactiveDesc': 'Engage in live classes and get real-time feedback',
        'communitySupport': 'Community Support',
        'communityDesc': 'Join a global community of learners and teachers',
        'rights': 'All rights reserved',
        'description': 'The leading platform for Quranic education for non-native speakers.',
        'quickLinks': 'Quick Links',
        'moreInfo': 'More Info',
    },
    ar: {
        'home': 'الرئيسية',
        'courses': 'الدورات',
        'teachers': 'المعلمون',
        'about': 'عن الأكاديمية',
        'contact': 'اتصل بنا',
        'signIn': 'تسجيل الدخول',
        'heroTitle': 'أتقن القرآن مع نخبة من العلماء',
        'heroSubtitle': 'انضم إلى مجتمعنا العالمي من المتعلمين وابدأ رحلتك نحو التميز القرآني مع معلمين مؤهلين.',
        'startJourney': 'ابدأ رحلتك',
        'learnMore': 'اقرأ المزيد',
        'featuredCourses': 'دورات مميزة',
        'viewAllCourses': 'عرض جميع الدورات',
        'whyChooseUs': 'لماذا نحن؟',
        'flexibleLearning': 'تعلم مرن',
        'flexibleDesc': 'ادرس بالسرعة التي تناسبك مع إمكانية الوصول إلى المواد الدراسية على مدار الساعة',
        'expertTeachers': 'نخبة من المعلمين',
        'expertDesc': 'تعلم على يد علماء مؤهلين ومعلمين ذوي خبرة',
        'interactiveSessions': 'جلسات تفاعلية',
        'interactiveDesc': 'شارك في فصول حية واحصل على ملاحظات فورية',
        'communitySupport': 'دعم مجتمعي',
        'communityDesc': 'انضم إلى مجتمع عالمي من المتعلمين والمعلمين',
        'rights': 'جميع الحقوق محفوظة',
        'description': 'المنصة الرائدة لتعليم القرآن الكريم لغير الناطقين باللغة العربية.',
        'quickLinks': 'روابط سريعة',
        'moreInfo': 'معلومات إضافية',
    }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguageState] = useState<Language>('en');
    const [dir, setDir] = useState<Direction>('ltr');

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        setDir(lang === 'ar' ? 'rtl' : 'ltr');
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
    };

    const t = (key: string) => {
        return translations[language][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ language, dir, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
