
import React, { useState, useEffect } from 'react';
import { 
  Rocket, 
  Code, 
  Video, 
  TrendingUp, 
  Briefcase, 
  MessageSquare, 
  ChevronRight, 
  Github, 
  Twitter, 
  Linkedin, 
  Search,
  CheckCircle2,
  Globe,
  ShoppingBag,
  Zap,
  X,
  Send,
  Sparkles,
  Layers,
  Monitor,
  Smartphone,
  ExternalLink,
  ArrowRight,
  ClipboardList,
  IndianRupee,
  User,
  Mail,
  FileText,
  Clock,
  ShieldCheck,
  Star,
  ZapIcon,
  Award,
  Phone,
  HelpCircle,
  Copy,
  Link as LinkIcon
} from 'lucide-react';
import { Service, Job, AIConcept, DemoProject } from './types';
import { getGeminiConsultation, generateAIConcept } from './services/geminiService';

const SERVICES: Service[] = [
  { id: '1', title: 'Full-Stack Web Dev', description: 'Custom React & Next.js applications tailored for your business needs.', icon: 'Code', category: 'Development', priceRange: '₹1.5L - ₹8L' },
  { id: '2', title: 'E-commerce (Shopify/Woo)', description: 'Turn visitors into customers with high-converting online stores.', icon: 'ShoppingBag', category: 'Development', priceRange: '₹80k - ₹4L' },
  { id: '3', title: 'Premium Video Editing', description: '4K Cinematic edits for YouTube, Ads, and Social Media branding.', icon: 'Video', category: 'Video', priceRange: '₹15k - ₹1.5L' },
  { id: '4', title: 'App Development', description: 'Native-feel iOS & Android apps built with React Native.', icon: 'Zap', category: 'Development', priceRange: '₹4L - ₹15L' },
  { id: '5', title: 'Social Media Growth', description: 'Management and organic growth strategy for Instagram, TikTok, and X.', icon: 'TrendingUp', category: 'Marketing', priceRange: '₹40k - ₹2L/mo' },
  { id: '6', title: 'Business Account Management', description: 'Handling your digital presence so you can focus on operations.', icon: 'Briefcase', category: 'Management', priceRange: '₹80k/mo' },
];

const JOBS: Job[] = [
  { id: 'j1', title: 'React Developer', company: 'DevEmpire Partners', location: 'Remote', type: 'Full-time', skills: ['React', 'TypeScript', 'Tailwind'], salary: '₹12L - ₹25L', postedAt: '2h ago' },
  { id: 'j2', title: 'Creative Video Editor', company: 'Growth Media', location: 'Remote', type: 'Contract', skills: ['Premiere Pro', 'After Effects'], salary: '₹3L - ₹5L/mo', postedAt: '5h ago' },
  { id: 'j3', title: 'Shopify Expert', company: 'Global Stores', location: 'Remote', type: 'Project', skills: ['Liquid', 'Shopify Plus'], salary: '₹2.5L/project', postedAt: '1d ago' },
];

