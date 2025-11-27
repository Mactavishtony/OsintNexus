import React, { useState } from 'react';
import { TreeExplorer } from './components/TreeExplorer';
import { GeminiAdvisor } from './components/GeminiAdvisor';
import { osintData } from './data';
import { Search, Shield, Zap, Menu, Github } from 'lucide-react';
import { OsintNode } from './types';

export default function App() {
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Basic search filtering
  const filterNodes = (nodes: OsintNode[], query: string): OsintNode[] => {
    if (!query) return nodes;
    
    return nodes.reduce((acc: OsintNode[], node) => {
      const matches = node.name.toLowerCase().includes(query.toLowerCase()) || 
                      node.description?.toLowerCase().includes(query.toLowerCase());
      
      if (matches) {
        acc.push(node);
      } else if (node.children) {
        const filteredChildren = filterNodes(node.children, query);
        if (filteredChildren.length > 0) {
          acc.push({ ...node, children: filteredChildren });
        }
      }
      return acc;
    }, []);
  };

  const filteredData = {
    ...osintData,
    children: osintData.children ? filterNodes(osintData.children, searchQuery) : []
  };

  return (
    <div className="min-h-full flex flex-col relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      
      {/* Background Grid Effect - Fixed to screen so it doesn't scroll away or cut off */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      
      {/* Navbar */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-950/80 border-b border-white/5">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-3">
            <div className="bg-cyan-500/10 p-2 rounded-lg border border-cyan-500/20">
              <Shield className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">
                OSINT <span className="text-cyan-400">NEXUS</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">
                Intelligence Framework v2.0
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
             {/* Search Bar - Desktop */}
            <div className="hidden md:flex relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
              <div className="relative flex items-center">
                <Search className="absolute left-3 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Filter tools..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-900 text-sm text-slate-200 pl-9 pr-4 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-cyan-500 w-64 transition-all"
                />
              </div>
            </div>

            <button 
              onClick={() => setIsAdvisorOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-sm font-medium rounded-lg shadow-lg shadow-cyan-500/20 transition-all hover:scale-105"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">AI Advisor</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 relative z-10">
        
        {/* Intro Hero (Only show if no search) */}
        {!searchQuery && (
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
              Open Source Intelligence Gathering
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Navigate the comprehensive tree of OSINT tools. Select a category to expand resources or ask our AI Advisor for a guided strategy.
            </p>
          </div>
        )}

        {/* Tree Visualization */}
        <TreeExplorer data={filteredData} />

        {/* Empty State */}
        {filteredData.children && filteredData.children.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p className="text-lg">No tools found matching "{searchQuery}"</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-4 text-cyan-400 hover:underline"
            >
              Clear search
            </button>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 relative z-10">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} OSINT Nexus. Based on the original OSINT Framework.</p>
          <div className="flex justify-center gap-4 mt-4">
            <a href="#" className="hover:text-cyan-400 transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>

      {/* AI Drawer */}
      <GeminiAdvisor isOpen={isAdvisorOpen} onClose={() => setIsAdvisorOpen(false)} />

      {/* Floating Action Button (Mobile) */}
      <div className="md:hidden fixed bottom-6 right-6 z-30">
        <button 
          onClick={() => setIsAdvisorOpen(true)}
          className="p-4 bg-cyan-600 text-white rounded-full shadow-lg shadow-cyan-900/50 hover:bg-cyan-500 transition-transform hover:scale-110"
        >
          <Zap className="w-6 h-6 fill-current" />
        </button>
      </div>

    </div>
  );
}