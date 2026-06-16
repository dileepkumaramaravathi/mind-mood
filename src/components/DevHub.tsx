/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Folder, 
  FolderOpen, 
  FileCode, 
  Copy, 
  Check, 
  Terminal, 
  ChevronRight, 
  ChevronDown,
  ExternalLink,
  Cpu,
  Bookmark,
  Layers,
  BookOpen
} from 'lucide-react';
import { FlutterCodeFile, FileTreeNode } from '../types';
import { FLUTTER_FILES, FOLDER_TREE } from '../data';

interface DevHubProps {
  onSelectFile: (fileId: string) => void;
  activeFileId: string;
}

// Custom simple syntax highlighter to make Dart & YAML code look gorgeous
function HighlightCode({ code, language }: { code: string; language: string }) {
  if (language === 'yaml') {
    return (
      <pre className="text-slate-300 font-mono text-xs leading-5 overflow-x-auto whitespace-pre">
        <code>
          {code.split('\n').map((line, i) => {
            // Comments
            if (line.trim().startsWith('#')) {
              return <div key={i} className="text-slate-500 italic">{line}</div>;
            }
            // Key-values
            const colonIndex = line.indexOf(':');
            if (colonIndex !== -1 && !line.trim().startsWith('-')) {
              const key = line.substring(0, colonIndex);
              const val = line.substring(colonIndex);
              return (
                <div key={i}>
                  <span className="text-indigo-400 font-semibold">{key}</span>
                  <span className="text-teal-300">{val}</span>
                </div>
              );
            }
            return <div key={i}>{line}</div>;
          })}
        </code>
      </pre>
    );
  }

  // Dart syntax highlighter
  return (
    <pre className="text-slate-200 font-mono text-[11px] leading-5 overflow-x-auto whitespace-pre select-text">
      <code>
        {code.split('\n').map((line, i) => {
          // Empty line
          if (!line.trim()) return <div key={i} className="h-4"></div>;

          // Entire line comment
          if (line.trim().startsWith('//')) {
            return <div key={i} className="text-slate-500 italic font-normal">{line}</div>;
          }

          // Simple token matcher for syntax aesthetics
          const tokens = line.split(/(\s+|,|\(|\)|\{|\}|\[|\]|;|\.|=|<|>|'|")/);
          const elements = tokens.map((token, j) => {
            // Keyword matches
            const keywords = [
              'import', 'class', 'void', 'return', 'final', 'const', 'Future', 'async', 'await', 
              'dynamic', 'null', 'extends', 'override', 'this', 'if', 'else', 'switch', 'case', 
              'break', 'widget', 'super', 'factory', 'get', 'required', 'with'
            ];
            
            const nativeTypes = [
              'String', 'int', 'double', 'bool', 'Map', 'List', 'DateTime', 'Widget', 'BuildContext', 
              'ThemeData', 'ColorScheme', 'MaterialApp', 'Scaffold', 'Text', 'Icon', 'Container', 
              'ElevatedButton', 'Database', 'MoodEntry', 'State', 'StatefulWidget', 'StatelessWidget',
              'FutureBuilder', 'ListView', 'Card', 'Duration', 'Color'
            ];

            if (keywords.includes(token)) {
              return <span key={j} className="text-amber-400 font-bold">{token}</span>;
            }
            if (nativeTypes.includes(token)) {
              return <span key={j} className="text-indigo-300 font-medium">{token}</span>;
            }
            // Annotation/Override decorators
            if (token.startsWith('@')) {
              return <span key={j} className="text-purple-400 italic">{token}</span>;
            }
            // Code Strings
            if (token.startsWith("'") || token.endsWith("'") || token.startsWith('"') || token.endsWith('"')) {
              return <span key={j} className="text-emerald-300">{token}</span>;
            }
            // Numbers
            if (/^\d+$/.test(token)) {
              return <span key={j} className="text-teal-200">{token}</span>;
            }
            return token;
          });

          return <div key={i}>{elements}</div>;
        })}
      </code>
    </pre>
  );
}

export default function DevHub({ onSelectFile, activeFileId }: DevHubProps) {
  const [copied, setCopied] = useState(false);
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    'mind_mood': true,
    'lib': true,
    'models': true,
    'screens': true,
    'services': true,
    'widgets': true,
  });

  const activeFile = FLUTTER_FILES.find(f => f.id === activeFileId) || FLUTTER_FILES[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleNode = (nodeName: string) => {
    setExpandedNodes(prev => ({
      ...prev,
      [nodeName]: !prev[nodeName]
    }));
  };

  // Directory Tree Renderer
  const renderTree = (node: FileTreeNode, depth = 0) => {
    const isFolder = node.type === 'folder';
    const hasChildren = isFolder && node.children && node.children.length > 0;
    const isExpanded = expandedNodes[node.name] || false;
    const isSelectedFile = node.id === activeFileId;

    return (
      <div key={node.name} className="select-none">
        <div 
          onClick={() => {
            if (isFolder) {
              toggleNode(node.name);
            } else if (node.id) {
              onSelectFile(node.id);
            }
          }}
          style={{ paddingLeft: `${depth * 14 + 6}px` }}
          className={`flex items-center space-x-1.5 py-1 px-2 rounded-md font-mono text-xs cursor-pointer transition-colors ${
            isSelectedFile 
              ? 'bg-slate-700/60 text-indigo-400 border-l-2 border-indigo-500 font-semibold' 
              : 'text-slate-300 hover:bg-slate-800 hover:text-slate-100'
          }`}
        >
          {isFolder ? (
            <>
              <span className="text-slate-500">
                {isExpanded ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
              </span>
              <span className="text-slate-400">
                {isExpanded ? <FolderOpen size={14} className="text-amber-500" /> : <Folder size={14} className="text-indigo-400" />}
              </span>
              <span className="tracking-tight">{node.name}/</span>
            </>
          ) : (
            <>
              <span className="w-3"></span> {/* Spacer to match chevron size */}
              <FileCode size={13} className={isSelectedFile ? "text-indigo-400" : "text-slate-500"} />
              <span className="truncate">{node.name}</span>
            </>
          )}
        </div>

        {isFolder && isExpanded && hasChildren && (
          <div className="mt-0.5 space-y-0.5">
            {node.children!.map(child => renderTree(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[640px] md:h-[680px]">
      
      {/* Dev Hub Header */}
      <div className="px-5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
          <span className="text-xs font-bold text-slate-100 uppercase tracking-widest font-mono">
            DevHub Interface
          </span>
        </div>
        <div className="flex items-center space-x-3 text-slate-400 text-xs">
          <div className="flex items-center space-x-1.5">
            <span className="bg-slate-800 px-2 py-0.5 rounded text-[10px] text-slate-300 font-semibold uppercase tracking-wider">
              Flutter 3.x
            </span>
          </div>
        </div>
      </div>

      {/* Main Panel Content (Two Panel Layout - Tree & Editor) */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Side: Folder Explorer Pane */}
        <div className="w-52 border-r border-slate-800 bg-slate-950 p-3 overflow-y-auto hidden sm:block shrink-0 scrollbar-none">
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-1">
            <span>Project Files</span>
            <FolderOpen size={10} />
          </div>
          <div className="space-y-0.5">
            {renderTree(FOLDER_TREE)}
          </div>
          <div className="mt-14 p-2 bg-indigo-950/20 rounded-xl border border-indigo-900/40 text-[10px] text-indigo-300/80 space-y-1.5 shadow-sm">
            <div className="flex items-center space-x-1">
              <Cpu size={10} className="text-indigo-400 shrink-0" />
              <span className="font-bold text-indigo-400">Database Engine</span>
            </div>
            <p className="leading-relaxed">
              This system utilizes **SQLite** for zero-network persistence.
            </p>
          </div>
        </div>

        {/* Right Side: Code Editor Pane */}
        <div className="flex-1 bg-slate-900 flex flex-col min-w-0">
          
          {/* Mobile Selector Tab (Hidden on Tablet/Desktop, replaces Tree explorer) */}
          <div className="sm:hidden -mx-0.5 px-3 py-2 bg-slate-950/60 overflow-x-auto flex space-x-1.5 border-b border-slate-850 scrollbar-none">
            {FLUTTER_FILES.map(f => (
              <button
                key={f.id}
                onClick={() => onSelectFile(f.id)}
                className={`px-3 py-1 text-[10px] font-mono tracking-tight rounded-md whitespace-nowrap scroll-mx-4 transition-colors shrink-0 ${
                  activeFileId === f.id
                    ? 'bg-slate-800 text-indigo-400 border border-slate-700'
                    : 'text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>

          {/* Code Status Bar / Tabs */}
          <div className="px-4 py-2.5 bg-[#1e293b]/50 border-b border-slate-800 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <div className="flex items-center space-x-2 truncate">
              <span className="px-1.5 py-0.5 bg-slate-800 text-teal-300 font-bold rounded uppercase text-[8px]">
                {activeFile.language}
              </span>
              <span className="truncate font-semibold">{activeFile.path}</span>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleCopy}
              className={`flex items-center space-x-1.5 py-1 px-2.5 rounded-md text-[10px] font-bold tracking-wide transition-colors duration-150 cursor-pointer shadow-xs ${
                copied 
                  ? 'bg-emerald-500 text-white' 
                  : 'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-750 hover:text-slate-100'
              }`}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </motion.button>
          </div>

          {/* Code display workspace */}
          <div className="flex-1 overflow-auto p-4 bg-slate-950/40 relative">
            <div className="flex gap-4 min-w-max select-text">
              {/* Line Numbers gutter */}
              <div className="hidden md:flex flex-col text-right font-mono text-[10px] text-slate-600 border-r border-slate-800 px-2 select-none select-none">
                {activeFile.content.split('\n').map((_, idx) => (
                  <span key={idx} className="h-5">{idx + 1}</span>
                ))}
              </div>
              <div className="flex-1 min-w-0 pr-4">
                <HighlightCode code={activeFile.content} language={activeFile.language} />
              </div>
            </div>
          </div>

          {/* Editor Footer Status Bar */}
          <div className="px-4 py-1.5 bg-slate-950 font-mono text-[9px] text-slate-500 border-t border-slate-900 flex justify-between select-none">
            <span>Encoding: UTF-8</span>
            <span>Tab size: 2 spaces</span>
            <span className="text-indigo-400/80">✔ Clean Production Ready</span>
          </div>

        </div>

      </div>

    </div>
  );
}