const DEMO_STORES: DemoProject[] = [
  { id: 'd1', title: 'Luxe Wear', category: 'E-commerce', imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800', link: '#' },
  { id: 'd2', title: 'FitPro Gym', category: 'Web App', imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800', link: '#' },
  { id: 'd3', title: 'TechNova', category: 'SaaS', imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800', link: '#' },
];

const TESTIMONIALS = [
  { name: "Rahul Sharma", role: "CEO, TechFlow", text: "DevEmpire transformed our brick-and-mortar shop into a global brand. The Shopify store they built is absolute perfection.", rating: 5 },
  { name: "Priya Das", role: "Marketing Head, Zenith", text: "The video editing team is world-class. Our engagement rates jumped by 300% after their first social campaign.", rating: 5 },
  { name: "Amit Patel", role: "Founder, GreenRoot", text: "Fast, reliable, and extremely talented. The web application they delivered exceeded all expectations.", rating: 5 },
];

const CLIENT_LOGOS = ["Google", "Meta", "Amazon", "Shopify", "Stripe", "Airbnb"];

const CONTACT_INFO = {
  email: "smartrupesh2007@gmail.com",
  phone: "9118907458"
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'jobs' | 'demo-lab'>('home');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: string, content: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  
  // Modals
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [hireStep, setHireStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Form State
  const [hireData, setHireData] = useState({
    name: '',
    email: '',
    category: 'Web Development',
    budget: '',
    description: ''
  });

  const [applyData, setApplyData] = useState({
    name: '',
    email: '',
    portfolio: '',
    reason: ''
  });

  const [aiAnalysis, setAiAnalysis] = useState('');

  // AI Concept Gen State
  const [conceptCategory, setConceptCategory] = useState('Web Development');
  const [conceptPrompt, setConceptPrompt] = useState('');
  const [generatedConcept, setGeneratedConcept] = useState<AIConcept | null>(null);
  const [isGeneratingConcept, setIsGeneratingConcept] = useState(false);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;

    const userMsg = chatMessage;
    setChatMessage('');
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    const aiResponse = await getGeminiConsultation(userMsg);
    setChatHistory(prev => [...prev, { role: 'model', content: aiResponse }]);
    setIsTyping(false);
  };

  const handleGenerateConcept = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!conceptPrompt.trim()) return;
    setIsGeneratingConcept(true);
    try {
      const concept = await generateAIConcept(conceptCategory, conceptPrompt);
      setGeneratedConcept(concept);
    } catch (err) {
      alert("Failed to generate concept. Please check your API key.");
    } finally {
      setIsGeneratingConcept(false);
    }
  };

  const openApplyModal = (job: Job | null) => {
    setSelectedJob(job);
    setIsApplyModalOpen(true);
    setIsSubmitted(false);
    setApplyData({ name: '', email: '', portfolio: '', reason: '' });
  };

  const openHireModal = () => {
    setIsHireModalOpen(true);
    setHireStep(1);
    setIsSubmitted(false);
    setHireData({ name: '', email: '', category: 'Web Development', budget: '', description: '' });
  };

  const handleHireNext = async () => {
    if (hireStep === 2) {
      setIsTyping(true);
      const analysis = await getGeminiConsultation(
        `Review this project proposal for DevEmpire: 
         Project: ${hireData.category}
         Budget: ${hireData.budget}
         Description: ${hireData.description}
         Provide a short (2-3 sentence) expert insight on how we can make this project successful.`
      );
      setAiAnalysis(analysis);
      setIsTyping(false);
    }
    setHireStep(prev => prev + 1);
  };

  const handleHireSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = encodeURIComponent(`New Project Inquiry: ${hireData.category} from ${hireData.name}`);
    const body = encodeURIComponent(
      `Project Details:\n` +
      `-----------------\n` +
      `Client Name: ${hireData.name}\n` +
      `Email: ${hireData.email}\n` +
      `Service: ${hireData.category}\n` +
      `Budget: ${hireData.budget}\n\n` +
      `Description:\n${hireData.description}\n\n` +
      `AI Architect Insight:\n${aiAnalysis}\n\n` +
      `Sent via DevEmpire Dashboard.`
    );

    setTimeout(() => {
      window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const jobTitle = selectedJob ? selectedJob.title : "General Application";
    const subject = encodeURIComponent(`Job Application: ${jobTitle} - ${applyData.name}`);
    const body = encodeURIComponent(
      `Application Details:\n` +
      `---------------------\n` +
      `Position: ${jobTitle}\n` +
      `Applicant Name: ${applyData.name}\n` +
      `Email: ${applyData.email}\n` +
      `Portfolio/Resume: ${applyData.portfolio}\n\n` +
      `Why hire me:\n${applyData.reason}\n\n` +
      `Sent via DevEmpire Careers Dashboard.`
    );

    setTimeout(() => {
      window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen font-inter overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass-card px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Rocket className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">DEV<span className="text-blue-500">EMPIRE</span></span>
        </div>
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-400">
          <button onClick={() => setActiveTab('home')} className={`hover:text-white transition-colors ${activeTab === 'home' ? 'text-white' : ''}`}>Portfolio</button>
          <button onClick={() => setActiveTab('services')} className={`hover:text-white transition-colors ${activeTab === 'services' ? 'text-white' : ''}`}>Services</button>
          <button onClick={() => setActiveTab('demo-lab')} className={`hover:text-white transition-colors ${activeTab === 'demo-lab' ? 'text-white' : ''}`}>
            <span className="flex items-center gap-1.5"><Sparkles size={14} className="text-yellow-400" /> Demo Lab</span>
          </button>
          <button onClick={() => setActiveTab('jobs')} className={`hover:text-white transition-colors ${activeTab === 'jobs' ? 'text-white' : ''}`}>Careers</button>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={openHireModal}
            className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25"
          >
            Hire Me
          </button>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        {activeTab === 'home' && (
          <section className="container mx-auto px-6">
            <div className="relative flex flex-col items-center text-center py-20">
              <div className="hero-glow top-0"></div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-6">
                <CheckCircle2 size={14} /> NOW ACCEPTING NEW CLIENTS
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold mb-8 max-w-4xl leading-tight">
                Accelerate Your <span className="gradient-text">Digital Growth</span> with Precision Engineering
              </h1>
              <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10">
                A premium dashboard for visionary business owners to hire world-class developers, editors, and managers in one click.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button 
                  onClick={() => setActiveTab('demo-lab')}
                  className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all flex items-center gap-2"
                >
                  Explore Demo Lab <Sparkles size={18} className="text-orange-500" />
                </button>
                <button 
                  onClick={() => setActiveTab('jobs')}
                  className="glass-card px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <Briefcase size={18} className="text-blue-500" /> Join Our Team
                </button>
              </div>

              <div className="mt-24 w-full text-center">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-8">Trusted by industry leaders</p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-30 grayscale invert">
                   {CLIENT_LOGOS.map(logo => (
                     <span key={logo} className="text-2xl font-bold tracking-tighter">{logo}</span>
                   ))}
                </div>
              </div>
            </div>

            <div className="py-24">
              <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
                <div>
                  <h2 className="text-4xl font-extrabold mb-4">Portfolio Highlights</h2>
                  <p className="text-gray-400 text-lg">Real solutions delivered to high-performance businesses.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('demo-lab')}
                  className="px-6 py-3 glass-card rounded-xl font-bold hover:bg-white/5 transition-all flex items-center gap-2"
                >
                  View All Demos <ArrowRight size={18} />
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {DEMO_STORES.map((project, i) => (
                  <div key={project.id} className="group relative glass-card rounded-[2rem] overflow-hidden border-white/5 hover:border-blue-500/30 transition-all duration-500 shadow-2xl">
                    <div className="h-64 overflow-hidden">
                      <img src={project.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[20%] group-hover:grayscale-0" />
                      <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-bold text-blue-400 uppercase tracking-widest border border-blue-500/20">
                        {project.category}
                      </div>
                    </div>
                    <div className="p-8">
                      <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                      <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                        High-performance digital presence built with the latest tech stack for maximum conversions.
                      </p>
                      <div className="flex items-center gap-4 text-xs font-bold text-gray-500 uppercase tracking-widest border-t border-white/10 pt-6">
                        <span className="flex items-center gap-1"><Code size={14} /> Next.js</span>
                        <span className="flex items-center gap-1"><Zap size={14} /> Fast</span>
                        <span className="flex items-center gap-1"><ShieldCheck size={14} /> Secure</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="py-24 grid md:grid-cols-3 gap-12 border-y border-white/5">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-500 mx-auto mb-6">
                  <ShieldCheck size={32} />
                </div>
                <h4 className="text-xl font-bold mb-3">Verified Excellence</h4>
                <p className="text-gray-400 text-sm">Every developer and editor on our dashboard is hand-vetted for elite skills.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center text-purple-500 mx-auto mb-6">
                  <Clock size={32} />
                </div>
                <h4 className="text-xl font-bold mb-3">Rapid Deployment</h4>
                <p className="text-gray-400 text-sm">We don't wait weeks. Get your project started in as little as 24 hours.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-600/20 rounded-2xl flex items-center justify-center text-orange-500 mx-auto mb-6">
                  <Award size={32} />
                </div>
                <h4 className="text-xl font-bold mb-3">ROI Focused</h4>
                <p className="text-gray-400 text-sm">We build with business metrics in mind—sales, leads, and brand authority.</p>
              </div>
            </div>

            <div className="py-24">
              <h2 className="text-3xl font-bold mb-12 text-center">What Founders Say</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {TESTIMONIALS.map((t, i) => (
                  <div key={i} className="glass-card p-8 rounded-3xl border-white/5">
                    <div className="flex gap-1 mb-4">
                      {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />)}
                    </div>
                    <p className="text-gray-300 italic mb-6 leading-relaxed">"{t.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">{t.name[0]}</div>
                      <div>
                        <div className="font-bold text-sm">{t.name}</div>
                        <div className="text-xs text-gray-500">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-20 w-full max-w-5xl mx-auto">
              {[
                { label: 'Projects Completed', value: '150+' },
                { label: 'Client Revenue', value: '₹200Cr+' },
                { label: 'Stores Launched', value: '45+' },
                { label: 'Viral Edits', value: '1.2k+' },
              ].map((stat, i) => (
                <div key={i} className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-3xl font-extrabold gradient-text mb-1">{stat.value}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'demo-lab' && (
          <section className="container mx-auto px-6 animate-in fade-in duration-500">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
                <Sparkles className="text-yellow-400" /> AI Demo Lab
              </h2>
              <p className="text-gray-400">Generate a professional concept for your business idea in seconds using our AI architect.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mb-24">
              <div className="glass-card p-8 rounded-3xl border-blue-500/20">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Layers className="text-blue-500" /> Concept Generator
                </h3>
                <form onSubmit={handleGenerateConcept} className="space-y-6">
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-3">Service Category</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Web Development', 'App Development', 'Video Editing', 'Online Store'].map(cat => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setConceptCategory(cat)}
                          className={`px-4 py-3 rounded-xl text-sm font-semibold border transition-all ${
                            conceptCategory === cat 
                            ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20' 
                            : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/30'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest block mb-3">Your Business Idea</label>
                    <textarea
                      required
                      value={conceptPrompt}
                      onChange={(e) => setConceptPrompt(e.target.value)}
                      placeholder="e.g. A premium leather bag store with a 3D preview feature..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 h-32 focus:outline-none focus:border-blue-500 transition-colors resize-none text-gray-200"
                    ></textarea>
                  </div>
                  <button
                    disabled={isGeneratingConcept}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isGeneratingConcept ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <><Sparkles size={18} /> Generate Business Blueprint</>
                    )}
                  </button>
                </form>
              </div>

              <div className="relative">
                {generatedConcept ? (
                  <div className="glass-card p-8 rounded-3xl border-indigo-500/30 animate-in slide-in-from-right-4">
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase rounded-full tracking-widest">Blueprint Ready</span>
                      <button onClick={() => setGeneratedConcept(null)} className="text-gray-500 hover:text-white transition-colors">
                        <X size={20} />
                      </button>
                    </div>
                    <h4 className="text-3xl font-extrabold mb-4 gradient-text">{generatedConcept.name}</h4>
                    <p className="text-gray-400 mb-8 leading-relaxed italic border-l-2 border-indigo-500/50 pl-4">
                      "{generatedConcept.description}"
                    </p>
                    
                    <div className="space-y-6 mb-8">
                      <div>
                        <h5 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-green-500" /> Key Features
                        </h5>
                        <div className="flex flex-wrap gap-2">
                          {generatedConcept.features.map(f => (
                            <span key={f} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300">
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <h5 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                            <Monitor size={16} className="text-blue-500" /> Visual Identity
                          </h5>
                          <p className="text-xs text-gray-400 leading-relaxed">{generatedConcept.visualVibe}</p>
                        </div>
                        <div>
                          <h5 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                            <Smartphone size={16} className="text-purple-500" /> Tech Stack
                          </h5>
                          <div className="flex flex-wrap gap-1">
                            {generatedConcept.techStack.map(t => (
                              <span key={t} className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-500 font-mono">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        setHireData(prev => ({ ...prev, category: conceptCategory, description: `Based on AI concept: ${generatedConcept.name}. ${generatedConcept.description}` }));
                        openHireModal();
                      }}
                      className="w-full bg-white text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-200 transition-all shadow-xl shadow-white/5"
                    >
                      Hire Me to Build This <ArrowRight size={18} />
                    </button>
                  </div>
                ) : (
                  <div className="h-full min-h-[400px] border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-center p-12 text-gray-600">
                    <Sparkles size={48} className="mb-4 opacity-20" />
                    <p className="text-lg">Enter your idea on the left and let AI design the blueprint for your business.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="py-20 border-t border-white/5">
              <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
                <div>
                  <h3 className="text-3xl font-bold mb-2 flex items-center gap-3">
                    <ShoppingBag className="text-pink-500" /> Live Demo Stores
                  </h3>
                  <p className="text-gray-400">Explore pre-built concept stores that we can customize for you.</p>
                </div>
                <button className="text-sm font-bold text-blue-500 hover:underline">View All Demos</button>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {DEMO_STORES.map(demo => (
                  <div key={demo.id} className="group relative overflow-hidden rounded-3xl glass-card border-white/5 hover:border-white/20 transition-all">
                    <div className="aspect-video overflow-hidden">
                      <img 
                        src={demo.imageUrl} 
                        alt={demo.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 grayscale-[20%] group-hover:grayscale-0"
                      />
                    </div>
                    <div className="p-6 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1 block">{demo.category}</span>
                        <h4 className="text-xl font-bold">{demo.title}</h4>
                      </div>
                      <button className="bg-white/5 p-3 rounded-full hover:bg-white text-gray-400 hover:text-black transition-all">
                        <ExternalLink size={20} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === 'services' && (
          <section className="container mx-auto px-6 animate-in fade-in duration-500">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-bold mb-4">Service Dashboard</h2>
              <p className="text-gray-400">Select a category to see how we can accelerate your business growth.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <div key={service.id} className="glass-card p-6 rounded-2xl flex flex-col hover:border-blue-500/50 transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-white/10 p-3 rounded-xl group-hover:bg-blue-600/20 transition-colors">
                      {service.icon === 'Code' && <Code className="text-blue-400" />}
                      {service.icon === 'ShoppingBag' && <ShoppingBag className="text-pink-400" />}
                      {service.icon === 'Video' && <Video className="text-purple-400" />}
                      {service.icon === 'Zap' && <Zap className="text-yellow-400" />}
                      {service.icon === 'TrendingUp' && <TrendingUp className="text-green-400" />}
                      {service.icon === 'Briefcase' && <Briefcase className="text-orange-400" />}
                    </div>
                    <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{service.title}</h3>
                  <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">{service.description}</p>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
                    <span className="text-blue-400 font-bold">{service.priceRange}</span>
                    <button 
                      onClick={() => {
                        setHireData(prev => ({ ...prev, category: service.title }));
                        openHireModal();
                      }}
                      className="text-sm font-bold bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      Hire Me
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'jobs' && (
          <section className="container mx-auto px-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
              <div className="max-w-xl">
                <h2 className="text-4xl font-bold mb-4">Join Our Network</h2>
                <p className="text-gray-400 text-lg mb-6">We're always looking for talented developers, editors, and marketers to join our client projects.</p>
                <button 
                  onClick={() => openApplyModal(null)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2"
                >
                  <Send size={18} /> General Application
                </button>
              </div>
              <div className="flex-grow max-w-md w-full relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  placeholder="Search by skill (e.g. React, Liquid)" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-4">
              {JOBS.map((job) => (
                <div key={job.id} className="glass-card p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between hover:bg-white/[0.08] transition-colors group cursor-pointer border-white/5">
                  <div className="mb-4 md:mb-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold group-hover:text-blue-400 transition-colors">{job.title}</h3>
                      <span className="text-[10px] px-2 py-0.5 bg-green-500/10 text-green-500 border border-green-500/20 rounded uppercase font-bold">{job.type}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                      <div className="flex items-center gap-1"><Globe size={14} /> {job.company}</div>
                      <div className="flex items-center gap-1 font-bold text-white">{job.salary}</div>
                      <div>{job.postedAt}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-white/5 rounded-lg text-xs font-medium text-gray-400">
                        {skill}
                      </span>
                    ))}
                    <button 
                      onClick={() => openApplyModal(job)}
                      className="md:ml-4 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-bold transition-all"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Hire Me Modal Flow */}
      {isHireModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 animate-in fade-in zoom-in duration-200">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsHireModalOpen(false)}></div>
          <div className="glass-card w-full max-w-2xl rounded-[2.5rem] overflow-hidden relative shadow-2xl border-white/20">
            <div className="p-8 border-b border-white/10 flex items-center justify-between bg-blue-600/5">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-3 rounded-2xl">
                  <Briefcase className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Start Your Project</h3>
                  <div className="flex gap-1.5 mt-2">
                    {[1, 2, 3].map(step => (
                      <div key={step} className={`h-1 rounded-full transition-all ${hireStep >= step ? 'w-8 bg-blue-500' : 'w-4 bg-white/10'}`}></div>
                    ))}
                  </div>
                </div>
              </div>
              <button onClick={() => setIsHireModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <div className="p-10">
              {isSubmitted ? (
                <div className="text-center py-6 animate-in slide-in-from-bottom-4">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                    <CheckCircle2 className="text-green-500 w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-extrabold mb-2">Project Transmitted!</h4>
                  <p className="text-gray-400 text-sm max-w-md mx-auto mb-8">Your details have been sent to our lead architect. We'll be in touch via email shortly.</p>
                  
                  <div className="grid gap-6">
                    <div className="bg-blue-500/10 p-6 rounded-3xl border border-blue-500/20 text-left">
                      <h5 className="font-bold mb-4 text-blue-400 flex items-center gap-2"><Sparkles size={16} /> Lead Architect Contact</h5>
                      <div className="space-y-4">
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Email Address</span>
                          <a href={`mailto:${CONTACT_INFO.email}`} className="flex items-center gap-3 text-sm hover:text-white transition-colors group">
                            <div className="bg-white/5 p-2 rounded-lg group-hover:bg-blue-600 transition-colors"><Mail size={16} /></div>
                            {CONTACT_INFO.email}
                          </a>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Direct Support / WhatsApp</span>
                          <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-3 text-sm hover:text-white transition-colors group">
                            <div className="bg-white/5 p-2 rounded-lg group-hover:bg-green-600 transition-colors"><Phone size={16} /></div>
                            <span className="text-xl font-bold text-white tracking-wider">+91 {CONTACT_INFO.phone}</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setIsHireModalOpen(false)}
                      className="w-full py-4 glass-card rounded-2xl font-bold hover:bg-white/5 transition-colors"
                    >
                      Return to Dashboard
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleHireSubmit} className="space-y-8">
                  {hireStep === 1 && (
                    <div className="space-y-6 animate-in slide-in-from-right-4">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-2">
                            <User size={14} /> Full Name
                          </label>
                          <input 
                            required
                            type="text" 
                            value={hireData.name}
                            onChange={(e) => setHireData({ ...hireData, name: e.target.value })}
                            placeholder="Alex Johnson"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-2">
                            <Mail size={14} /> Business Email
                          </label>
                          <input 
                            required
                            type="email" 
                            value={hireData.email}
                            onChange={(e) => setHireData({ ...hireData, email: e.target.value })}
                            placeholder="alex@company.com"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors"
                          />
                        </div>
                      </div>
                      <div className="p-6 bg-blue-500/5 rounded-3xl border border-blue-500/10 flex items-start gap-4">
                        <div className="mt-1"><Clock size={18} className="text-blue-400" /></div>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          We respect your privacy. All details provided here will be sent directly to <strong>{CONTACT_INFO.email}</strong>.
                        </p>
                      </div>
                    </div>
                  )}

                  {hireStep === 2 && (
                    <div className="space-y-6 animate-in slide-in-from-right-4">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-2">
                            <Layers size={14} /> Service Type
                          </label>
                          <select 
                            value={hireData.category}
                            onChange={(e) => setHireData({ ...hireData, category: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors appearance-none"
                          >
                            {SERVICES.map(s => <option key={s.id} value={s.title} className="bg-gray-900">{s.title}</option>)}
                            <option value="Custom" className="bg-gray-900">Custom Project</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-2">
                            <IndianRupee size={14} /> Estimated Budget
                          </label>
                          <input 
                            required
                            type="text" 
                            value={hireData.budget}
                            onChange={(e) => setHireData({ ...hireData, budget: e.target.value })}
                            placeholder="e.g. ₹5L - ₹10L"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-2">
                          <FileText size={14} /> Brief Project Description
                        </label>
                        <textarea 
                          required
                          rows={4}
                          value={hireData.description}
                          onChange={(e) => setHireData({ ...hireData, description: e.target.value })}
                          placeholder="What are we building? Mention goals, target audience, and key features..."
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                        ></textarea>
                      </div>
                    </div>
                  )}

                  {hireStep === 3 && (
                    <div className="space-y-6 animate-in slide-in-from-right-4">
                      <div className="p-6 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-3xl border border-blue-500/20">
                        <div className="flex items-center gap-2 mb-4">
                          <Sparkles className="text-yellow-400 w-5 h-5" />
                          <h5 className="font-bold text-white">AI Architect Insight</h5>
                        </div>
                        {isTyping ? (
                          <div className="flex gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-300 leading-relaxed italic">"{aiAnalysis}"</p>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="glass-card p-4 rounded-2xl">
                          <div className="text-xs text-gray-500 uppercase mb-1">Project</div>
                          <div className="font-bold text-white truncate">{hireData.category}</div>
                        </div>
                        <div className="glass-card p-4 rounded-2xl">
                          <div className="text-xs text-gray-500 uppercase mb-1">Budget</div>
                          <div className="font-bold text-blue-400">{hireData.budget}</div>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-yellow-500/5 border border-yellow-500/10 text-[10px] text-yellow-500/80 leading-relaxed">
                        By submitting, your project summary will be sent to our official email <strong>{CONTACT_INFO.email}</strong>. 
                        Please ensure your email app is ready.
                      </div>
                    </div>
                  )}

                  <div className="pt-6 flex gap-4">
                    {hireStep > 1 && (
                      <button 
                        type="button"
                        onClick={() => setHireStep(prev => prev - 1)}
                        className="px-8 py-4 glass-card rounded-2xl font-bold hover:bg-white/5 transition-colors"
                      >
                        Back
                      </button>
                    )}
                    
                    {hireStep < 3 ? (
                      <button 
                        type="button"
                        onClick={handleHireNext}
                        className="flex-grow bg-white text-black py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group"
                      >
                        Continue <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    ) : (
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="flex-grow bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group shadow-xl shadow-blue-500/20"
                      >
                        {isSubmitting ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                          <>Finish & Send Email <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                        )}
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Application Modal (Jobs) */}
      {isApplyModalOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 animate-in fade-in zoom-in duration-200">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsApplyModalOpen(false)}></div>
          <div className="glass-card w-full max-w-xl rounded-3xl overflow-hidden relative shadow-2xl border-white/20">
            <div className="p-6 border-b border-white/10 flex items-center justify-between bg-blue-600/10">
              <div>
                <h3 className="text-2xl font-bold">Apply For Job</h3>
                <p className="text-blue-400 text-sm font-medium">
                  {selectedJob ? `${selectedJob.title} @ ${selectedJob.company}` : "Join Our Global Talent Pool"}
                </p>
              </div>
              <button onClick={() => setIsApplyModalOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                <X size={24} />
              </button>
            </div>

            <div className="p-8">
              {isSubmitted ? (
                <div className="text-center py-12 animate-in slide-in-from-bottom-4">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="text-green-500 w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-bold mb-4">Application Transmitted!</h4>
                  <p className="text-gray-400 mb-8">Your profile has been sent to our talent acquisition team. You will receive an email confirmation shortly.</p>
                  
                  <div className="bg-blue-500/5 p-6 rounded-2xl border border-white/5 space-y-4 text-left">
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Hiring & Support</p>
                    <div className="space-y-3">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-600 font-bold uppercase tracking-tighter">Direct Email</span>
                        <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm text-blue-400 hover:underline">{CONTACT_INFO.email}</a>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-600 font-bold uppercase tracking-tighter">Contact Support</span>
                        <a href={`tel:${CONTACT_INFO.phone}`} className="text-sm text-white font-bold tracking-widest">+91 {CONTACT_INFO.phone}</a>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-2">
                        <User size={14} /> Full Name
                      </label>
                      <input 
                        required
                        type="text" 
                        value={applyData.name}
                        onChange={(e) => setApplyData({...applyData, name: e.target.value})}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-2">
                        <Mail size={14} /> Email Address
                      </label>
                      <input 
                        required
                        type="email" 
                        value={applyData.email}
                        onChange={(e) => setApplyData({...applyData, email: e.target.value})}
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-2">
                      <LinkIcon size={14} /> Portfolio or Resume Link
                    </label>
                    <input 
                      required
                      type="url" 
                      value={applyData.portfolio}
                      onChange={(e) => setApplyData({...applyData, portfolio: e.target.value})}
                      placeholder="https://portfolio.me or Drive Link"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1 flex items-center gap-2">
                      <FileText size={14} /> Why should we hire you?
                    </label>
                    <textarea 
                      required
                      rows={4}
                      value={applyData.reason}
                      onChange={(e) => setApplyData({...applyData, reason: e.target.value})}
                      placeholder="Tell us about your experience and how you can contribute to DevEmpire..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    ></textarea>
                  </div>

                  <div className="p-4 rounded-xl bg-blue-500/5 border border-white/5 text-[10px] text-gray-500 leading-relaxed italic">
                    By submitting, your application details will be sent to <strong>{CONTACT_INFO.email}</strong> via your default email client.
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row gap-4">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="flex-grow bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group shadow-lg shadow-blue-500/20"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>Submit Application <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                      )}
                    </button>
                    <button 
                      type="button"
                      onClick={() => setIsApplyModalOpen(false)}
                      className="px-8 py-4 glass-card rounded-xl font-bold hover:bg-white/5 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-black/50 border-t border-white/10 py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Rocket className="text-blue-500 w-8 h-8" />
              <span className="text-2xl font-bold tracking-tight">DEV<span className="text-blue-500">EMPIRE</span></span>
            </div>
            <p className="text-gray-500 max-w-sm mb-8">
              Empowering founders with world-class engineering and creative production. 
              Let's scale your vision to the moon.
            </p>
            <div className="flex gap-4">
              <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"><Twitter size={20} /></button>
              <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"><Github size={20} /></button>
              <button className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"><Linkedin size={20} /></button>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 flex items-center gap-2"><Layers size={18} className="text-blue-500"/> Quick Links</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors">Portfolio</button></li>
              <li><button onClick={() => setActiveTab('demo-lab')} className="hover:text-white transition-colors">Demo Lab</button></li>
              <li><button onClick={() => setActiveTab('services')} className="hover:text-white transition-colors">Services</button></li>
              <li><button onClick={() => setActiveTab('jobs')} className="hover:text-white transition-colors font-bold text-blue-500">Job Board</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 flex items-center gap-2"><HelpCircle size={18} className="text-purple-500"/> Help & Support</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><button className="hover:text-white transition-colors">FAQs</button></li>
              <li><button className="hover:text-white transition-colors">Project Lifecycle</button></li>
              <li><button className="hover:text-white transition-colors">Billing & Pricing</button></li>
              <li><button className="hover:text-white transition-colors font-bold text-blue-400">Terms of Service</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 flex items-center gap-2"><Mail size={18} className="text-green-500"/> Contact Directly</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-600 uppercase font-bold tracking-widest">Email</span>
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-white font-medium hover:text-blue-400 transition-colors">{CONTACT_INFO.email}</a>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-[10px] text-gray-600 uppercase font-bold tracking-widest">Phone / WhatsApp</span>
                <a href={`tel:${CONTACT_INFO.phone}`} className="text-white font-bold hover:text-green-400 transition-colors tracking-widest">+91 {CONTACT_INFO.phone}</a>
              </li>
              <li className="text-[10px] italic pt-2">Available for worldwide remote consultation.</li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-gray-600 text-xs">
          © {new Date().getFullYear()} DevEmpire Agency. All rights reserved. Built with Gemini AI.
        </div>
      </footer>

      {/* Floating AI Consultant */}
      <div className={`fixed bottom-6 right-6 z-[100] transition-all duration-300 ${isChatOpen ? 'w-full max-w-[380px]' : 'w-16 h-16'}`}>
        {isChatOpen ? (
          <div className="glass-card w-full h-[500px] rounded-3xl overflow-hidden flex flex-col shadow-2xl border-blue-500/30">
            <div className="bg-blue-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-full">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold">AI Business Consultant</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-blue-200">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Online
                  </div>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white/60 hover:text-white">
                <ChevronRight className="rotate-90" />
              </button>
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar">
              <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none text-xs text-gray-300 max-w-[85%] border border-white/10">
                Hi! I'm your DevEmpire AI assistant. Thinking of starting an online store or need help with video editing? Ask me anything about scaling your business!
                <br/><br/>
                For direct help, email me at <span className="text-blue-400 font-bold">{CONTACT_INFO.email}</span>.
              </div>
              {chatHistory.map((chat, i) => (
                <div key={i} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl text-xs max-w-[85%] ${
                    chat.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white/5 text-gray-300 rounded-tl-none border border-white/10'
                  }`}>
                    {chat.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-3 rounded-2xl text-xs flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10 flex gap-2">
              <input 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                placeholder="Type your question..."
                className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
              <button type="submit" className="bg-blue-600 p-2 rounded-xl hover:bg-blue-700 transition-colors">
                <ChevronRight size={20} />
              </button>
            </form>
          </div>
        ) : (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform group relative"
          >
            <MessageSquare className="text-white" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-[#030712] flex items-center justify-center text-[10px] font-bold">1</span>
          </button>
        )}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
};

export default App;
