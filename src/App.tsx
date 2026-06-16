/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Terminal, 
  Layers, 
  Smartphone, 
  Code2, 
  Heart, 
  Database,
  ExternalLink,
  BookOpen,
  CheckCircle,
  FolderMinus,
  Download,
  Info
} from 'lucide-react';
import PhoneSimulator from './components/PhoneSimulator';
import DevHub from './components/DevHub';

export default function App() {
  const [activeFileId, setActiveFileId] = useState<string>('home_screen');

  const handleSelectFile = (fileId: string) => {
    setActiveFileId(fileId);
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8] text-slate-800 font-sans flex flex-col antialiased">
      
      {/* Decorative calm background elements */}
      <div className="absolute top-0 left-0 w-full h-[360px] bg-gradient-to-b from-indigo-50 via-indigo-50/40 to-transparent pointer-events-none z-0"></div>
      <div className="absolute top-[80px] left-[10%] w-[400px] h-[400px] bg-blue-300/10 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[200px] right-[5%] w-[350px] h-[350px] bg-emerald-200/10 rounded-full filter blur-[80px] pointer-events-none"></div>

      {/* Main Master Header */}
      <header className="w-full max-w-7xl mx-auto px-4 pt-8 pb-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-indigo-100 pb-5">
          <div className="space-y-1.5 text-left">
            <div className="flex items-center space-x-2.5">
              <span className="p-1.5 bg-gradient-to-tr from-indigo-500 to-purple-500 text-white rounded-lg flex items-center justify-center shadow-md">
                <Layers size={18} />
              </span>
              <h1 className="text-2xl font-black tracking-tight text-slate-850">
                Mind Mood Flutter Blueprint
              </h1>
              <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Prototype Ready
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
              An expert-level, calming, and minimalist mood tracking architecture using **Flutter, SQFlite SQLite**, and fine-tuned developer best practices.
            </p>
          </div>

          <div className="flex items-center space-x-2 self-start md:self-center">
            <span className="text-[11px] text-slate-400 font-bold bg-white/60 backdrop-blur-md border border-indigo-50 px-3 py-1.5 rounded-full flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Interactive Flutter Sandbox</span>
            </span>
          </div>
        </div>
      </header>

      {/* Workspace Grid Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 pb-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Mobile Device Simulator (cols: 5/12) */}
        <section className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full space-y-3">
            <div className="flex justify-between items-center px-1">
              <div className="flex items-center space-x-1.5 text-xs font-extrabold text-slate-600 uppercase tracking-widest">
                <Smartphone size={14} className="text-indigo-500" />
                <span>Live Interactive Prototype</span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium">Click to interact & log moods</span>
            </div>
            
            {/* Phone device component */}
            <PhoneSimulator 
              onSelectFile={handleSelectFile} 
              activeFileId={activeFileId} 
            />
          </div>
        </section>

        {/* Right Side: Developer Hub Files Explorer & Code Editor (cols: 7/12) */}
        <section className="lg:col-span-7 flex flex-col space-y-3">
          <div className="flex justify-between items-center px-1">
            <div className="flex items-center space-x-1.5 text-xs font-extrabold text-slate-600 uppercase tracking-widest">
              <Code2 size={14} className="text-indigo-500" />
              <span>Flutter / Dart Source Code Explorer</span>
            </div>
            <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 border border-indigo-100 rounded-md py-0.5 px-2">
              IDE View
            </span>
          </div>

          {/* DevHub Component */}
          <DevHub 
            onSelectFile={handleSelectFile} 
            activeFileId={activeFileId} 
          />
        </section>

      </main>

      {/* Technical Specifications Footer / Drawer Info */}
      <section className="w-full max-w-7xl mx-auto px-4 pb-12 relative z-10">
        <div className="bg-white border border-indigo-150 rounded-2xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Box 1: Highlights */}
          <div className="space-y-2 text-left">
            <div className="flex items-center space-x-2 text-indigo-600">
              <Database size={16} />
              <h3 className="text-xs font-black uppercase tracking-widest">100% Offline Database</h3>
            </div>
            <p className="text-[11px] text-slate-500 leading-normal">
              Uses the high-efficiency native **SQLite (sqflite)** interface for Flutter. Mood entries, emojis, and journal texts are serialized, saved, and queried without requiring any external cloud network calls.
            </p>
          </div>

          {/* Box 2: Styling */}
          <div className="space-y-2 text-left">
            <div className="flex items-center space-x-2 text-indigo-600">
              <Heart size={16} className="text-rose-500" />
              <h3 className="text-xs font-black uppercase tracking-widest">Aesthetic & Clean Design</h3>
            </div>
            <p className="text-[11px] text-slate-500 leading-normal">
              Built with soft pastel tones, high typography standards via **Google Fonts (Inter)**, smooth dynamic transitions, and modern rounded container cards that make daily journal check-ins calming and stress-free.
            </p>
          </div>

          {/* Box 3: Setup Instructions */}
          <div className="space-y-3 text-left">
            <h3 className="text-xs font-black text-indigo-600 uppercase tracking-widest flex items-center space-x-2">
              <Info size={15} />
              <span>How To Run This App</span>
            </h3>
            <div className="text-[10px] text-slate-500 leading-normal space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
              <p>1. Copy the <span className="font-semibold text-slate-700">pubspec.yaml</span> dependencies.</p>
              <p>2. Recreate the lib structure: <span className="font-semibold text-slate-700">models/</span>, <span className="font-semibold text-slate-700">screens/</span>, <span className="font-semibold text-slate-700">services/</span>, <span className="font-semibold text-slate-700">widgets/</span>.</p>
              <p>3. Run <code className="bg-slate-200/80 px-1 py-0.2 rounded font-mono text-slate-650 font-bold">flutter pub get</code> and launch your emulator!</p>
            </div>
          </div>

        </div>
      </section>

      {/* Small Legal / System Copyright */}
      <footer className="w-full py-4 border-t border-slate-200 bg-white/60 backdrop-blur-md mt-auto relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-slate-400 font-mono">
          <span>Mind Mood Tracker • Crafted for Professional Flutter Developers</span>
          <span>Released under Apache-2.0 License • June 2026</span>
        </div>
      </footer>

    </div>
  );
}
