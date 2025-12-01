import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import GeneratedContent from './components/GeneratedContent';
import { generateExam, generateNotes, generateMultipleQuestions } from './services/geminiService';
import { ExamQuestion, Subject } from './types';
import MarkdownRenderer from './components/MarkdownRenderer';
import ExamRenderer from './components/ExamRenderer';
import Sidebar from './components/Sidebar';
import TopicForm from './components/TopicForm';
import AuthPage from './components/AuthPage';
import { SUBJECTS } from './constants';
import ScheduleView from './components/ScheduleView';
import Notification from './components/Notification';
import RecommendedScheduleView from './components/RecommendedScheduleView';
import Home from './components/Home';

const AMHARIC_MOTIVATIONS = [
  "እንኳን ወደ ስ터ዲ ሼጁል ፕሮ በደህና መጡ! በትጋት በመማር ህልምዎን ያሳኩ።",
  "ለስኬትዎ የመጀመሪያውን እርምጃ ወስደዋል! በርቱ፣ እኛ ከጎንዎ ነን።",
  "ትምህርት የህይወት መሰረት ነው! አዲሱ የትምህርት ጉዞዎ የተሳካ ይሁን።"
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('');
  const [subjects, setSubjects] = useState<Subject[]>(SUBJECTS);
  const [activeSubject, setActiveSubject] = useState<Subject | null>(null);
  const [generatedExam, setGeneratedExam] = useState<ExamQuestion[] | null>(null);
  const [generatedNotes, setGeneratedNotes] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isAddingQuestion, setIsAddingQuestion] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTopic, setActiveTopic] = useState<{ subject: string, topic: string } | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'subjects' | 'schedule' | 'recommended'>('home');
  const [notification, setNotification] = useState<{ message: string; type?: 'success' | 'error'; title?: string; } | null>(null);
  const [customWallpaper, setCustomWallpaper] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    const savedWallpaper = localStorage.getItem('customWallpaper');
    if (savedWallpaper) {
      setCustomWallpaper(savedWallpaper);
    }
  }, []);

  const handleClear = useCallback(() => {
    setGeneratedExam(null);
    setGeneratedNotes(null);
    setError(null);
    setActiveTopic(null);
  }, []);

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    setUsername('');
    setActiveSubject(null);
    setCurrentView('home');
    handleClear();
  }, [handleClear]);
  
  const handleLogin = useCallback((loggedInUsername: string, isNewUser: boolean = false) => {
    setIsAuthenticated(true);
    setUsername(loggedInUsername);
    setIsAuthModalOpen(false);
    if (isNewUser) {
      const randomMessage = AMHARIC_MOTIVATIONS[Math.floor(Math.random() * AMHARIC_MOTIVATIONS.length)];
      setNotification({ message: randomMessage, type: 'success', title: 'እንኳን ደስ አለዎት!' });
    }
  }, []);

  const handleViewChange = useCallback((view: 'home' | 'subjects' | 'schedule' | 'recommended') => {
    if ((view === 'schedule' || view === 'recommended') && !isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
    setCurrentView(view);
    if (view !== 'subjects') {
      setActiveSubject(null);
      handleClear();
    }
    setIsSidebarOpen(false);
  }, [isAuthenticated, handleClear]);

  const handleSelectSubject = useCallback((subject: Subject) => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
    setActiveSubject(subject);
    setCurrentView('subjects');
    handleClear();
    setIsSidebarOpen(false);
  }, [isAuthenticated, handleClear]);

  const handleGenerate = useCallback(async (subjectName: string, topic: string) => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }

    const subject = subjects.find(s => s.name === subjectName);
    if (!subject) return;

    setActiveSubject(subject);
    setCurrentView('subjects');
    setIsLoading(true);
    setError(null);
    setGeneratedExam(null);
    setGeneratedNotes(null);
    setActiveTopic({ subject: subjectName, topic });

    try {
      const [examResponse, notesResponse] = await Promise.all([
        generateExam(subjectName, topic),
        generateNotes(subjectName, topic),
      ]);
      setGeneratedExam(examResponse);
      setGeneratedNotes(notesResponse);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [subjects, isAuthenticated]);
  
  const handleAddQuestions = useCallback(async () => {
    if (!activeTopic || !generatedExam) return;

    setIsAddingQuestion(true);
    setError(null); 

    try {
      const newQuestions = await generateMultipleQuestions(
        activeTopic.subject, 
        activeTopic.topic, 
        generatedExam,
        5
      );
      setGeneratedExam(prev => [...(prev || []), ...newQuestions]);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred while adding questions.');
    } finally {
      setIsAddingQuestion(false);
    }
  }, [activeTopic, generatedExam]);

  const handleAddTopic = useCallback((subjectName: string, newTopic: string) => {
    if (!newTopic.trim()) return;

    const subjectToAddTopic = subjects.find(s => s.name === subjectName);
    if (subjectToAddTopic && subjectToAddTopic.topics.includes(newTopic.trim())) {
      return; // Topic already exists
    }

    let updatedSubject: Subject | null = null;
    const newSubjects = subjects.map(s => {
      if (s.name === subjectName) {
        updatedSubject = { ...s, topics: [...s.topics, newTopic.trim()] };
        return updatedSubject;
      }
      return s;
    });

    if (updatedSubject) {
      setSubjects(newSubjects);
      setActiveSubject(updatedSubject);
    }
  }, [subjects]);

  const handleScheduleItemClick = useCallback((scheduleText: string) => {
    if (!isAuthenticated) {
      setIsAuthModalOpen(true);
      return;
    }
    const parts = scheduleText.split(':');
    if (parts.length < 2) {
      setNotification({ message: `Invalid format. Please use "Subject: Topic" to generate content from the schedule.`, type: 'error', title: 'Invalid Format' });
      return;
    }
    const subjectName = parts[0].trim();
    const topic = parts.slice(1).join(':').trim();

    const subjectToSelect = subjects.find(s => s.name.toLowerCase() === subjectName.toLowerCase());

    if (subjectToSelect && topic) {
      handleGenerate(subjectToSelect.name, topic);
    } else {
      setNotification({ message: `The subject "${subjectName}" was not found. Please check the subject name and format.`, type: 'error', title: 'Subject Not Found' });
    }
  }, [subjects, handleGenerate, isAuthenticated]);

  const handleWallpaperChange = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setCustomWallpaper(result);
      localStorage.setItem('customWallpaper', result);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleWallpaperReset = useCallback(() => {
    setCustomWallpaper(null);
    localStorage.removeItem('customWallpaper');
  }, []);

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Home 
          subjects={subjects} 
          onSelectSubject={handleSelectSubject} 
          onGenerate={handleGenerate} 
          isLoading={isLoading} 
          customWallpaper={customWallpaper}
          onWallpaperChange={handleWallpaperChange}
          onWallpaperReset={handleWallpaperReset}
        />;
      case 'schedule':
        return <ScheduleView onItemClick={handleScheduleItemClick} />;
      case 'recommended':
        return <RecommendedScheduleView onItemClick={handleScheduleItemClick} />;
      case 'subjects':
        const showContent = isLoading || generatedExam || generatedNotes || error;
        if (activeSubject) {
          if (showContent) {
            return (
              <section id="content" className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
                <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                   <h2 className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-500">
                      {activeTopic ? `${activeTopic.subject}: ${activeTopic.topic}` : "Study Material"}
                   </h2>
                   <button 
                     onClick={() => handleSelectSubject(activeSubject)}
                     className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:ring-offset-gray-800 focus:ring-blue-500"
                   >
                     New Topic
                   </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
                  <GeneratedContent title="AI-Powered Exam" isLoading={isLoading} error={error}>
                    {generatedExam && (
                      <ExamRenderer 
                        questions={generatedExam} 
                        onAddQuestion={handleAddQuestions}
                        isAddingQuestion={isAddingQuestion}
                      />
                    )}
                  </GeneratedContent>
                  <GeneratedContent title="AI-Generated Notes" isLoading={isLoading} error={error}>
                    {generatedNotes && <MarkdownRenderer content={generatedNotes} />}
                  </GeneratedContent>
                </div>
              </section>
            );
          } else {
            return (
              <TopicForm 
                subject={activeSubject}
                onGenerate={(subject, topic) => handleGenerate(subject, topic)}
                isLoading={isLoading}
                onAddTopic={handleAddTopic}
              />
            );
          }
        }
        return <Home 
          subjects={subjects} 
          onSelectSubject={handleSelectSubject} 
          onGenerate={handleGenerate} 
          isLoading={isLoading} 
          customWallpaper={customWallpaper}
          onWallpaperChange={handleWallpaperChange}
          onWallpaperReset={handleWallpaperReset}
        />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 font-sans text-gray-900 dark:text-gray-50 overflow-hidden">
      {notification && (
        <Notification 
          message={notification.message}
          onClose={() => setNotification(null)}
          type={notification.type}
          title={notification.title}
        />
      )}

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <Sidebar 
        subjects={subjects} 
        activeSubject={activeSubject} 
        onSelectSubject={handleSelectSubject}
        username={username}
        currentView={currentView}
        onViewChange={handleViewChange}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
      />
      
      <div className="flex-1 flex flex-col overflow-y-auto">
        <Header 
          onMenuClick={() => setIsSidebarOpen(true)}
          isAuthenticated={isAuthenticated}
          onLoginClick={() => setIsAuthModalOpen(true)}
        />
        <main className={`flex-grow ${currentView !== 'home' ? 'p-4 md:p-8' : ''} flex flex-col`}>
          {renderContent()}
        </main>
      </div>
      
      {isAuthModalOpen && (
        <AuthPage onLogin={handleLogin} onClose={() => setIsAuthModalOpen(false)} />
      )}
    </div>
  );
};

export default App;