import React, { useState } from 'react';
import { 
  Layout, 
  MousePointer2, 
  Type, 
  CreditCard, 
  CheckSquare, 
  Bell, 
  BarChart3, 
  Layers,
  Search,
  Menu,
  ChevronRight,
  Github,
  Moon,
  Sun,
  Plus,
  ArrowRight,
  Settings,
  User,
  LogOut,
  Mail,
  Lock,
  Eye,
  EyeOff,
  SquareStack,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Input } from './components/Input';
import { Badge } from './components/Badge';
import { Modal } from './components/Modal';
import { Tabs } from './components/Tabs';
import { cn } from './lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

const sections = [
  { id: 'buttons', name: 'Buttons', icon: MousePointer2 },
  { id: 'inputs', name: 'Inputs & Forms', icon: Type },
  { id: 'cards', name: 'Cards', icon: CreditCard },
  { id: 'badges', name: 'Badges & Tags', icon: Layers },
  { id: 'overlays', name: 'Overlays', icon: SquareStack },
  { id: 'tabs', name: 'Tabs', icon: MessageSquare },
  { id: 'charts', name: 'Data Viz', icon: BarChart3 },
  { id: 'navigation', name: 'Navigation', icon: Menu },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('buttons');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('tab1');

  return (
    <div className="flex h-screen bg-zinc-50 font-sans text-zinc-900 overflow-hidden">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="bg-white border-r border-zinc-200 flex flex-col z-20"
      >
        <div className="p-6 flex items-center justify-between">
          <div className={cn("flex items-center gap-3 transition-opacity duration-200", !isSidebarOpen && "opacity-0")}>
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Plus className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-tight">Forge</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-zinc-100 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-zinc-500" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group",
                  isActive 
                    ? "bg-zinc-900 text-white shadow-lg shadow-zinc-200" 
                    : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                )}
              >
                <Icon className={cn("w-5 h-5 shrink-0", isActive ? "text-white" : "text-zinc-400 group-hover:text-zinc-900")} />
                {isSidebarOpen && <span className="font-medium text-sm">{section.name}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-100">
          <div className={cn("flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-50 transition-colors cursor-pointer", !isSidebarOpen && "justify-center")}>
            <div className="w-8 h-8 rounded-full bg-zinc-200 overflow-hidden">
              <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
            </div>
            {isSidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">Alex Rivera</p>
                <p className="text-xs text-zinc-500 truncate">Pro Developer</p>
              </div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-bottom border-zinc-200 px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              {sections.find(s => s.id === activeSection)?.name}
            </h1>
            <p className="text-xs text-zinc-500">Reusable components for modern web apps</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search components..." 
                className="pl-10 pr-4 py-2 bg-zinc-100 border-none rounded-full text-sm focus:ring-2 focus:ring-black transition-all w-64"
              />
            </div>
            <Button variant="outline" size="sm" className="rounded-full">
              <Github className="w-4 h-4 mr-2" />
              Star on GitHub
            </Button>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeSection === 'buttons' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card title="Button Variants" description="Different styles for various contexts.">
                    <div className="flex flex-wrap gap-4">
                      <Button>Primary Button</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="outline">Outline</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="danger">Danger</Button>
                    </div>
                  </Card>
                  <Card title="Button Sizes" description="From compact to prominent.">
                    <div className="flex flex-wrap items-center gap-4">
                      <Button size="sm">Small</Button>
                      <Button size="md">Medium</Button>
                      <Button size="lg">Large</Button>
                    </div>
                  </Card>
                  <Card title="Icon Buttons" description="Combining text with visual cues.">
                    <div className="flex flex-wrap gap-4">
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Item
                      </Button>
                      <Button variant="outline">
                        Next Step
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                      <Button variant="secondary" className="rounded-full w-10 h-10 p-0">
                        <Settings className="w-5 h-5" />
                      </Button>
                    </div>
                  </Card>
                  <Card title="Loading State" description="Providing feedback during async actions.">
                    <div className="flex flex-wrap gap-4">
                      <Button disabled className="opacity-70">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                        Processing...
                      </Button>
                    </div>
                  </Card>
                </div>
              )}

              {activeSection === 'inputs' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card title="Text Inputs" description="Standard form fields.">
                    <div className="space-y-4">
                      <Input label="Email Address" placeholder="alex@example.com" />
                      <Input label="Password" type="password" placeholder="••••••••" />
                      <Input label="Username" placeholder="alex_rivera" error="This username is already taken." />
                    </div>
                  </Card>
                  <Card title="Input Groups" description="Combining inputs with actions.">
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <Input placeholder="Search docs..." className="flex-1" />
                        <Button>Search</Button>
                      </div>
                      <div className="flex gap-2">
                        <div className="flex items-center px-3 border border-zinc-200 rounded-l-lg bg-zinc-50 text-zinc-500 text-sm border-r-0">
                          https://
                        </div>
                        <Input placeholder="example.com" className="rounded-l-none" />
                      </div>
                    </div>
                  </Card>
                  <Card title="Checkboxes & Radios" description="Selection components.">
                    <div className="space-y-4">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-5 h-5 rounded border border-zinc-300 flex items-center justify-center group-hover:border-black transition-colors">
                          <div className="w-2.5 h-2.5 bg-black rounded-sm" />
                        </div>
                        <span className="text-sm font-medium">Accept terms and conditions</span>
                      </label>
                      <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <div className="w-4 h-4 rounded-full border-2 border-black flex items-center justify-center">
                            <div className="w-2 h-2 bg-black rounded-full" />
                          </div>
                          <span className="text-sm">Option A</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer opacity-50">
                          <div className="w-4 h-4 rounded-full border-2 border-zinc-300" />
                          <span className="text-sm">Option B</span>
                        </label>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeSection === 'cards' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <Card 
                    title="Project Alpha" 
                    description="A high-performance dashboard for data analysis."
                    footer={
                      <div className="flex justify-between w-full items-center">
                        <Badge variant="success">Active</Badge>
                        <span className="text-xs text-zinc-500">Updated 2h ago</span>
                      </div>
                    }
                  >
                    <div className="h-32 bg-zinc-100 rounded-lg flex items-center justify-center mb-4">
                      <BarChart3 className="w-8 h-8 text-zinc-300" />
                    </div>
                    <p className="text-sm text-zinc-600">
                      This project focuses on real-time stream processing and visualization of complex datasets.
                    </p>
                  </Card>

                  <Card className="p-0 overflow-hidden group">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src="https://picsum.photos/seed/design/600/400" 
                        alt="Design" 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 text-white">
                        <p className="text-xs font-medium uppercase tracking-widest opacity-80">Architecture</p>
                        <h4 className="text-lg font-bold">Modern Minimalism</h4>
                      </div>
                    </div>
                    <div className="p-6">
                      <p className="text-sm text-zinc-600 mb-4">
                        Exploring the boundaries of spatial design in digital interfaces.
                      </p>
                      <Button variant="outline" size="sm" className="w-full">Read More</Button>
                    </div>
                  </Card>

                  <Card title="User Profile" description="Manage your account settings.">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-full bg-zinc-100 flex items-center justify-center">
                        <User className="w-6 h-6 text-zinc-400" />
                      </div>
                      <div>
                        <p className="font-semibold">Alex Rivera</p>
                        <p className="text-xs text-zinc-500">alex@forge.dev</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Button variant="ghost" size="sm" className="w-full justify-start">
                        <Settings className="w-4 h-4 mr-2" />
                        Settings
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50">
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </Button>
                    </div>
                  </Card>
                </div>
              )}

              {activeSection === 'badges' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card title="Status Badges" description="Indicating state and priority.">
                    <div className="flex flex-wrap gap-3">
                      <Badge>Default</Badge>
                      <Badge variant="secondary">Secondary</Badge>
                      <Badge variant="outline">Outline</Badge>
                      <Badge variant="success">Success</Badge>
                      <Badge variant="warning">Warning</Badge>
                      <Badge variant="error">Error</Badge>
                    </div>
                  </Card>
                  <Card title="Interactive Tags" description="Removable and clickable labels.">
                    <div className="flex flex-wrap gap-2">
                      {['React', 'Tailwind', 'TypeScript', 'Vite'].map(tag => (
                        <div key={tag} className="flex items-center gap-1.5 px-3 py-1 bg-zinc-100 rounded-full text-sm font-medium hover:bg-zinc-200 transition-colors cursor-pointer">
                          {tag}
                          <Plus className="w-3 h-3 rotate-45 text-zinc-400" />
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              )}

              {activeSection === 'overlays' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <Card title="Modals & Dialogs" description="Focused interaction for critical tasks.">
                    <div className="space-y-4">
                      <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
                      <Modal 
                        isOpen={isModalOpen} 
                        onClose={() => setIsModalOpen(false)}
                        title="Confirm Action"
                        footer={
                          <>
                            <Button variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                            <Button onClick={() => setIsModalOpen(false)}>Confirm</Button>
                          </>
                        }
                      >
                        <p className="text-sm text-zinc-600">
                          Are you sure you want to proceed with this action? This step cannot be undone and will affect your project settings.
                        </p>
                      </Modal>
                    </div>
                  </Card>
                  <Card title="Tooltips" description="Contextual information on hover.">
                    <div className="flex gap-4">
                      <div className="group relative">
                        <Button variant="outline">Hover Me</Button>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-zinc-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                          Useful information here
                          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-zinc-900" />
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeSection === 'tabs' && (
                <div className="grid grid-cols-1 gap-8">
                  <Card title="Tabbed Navigation" description="Switching between related views.">
                    <div className="space-y-8">
                      <Tabs 
                        tabs={[
                          { id: 'tab1', label: 'Overview' },
                          { id: 'tab2', label: 'Analytics' },
                          { id: 'tab3', label: 'Settings' },
                        ]}
                        activeTab={activeTab}
                        onChange={setActiveTab}
                      />
                      <div className="p-8 bg-zinc-50 rounded-2xl border border-zinc-200 min-h-[200px] flex items-center justify-center">
                        <p className="text-zinc-500 font-medium">
                          Content for {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeSection === 'charts' && (
                <div className="grid grid-cols-1 gap-8">
                  <Card title="Performance Overview" description="Monthly active users and growth metrics.">
                    <div className="h-[400px] w-full mt-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#000" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#000" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 12, fill: '#888' }} 
                            dy={10}
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fontSize: 12, fill: '#888' }} 
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#fff', 
                              borderRadius: '12px', 
                              border: '1px solid #e5e5e5',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                            }} 
                          />
                          <Area 
                            type="monotone" 
                            dataKey="value" 
                            stroke="#000" 
                            strokeWidth={2}
                            fillOpacity={1} 
                            fill="url(#colorValue)" 
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card className="bg-black text-white border-none">
                      <p className="text-zinc-400 text-xs font-medium uppercase tracking-wider">Total Revenue</p>
                      <h3 className="text-3xl font-bold mt-2">$128,430</h3>
                      <div className="flex items-center gap-2 mt-4">
                        <Badge variant="success" className="bg-emerald-500/20 text-emerald-400 border-none">+12.5%</Badge>
                        <span className="text-xs text-zinc-500">vs last month</span>
                      </div>
                    </Card>
                    <Card>
                      <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Active Sessions</p>
                      <h3 className="text-3xl font-bold mt-2">2,840</h3>
                      <div className="flex items-center gap-2 mt-4">
                        <Badge variant="error" className="bg-red-500/10 text-red-500 border-none">-3.2%</Badge>
                        <span className="text-xs text-zinc-500">vs last month</span>
                      </div>
                    </Card>
                    <Card>
                      <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider">Conversion Rate</p>
                      <h3 className="text-3xl font-bold mt-2">4.2%</h3>
                      <div className="flex items-center gap-2 mt-4">
                        <Badge variant="success" className="bg-emerald-500/10 text-emerald-500 border-none">+0.8%</Badge>
                        <span className="text-xs text-zinc-500">vs last month</span>
                      </div>
                    </Card>
                  </div>
                </div>
              )}

              {activeSection === 'navigation' && (
                <div className="grid grid-cols-1 gap-8">
                  <Card title="Navbar Patterns" description="Top navigation examples.">
                    <div className="space-y-8">
                      <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200 flex items-center justify-between">
                        <div className="flex items-center gap-8">
                          <div className="font-bold">LOGO</div>
                          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-500">
                            <a href="#" className="text-zinc-900">Home</a>
                            <a href="#" className="hover:text-zinc-900 transition-colors">Products</a>
                            <a href="#" className="hover:text-zinc-900 transition-colors">Solutions</a>
                            <a href="#" className="hover:text-zinc-900 transition-colors">Pricing</a>
                          </nav>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button variant="ghost" size="sm">Sign In</Button>
                          <Button size="sm">Get Started</Button>
                        </div>
                      </div>

                      <div className="p-4 bg-white rounded-xl border border-zinc-200 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 bg-zinc-900 rounded-lg" />
                          <div className="h-4 w-px bg-zinc-200 mx-2" />
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <span className="text-zinc-500">Projects</span>
                            <ChevronRight className="w-4 h-4 text-zinc-300" />
                            <span>Forge UI</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex -space-x-2">
                            {[1, 2, 3].map(i => (
                              <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-zinc-200 overflow-hidden">
                                <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                              </div>
                            ))}
                          </div>
                          <Button variant="secondary" size="sm" className="rounded-full">Share</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                  
                  <Card title="Breadcrumbs" description="Hierarchical navigation.">
                    <nav className="flex items-center gap-2 text-sm font-medium">
                      <a href="#" className="text-zinc-500 hover:text-zinc-900">Dashboard</a>
                      <ChevronRight className="w-4 h-4 text-zinc-300" />
                      <a href="#" className="text-zinc-500 hover:text-zinc-900">Components</a>
                      <ChevronRight className="w-4 h-4 text-zinc-300" />
                      <span className="text-zinc-900">Navigation</span>
                    </nav>
                  </Card>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
