import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  FolderKanban, 
  MessageSquare, 
  FileText, 
  Settings, 
  Bell, 
  Search, 
  ChevronDown,
  LogOut,
  HelpCircle,
  ShieldCheck,
  CheckSquare,
  BarChart3,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---
type View = 'login' | 'dashboard' | 'intake' | 'themes' | 'matrix' | 'feature-detail' | 'prd' | 'compliance' | 'tasks' | 'settings';

// --- Components ---

const Navbar = ({ activeView, setView }: { activeView: View, setView: (v: View) => void }) => {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3 sticky top-0 z-50">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3 text-primary cursor-pointer" onClick={() => setView('dashboard')}>
          <div className="size-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <FolderKanban className="size-5 text-primary" />
          </div>
          <h2 className="text-slate-900 text-xl font-bold tracking-tight">Ore AI</h2>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => setView('dashboard')}
            className={cn("text-sm font-medium transition-colors", activeView === 'dashboard' ? "text-primary border-b-2 border-primary py-1" : "text-slate-600 hover:text-primary")}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setView('matrix')}
            className={cn("text-sm font-medium transition-colors", activeView === 'matrix' ? "text-primary border-b-2 border-primary py-1" : "text-slate-600 hover:text-primary")}
          >
            Projects
          </button>
          <button 
            onClick={() => setView('intake')}
            className={cn("text-sm font-medium transition-colors", activeView === 'intake' ? "text-primary border-b-2 border-primary py-1" : "text-slate-600 hover:text-primary")}
          >
            Feedback
          </button>
          <button 
            onClick={() => setView('prd')}
            className={cn("text-sm font-medium transition-colors", activeView === 'prd' ? "text-primary border-b-2 border-primary py-1" : "text-slate-600 hover:text-primary")}
          >
            PRDs
          </button>
        </nav>
      </div>
      <div className="flex flex-1 justify-end gap-4 items-center">
        <div className="hidden sm:flex w-full max-w-64 items-stretch rounded-lg h-10 border border-slate-200 bg-slate-50">
          <div className="text-slate-400 flex items-center justify-center pl-3">
            <Search className="size-4" />
          </div>
          <input className="flex w-full border-none bg-transparent focus:ring-0 placeholder:text-slate-400 text-sm" placeholder="Search projects..." />
        </div>
        <button className="hidden lg:flex items-center gap-2 rounded-lg h-10 px-4 bg-slate-100 text-slate-700 text-sm font-bold border border-slate-200">
          <FolderKanban className="size-4" />
          <span className="truncate">Select Space</span>
          <ChevronDown className="size-4" />
        </button>
        <div className="flex gap-2">
          <button className="flex items-center justify-center rounded-lg size-10 bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors">
            <Bell className="size-5" />
          </button>
          <button 
            onClick={() => setView('settings')}
            className="flex items-center justify-center rounded-lg size-10 bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
          >
            <Settings className="size-5" />
          </button>
        </div>
        <div className="size-10 rounded-full border-2 border-primary/20 bg-slate-200 bg-cover bg-center cursor-pointer" style={{ backgroundImage: "url('https://picsum.photos/seed/user/100/100')" }}></div>
      </div>
    </header>
  );
};

// --- Views ---

const LoginView = ({ onLogin }: { onLogin: () => void }) => (
  <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-slate-900 via-primary/10 to-indigo-950">
    <div className="mb-8 flex items-center gap-2 text-white">
      <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
        <FolderKanban className="size-6" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight">Ore AI</h1>
    </div>
    <main className="w-full max-w-md">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="h-48 bg-cover bg-center relative" style={{ backgroundImage: "url('https://picsum.photos/seed/network/800/400')" }}>
          <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent"></div>
        </div>
        <div className="px-8 pb-10 pt-2 flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome to Ore</h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-[280px]">
            Transform feedback into product strategy with our intelligent AI agent.
          </p>
          <button onClick={onLogin} className="w-full flex items-center justify-center gap-3 bg-white border border-slate-300 hover:bg-slate-50 transition-colors py-3 px-4 rounded-lg shadow-sm text-slate-700 font-semibold text-sm mb-6">
            <img src="https://www.google.com/favicon.ico" className="size-5" alt="Google" />
            Sign in with Google
          </button>
          <div className="w-full flex items-center gap-3 mb-6">
            <div className="h-px flex-1 bg-slate-200"></div>
            <span className="text-xs text-slate-400 uppercase tracking-widest font-medium">Or</span>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>
          <button onClick={onLogin} className="btn-primary w-full">
            <MessageSquare className="size-5" />
            Continue with Email
          </button>
        </div>
        <div className="bg-slate-50 px-8 py-4 border-t border-slate-200 flex items-center justify-center gap-2">
          <ShieldCheck className="size-4 text-green-500" />
          <p className="text-slate-500 text-xs font-medium">Secure, SOC 2 compliant infrastructure</p>
        </div>
      </div>
      <div className="mt-8 flex justify-center gap-8">
        <button className="text-slate-500 hover:text-primary text-xs font-medium transition-colors">Privacy Policy</button>
        <button className="text-slate-500 hover:text-primary text-xs font-medium transition-colors">Terms of Service</button>
        <button className="text-slate-500 hover:text-primary text-xs font-medium transition-colors">Contact Support</button>
      </div>
    </main>
    <footer className="mt-auto py-8">
      <p className="text-slate-500 text-xs">© 2024 Ore AI. All rights reserved.</p>
    </footer>
  </div>
);

