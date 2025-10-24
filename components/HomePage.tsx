
import React, { useState } from 'react';
// FIX: Import UserIcon, PaperclipIcon, and MoonIcon from constants to fix reference errors.
import { ThinkChatLogo, BrainCircuitIcon, ImageIcon, GlobeIcon, UserIcon, PaperclipIcon, MoonIcon } from '../constants';
import { useAppContext } from '../App';

const Header = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { login } = useAppContext();

  return (
    <header className="absolute top-0 left-0 right-0 z-10 p-4 bg-transparent">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <ThinkChatLogo />
          <h1 className="text-xl font-bold text-light-text dark:text-dark-text">ThinkChat</h1>
        </div>
        <div className="relative">
          <button 
            onClick={() => setIsLoginOpen(!isLoginOpen)}
            className="px-4 py-2 bg-primary dark:bg-primary-dark text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Login
          </button>
          {isLoginOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-light-bg-secondary dark:bg-dark-bg-secondary rounded-md shadow-lg py-1">
              <a href="#" onClick={(e) => { e.preventDefault(); login(); }} className="block px-4 py-2 text-sm text-light-text dark:text-dark-text hover:bg-light-bg dark:hover:bg-dark-bg">Login</a>
              <a href="#" onClick={(e) => { e.preventDefault(); login(); }} className="block px-4 py-2 text-sm text-light-text dark:text-dark-text hover:bg-light-bg dark:hover:bg-dark-bg">Sign Up</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="w-full py-6 bg-light-bg-secondary dark:bg-dark-bg-secondary">
    <div className="container mx-auto text-center text-light-text-secondary dark:text-dark-text-secondary">
      <p>&copy; 2024 ThinkChat. All rights reserved.</p>
      <p className="mt-2">Support: <a href="mailto:helpthinkchat@gmail.com" className="hover:underline">helpthinkchat@gmail.com</a></p>
    </div>
  </footer>
);

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
  <div className="bg-light-bg-secondary dark:bg-dark-bg-secondary p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 dark:bg-primary-dark/20 mb-4">
      <div className="text-primary dark:text-primary-dark">{icon}</div>
    </div>
    <h3 className="text-xl font-semibold mb-2 text-light-text dark:text-dark-text">{title}</h3>
    <p className="text-light-text-secondary dark:text-dark-text-secondary">{description}</p>
  </div>
);

const HomePage: React.FC = () => {
    const exploreRef = React.useRef<HTMLDivElement>(null);
    const { login } = useAppContext();

    const scrollToFeatures = () => {
        exploreRef.current?.scrollIntoView({ behavior: 'smooth' });
    }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="relative h-screen flex items-center justify-center text-center bg-light-bg dark:bg-dark-bg px-4">
            <div className="absolute inset-0 bg-grid-light-border/50 dark:bg-grid-dark-border/30 [mask-image:linear-gradient(to_bottom,white_0%,transparent_100%)]"></div>
            <div className="relative z-10">
                <h1 className="text-4xl md:text-6xl font-extrabold text-light-text dark:text-dark-text mb-4">The All-in-One AI Platform</h1>
                <p className="text-lg md:text-xl text-light-text-secondary dark:text-dark-text-secondary max-w-3xl mx-auto mb-8">
                Chat, research, generate images, and work with documents easily with ThinkChat's professional conversational AI.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button onClick={login} className="px-8 py-3 bg-primary dark:bg-primary-dark text-white rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity">
                    Start Chatting
                </button>
                <button onClick={scrollToFeatures} className="px-8 py-3 bg-light-bg-secondary dark:bg-dark-bg-secondary text-light-text dark:text-dark-text rounded-lg font-semibold text-lg border border-light-border dark:border-dark-border hover:bg-light-border/50 dark:hover:bg-dark-border/50 transition-colors">
                    Explore Features
                </button>
                </div>
            </div>
        </section>
        
        <section ref={exploreRef} id="features" className="py-20 bg-light-bg-secondary dark:bg-dark-bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-light-text dark:text-dark-text">A Suite of Powerful AI Tools</h2>
              <p className="text-lg text-light-text-secondary dark:text-dark-text-secondary mt-2 max-w-2xl mx-auto">Everything you need to enhance your productivity and creativity, all in one place.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<BrainCircuitIcon className="w-6 h-6"/>}
                title="Deep Research Tool"
                description="Performs detailed topic exploration and summarizes results with high accuracy and depth."
              />
              <FeatureCard 
                icon={<ImageIcon className="w-6 h-6"/>}
                title="Image Generation Tool"
                description="Generate stunning AI images from simple text descriptions using the Nano Banana model."
              />
              <FeatureCard 
                icon={<GlobeIcon className="w-6 h-6"/>}
                title="Web Search Tool"
                description="Searches the web for real, verified data and provides trusted sources with exact reference links."
              />
               <FeatureCard 
                icon={<UserIcon className="w-6 h-6"/>}
                title="Real-time Conversation"
                description="Engage in natural, context-aware conversations with memory and understanding."
              />
               <FeatureCard 
                icon={<PaperclipIcon className="w-6 h-6"/>}
                title="Advanced File Handling"
                description="Upload and analyze documents. Get summaries, insights, and answers from your files."
              />
               <FeatureCard 
                icon={<MoonIcon className="w-6 h-6"/>}
                title="Customizable Interface"
                description="Switch between beautiful light and dark themes for your comfort and preference."
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;