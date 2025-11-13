import React, { useState, useEffect } from 'react';
import { useAppContext } from '../App';
import { AVATARS } from '../avatars';
import { 
  ThinkChatLogo, 
  BrainCircuitIcon, 
  ImageIcon, 
  FileTextIcon,
  SparklesIcon,
  CheckIcon,
  ChevronDownIcon,
  LinkedInIcon,
  TwitterIcon,
  InstagramIcon,
  GithubIcon
} from '../constants';

// Navigation Component
const Navigation: React.FC = () => {
  const { login } = useAppContext();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-effect shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="relative">
              <div className="absolute inset-0 bg-neon-blue blur-xl opacity-50 animate-glow-pulse"></div>
              <ThinkChatLogo />
            </div>
            <span className="text-2xl font-bold gradient-text">ThinkChat</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('hero')} className="text-dark-text-secondary hover:text-dark-text transition-colors">Home</button>
            <button onClick={() => scrollToSection('features')} className="text-dark-text-secondary hover:text-dark-text transition-colors">Features</button>
            <button onClick={() => scrollToSection('avatars')} className="text-dark-text-secondary hover:text-dark-text transition-colors">Avatars</button>
            <button onClick={() => scrollToSection('pricing')} className="text-dark-text-secondary hover:text-dark-text transition-colors">Pricing</button>
            <button onClick={() => scrollToSection('faq')} className="text-dark-text-secondary hover:text-dark-text transition-colors">FAQ</button>
            <button onClick={login} className="text-dark-text-secondary hover:text-dark-text transition-colors">Login</button>
          </div>

          <button 
            onClick={login}
            className="relative px-6 py-2.5 rounded-full font-semibold text-white overflow-hidden group"
            style={{
              background: 'linear-gradient(135deg, #10b981, #3b82f6, #8b5cf6)',
              backgroundSize: '200% 200%',
            }}
          >
            <span className="relative z-10">Launch ThinkChat</span>
            <div className="absolute inset-0 bg-gradient-to-r from-neon-green via-neon-blue to-neon-violet opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
          </button>
        </div>
      </div>
    </nav>
  );
};

