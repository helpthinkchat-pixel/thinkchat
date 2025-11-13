import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '../App';
import { ChatSession, ChatMessage, GroundingSource } from '../types';
import { AVATARS, getAvatarById, getDefaultAvatar } from '../avatars';
import { 
  ThinkChatLogo, 
  SunIcon, 
  MoonIcon, 
  PlusIcon, 
  SearchIcon, 
  MicIcon, 
  PaperclipIcon, 
  SendIcon, 
  UserIcon, 
  TrashIcon, 
  EditIcon, 
  XIcon, 
  MenuIcon,
  BrainCircuitIcon,
  ImageIcon,
  FileTextIcon
} from '../constants';
import * as geminiService from '../services/geminiService';
import { marked } from 'marked';

// --- Header Component ---
const Header: React.FC<{ 
  onToggleSidebar: () => void;
  onToggleAvatarSidebar: () => void;
  superThinking: boolean;
  onToggleSuperThinking: () => void;
}> = ({ onToggleSidebar, onToggleAvatarSidebar, superThinking, onToggleSuperThinking }) => {
    const { theme, toggleTheme, setPage, logout } = useAppContext();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return (
        <header className="flex items-center justify-between p-4 glass-effect border-b border-dark-border">
            <div className="flex items-center gap-4">
                <button onClick={onToggleSidebar} className="md:hidden text-dark-text-secondary hover:text-dark-text transition-colors">
                    <MenuIcon className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <div className="absolute inset-0 bg-neon-blue blur-lg opacity-50 animate-glow-pulse"></div>
                        <ThinkChatLogo />
                    </div>
                    <h1 className="text-xl font-bold gradient-text hidden sm:block">ThinkChat</h1>
                </div>
            </div>
            
            <div className="flex items-center gap-3">
                <button 
                    onClick={onToggleAvatarSidebar}
                    className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-lg glass-effect hover:bg-dark-border/30 transition-colors text-sm"
                >
                    <UserIcon className="w-4 h-4" />
                    <span className="hidden xl:inline">Avatars</span>
                </button>
                
                <button 
                    onClick={onToggleSuperThinking}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 text-sm ${
                        superThinking 
                            ? 'bg-gradient-to-r from-neon-green to-neon-blue text-white shadow-lg shadow-neon-blue/30' 
                            : 'glass-effect hover:bg-dark-border/30'
                    }`}
                >
                    <BrainCircuitIcon className="w-4 h-4" />
                    <span className="hidden xl:inline">Super Think</span>
                </button>

                <button onClick={() => setPage('tools')} className="p-2 rounded-lg glass-effect hover:bg-dark-border/30 transition-colors">
                    <ImageIcon className="w-5 h-5 text-dark-text-secondary" />
                </button>
                
                <button onClick={toggleTheme} className="p-2 rounded-lg glass-effect hover:bg-dark-border/30 transition-colors">
                    {theme === 'light' ? <MoonIcon className="w-5 h-5 text-dark-text-secondary"/> : <SunIcon className="w-5 h-5 text-dark-text-secondary"/>}
                </button>
                
                <div className="relative">
                    <button 
                        onClick={() => setIsProfileOpen(!isProfileOpen)} 
                        className="w-9 h-9 rounded-full bg-gradient-to-br from-neon-blue to-neon-violet flex items-center justify-center hover:scale-110 transition-transform"
                    >
                        <UserIcon className="w-5 h-5 text-white"/>
                    </button>
                    {isProfileOpen && (
                        <div className="absolute right-0 mt-2 w-48 glass-effect rounded-xl shadow-2xl py-2 z-20 border border-dark-border">
                            <a href="#" className="block px-4 py-2 text-sm text-dark-text hover:bg-dark-border/30 transition-colors">Profile</a>
                            <a href="#" className="block px-4 py-2 text-sm text-dark-text hover:bg-dark-border/30 transition-colors">Settings</a>
                            <a href="#" onClick={(e) => { e.preventDefault(); logout(); }} className="block px-4 py-2 text-sm text-dark-text hover:bg-dark-border/30 transition-colors">Logout</a>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

// --- Avatar Sidebar Component ---
const AvatarSidebar: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    selectedAvatarId: string;
    onSelectAvatar: (id: string) => void;
}> = ({ isOpen, onClose, selectedAvatarId, onSelectAvatar }) => {
    return (
        <>
            <div 
                className={`fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
                onClick={onClose}
            ></div>
            <aside className={`fixed lg:relative right-0 top-0 bottom-0 z-40 w-80 glass-effect border-l border-dark-border flex flex-col p-4 transform transition-transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} lg:translate-x-0`}>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold gradient-text">Expert Avatars</h2>
                    <button onClick={onClose} className="lg:hidden text-dark-text-secondary hover:text-dark-text">
                        <XIcon className="w-5 h-5" />
                    </button>
                </div>
                
                <div className="flex-grow overflow-y-auto space-y-3 -mr-2 pr-2">
                    {AVATARS.map((avatar) => (
                        <button
                            key={avatar.id}
                            onClick={() => {
                                onSelectAvatar(avatar.id);
                                onClose();
                            }}
                            className={`w-full p-4 rounded-xl transition-all duration-300 text-left ${
                                selectedAvatarId === avatar.id
                                    ? 'glass-effect border-2 scale-105'
                                    : 'glass-effect border border-dark-border hover:border-dark-border/50'
                            }`}
                            style={{
                                borderColor: selectedAvatarId === avatar.id ? avatar.color : undefined,
                                boxShadow: selectedAvatarId === avatar.id ? `0 0 20px ${avatar.color}40` : undefined,
                            }}
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <div 
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0"
                                    style={{
                                        background: `linear-gradient(135deg, ${avatar.color}, ${avatar.color}dd)`,
                                        boxShadow: selectedAvatarId === avatar.id ? `0 0 20px ${avatar.color}60` : `0 0 10px ${avatar.color}30`,
                                    }}
                                >
                                    {avatar.name.charAt(0)}
                                </div>
                                <div className="flex-grow min-w-0">
                                    <h3 className="font-semibold text-dark-text truncate">{avatar.name}</h3>
                                    <p className="text-xs truncate" style={{ color: avatar.color }}>{avatar.title}</p>
                                </div>
                            </div>
                            <p className="text-xs text-dark-text-secondary line-clamp-2">{avatar.description}</p>
                        </button>
                    ))}
                </div>
            </aside>
        </>
    );
};