const DashboardView = ({ setView }: { setView: (v: View) => void }) => (
  <main className="flex-1 px-6 py-8 max-w-[1440px] mx-auto w-full">
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="flex-1 lg:w-[70%]">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900">Active Projects</h1>
            <p className="text-slate-500 mt-1">Manage and track your AI-powered product development</p>
          </div>
          <button onClick={() => setView('intake')} className="btn-primary">
            <Plus className="size-5" />
            <span>New Project</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: "Customer Sentiment Engine", desc: "Analyzing user sentiment across 12 social channels to identify pain points.", tags: ["React", "Python", "AWS"], status: "Active", img: "dashboard" },
            { title: "PRD Automator V2", desc: "LLM-powered agent that converts meeting transcripts directly into technical docs.", tags: ["Node.js", "OpenAI", "Redis"], status: "Drafting", img: "network" },
            { title: "Backlog Prioritizer", desc: "Machine learning model to rank JIRA issues based on strategic value.", tags: ["FastAPI", "PostgreSQL"], status: "Active", img: "code" }
          ].map((p, i) => (
            <div key={i} className="card overflow-hidden hover:shadow-xl transition-shadow group cursor-pointer" onClick={() => setView('matrix')}>
              <div className="h-40 bg-slate-100 relative bg-cover bg-center" style={{ backgroundImage: `url('https://picsum.photos/seed/${p.img}/800/400')` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <span className={cn("text-[10px] uppercase font-bold px-2 py-1 rounded", p.status === 'Active' ? "bg-primary text-white" : "bg-yellow-500 text-white")}>
                    {p.status}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tags.map(t => <span key={t} className="px-2 py-1 rounded bg-slate-100 text-slate-600 text-xs font-medium">{t}</span>)}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-400">Updated 2h ago</span>
                  <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                    View Project
                  </button>
                </div>
              </div>
            </div>
          ))}
          <button onClick={() => setView('intake')} className="border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-8 hover:bg-slate-50 transition-colors group">
            <div className="size-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Plus className="size-8 text-primary" />
            </div>
            <p className="font-bold text-slate-900">Create New Project</p>
            <p className="text-sm text-slate-500 mt-1">Initialize with feedback or PRD</p>
          </button>
        </div>
      </div>
      <aside className="flex flex-col gap-6 lg:w-[30%]">
        <div className="card p-6">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">Overview Metrics</h4>
          <div className="space-y-6">
            {[
              { label: "Total Projects", val: "12", icon: LayoutDashboard, color: "text-blue-500", bg: "bg-blue-50", badge: "+2 this mo" },
              { label: "Feedback Analyzed", val: "2,482", icon: MessageSquare, color: "text-indigo-500", bg: "bg-indigo-50" },
              { label: "Features Proposed", val: "84", icon: HelpCircle, color: "text-purple-500", bg: "bg-purple-50" }
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn("size-10 rounded-lg flex items-center justify-center", s.bg)}>
                    <s.icon className={cn("size-5", s.color)} />
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-lg leading-none">{s.val}</p>
                    <p className="text-xs text-slate-500 mt-1">{s.label}</p>
                  </div>
                </div>
                {s.badge && <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded">{s.badge}</span>}
              </div>
            ))}
          </div>
        </div>
        <div className="card p-6 flex-1">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Recent Activity</h4>
            <button className="text-xs text-primary font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-6 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-100">
            {[
              { title: "PRD Generated", meta: "Customer Sentiment Engine • 12m ago", color: "bg-primary", content: '"Mobile auth flow requirements updated based on user feedback."' },
              { title: "Feedback Cluster Found", meta: "Backlog Prioritizer • 2h ago", color: "bg-yellow-500" },
              { title: "Project Archived", meta: "Legacy Analytics Tool • 5h ago", color: "bg-slate-300" },
              { title: "Insight Discovered", meta: "PRD Automator V2 • 8h ago", color: "bg-green-500" }
            ].map((a, i) => (
              <div key={i} className="relative pl-8">
                <div className={cn("absolute left-0 top-1 size-[24px] rounded-full border-4 border-white", a.color)}></div>
                <p className="text-sm font-bold text-slate-900 leading-tight">{a.title}</p>
                <p className="text-xs text-slate-500 mt-1">{a.meta}</p>
                {a.content && (
                  <div className="mt-2 p-2 rounded bg-slate-50 text-xs text-slate-600 italic">
                    {a.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-primary rounded-xl p-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="font-bold mb-2">Need a faster workflow?</h4>
            <p className="text-sm text-white/80 mb-4">Connect your Slack or JIRA to automate feedback ingestion.</p>
            <button className="bg-white text-primary text-xs font-bold px-4 py-2 rounded-lg hover:bg-slate-100 transition-colors">Integrate Now</button>
          </div>
          <LayoutDashboard className="absolute -bottom-4 -right-4 size-32 text-white/10 rotate-12" />
        </div>
      </aside>
    </div>
  </main>
);

const IntakeView = ({ setView }: { setView: (v: View) => void }) => (
  <main className="flex-1 flex flex-col items-center">
    <div className="w-full max-w-[1024px] px-6 py-8">
      <nav className="flex items-center gap-2 mb-6 text-sm">
        <button onClick={() => setView('dashboard')} className="text-slate-500 hover:text-primary flex items-center gap-1">
          <LayoutDashboard className="size-4" /> Dashboard
        </button>
        <span className="text-slate-400">/</span>
        <span className="text-slate-500">Mobile App Project</span>
        <span className="text-slate-400">/</span>
        <span className="text-primary font-bold">Feedback Intake</span>
      </nav>
      <div className="mb-8">
        <h1 className="text-4xl font-black tracking-tight text-slate-900">Feedback Intake</h1>
        <p className="text-slate-600 text-lg mt-2 max-w-2xl">Capture and analyze customer voices. Our AI will extract key pain points and suggest product requirements automatically.</p>
      </div>
      <div className="card overflow-hidden">
        <div className="flex border-b border-slate-200 bg-slate-50/50">
          <button className="flex items-center gap-2 px-8 py-4 border-b-2 border-primary text-primary font-bold text-sm">
            <MessageSquare className="size-4" /> Paste Feedback
          </button>
          <button className="flex items-center gap-2 px-8 py-4 border-b-2 border-transparent text-slate-500 hover:text-slate-700 font-bold text-sm transition-colors">
            <FileText className="size-4" /> Upload File
          </button>
        </div>
        <div className="p-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2 max-w-md">
              <label className="text-slate-900 text-sm font-bold">Feedback Source Type</label>
              <select className="rounded-lg border-slate-200 bg-white text-slate-700 focus:border-primary focus:ring-primary">
                <option>Select a source...</option>
                <option>Customer Support Tickets</option>
                <option>App Store Reviews</option>
                <option>User Interview Transcripts</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-slate-900 text-sm font-bold">Paste Raw Feedback</label>
                <span className="text-slate-400 text-xs font-medium">0 / 10,000 characters</span>
              </div>
              <textarea 
                className="w-full rounded-xl border-slate-200 bg-white text-slate-900 focus:border-primary focus:ring-primary min-h-[320px] p-4 text-base placeholder:text-slate-400" 
                placeholder="Paste customer emails, Slack messages, or feedback snippets here..."
              ></textarea>
            </div>
            <div className="flex justify-end items-center gap-4 pt-4 border-t border-slate-100">
              <button className="btn-secondary">Save as Draft</button>
              <button onClick={() => setView('themes')} className="btn-primary px-8">
                <BarChart3 className="size-5" />
                Analyze Feedback
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Automatic Tagging", desc: "AI automatically categorizes feedback by sentiment, feature area, and urgency.", icon: HelpCircle },
          { title: "PRD Draft Generation", desc: "Convert common customer requests directly into structured product requirements.", icon: FileText },
          { title: "Supported Formats", desc: "Upload CSV, PDF, TXT or DOCX files for bulk analysis in the Upload tab.", icon: BarChart3 }
        ].map((item, i) => (
          <div key={i} className="flex flex-col gap-3 p-5 rounded-xl bg-slate-50 border border-slate-100">
            <item.icon className="size-8 text-primary" />
            <h3 className="text-slate-900 font-bold text-base">{item.title}</h3>
            <p className="text-slate-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </main>
);

const ThemesView = ({ setView }: { setView: (v: View) => void }) => (
  <main className="flex flex-col flex-1 px-6 py-6 max-w-[1440px] mx-auto w-full gap-6">
    <section className="flex flex-wrap gap-4">
      {[
        { label: "Items Analyzed", val: "45", meta: "+12% from last week", icon: BarChart3 },
        { label: "Themes Extracted", val: "12", meta: "Stability focus", icon: LayoutDashboard },
        { label: "Avg. Sentiment", val: "74%", meta: "Positive trend", icon: MessageSquare },
        { label: "AI Confidence", val: "92%", progress: 92, icon: ShieldCheck }
      ].map((s, i) => (
        <div key={i} className="flex min-w-[200px] flex-1 flex-col gap-2 rounded-xl p-5 bg-white border border-slate-200 shadow-sm">
          <div className="flex justify-between items-start">
            <p className="text-slate-500 text-sm font-medium">{s.label}</p>
            <s.icon className="size-5 text-primary" />
          </div>
          <p className="text-slate-900 text-3xl font-bold">{s.val}</p>
          {s.meta && <p className="text-slate-400 text-xs">{s.meta}</p>}
          {s.progress && (
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1">
              <div className="bg-primary h-full" style={{ width: `${s.progress}%` }}></div>
            </div>
          )}
        </div>
      ))}
    </section>
    <div className="flex gap-6 h-[calc(100vh-320px)] min-h-[600px]">
      <div className="w-[60%] flex flex-col gap-4 overflow-hidden">
        <div className="flex items-center justify-between">
          <h2 className="text-slate-900 text-xl font-bold">Extracted Themes</h2>
          <div className="flex bg-slate-100 rounded-lg p-1">
            <button className="px-3 py-1.5 text-xs font-bold rounded-md bg-white shadow-sm">Frequency</button>
            <button className="px-3 py-1.5 text-xs font-medium text-slate-500">Recency</button>
            <button className="px-3 py-1.5 text-xs font-medium text-slate-500">Impact</button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-3">
          {[
            { title: "Performance Bottlenecks in Export", count: 12, severity: "High Severity", tag: "Infrastructure", color: "bg-red-500", active: true },
            { title: "New Collaborative Workspace", count: 8, severity: "Positive", tag: "Collaboration", color: "bg-emerald-500" },
            { title: "Search Filter Complexity", count: 7, severity: "Usability", tag: "UI/UX", color: "bg-amber-500" }
          ].map((t, i) => (
            <div 
              key={i} 
              onClick={() => setView('feature-detail')}
              className={cn("p-4 rounded-xl border-2 cursor-pointer transition-all", t.active ? "border-primary bg-white shadow-md" : "border-slate-200 bg-white hover:border-primary/50")}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <span className={cn("size-2 rounded-full", t.color)}></span>
                  <h3 className="font-bold text-slate-900">{t.title}</h3>
                </div>
                <span className="text-xs font-bold px-2 py-1 bg-slate-100 rounded text-slate-600">{t.count} mentions</span>
              </div>
              <p className="text-sm text-slate-600 line-clamp-2">Users are experiencing significant delays and browser crashes when exporting large datasets.</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">{t.severity}</span>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{t.tag}</span>
                </div>
                <div className="flex -space-x-2">
                  <div className="size-6 rounded-full border-2 border-white bg-slate-200"></div>
                  <div className="size-6 rounded-full border-2 border-white bg-slate-300"></div>
                  <div className="size-6 rounded-full border-2 border-white bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">+9</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-[40%] flex flex-col gap-4">
        <div className="card flex flex-col h-full overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <span className="text-[10px] uppercase tracking-widest font-bold text-primary bg-primary/10 px-2 py-1 rounded">Selected Theme</span>
            <h2 className="text-2xl font-bold text-slate-900 mt-4 mb-2 leading-tight">Performance Bottlenecks in Export</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Technical analysis suggests the client-side rendering engine is struggling with memory allocation for large table structures.
            </p>
          </div>
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Evidence & Quotes</h4>
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 rounded-lg border-l-4 border-red-500">
                  <p className="text-sm italic text-slate-700">"Every time I try to export my monthly report with more than 500 rows, Chrome just dies."</p>
                  <p className="mt-2 text-xs font-medium text-slate-500">Sarah M., Product Operations</p>
                </div>
              </div>
            </div>
            <div className="bg-primary/5 border border-primary/20 p-4 rounded-lg">
              <div className="flex gap-3">
                <HelpCircle className="size-5 text-primary" />
                <p className="text-sm text-slate-700">
                  Implement server-side stream-based generation for exports exceeding 100 rows.
                </p>
              </div>
            </div>
          </div>
          <div className="p-6 bg-slate-50 border-t border-slate-200 mt-auto">
            <button onClick={() => setView('feature-detail')} className="btn-primary w-full">
              <CheckSquare className="size-5" />
              Create Feature from This Theme
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
);

const MatrixView = ({ setView }: { setView: (v: View) => void }) => (
  <main className="flex-1 max-w-[1200px] mx-auto w-full px-6 py-8">
    <div className="flex flex-wrap justify-between items-end gap-4 mb-8">
      <div className="flex flex-col gap-2">
        <nav className="flex text-xs font-medium text-slate-500 mb-2 gap-2 items-center">
          <span>Project Alpha</span>
          <ChevronDown className="size-3 -rotate-90" />
          <span className="text-primary">Feature Matrix</span>
        </nav>
        <h1 className="text-4xl font-black tracking-tight text-slate-900">Feature Prioritization Matrix</h1>
        <p className="text-slate-500 text-base">Rank and analyze features based on user demand, strategic impact, and development effort.</p>
      </div>
      <div className="flex gap-3">
        <button className="btn-secondary">Export</button>
        <button onClick={() => setView('intake')} className="btn-primary">
          <Plus className="size-5" />
          Add Feature
        </button>
      </div>
    </div>
    <div className="card p-4 mb-6 flex flex-wrap justify-between items-center gap-4">
      <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-lg">
        <button className="flex items-center gap-2 px-4 py-1.5 rounded-md bg-white shadow-sm text-slate-900 text-sm font-bold">
          <BarChart3 className="size-4" /> Table
        </button>
        <button className="flex items-center gap-2 px-4 py-1.5 rounded-md text-slate-500 text-sm font-bold">
          <LayoutDashboard className="size-4" /> Cards
        </button>
      </div>
      <div className="flex flex-wrap gap-3">
        <button className="btn-secondary h-10 py-0 px-4 text-sm">Status: All <ChevronDown className="size-4" /></button>
        <button className="btn-secondary h-10 py-0 px-4 text-sm">Sort: Score <ChevronDown className="size-4" /></button>
      </div>
    </div>
    <div className="card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Feature Title</th>
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Status</th>
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Demand</th>
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Impact</th>
              <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Priority Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {[
              { title: "AI Feedback Aggregator", status: "Accepted", demand: 85, impact: 90, score: 9.2 },
              { title: "Bulk PRD Generator", status: "Proposed", demand: 70, impact: 85, score: 7.5 },
              { title: "User Sentiment Analysis", status: "Accepted", demand: 95, impact: 80, score: 8.8 }
            ].map((f, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setView('feature-detail')}>
                <td className="px-6 py-5">
                  <div className="flex flex-col">
                    <span className="text-slate-900 font-semibold text-sm">{f.title}</span>
                    <span className="text-slate-400 text-xs mt-1">Automatically group similar user tickets</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium", f.status === 'Accepted' ? "bg-green-100 text-green-800" : "bg-blue-100 text-blue-800")}>
                    {f.status}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-1.5 rounded-full bg-slate-100">
                      <div className="h-1.5 rounded-full bg-primary" style={{ width: `${f.demand}%` }}></div>
                    </div>
                    <span className="text-slate-700 text-xs font-bold">{f.demand}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-1.5 rounded-full bg-slate-100">
                      <div className="h-1.5 rounded-full bg-green-500" style={{ width: `${f.impact}%` }}></div>
                    </div>
                    <span className="text-slate-700 text-xs font-bold">{f.impact}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-lg font-black text-slate-900">{f.score}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </main>
);

const FeatureDetailView = ({ setView }: { setView: (v: View) => void }) => (
  <main className="flex-1 max-w-[1440px] mx-auto w-full px-10 py-6">
    <nav className="flex items-center gap-2 mb-6 text-sm">
      <button onClick={() => setView('dashboard')} className="text-slate-500 hover:text-primary flex items-center gap-1">
        <LayoutDashboard className="size-4" /> Dashboard
      </button>
      <span className="text-slate-400">/</span>
      <span className="text-slate-500">Project Phoenix</span>
      <span className="text-slate-400">/</span>
      <span className="text-slate-900 font-semibold">Smart Search Integration</span>
    </nav>
    <div className="flex flex-wrap justify-between items-start gap-6 mb-8">
      <div className="flex-1 min-w-[300px]">
        <div className="flex items-center gap-3 mb-2">
          <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">FEAT-204</span>
          <span className="text-slate-500 text-sm italic">Last updated 2 hours ago by AI Agent</span>
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Smart Search Integration</h1>
        <p className="text-slate-600 text-lg mt-2 max-w-3xl">Enhance the discovery experience by analyzing natural language user feedback and prioritizing semantic relevance over keyword matching.</p>
      </div>
      <div className="flex gap-3">
        <button className="btn-secondary">Share</button>
        <button onClick={() => setView('tasks')} className="btn-primary">
          <HelpCircle className="size-5" /> Ask AI Agent
        </button>
      </div>
    </div>
    <div className="mb-8 border-b border-slate-200">
      <div className="flex gap-8">
        <button className="flex items-center gap-2 border-b-2 border-primary text-primary pb-4 font-bold text-sm">Overview</button>
        <button className="flex items-center gap-2 border-b-2 border-transparent text-slate-500 pb-4 font-bold text-sm">Scoring</button>
        <button onClick={() => setView('prd')} className="flex items-center gap-2 border-b-2 border-transparent text-slate-500 pb-4 font-bold text-sm">PRD</button>
        <button onClick={() => setView('compliance')} className="flex items-center gap-2 border-b-2 border-transparent text-slate-500 pb-4 font-bold text-sm">Compliance</button>
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 flex flex-col gap-6">
        <section className="card p-6">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <BarChart3 className="size-5 text-primary" /> Feature Details
          </h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Feature Title</label>
              <input className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2.5" type="text" defaultValue="Smart Search Integration" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
                <select className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2.5">
                  <option>In Progress</option>
                  <option>Backlog</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Priority</label>
                <select className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-2.5">
                  <option>High</option>
                  <option>Medium</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Full Description</label>
              <textarea className="w-full rounded-lg border-slate-200 bg-slate-50 px-4 py-3 resize-none" rows={6} defaultValue="The Smart Search Integration aims to overhaul our existing search algorithm..." />
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <button className="text-slate-600 font-bold hover:bg-slate-100 px-4 py-2 rounded-lg">Discard</button>
              <button className="btn-primary">Save Changes</button>
            </div>
          </div>
        </section>
        <section className="card p-6">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <HelpCircle className="size-5 text-primary" /> AI Insights Summary
          </h3>
          <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
            <p className="text-sm leading-relaxed text-slate-700">
              <span className="font-bold text-primary">Agent Suggestion:</span> Based on recent customer interviews, users are specifically requesting better filtering. Adding a "category-aware" filter layer would increase Impact by <span className="font-bold text-emerald-500">+12%</span>.
            </p>
          </div>
        </section>
      </div>
      <div className="flex flex-col gap-6">
        <section className="card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Quick Actions</h3>
          <div className="flex flex-col gap-2">
            <button className="btn-secondary w-full justify-start font-medium"><FileText className="size-4" /> Edit Metadata</button>
            <button className="btn-secondary w-full justify-start font-medium"><LogOut className="size-4" /> Duplicate Feature</button>
            <button className="btn-secondary w-full justify-start font-medium text-red-600 border-red-100 hover:bg-red-50"><LogOut className="size-4" /> Delete Feature</button>
          </div>
        </section>
        <section className="card p-6">
          <h3 className="text-sm font-bold uppercase tracking-wider mb-4">Properties</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500 font-medium uppercase">Owner</span>
              <span className="text-sm text-slate-700 font-medium">Sarah Miller</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500 font-medium uppercase">Est. Confidence</span>
              <span className="text-sm text-emerald-500 font-bold">85%</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  </main>
);

const PRDView = ({ setView }: { setView: (v: View) => void }) => (
  <main className="flex-1 max-w-[850px] mx-auto px-6 py-12">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
      <div className="flex flex-col gap-3">
        <h1 className="text-5xl font-black tracking-tight text-slate-900">PRD: Intelligent Feature Prioritization Engine</h1>
        <div className="flex items-center gap-3">
          <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded uppercase">Draft</span>
          <p className="text-slate-500 text-sm">Generated by Ore AI • Last edited Oct 24, 2023</p>
        </div>
      </div>
      <div className="flex gap-3">
        <button className="btn-secondary">Edit PRD</button>
        <button className="btn-primary">Share</button>
      </div>
    </div>
    <article className="space-y-12">
      <section className="border-b border-slate-100 pb-8">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <FileText className="size-6 text-primary" /> Problem Statement
        </h2>
        <p className="text-slate-700 leading-relaxed">Product Managers currently spend over 15 hours a week manually triaging customer feedback. This process is prone to bias and delays development cycles.</p>
      </section>
      <section className="border-b border-slate-100 pb-8">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <HelpCircle className="size-6 text-primary" /> User Stories
        </h2>
        <div className="space-y-6">
          <div className="pl-6 border-l-2 border-primary/30">
            <h3 className="font-bold text-lg mb-2">US.1: Automated Impact Scoring</h3>
            <p className="text-slate-600 italic mb-4">"As a PM, I want the AI to suggest a score for each feature based on feedback volume."</p>
          </div>
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <BarChart3 className="size-6 text-primary" /> Technical Notes
        </h2>
        <div className="bg-slate-900 text-slate-300 p-6 rounded-xl font-mono text-sm leading-relaxed overflow-x-auto">
          <p className="text-slate-500">01 // Integration Endpoint Specification</p>
          <p>02 POST /api/v1/sync/external</p>
          <p>03 {"{"}</p>
          <p className="pl-4">"provider": "jira" | "slack",</p>
          <p>07 {"}"}</p>
        </div>
      </section>
    </article>
  </main>
);

const ComplianceView = ({ setView }: { setView: (v: View) => void }) => (
  <main className="flex-1 max-w-[1024px] mx-auto px-6 py-8">
    <div className="flex flex-wrap justify-between items-end gap-6 mb-8">
      <div>
        <h1 className="text-4xl font-black tracking-tight text-slate-900">Compliance & Legal Brief</h1>
        <p className="text-slate-500 mt-2">Feature: AI-Powered User Sentiment Processing | Updated: Oct 24, 2023</p>
      </div>
      <div className="flex gap-3">
        <button className="btn-secondary">Download PDF</button>
        <button className="btn-primary">Approve Brief</button>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <div className="card p-6 border-l-8 border-yellow-500">
        <p className="text-slate-500 text-sm font-semibold uppercase">Overall Risk Level</p>
        <div className="flex items-center justify-between mt-2">
          <p className="text-yellow-500 text-3xl font-black">Medium Risk</p>
          <ShieldCheck className="size-10 text-yellow-500" />
        </div>
      </div>
      <div className="md:col-span-2 card p-6">
        <div className="flex justify-between items-center mb-2">
          <p className="text-slate-500 text-sm font-semibold uppercase">Compliance Score</p>
          <p className="text-2xl font-bold">64/100</p>
        </div>
        <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: '64%' }}></div>
        </div>
      </div>
    </div>
    <section className="card p-8 mb-8">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <FileText className="size-6 text-primary" /> Executive Summary
      </h3>
      <p className="text-slate-600 leading-relaxed">Feature ORE-1284 introduces automated sentiment analysis. It involves processing PII and automated decision-making logic.</p>
    </section>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <section className="card p-6">
        <h3 className="text-lg font-bold mb-6">GDPR Requirements</h3>
        <div className="space-y-4">
          {[
            { label: "DPIA Assessment", done: true },
            { label: "Data Minimization", done: true },
            { label: "Privacy Policy Update", done: false }
          ].map((item, i) => (
            <div key={i} className={cn("flex items-center gap-4 p-3 border rounded-lg", item.done ? "border-slate-100" : "opacity-60")}>
              <div className={cn("size-6 rounded border-2 flex items-center justify-center", item.done ? "bg-primary border-primary text-white" : "border-slate-300")}>
                {item.done && <CheckSquare className="size-4" />}
              </div>
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  </main>
);

const TasksView = ({ setView }: { setView: (v: View) => void }) => (
  <main className="flex-1 flex overflow-hidden">
    <aside className="w-64 border-r border-slate-200 bg-white p-4 flex flex-col gap-6">
      <div>
        <h1 className="font-bold">Project Alpha</h1>
        <p className="text-slate-500 text-sm">Next Gen Analytics Portal</p>
      </div>
      <nav className="flex flex-col gap-1">
        <button onClick={() => setView('dashboard')} className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100">
          <LayoutDashboard className="size-5" /> Overview
        </button>
        <button className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary font-bold">
          <CheckSquare className="size-5" /> Dev Tasks
        </button>
      </nav>
    </aside>
    <div className="flex-1 overflow-y-auto p-6">
      <h2 className="text-3xl font-black tracking-tight mb-2">Development Task Breakdown</h2>
      <p className="text-slate-600 mb-8">AI-generated technical implementation plan based on the Smart Feedback PRD.</p>
      <div className="card overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Task Title</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Estimated</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { title: "Setup React Flow for feedback visualization", time: "12h", status: "In Progress" },
              { title: "Implement Feedback sentiment analysis endpoint", time: "8h", status: "Completed" }
            ].map((t, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-bold">{t.title}</p>
                </td>
                <td className="px-6 py-4 text-sm">{t.time}</td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium">{t.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </main>
);

const SettingsView = () => (
  <main className="flex-1 max-w-[800px] mx-auto px-6 py-12">
    <h1 className="text-4xl font-black tracking-tight mb-2">Project Settings</h1>
    <p className="text-slate-500 text-lg mb-10">Configure your intelligent agent's workspace and subscription preferences.</p>
    <div className="card p-8 space-y-10">
      <section className="space-y-6">
        <h3 className="text-lg font-bold border-b border-slate-100 pb-2">General Information</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-2">Project Name</label>
            <input className="w-full rounded-lg border-slate-300 p-3" defaultValue="Ore AI Platform" />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">Description</label>
            <textarea className="w-full rounded-lg border-slate-300 p-3" rows={4} defaultValue="An intelligent product management agent..." />
          </div>
        </div>
      </section>
      <div className="pt-10 flex justify-between items-center border-t border-slate-100">
        <button className="btn-primary">Save Changes</button>
        <button className="text-red-500 font-bold flex items-center gap-2">
          <LogOut className="size-5" /> Delete Project
        </button>
      </div>
    </div>
  </main>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('login');

  const handleLogin = () => setView('dashboard');

  return (
    <div className="min-h-screen flex flex-col bg-background-light">
      {view !== 'login' && <Navbar activeView={view} setView={setView} />}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="flex-1 flex flex-col"
        >
          {view === 'login' && <LoginView onLogin={handleLogin} />}
          {view === 'dashboard' && <DashboardView setView={setView} />}
          {view === 'intake' && <IntakeView setView={setView} />}
          {view === 'themes' && <ThemesView setView={setView} />}
          {view === 'matrix' && <MatrixView setView={setView} />}
          {view === 'feature-detail' && <FeatureDetailView setView={setView} />}
          {view === 'prd' && <PRDView setView={setView} />}
          {view === 'compliance' && <ComplianceView setView={setView} />}
          {view === 'tasks' && <TasksView setView={setView} />}
          {view === 'settings' && <SettingsView />}
        </motion.div>
      </AnimatePresence>

      {view !== 'login' && (
        <footer className="px-10 py-6 border-t border-slate-200 flex justify-between items-center bg-white">
          <p className="text-slate-500 text-xs">© 2024 Ore AI Product Management. All rights reserved.</p>
          <div className="flex gap-6">
            <button className="text-slate-500 hover:text-primary text-xs font-medium">Privacy Policy</button>
            <button className="text-slate-500 hover:text-primary text-xs font-medium">Terms of Service</button>
            <button className="text-slate-500 hover:text-primary text-xs font-medium">Support</button>
          </div>
        </footer>
      )}
    </div>
  );
}
