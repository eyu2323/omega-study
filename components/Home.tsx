import React, { useState, useRef } from 'react';
import { Subject } from '../types';
import UploadIcon from './icons/UploadIcon';
import ResetIcon from './icons/ResetIcon';

interface HomeProps {
    subjects: Subject[];
    onSelectSubject: (subject: Subject) => void;
    onGenerate: (subject: string, topic: string) => void;
    isLoading: boolean;
    customWallpaper: string | null;
    onWallpaperChange: (file: File) => void;
    onWallpaperReset: () => void;
}

const Home: React.FC<HomeProps> = ({ subjects, onSelectSubject, onGenerate, isLoading, customWallpaper, onWallpaperChange, onWallpaperReset }) => {
    const [topic, setTopic] = useState('');
    const [selectedSubject, setSelectedSubject] = useState(subjects[0]?.name || '');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleQuickGenerate = (e: React.FormEvent) => {
        e.preventDefault();
        if (topic.trim() && selectedSubject && !isLoading) {
            onGenerate(selectedSubject, topic.trim());
        }
    };
    
    const handleWallpaperButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onWallpaperChange(e.target.files[0]);
        }
    };

    const heroStyle = {
        backgroundImage: `url('${customWallpaper || 'https://images.pexels.com/photos/4145190/pexels-photo-4145190.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'}')`
    };

    return (
        <div className="w-full animate-fade-in">
            {/* Hero Section */}
            <div className="relative h-[60vh] min-h-[450px] bg-cover bg-center text-white flex flex-col justify-center items-center text-center" style={heroStyle}>
                <div className="absolute inset-0 bg-black/60"></div>
                
                <div className="absolute top-4 right-4 z-20 flex gap-2">
                     <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                    />
                    <button
                        onClick={handleWallpaperButtonClick}
                        className="flex items-center gap-2 px-3 py-2 bg-white/20 dark:bg-black/30 backdrop-blur-sm rounded-lg text-white text-xs font-semibold hover:bg-white/30 transition-colors"
                        title="Change wallpaper"
                    >
                       <UploadIcon className="h-4 w-4" />
                       <span className="hidden sm:inline">Change Wallpaper</span>
                    </button>
                    {customWallpaper && (
                         <button
                            onClick={onWallpaperReset}
                            className="flex items-center gap-2 px-3 py-2 bg-red-500/50 backdrop-blur-sm rounded-lg text-white text-xs font-semibold hover:bg-red-500/70 transition-colors"
                            title="Reset wallpaper"
                        >
                            <ResetIcon className="h-4 w-4" />
                            <span className="hidden sm:inline">Reset</span>
                        </button>
                    )}
                </div>

                <div className="relative z-10 p-4">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
                        #1 AI-Powered Study Platform
                    </h1>
                    <p className="mt-4 text-md md:text-xl max-w-2xl mx-auto drop-shadow-md">
                        Your journey to academic excellence starts here. Instantly generate notes and exams for any topic.
                    </p>
                    <form onSubmit={handleQuickGenerate} className="mt-8 mx-auto w-full max-w-md sm:max-w-2xl bg-white/20 dark:bg-black/30 backdrop-blur-sm p-4 rounded-xl shadow-2xl border border-white/30">
                        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
                            <input
                                type="text"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                placeholder="What to learn today?"
                                className="flex-grow bg-white/80 dark:bg-gray-800/80 border-0 rounded-md px-4 py-3 text-gray-900 dark:text-gray-50 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-lg"
                                disabled={isLoading}
                            />
                            <div className="flex gap-2">
                                <select
                                    value={selectedSubject}
                                    onChange={(e) => setSelectedSubject(e.target.value)}
                                    className="flex-grow sm:flex-grow-0 bg-white/80 dark:bg-gray-800/80 border-0 rounded-md px-4 py-3 text-gray-900 dark:text-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-lg"
                                    disabled={isLoading}
                                >
                                    {subjects.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                                </select>
                                <button
                                    type="submit"
                                    disabled={isLoading || !topic.trim()}
                                    className="bg-blue-700 text-white font-bold py-3 px-6 rounded-md transition-colors hover:bg-blue-600 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed text-base sm:text-lg"
                                >
                                    {isLoading ? '...' : 'Study'}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            {/* Featured Subjects Section */}
            <div className="bg-gray-100 dark:bg-gray-900 p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-50 mb-6">Featured Subjects</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {subjects.map(subject => (
                            <button
                                key={subject.name}
                                onClick={() => onSelectSubject(subject)}
                                className="group relative h-64 rounded-xl shadow-lg overflow-hidden transition-transform transform hover:-translate-y-2 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50"
                            >
                                <img src={subject.imageUrl} alt={subject.name} className="absolute w-full h-full object-cover transition-transform group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                <div className="relative h-full flex flex-col justify-end p-6 text-white">
                                    <h3 className="text-2xl font-bold">{subject.name}</h3>
                                    <p className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">Explore topics &rarr;</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;