// --- Chat History Sidebar Component ---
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
            <aside className={`fixed md:relative left-0 top-0 bottom-0 z-40 w-72 glass-effect border-r border-dark-border flex flex-col p-4 transform transition-transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                <button 
                    onClick={onNewChat} 
                    className="flex items-center justify-between w-full p-3 rounded-xl font-semibold text-white mb-4 transition-all duration-300 hover:scale-105 glow-border"
                    style={{
                        background: 'linear-gradient(135deg, #10b981, #3b82f6)',
                    }}
                >
                    New Chat <PlusIcon className="w-5 h-5"/>
                </button>
                
                <div className="relative mb-4">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-text-secondary"/>
                    <input
                        type="text"
                        placeholder="Search chats..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg glass-effect border border-dark-border focus:outline-none focus:ring-2 focus:ring-neon-blue text-dark-text placeholder-dark-text-secondary"
                    />
                </div>
                
                <div className="flex-grow overflow-y-auto -mr-2 pr-2">
                    <h2 className="text-xs font-semibold uppercase text-dark-text-secondary mb-2">Previous Chats</h2>
                    <ul className="space-y-1">
                        {filteredSessions.map(session => (
                            <li 
                                key={session.id} 
                                className={`group flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all duration-200 ${
                                    activeSessionId === session.id 
                                        ? 'glass-effect border border-neon-blue/50 shadow-lg shadow-neon-blue/20' 
                                        : 'hover:bg-dark-border/30'
                                }`}
                            >
                                {editingId === session.id ? (
                                    <input
                                        type="text"
                                        value={editingTitle}
                                        onChange={(e) => setEditingTitle(e.target.value)}
                                        onBlur={() => handleSaveRename(session.id)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSaveRename(session.id)}
                                        className="w-full bg-transparent focus:outline-none text-sm text-dark-text"
                                        autoFocus
                                    />
                                ) : (
                                    <span onClick={() => onSelectSession(session.id)} className="flex-grow truncate text-sm text-dark-text">{session.title}</span>
                                )}
                                <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => handleRename(session)} className="p-1 hover:text-neon-blue transition-colors"><EditIcon className="w-4 h-4" /></button>
                                    <button onClick={() => onDeleteSession(session.id)} className="p-1 hover:text-red-500 transition-colors"><TrashIcon className="w-4 h-4" /></button>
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
    selectedAvatarId: string;
    superThinking: boolean;
}> = ({ session, onNewMessage, selectedAvatarId, superThinking }) => {
    const [inputValue, setInputValue] = useState('');
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showThinking, setShowThinking] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const chatEndRef = useRef<HTMLDivElement>(null);

    const selectedAvatar = getAvatarById(selectedAvatarId) || getDefaultAvatar();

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
        
        // Show thinking animation if Super Thinking is enabled
        if (superThinking) {
            setShowThinking(true);
            await new Promise(resolve => setTimeout(resolve, 1500));
            setShowThinking(false);
        }
        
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
            <h4 className="font-semibold mb-1 text-dark-text-secondary">Sources:</h4>
            <ul className="flex flex-wrap gap-2">
                {sources.map((source, index) => (
                    <li key={index}>
                        <a 
                            href={source.uri} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-neon-blue hover:underline glass-effect px-2 py-1 rounded-md text-xs border border-neon-blue/30 hover:border-neon-blue/60 transition-colors"
                        >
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
              {message.image && <img src={message.image} alt="Uploaded content" className="rounded-lg max-w-xs mb-2 border border-dark-border" />}
              {message.file && !message.image && (
                <div className="text-sm glass-effect p-3 rounded-lg mb-2 border border-dark-border flex items-center gap-2">
                    <FileTextIcon className="w-4 h-4 text-neon-blue" />
                    <span>File: {message.file.name}</span>
                </div>
              )}
              <div className="prose prose-sm prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: htmlContent as string }} />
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
                            {message.role === 'model' && (
                                <div 
                                    className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-lg font-bold"
                                    style={{
                                        background: `linear-gradient(135deg, ${selectedAvatar.color}, ${selectedAvatar.color}dd)`,
                                        boxShadow: `0 0 20px ${selectedAvatar.color}40`,
                                    }}
                                >
                                    {selectedAvatar.name.charAt(0)}
                                </div>
                            )}
                            <div className={`max-w-xl md:max-w-2xl p-4 rounded-2xl transition-all duration-300 ${
                                message.role === 'user' 
                                    ? 'bg-gradient-to-br from-neon-emerald to-neon-cyan text-white rounded-tr-sm shadow-lg shadow-neon-cyan/20' 
                                    : 'glass-effect border border-dark-border rounded-tl-sm'
                            }`}>
                                {renderMessageContent(message)}
                            </div>
                            {message.role === 'user' && (
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue to-neon-violet flex-shrink-0 flex items-center justify-center shadow-lg shadow-neon-blue/30">
                                    <UserIcon className="w-5 h-5 text-white"/>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <div 
                            className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold mb-6 animate-float"
                            style={{
                                background: `linear-gradient(135deg, ${selectedAvatar.color}, ${selectedAvatar.color}dd)`,
                                boxShadow: `0 0 40px ${selectedAvatar.color}60`,
                            }}
                        >
                            {selectedAvatar.name.charAt(0)}
                        </div>
                        <h2 className="text-2xl font-semibold text-dark-text mb-2">Hello, I'm {selectedAvatar.name}</h2>
                        <p className="text-dark-text-secondary max-w-md">{selectedAvatar.description}</p>
                        <p className="text-sm text-dark-text-secondary mt-4">What shall we explore today?</p>
                    </div>
                )}
                
                {showThinking && (
                    <div className="flex gap-4 items-start">
                        <div 
                            className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-lg font-bold animate-glow-pulse"
                            style={{
                                background: `linear-gradient(135deg, ${selectedAvatar.color}, ${selectedAvatar.color}dd)`,
                                boxShadow: `0 0 20px ${selectedAvatar.color}40`,
                            }}
                        >
                            {selectedAvatar.name.charAt(0)}
                        </div>
                        <div className="glass-effect border border-neon-blue/50 p-4 rounded-2xl rounded-tl-sm">
                            <div className="flex items-center gap-3">
                                <BrainCircuitIcon className="w-5 h-5 text-neon-blue animate-glow-pulse" />
                                <span className="text-dark-text-secondary">Thinking deeply...</span>
                            </div>
                        </div>
                    </div>
                )}
                
                {isLoading && !showThinking && session?.messages.slice(-1)[0]?.role === 'user' && (
                    <div className="flex gap-4 items-start">
                        <div 
                            className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-lg font-bold"
                            style={{
                                background: `linear-gradient(135deg, ${selectedAvatar.color}, ${selectedAvatar.color}dd)`,
                                boxShadow: `0 0 20px ${selectedAvatar.color}40`,
                            }}
                        >
                            {selectedAvatar.name.charAt(0)}
                        </div>
                        <div className="glass-effect border border-dark-border p-4 rounded-2xl rounded-tl-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                <div className="w-2 h-2 bg-neon-blue rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>
            
            <div className="p-4 md:p-6 border-t border-dark-border glass-effect">
                <div className="max-w-4xl mx-auto glass-effect rounded-2xl p-3 flex items-end gap-3 border border-dark-border focus-within:ring-2 focus-within:ring-neon-blue transition-all duration-300">
                    <button className="p-2 text-dark-text-secondary hover:text-neon-blue transition-colors rounded-lg hover:bg-dark-border/30">
                        <MicIcon className="w-5 h-5" />
                    </button>
                    
                    <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*,.pdf,.docx,.xlsx,.csv" />
                    <button 
                        onClick={() => fileInputRef.current?.click()} 
                        className="p-2 text-dark-text-secondary hover:text-neon-blue transition-colors rounded-lg hover:bg-dark-border/30"
                    >
                        <PaperclipIcon className="w-5 h-5" />
                    </button>
                    
                    <div className="flex-grow flex flex-col">
                        {uploadedFile && (
                            <div className="flex items-center gap-2 text-xs glass-effect p-2 rounded-lg mb-2 border border-dark-border">
                                <FileTextIcon className="w-4 h-4 text-neon-blue" />
                                <span className="truncate max-w-xs text-dark-text">{uploadedFile.name}</span>
                                <button 
                                    onClick={() => { 
                                        setUploadedFile(null); 
                                        if(fileInputRef.current) fileInputRef.current.value = ''; 
                                    }}
                                    className="ml-auto hover:text-red-500 transition-colors"
                                >
                                    <XIcon className="w-4 h-4"/>
                                </button>
                            </div>
                        )}
                        <textarea
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => {if (e.key === 'Enter' && !e.shiftKey) {e.preventDefault(); handleSendMessage();}}}
                            placeholder="Type your message..."
                            rows={1}
                            className="w-full bg-transparent resize-none focus:outline-none p-2 text-dark-text placeholder-dark-text-secondary"
                        />
                    </div>
                    
                    <button 
                        onClick={handleSendMessage} 
                        disabled={isLoading || (!inputValue.trim() && !uploadedFile)} 
                        className="p-3 rounded-xl text-white disabled:opacity-50 transition-all duration-300 hover:scale-110 disabled:hover:scale-100"
                        style={{
                            background: isLoading || (!inputValue.trim() && !uploadedFile) 
                                ? '#404040' 
                                : 'linear-gradient(135deg, #10b981, #3b82f6)',
                            boxShadow: isLoading || (!inputValue.trim() && !uploadedFile) 
                                ? 'none' 
                                : '0 0 20px rgba(59, 130, 246, 0.5)',
                        }}
                    >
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
    const [isAvatarSidebarOpen, setIsAvatarSidebarOpen] = useState(false);
    const [selectedAvatarId, setSelectedAvatarId] = useState(getDefaultAvatar().id);
    const [superThinking, setSuperThinking] = useState(false);

    // Load sessions from localStorage on mount
    useEffect(() => {
        const storedSessions = localStorage.getItem('chatSessions');
        if (storedSessions) {
            setSessions(JSON.parse(storedSessions));
        } else {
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
    }, [sessions, activeSessionId]);

    const handleNewChat = () => {
        geminiService.startChat();
        const newSession: ChatSession = {
            id: Date.now().toString(),
            title: 'New Chat',
            messages: [],
            avatarId: selectedAvatarId,
        };
        setSessions(prev => [newSession, ...prev]);
        setActiveSessionId(newSession.id);
    };

    const handleSelectSession = (id: string) => {
        const session = sessions.find(s => s.id === id);
        geminiService.startChat(session?.messages || []); 
        setActiveSessionId(id);
        if (session?.avatarId) {
            setSelectedAvatarId(session.avatarId);
        }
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

    const handleSelectAvatar = (avatarId: string) => {
        setSelectedAvatarId(avatarId);
        if (activeSessionId) {
            setSessions(prev => prev.map(s => s.id === activeSessionId ? { ...s, avatarId } : s));
        }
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
        <div className="flex h-screen w-full flex-col bg-dark-bg">
            <Header 
                onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
                onToggleAvatarSidebar={() => setIsAvatarSidebarOpen(!isAvatarSidebarOpen)}
                superThinking={superThinking}
                onToggleSuperThinking={() => setSuperThinking(!superThinking)}
            />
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
                <main className="flex-grow h-full flex flex-col bg-dark-bg relative">
                   <ChatView 
                        session={activeSession ?? null} 
                        onNewMessage={handleNewMessage}
                        selectedAvatarId={selectedAvatarId}
                        superThinking={superThinking}
                    />
                </main>
                <AvatarSidebar
                    isOpen={isAvatarSidebarOpen}
                    onClose={() => setIsAvatarSidebarOpen(false)}
                    selectedAvatarId={selectedAvatarId}
                    onSelectAvatar={handleSelectAvatar}
                />
            </div>
        </div>
    );
};

export default ChatPage;
