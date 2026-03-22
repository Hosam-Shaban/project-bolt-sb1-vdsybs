import React from 'react';
import { Link } from 'react-router-dom';
import { Book, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Column */}
                    <div>
                        <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse mb-6">
                            <div className="p-2 bg-emerald-600 rounded-lg">
                                <Book className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-bold text-xl">QuranTeach</span>
                        </Link>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            {t('description')}
                        </p>
                        <div className="flex space-x-4 rtl:space-x-reverse">
                            <a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">{t('quickLinks')}</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link to="/courses" className="text-gray-400 hover:text-emerald-500 transition-colors">
                                    {t('courses')}
                                </Link>
                            </li>
                            <li>
                                <Link to="/teachers" className="text-gray-400 hover:text-emerald-500 transition-colors">
                                    {t('teachers')}
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-gray-400 hover:text-emerald-500 transition-colors">
                                    {t('about')}
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-gray-400 hover:text-emerald-500 transition-colors">
                                    {t('contact')}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">{t('contact')}</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 rtl:space-x-reverse text-gray-400">
                                <MapPin className="w-5 h-5 text-emerald-500 mt-1 flex-shrink-0" />
                                <span>123 Islamic Center Ave,<br />Cairo, Egypt</span>
                            </li>
                            <li className="flex items-center space-x-3 rtl:space-x-reverse text-gray-400">
                                <Phone className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                <span>+20 123 456 7890</span>
                            </li>
                            <li className="flex items-center space-x-3 rtl:space-x-reverse text-gray-400">
                                <Mail className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                <span>info@quranteach.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter (Simplified) */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Newsletter</h3>
                        <p className="text-gray-400 mb-4">Subscribe to get updates on new courses.</p>
                        <form className="space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-white outline-none"
                            />
                            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm">
                        &copy; {new Date().getFullYear()} QuranTeach. {t('rights')}.
                    </p>
                    <div className="flex space-x-6 rtl:space-x-reverse mt-4 md:mt-0 text-gray-400 text-sm">
                        <a href="#" className="hover:text-emerald-500">Privacy Policy</a>
                        <a href="#" className="hover:text-emerald-500">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