// Hero Section
const HeroSection: React.FC = () => {
  const { login } = useAppContext();
  const [typingText, setTypingText] = useState('');
  const fullText = 'I can help you with research, creative writing, problem-solving, and much more. What would you like to explore today?';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypingText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-dark-bg-secondary to-dark-bg">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-violet rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-neon-green rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Meet <span className="gradient-text">ThinkChat</span> — The AI That Thinks With You
            </h1>
            <p className="text-xl md:text-2xl text-dark-text-secondary mb-8 leading-relaxed">
              Experience deeper conversations, smarter insights, and expert avatars — all in one chat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={login}
                className="relative px-8 py-4 rounded-full font-bold text-lg text-white overflow-hidden group glow-border"
                style={{
                  background: 'linear-gradient(135deg, #10b981, #3b82f6)',
                }}
              >
                <span className="relative z-10 flex items-center gap-2 justify-center">
                  <SparklesIcon className="w-5 h-5" />
                  Start Chatting Now
                </span>
              </button>
              <button 
                onClick={() => scrollToSection('avatars')}
                className="px-8 py-4 rounded-full font-bold text-lg border-2 border-neon-blue text-neon-blue hover:bg-neon-blue/10 transition-all duration-300"
              >
                Explore Avatars
              </button>
            </div>
          </div>

          {/* Right Content - Chat Preview */}
          <div className="relative">
            <div className="glass-effect rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-dark-border">
                <ThinkChatLogo />
                <div>
                  <h3 className="font-semibold text-dark-text">ThinkCore</h3>
                  <p className="text-sm text-dark-text-secondary">Online</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="bg-gradient-to-r from-neon-emerald to-neon-cyan px-4 py-3 rounded-2xl rounded-tr-sm max-w-xs">
                    <p className="text-white text-sm">Hello! What can you help me with?</p>
                  </div>
                </div>
                
                <div className="flex justify-start">
                  <div className="glass-effect px-4 py-3 rounded-2xl rounded-tl-sm max-w-md border border-neon-blue/30">
                    <p className="text-dark-text text-sm">
                      {typingText}
                      <span className="inline-block w-0.5 h-4 bg-neon-blue ml-1 animate-typing"></span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Super Thinking Section
const SuperThinkingSection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg-secondary to-dark-bg"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Neural Network Animation */}
          <div className="relative h-96 flex items-center justify-center">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              {/* Nodes */}
              <circle cx="200" cy="50" r="20" fill="#10b981" className="animate-glow-pulse" />
              <circle cx="100" cy="150" r="20" fill="#3b82f6" className="animate-glow-pulse" style={{ animationDelay: '0.3s' }} />
              <circle cx="300" cy="150" r="20" fill="#8b5cf6" className="animate-glow-pulse" style={{ animationDelay: '0.6s' }} />
              <circle cx="150" cy="250" r="20" fill="#06b6d4" className="animate-glow-pulse" style={{ animationDelay: '0.9s' }} />
              <circle cx="250" cy="250" r="20" fill="#f59e0b" className="animate-glow-pulse" style={{ animationDelay: '1.2s' }} />
              <circle cx="200" cy="350" r="20" fill="#ef4444" className="animate-glow-pulse" style={{ animationDelay: '1.5s' }} />
              
              {/* Connections */}
              <line x1="200" y1="50" x2="100" y2="150" stroke="#10b981" strokeWidth="2" className="neural-line" opacity="0.6" />
              <line x1="200" y1="50" x2="300" y2="150" stroke="#3b82f6" strokeWidth="2" className="neural-line" opacity="0.6" style={{ animationDelay: '0.3s' }} />
              <line x1="100" y1="150" x2="150" y2="250" stroke="#8b5cf6" strokeWidth="2" className="neural-line" opacity="0.6" style={{ animationDelay: '0.6s' }} />
              <line x1="300" y1="150" x2="250" y2="250" stroke="#06b6d4" strokeWidth="2" className="neural-line" opacity="0.6" style={{ animationDelay: '0.9s' }} />
              <line x1="150" y1="250" x2="200" y2="350" stroke="#f59e0b" strokeWidth="2" className="neural-line" opacity="0.6" style={{ animationDelay: '1.2s' }} />
              <line x1="250" y1="250" x2="200" y2="350" stroke="#ef4444" strokeWidth="2" className="neural-line" opacity="0.6" style={{ animationDelay: '1.5s' }} />
            </svg>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Think <span className="gradient-text">Smarter</span>, Work Faster
            </h2>
            <p className="text-lg text-dark-text-secondary mb-6 leading-relaxed">
              ThinkChat's <span className="text-neon-blue font-semibold">Super Thinking</span> engine processes ideas step by step, 
              producing reasoning-based answers instead of robotic ones. Experience AI that truly understands context, 
              analyzes deeply, and provides insights that matter.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-neon-green/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <BrainCircuitIcon className="w-5 h-5 text-neon-green" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark-text mb-1">Deep Reasoning</h4>
                  <p className="text-dark-text-secondary">Analyzes problems from multiple angles before responding</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-neon-blue/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <SparklesIcon className="w-5 h-5 text-neon-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-dark-text mb-1">Context Awareness</h4>
                  <p className="text-dark-text-secondary">Remembers conversation history for coherent dialogue</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Expert Avatars Section
const ExpertAvatarsSection: React.FC = () => {
  const [hoveredAvatar, setHoveredAvatar] = useState<string | null>(null);

  return (
    <section id="avatars" className="py-24 relative">
      <div className="absolute inset-0 bg-dark-bg"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Build Your <span className="gradient-text">Expert Team</span>
          </h2>
          <p className="text-xl text-dark-text-secondary max-w-3xl mx-auto">
            Select different avatars with unique tones and expertise. Each avatar brings specialized knowledge 
            and a distinct personality to help you with specific tasks.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AVATARS.map((avatar) => (
            <div
              key={avatar.id}
              className="glass-effect rounded-2xl p-6 transition-all duration-300 cursor-pointer group"
              style={{
                borderColor: hoveredAvatar === avatar.id ? avatar.color : 'rgba(255, 255, 255, 0.1)',
                boxShadow: hoveredAvatar === avatar.id ? `0 0 30px ${avatar.color}40` : 'none',
              }}
              onMouseEnter={() => setHoveredAvatar(avatar.id)}
              onMouseLeave={() => setHoveredAvatar(null)}
            >
              <div className="flex flex-col items-center text-center">
                <div 
                  className="w-24 h-24 rounded-full mb-4 flex items-center justify-center text-4xl font-bold transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${avatar.color}, ${avatar.color}dd)`,
                    boxShadow: hoveredAvatar === avatar.id ? `0 0 40px ${avatar.color}80` : `0 0 20px ${avatar.color}40`,
                  }}
                >
                  {avatar.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-dark-text mb-1">{avatar.name}</h3>
                <p className="text-sm font-medium mb-3" style={{ color: avatar.color }}>{avatar.title}</p>
                <p className="text-dark-text-secondary text-sm mb-4">{avatar.description}</p>
                <div className="text-xs text-dark-text-secondary bg-dark-bg-tertiary px-3 py-1 rounded-full">
                  {avatar.expertise.split(',')[0]}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Tools Section
const ToolsSection: React.FC = () => {
  const tools = [
    {
      icon: <FileTextIcon className="w-8 h-8" />,
      title: 'Upload & Analyze Files',
      description: 'Support for PDF, DOC, and TXT formats. Get instant summaries and insights from your documents.',
      color: '#10b981',
    },
    {
      icon: <ImageIcon className="w-8 h-8" />,
      title: 'Generate Images',
      description: 'Create stunning visuals from text prompts. Bring your imagination to life with AI-powered image generation.',
      color: '#3b82f6',
    },
    {
      icon: <SparklesIcon className="w-8 h-8" />,
      title: 'Transcribe Audio',
      description: 'Convert speech to text with high accuracy. Perfect for meetings, interviews, and voice notes.',
      color: '#8b5cf6',
    },
  ];

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg to-dark-bg-secondary"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Your All-in-One <span className="gradient-text">AI Workspace</span>
          </h2>
          <p className="text-xl text-dark-text-secondary max-w-3xl mx-auto">
            Powerful tools designed to enhance your productivity and creativity
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-8 hover:scale-105 transition-all duration-300 group"
              style={{
                borderColor: 'rgba(255, 255, 255, 0.1)',
              }}
            >
              <div 
                className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{
                  background: `linear-gradient(135deg, ${tool.color}20, ${tool.color}40)`,
                  color: tool.color,
                }}
              >
                {tool.icon}
              </div>
              <h3 className="text-2xl font-bold text-dark-text mb-3">{tool.title}</h3>
              <p className="text-dark-text-secondary leading-relaxed">{tool.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection: React.FC = () => {
  const { login } = useAppContext();

  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started',
      features: [
        'Basic chat functionality',
        'Limited messages per day',
        'Standard response time',
        'Community support',
      ],
      cta: 'Start Free',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$9.99',
      description: 'Unlock the full power of AI',
      features: [
        'Unlimited Super Thinking',
        'All Expert Avatars',
        'File Upload & Analysis',
        'Image Generation',
        'Conversation Memory',
        'Voice Mode',
        'Priority support',
        'Early access to new features',
      ],
      cta: 'Upgrade to Pro',
      highlighted: true,
    },
  ];

  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0 bg-dark-bg-secondary"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            AI Power at <span className="gradient-text">Half the Cost</span>
          </h2>
          <p className="text-xl text-dark-text-secondary max-w-3xl mx-auto">
            Choose the plan that fits your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'glass-effect border-2 border-neon-blue shadow-2xl scale-105'
                  : 'glass-effect border border-dark-border'
              }`}
            >
              {plan.highlighted && (
                <div className="text-center mb-4">
                  <span className="inline-block px-4 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-neon-green to-neon-blue text-white">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-dark-text mb-2">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-5xl font-extrabold gradient-text">{plan.price}</span>
                  {plan.price !== '$0' && <span className="text-dark-text-secondary">/month</span>}
                </div>
                <p className="text-dark-text-secondary">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckIcon className="w-5 h-5 text-neon-green flex-shrink-0 mt-0.5" />
                    <span className="text-dark-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={login}
                className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-neon-green to-neon-blue text-white hover:shadow-lg hover:shadow-neon-blue/50'
                    : 'border-2 border-dark-border text-dark-text hover:bg-dark-border/50'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// FAQ Section
const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What makes ThinkChat unique?',
      answer: 'ThinkChat combines deep reasoning AI with expert avatars, giving you access to specialized knowledge and personalities. Our Super Thinking mode ensures thoughtful, context-aware responses rather than generic answers.',
    },
    {
      question: 'How do avatars work?',
      answer: 'Each avatar has a unique personality, expertise, and communication style. Simply select an avatar, and ThinkChat adapts its tone and knowledge base to match. Switch between avatars anytime during your conversation.',
    },
    {
      question: 'Can I upload documents or images?',
      answer: 'Yes! Pro users can upload PDF, DOC, TXT files for analysis and summarization. You can also generate images from text descriptions and transcribe audio files.',
    },
    {
      question: 'Is ThinkChat free to use?',
      answer: 'ThinkChat offers a free plan with basic chat functionality. Upgrade to Pro for unlimited access to Super Thinking, all avatars, file uploads, image generation, and more advanced features.',
    },
    {
      question: 'Does it save previous chats?',
      answer: 'Yes, ThinkChat automatically saves your conversation history. You can search, review, and continue previous chats anytime. Your data is stored securely and privately.',
    },
  ];

  return (
    <section id="faq" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg-secondary to-dark-bg"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-dark-text-secondary max-w-3xl mx-auto">
            Everything you need to know about ThinkChat
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-effect rounded-xl overflow-hidden transition-all duration-300"
              style={{
                borderColor: openIndex === index ? '#3b82f6' : 'rgba(255, 255, 255, 0.1)',
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-dark-border/20 transition-colors"
              >
                <span className="font-semibold text-dark-text text-lg">{faq.question}</span>
                <ChevronDownIcon
                  className={`w-5 h-5 text-neon-blue transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-dark-text-secondary leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer: React.FC = () => {
  return (
    <footer className="relative py-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-dark-bg-secondary via-dark-bg to-dark-bg-secondary"></div>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-neon-blue rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-neon-violet rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <ThinkChatLogo />
              <span className="text-2xl font-bold gradient-text">ThinkChat</span>
            </div>
            <p className="text-dark-text-secondary mb-4 max-w-md">
              Built for humans. Inspired by intelligence. Experience AI that truly thinks with you.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-neon-blue/20 transition-colors">
                <LinkedInIcon className="w-5 h-5 text-dark-text-secondary hover:text-neon-blue" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-neon-blue/20 transition-colors">
                <TwitterIcon className="w-5 h-5 text-dark-text-secondary hover:text-neon-blue" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-neon-blue/20 transition-colors">
                <InstagramIcon className="w-5 h-5 text-dark-text-secondary hover:text-neon-blue" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-neon-blue/20 transition-colors">
                <GithubIcon className="w-5 h-5 text-dark-text-secondary hover:text-neon-blue" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-dark-text mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-dark-text-secondary hover:text-neon-blue transition-colors">About</a></li>
              <li><a href="#" className="text-dark-text-secondary hover:text-neon-blue transition-colors">Contact</a></li>
              <li><a href="#" className="text-dark-text-secondary hover:text-neon-blue transition-colors">Feedback</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-dark-text mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-dark-text-secondary hover:text-neon-blue transition-colors">Privacy</a></li>
              <li><a href="#" className="text-dark-text-secondary hover:text-neon-blue transition-colors">Terms</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-border text-center">
          <p className="text-dark-text-secondary">
            © 2025 ThinkChat. Built for humans. Inspired by intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
};

// Main HomePage Component
const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-bg text-dark-text">
      <Navigation />
      <HeroSection />
      <SuperThinkingSection />
      <ExpertAvatarsSection />
      <ToolsSection />
      <PricingSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default HomePage;
