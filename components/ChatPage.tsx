import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../App';
import { ChatSession, ChatMessage, GroundingSource } from '../types';
import { ThinkChatLogo, SunIcon, MoonIcon, PlusIcon, SearchIcon, MicIcon, PaperclipIcon, SendIcon, UserIcon, TrashIcon, EditIcon, XIcon, MenuIcon } from '../constants';
import * as geminiService from '../services/geminiService';
import { marked } from 'marked';

// --- Header Component ---
const Header: React.FC<{ onToggleSidebar: () => void }> = ({ onToggleSidebar }) => {
    const { theme, toggleTheme, setPage, logout } = useAppContext();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return (
        <header className="flex items-center justify-between p-4 bg-light-bg-secondary dark:bg-dark-bg-secondary border-b border-light-border dark:border-dark-border">
            <div className="flex items-center gap-4">
                <button onClick={onToggleSidebar} className="md:hidden text-light-text-secondary dark:text-dark-text-secondary">
                    <MenuIcon className="w-6 h-6" />
                </button>
                 <div className="flex items-center gap-2">
                    <ThinkChatLogo />
                    <h1 className="text-xl font-bold text-light-text dark:text-dark-text hidden sm:block">ThinkChat</h1>
                </div>
            </div>
            <div className="flex items-center gap-4">
                 <button onClick={() => setPage('tools')} className="text-sm font-medium text-light-text-secondary hover:text-light-text dark:text-dark-text-secondary dark:hover:text-dark-text transition-colors">
                    Tools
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


// --- Sidebar Component ---
const Sidebar: React.FC<{
    isSidebarOpen: boolean;
    onClose: () => void;
    sessions: ChatSession[];
    activeSessionId: string | null;
    onNewChat: () => void;
    onSelectSession: (id: string) => void;
    onDeleteSession: (id: string) => void;
    onRenameSession: (id: string, newTitle: string) => void;
}> = ({ isSidebarOpen, onClose, sessions, activeSessionId, onNewChat, onSelectSession, onDeleteSession, onRenameSession }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingTitle, setEditingTitle] = useState('');

    const filteredSessions = sessions.filter(session =>
        session.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleRename = (session: ChatSession) => {
        setEditingId(session.id);
        setEditingTitle(session.title);
    };

    const handleSaveRename = (id: string) => {
        if (editingTitle.trim()) {
            onRenameSession(id, editingTitle.trim());
        }
        setEditingId(null);
        setEditingTitle('');
    };

    return (
        <>
            <div className={`fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose}></div>
            <aside className={`absolute md:relative inset-y-0 left-0 z-40 w-72 bg-light-bg-secondary dark:bg-dark-bg-secondary border-r border-light-border dark:border-dark-border flex flex-col p-4 transform transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                <button onClick={onNewChat} className="flex items-center justify-between w-full p-3 rounded-lg bg-primary dark:bg-primary-dark text-white font-semibold hover:opacity-90 transition-opacity mb-4">
                    New Chat <PlusIcon className="w-5 h-5"/>
                </button>
                <div className="relative mb-4">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary"/>
                    <input
                        type="text"
                        placeholder="Search chats..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>
                <div className="flex-grow overflow-y-auto -mr-2 pr-2">
                    <h2 className="text-xs font-semibold uppercase text-light-text-secondary dark:text-dark-text-secondary mb-2">Previous Chats</h2>
                    <ul className="space-y-1">
                        {filteredSessions.map(session => (
                            <li key={session.id} className={`group flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${activeSessionId === session.id ? 'bg-primary/10 dark:bg-primary-dark/20' : 'hover:bg-light-bg dark:hover:bg-dark-bg'}`} >
                                {editingId === session.id ? (
                                    <input
                                        type="text"
                                        value={editingTitle}
                                        onChange={(e) => setEditingTitle(e.target.value)}
                                        onBlur={() => handleSaveRename(session.id)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSaveRename(session.id)}
                                        className="w-full bg-transparent focus:outline-none text-sm"
                                        autoFocus
                                    />
                                ) : (
                                    <span onClick={() => onSelectSession(session.id)} className="flex-grow truncate text-sm">{session.title}</span>
                                )}
                                <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleRename(session)} className="p-1 hover:text-primary"><EditIcon className="w-4 h-4" /></button>
                                    <button onClick={() => onDeleteSession(session.id)} className="p-1 hover:text-red-500"><TrashIcon className="w-4 h-4" /></button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>
        </>
    );
};

// --- Chat View Component ---
const ChatView: React.FC<{
    session: ChatSession | null;
    onNewMessage: (message: string, file?: File) => Promise<void>;
}> = ({ session, onNewMessage }) => {
    const [inputValue, setInputValue] = useState('');
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [session?.messages]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            setUploadedFile(event.target.files[0]);
        }
    };

    const handleSendMessage = async () => {
        if (isLoading || (!inputValue.trim() && !uploadedFile)) return;
        setIsLoading(true);
        await onNewMessage(inputValue, uploadedFile ?? undefined);
        setInputValue('');
        setUploadedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        setIsLoading(false);
    };

    const MessageSources: React.FC<{ sources: GroundingSource[] }> = ({ sources }) => (
        <div className="mt-2 text-xs">
            <h4 className="font-semibold mb-1">Sources:</h4>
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
    );
    
    const renderMessageContent = (message: ChatMessage) => {
        const htmlContent = marked.parse(message.text);
        return (
            <div>
              {message.image && <img src={message.image} alt="Uploaded content" className="rounded-lg max-w-xs mb-2" />}
              {message.file && !message.image && <div className="text-sm bg-light-bg dark:bg-dark-bg p-2 rounded-md mb-2">File: {message.file.name}</div>}
              <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: htmlContent as string }} />
              {message.sources && message.sources.length > 0 && <MessageSources sources={message.sources} />}
            </div>
        );
    };

    return (
        <div className="flex-grow flex flex-col h-full">
            <div className="flex-grow overflow-y-auto p-4 md:p-6 space-y-6">
                {session && session.messages.length > 0 ? (
                    session.messages.map((message) => (
                        <div key={message.id} className={`flex gap-4 items-start ${message.role === 'user' ? 'justify-end' : ''}`}>
                            {message.role === 'model' && <div className="w-8 h-8 rounded-full bg-light-border dark:bg-dark-border flex-shrink-0 flex items-center justify-center"><ThinkChatLogo/></div>}
                            <div className={`max-w-xl p-3 rounded-lg ${message.role === 'user' ? 'bg-primary dark:bg-primary-dark text-white' : 'bg-light-bg-secondary dark:bg-dark-bg-secondary'}`}>
                                {renderMessageContent(message)}
                            </div>
                             {message.role === 'user' && <div className="w-8 h-8 rounded-full bg-primary/20 dark:bg-primary-dark/30 flex-shrink-0 flex items-center justify-center"><UserIcon className="w-5 h-5 text-primary dark:text-primary-dark"/></div>}
                        </div>
                    ))
                ) : (
                     <div className="flex flex-col items-center justify-center h-full text-center text-light-text-secondary dark:text-dark-text-secondary">
                        <ThinkChatLogo />
                        <h2 className="mt-4 text-2xl font-semibold text-light-text dark:text-dark-text">How can I help you today?</h2>
                    </div>
                )}
                 {isLoading && session?.messages.slice(-1)[0]?.role === 'user' && (
                    <div className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-full bg-light-border dark:bg-dark-border flex-shrink-0 flex items-center justify-center"><ThinkChatLogo/></div>
                        <div className="max-w-xl p-3 rounded-lg bg-light-bg-secondary dark:bg-dark-bg-secondary">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:0.4s]"></div>
                            </div>
                        </div>
                    </div>
                 )}
                <div ref={chatEndRef} />
            </div>
            <div className="p-4 md:p-6 border-t border-light-border dark:border-dark-border">
                <div className="max-w-3xl mx-auto bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-xl p-2 flex items-center gap-2 border border-light-border dark:border-dark-border focus-within:ring-2 focus-within:ring-primary">
                    <button className="p-2 text-light-text-secondary hover:text-primary transition-colors"><MicIcon className="w-5 h-5" /></button>
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*,.pdf,.docx,.xlsx,.csv" />
                    <button onClick={() => fileInputRef.current?.click()} className="p-2 text-light-text-secondary hover:text-primary transition-colors"><PaperclipIcon className="w-5 h-5" /></button>
                    <div className="flex-grow flex flex-col">
                        {uploadedFile && (
                            <div className="flex items-center gap-2 text-xs bg-light-bg dark:bg-dark-bg p-1 rounded-md">
                                <span className="truncate max-w-xs">{uploadedFile.name}</span>
                                <button onClick={() => { setUploadedFile(null); if(fileInputRef.current) fileInputRef.current.value = ''; }}><XIcon className="w-3 h-3"/></button>
                            </div>
                        )}
                        <textarea
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => {if (e.key === 'Enter' && !e.shiftKey) {e.preventDefault(); handleSendMessage();}}}
                            placeholder="Type your message..."
                            rows={1}
                            className="w-full bg-transparent resize-none focus:outline-none p-2"
                        />
                    </div>
                    <button onClick={handleSendMessage} disabled={isLoading || (!inputValue.trim() && !uploadedFile)} className="p-3 bg-primary rounded-lg text-white disabled:opacity-50 hover:opacity-90 transition-opacity">
                        <SendIcon className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- Main Chat Page Component ---
const ChatPage: React.FC = () => {
    const [sessions, setSessions] = useState<ChatSession[]>([]);
    const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Load sessions from localStorage on mount
    useEffect(() => {
        const storedSessions = localStorage.getItem('chatSessions');
        if (storedSessions) {
            setSessions(JSON.parse(storedSessions));
        } else {
            // Create a default session if none exist
            handleNewChat();
        }
    }, []);

    // Save sessions to localStorage whenever they change
    useEffect(() => {
        if(sessions.length > 0) {
            localStorage.setItem('chatSessions', JSON.stringify(sessions));
        }
    }, [sessions]);
    
    // Select the first session on initial load and initialize chat
    useEffect(() => {
        if (sessions.length > 0 && !activeSessionId) {
            const firstSession = sessions[0];
            setActiveSessionId(firstSession.id);
            geminiService.startChat(firstSession.messages);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sessions]);


    const handleNewChat = () => {
        geminiService.startChat();
        const newSession: ChatSession = {
            id: Date.now().toString(),
            title: 'New Chat',
            messages: [],
        };
        setSessions(prev => [newSession, ...prev]);
        setActiveSessionId(newSession.id);
    };

    const handleSelectSession = (id: string) => {
        const session = sessions.find(s => s.id === id);
        geminiService.startChat(session?.messages || []); 
        setActiveSessionId(id);
        setIsSidebarOpen(false);
    };
    
    const handleDeleteSession = (id: string) => {
        const remainingSessions = sessions.filter(s => s.id !== id);
        setSessions(remainingSessions);
        if (activeSessionId === id) {
            if (remainingSessions.length > 0) {
                handleSelectSession(remainingSessions[0].id);
            } else {
                handleNewChat();
            }
        }
    };
    
    const handleRenameSession = (id: string, newTitle: string) => {
        setSessions(prev => prev.map(s => s.id === id ? { ...s, title: newTitle } : s));
    };

    const handleNewMessage = async (messageText: string, file?: File) => {
        if (!activeSessionId) {
            console.error("No active session to send message to.");
            return;
        }

        const currentSession = sessions.find(s => s.id === activeSessionId);
        const isNewChat = currentSession?.title === 'New Chat' && currentSession?.messages.length === 0;

        const userMessage: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            text: messageText,
        };

        if (file) {
             userMessage.file = { name: file.name, type: file.type };
             if (file.type.startsWith('image/')) {
                 userMessage.image = await new Promise((resolve, reject) => {
                     const reader = new FileReader();
                     reader.onloadend = () => resolve(reader.result as string);
                     reader.onerror = reject;
                     reader.readAsDataURL(file);
                 });
             }
        }
        
        const history = currentSession ? currentSession.messages : [];

        setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, messages: [...s.messages, userMessage] } : s));

        const modelMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'model',
            text: '',
            sources: [],
        };

        setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, messages: [...s.messages, modelMessage] } : s));
        
        try {
            const stream = geminiService.sendMessageStream(history, messageText, file);
            for await (const chunk of stream) {
                if(typeof chunk === 'string') {
                    setSessions(prev => prev.map(s => {
                        if (s.id === activeSessionId) {
                            const lastMsgIndex = s.messages.length - 1;
                            if (s.messages[lastMsgIndex] && s.messages[lastMsgIndex].role === 'model') {
                                s.messages[lastMsgIndex].text += chunk;
                            }
                            return { ...s };
                        }
                        return s;
                    }));
                } else if(typeof chunk === 'object' && chunk.sources) {
                     setSessions(prev => prev.map(s => {
                        if (s.id === activeSessionId) {
                            const lastMsgIndex = s.messages.length - 1;
                            if (s.messages[lastMsgIndex] && s.messages[lastMsgIndex].role === 'model') {
                                const existingSources = s.messages[lastMsgIndex].sources || [];
                                const newSources = chunk.sources.filter(ns => !existingSources.some(es => es.uri === ns.uri));
                                s.messages[lastMsgIndex].sources = [...existingSources, ...newSources];
                            }
                            return { ...s };
                        }
                        return s;
                    }));
                }
            }
        } catch (error) {
            console.error(error);
             setSessions(prev => prev.map(s => {
                if (s.id === activeSessionId) {
                    const lastMsgIndex = s.messages.length - 1;
                    if (s.messages[lastMsgIndex] && s.messages[lastMsgIndex].role === 'model') {
                       s.messages[lastMsgIndex].text = "Sorry, I encountered an error. Please try again.";
                    }
                    return { ...s };
                }
                return s;
            }));
        }

        // Auto-generate title for new chats
        if (isNewChat && messageText.trim()) {
            const title = await geminiService.generateTitle(messageText);
            handleRenameSession(activeSessionId, title);
        }
    };
    
    const activeSession = sessions.find(s => s.id === activeSessionId);

    return (
        <div className="flex h-screen w-full flex-col">
            <Header onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
            <div className="flex flex-grow overflow-hidden">
                <Sidebar
                    isSidebarOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    sessions={sessions}
                    activeSessionId={activeSessionId}
                    onNewChat={handleNewChat}
                    onSelectSession={handleSelectSession}
                    onDeleteSession={handleDeleteSession}
                    onRenameSession={handleRenameSession}
                />
                <main className="flex-grow h-full flex flex-col bg-light-bg dark:bg-dark-bg">
                   <ChatView session={activeSession ?? null} onNewMessage={handleNewMessage} />
                </main>
            </div>
        </div>
    );
};

export default ChatPage;