
import React, { useState } from 'react';
import { marked } from 'marked';
import { useAppContext } from '../App';
import * as geminiService from '../services/geminiService';
import { Tool, GroundingSource } from '../types';
import { ThinkChatLogo, SunIcon, MoonIcon, UserIcon, BrainCircuitIcon, ImageIcon, GlobeIcon } from '../constants';

const Header: React.FC = () => {
    const { theme, toggleTheme, setPage, logout } = useAppContext();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return (
        <header className="flex items-center justify-between p-4 bg-light-bg-secondary dark:bg-dark-bg-secondary border-b border-light-border dark:border-dark-border">
            <div className="flex items-center gap-4">
                 <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPage('chat')}>
                    <ThinkChatLogo />
                    <h1 className="text-xl font-bold text-light-text dark:text-dark-text">ThinkChat</h1>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button onClick={() => setPage('chat')} className="text-sm font-medium text-light-text-secondary hover:text-light-text dark:text-dark-text-secondary dark:hover:text-dark-text transition-colors">
                    Chat
                </button>
                <button onClick={toggleTheme} className="text-light-text-secondary dark:text-dark-text-secondary">
                    {theme === 'light' ? <MoonIcon className="w-5 h-5"/> : <SunIcon className="w-5 h-5"/>}
                </button>
                 <div className="relative">
                    <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="w-8 h-8 rounded-full bg-primary/20 dark:bg-primary-dark/30 flex items-center justify-center">
                        <UserIcon className="w-5 h-5 text-primary dark:text-primary-dark"/>
                    </button>
                    {isProfileOpen && (
                         <div className="absolute right-0 mt-2 w-48 bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-md shadow-lg py-1 z-20">
                            <a href="#" className="block px-4 py-2 text-sm text-light-text dark:text-dark-text hover:bg-light-bg dark:hover:bg-dark-bg">Profile</a>
                            <a href="#" className="block px-4 py-2 text-sm text-light-text dark:text-dark-text hover:bg-light-bg dark:hover:bg-dark-bg">Settings</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); logout(); }} className="block px-4 py-2 text-sm text-light-text dark:text-dark-text hover:bg-light-bg dark:hover:bg-dark-bg">Logout</a>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

const LoadingSpinner = () => (
    <div className="flex justify-center items-center p-8">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
    </div>
);

const DeepResearchTool: React.FC = () => {
    const [topic, setTopic] = useState('');
    const [result, setResult] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleResearch = async () => {
        if (!topic.trim()) return;
        setIsLoading(true);
        setResult('');
        try {
            const researchResult = await geminiService.runDeepResearch(topic);
            setResult(researchResult);
        } catch (error) {
            console.error(error);
            setResult("An error occurred during research.");
        }
        setIsLoading(false);
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Deep Research Tool</h2>
            <div className="flex gap-2 mb-4">
                <input 
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Enter a topic to research..."
                    className="flex-grow p-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button onClick={handleResearch} disabled={isLoading} className="px-6 py-3 bg-primary text-white rounded-lg font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity">
                    {isLoading ? 'Researching...' : 'Research'}
                </button>
            </div>
            {isLoading && <LoadingSpinner />}
            {result && (
                <div className="mt-6 p-4 bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-lg border border-light-border dark:border-dark-border">
                    <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: marked.parse(result) }} />
                </div>
            )}
        </div>
    );
};

const ImageGenerationTool: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [image, setImage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setImage('');
        try {
            const imageUrl = await geminiService.generateImage(prompt);
            setImage(imageUrl);
        } catch (error) {
            console.error(error);
            setImage('');
        }
        setIsLoading(false);
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Image Generation Tool</h2>
            <div className="flex gap-2 mb-4">
                <input 
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the image you want to generate..."
                    className="flex-grow p-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button onClick={handleGenerate} disabled={isLoading} className="px-6 py-3 bg-primary text-white rounded-lg font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity">
                    {isLoading ? 'Generating...' : 'Generate'}
                </button>
            </div>
            {isLoading && <LoadingSpinner />}
            {image && (
                <div className="mt-6 p-4 bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-lg border border-light-border dark:border-dark-border flex justify-center">
                    <img src={image} alt="Generated" className="rounded-lg max-w-full md:max-w-lg" />
                </div>
            )}
        </div>
    );
};

const WebSearchTool: React.FC = () => {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState('');
    const [sources, setSources] = useState<GroundingSource[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleSearch = async () => {
        if (!query.trim()) return;
        setIsLoading(true);
        setResult('');
        setSources([]);
        try {
            const stream = geminiService.runWebSearch(query);
            for await (const chunk of stream) {
                if (typeof chunk === 'string') {
                    setResult(prev => prev + chunk);
                } else if (chunk.sources) {
                    setSources(prev => {
                        const newSources = chunk.sources.filter(ns => !prev.some(es => es.uri === ns.uri));
                        return [...prev, ...newSources];
                    });
                }
            }
        } catch (error) {
            console.error(error);
            setResult("An error occurred during the web search.");
        }
        setIsLoading(false);
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Web Search Tool</h2>
            <div className="flex gap-2 mb-4">
                <input 
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask anything..."
                    className="flex-grow p-3 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button onClick={handleSearch} disabled={isLoading} className="px-6 py-3 bg-primary text-white rounded-lg font-semibold disabled:opacity-50 hover:opacity-90 transition-opacity">
                    {isLoading ? 'Searching...' : 'Search'}
                </button>
            </div>
            {isLoading && !result && <LoadingSpinner />}
            {(result || sources.length > 0) && (
                <div className="mt-6 p-4 bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-lg border border-light-border dark:border-dark-border">
                    {sources.length > 0 && (
                        <div className="mb-4">
                            <h4 className="font-semibold mb-2 text-sm">Sources:</h4>
                            <ul className="flex flex-wrap gap-2">
                                {sources.map((source, index) => (
                                    <li key={index}>
                                        <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline bg-blue-500/10 px-2 py-1 rounded-md text-xs">
                                        {index+1}. {source.title || new URL(source.uri).hostname}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: marked.parse(result) }} />
                </div>
            )}
        </div>
    );
};

const ToolsPage: React.FC = () => {
    const { activeTool, setActiveTool } = useAppContext();

    const TABS: { id: Tool; name: string; icon: React.ReactNode }[] = [
        { id: 'research', name: 'Deep Research', icon: <BrainCircuitIcon className="w-5 h-5" /> },
        { id: 'image', name: 'Image Generation', icon: <ImageIcon className="w-5 h-5" /> },
        { id: 'web_search', name: 'Web Search', icon: <GlobeIcon className="w-5 h-5" /> },
    ];

    const renderTool = () => {
        switch (activeTool) {
            case 'research': return <DeepResearchTool />;
            case 'image': return <ImageGenerationTool />;
            case 'web_search': return <WebSearchTool />;
            default: return null;
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-8">
                <h1 className="text-3xl font-bold mb-6">Tools</h1>
                <div className="flex border-b border-light-border dark:border-dark-border mb-6">
                    {TABS.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTool(tab.id)}
                            className={`flex items-center gap-2 px-4 py-3 font-medium text-sm transition-colors ${activeTool === tab.id ? 'border-b-2 border-primary text-primary' : 'text-light-text-secondary hover:text-light-text dark:text-dark-text-secondary dark:hover:text-dark-text'}`}
                        >
                            {tab.icon} {tab.name}
                        </button>
                    ))}
                </div>
                <div>
                    {renderTool()}
                </div>
            </main>
        </div>
    );
};

export default ToolsPage;
