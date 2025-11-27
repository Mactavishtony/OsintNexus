import React, { useState } from 'react';
import { OsintNode } from '../types';
import { 
  ChevronRight, 
  ChevronDown, 
  ExternalLink, 
  Folder, 
  Globe, 
  User, 
  Mail, 
  Network, 
  Share2, 
  Image, 
  FileText,
  Search,
  Hash,
  Phone,
  Briefcase,
  Bitcoin,
  Archive,
  Lock,
  FileCode,
  MapPin,
  MessageCircle,
  Video
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Icon mapping helper
const getIcon = (iconName?: string) => {
  switch (iconName) {
    case 'User': return <User className="w-5 h-5" />;
    case 'Mail': return <Mail className="w-5 h-5" />;
    case 'Globe': return <Globe className="w-5 h-5" />;
    case 'Network': return <Network className="w-5 h-5" />;
    case 'Share2': return <Share2 className="w-5 h-5" />;
    case 'Image': return <Image className="w-5 h-5" />;
    case 'FileText': return <FileText className="w-5 h-5" />;
    case 'Hash': return <Hash className="w-5 h-5" />;
    case 'Phone': return <Phone className="w-5 h-5" />;
    case 'Briefcase': return <Briefcase className="w-5 h-5" />;
    case 'Bitcoin': return <Bitcoin className="w-5 h-5" />;
    case 'Archive': return <Archive className="w-5 h-5" />;
    case 'Lock': return <Lock className="w-5 h-5" />;
    case 'FileCode': return <FileCode className="w-5 h-5" />;
    case 'MapPin': return <MapPin className="w-5 h-5" />;
    case 'MessageCircle': return <MessageCircle className="w-5 h-5" />;
    case 'Video': return <Video className="w-5 h-5" />;
    default: return <Folder className="w-5 h-5" />;
  }
};

interface NodeProps {
  node: OsintNode;
  depth?: number;
}

const NodeItem: React.FC<NodeProps> = ({ node, depth = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const isCategory = node.type === 'category';
  const hasChildren = node.children && node.children.length > 0;

  // Different styling based on depth
  const depthPadding = depth * 24;
  
  // Colors based on depth/type
  const borderColor = depth === 0 ? 'border-l-cyan-500' : 'border-l-slate-700 hover:border-l-cyan-400';
  const bgColor = depth === 0 ? 'bg-slate-900' : 'bg-transparent';

  return (
    <div className="w-full">
      <div 
        className={`
          group relative flex items-center p-3 my-1 rounded-r-lg border-l-4 transition-all duration-200 cursor-pointer
          ${borderColor} ${bgColor}
          ${isCategory ? 'hover:bg-slate-800/50' : 'hover:bg-cyan-900/20'}
        `}
        style={{ marginLeft: `${depthPadding}px` }}
        onClick={(e) => {
          e.stopPropagation();
          if (isCategory) setIsOpen(!isOpen);
          else if (node.url) window.open(node.url, '_blank');
        }}
      >
        {/* Connector Line for nested items */}
        {depth > 0 && (
          <div 
            className="absolute -left-3 top-1/2 w-3 h-px bg-slate-700 group-hover:bg-cyan-500/50 transition-colors"
            style={{ left: `-${24}px`, width: '24px' }}
          />
        )}

        <div className={`mr-3 ${isOpen ? 'text-cyan-400' : 'text-slate-400 group-hover:text-cyan-300'}`}>
          {isCategory ? (
            getIcon(node.icon)
          ) : (
            <div className="p-1 rounded bg-slate-800 group-hover:bg-cyan-900/30 transition-colors">
              <ExternalLink className="w-4 h-4 text-cyan-500" />
            </div>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className={`text-sm font-medium ${isCategory ? 'text-slate-200' : 'text-cyan-100'}`}>
              {node.name}
            </h3>
            {isCategory && hasChildren && (
              <div className="text-slate-500">
                {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </div>
            )}
          </div>
          {node.description && (
            <p className="text-xs text-slate-500 mt-0.5 font-light truncate max-w-[300px] md:max-w-lg">
              {node.description}
            </p>
          )}
        </div>
        
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-r-lg bg-gradient-to-r from-cyan-500/0 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>

      <AnimatePresence>
        {isOpen && hasChildren && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden relative"
          >
            {/* Vertical Guide Line */}
            <div 
              className="absolute left-0 top-0 bottom-0 w-px bg-slate-800"
              style={{ left: `${depthPadding + 11}px` }} 
            />
            
            <div className="flex flex-col">
              {node.children!.map((child) => (
                <NodeItem key={child.id} node={child} depth={depth + 1} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface TreeExplorerProps {
  data: OsintNode;
}

export const TreeExplorer: React.FC<TreeExplorerProps> = ({ data }) => {
  return (
    <div className="w-full max-w-4xl mx-auto pb-20">
      {data.children?.map((child) => (
        <NodeItem key={child.id} node={child} depth={0} />
      ))}
    </div>
  );
};