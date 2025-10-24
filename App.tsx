import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { Page, Tool } from './types';
import HomePage from './components/HomePage';
import ChatPage from './components/ChatPage';
import ToolsPage from './components/ToolsPage';

type Theme = 'light' | 'dark';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  page: Page;
  setPage: React.Dispatch<React.SetStateAction<Page>>;
  activeTool: Tool;
  setActiveTool: React.Dispatch<React.SetStateAction<Tool>>;
}

const AppContext = createContext<AppContextType | null>(null);

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [page, setPage] = useState<Page>('home');
  const [activeTool, setActiveTool] = useState<Tool>('research');

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as Theme | null;
    const initialTheme = storedTheme || 'dark';
    setTheme(initialTheme);
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return newTheme;
    });
  }, []);

  const login = () => {
    setIsAuthenticated(true);
    setPage('chat');
  };
  
  const logout = () => {
    setIsAuthenticated(false);
    setPage('home');
  };

  const renderPage = () => {
    if (!isAuthenticated) {
      return <HomePage />;
    }
    switch (page) {
      case 'chat':
        return <ChatPage />;
      case 'tools':
        return <ToolsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, isAuthenticated, login, logout, page, setPage, activeTool, setActiveTool }}>
        <div className="min-h-screen font-sans text-light-text dark:text-dark-text bg-light-bg dark:bg-dark-bg transition-colors duration-300">
          {renderPage()}
        </div>
    </AppContext.Provider>
  );
};

export default App;