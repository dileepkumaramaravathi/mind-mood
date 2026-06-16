/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  History, 
  Leaf, 
  Trash2, 
  RefreshCw, 
  Sparkles, 
  Check, 
  Info, 
  Clock, 
  ArrowRight,
  Smile,
  AlertCircle,
  Brain,
  TrendingUp,
  Activity,
  Volume2,
  Camera,
  Award,
  Send,
  Zap,
  User,
  Sliders,
  Calendar,
  CheckSquare,
  ChevronRight,
  FileText,
  Play,
  Moon,
  Compass
} from 'lucide-react';
import { MoodEntry, Quote } from '../types';
import { QUOTES } from '../data';

interface PhoneSimulatorProps {
  onSelectFile: (fileId: string) => void;
  activeFileId: string;
}

const MOOD_OPTIONS = [
  { label: 'Terrible', emoji: '😫', level: 1, color: '#E57373', bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', activeBg: 'bg-red-100' },
  { label: 'Bad', emoji: '🙁', level: 2, color: '#FFFFD4D', bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', activeBg: 'bg-orange-100' },
  { label: 'Okay', emoji: '😐', level: 3, color: '#FFF176', bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', activeBg: 'bg-amber-100' },
  { label: 'Good', emoji: '🙂', level: 4, color: '#81C784', bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', activeBg: 'bg-emerald-100' },
  { label: 'Excellent', emoji: '😄', level: 5, color: '#64B5F6', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', activeBg: 'bg-blue-100' },
];

export default function PhoneSimulator({ onSelectFile, activeFileId }: PhoneSimulatorProps) {
  const [activeTab, setActiveTab] = useState<'checkin' | 'history' | 'ai_hub'>('checkin');
  const [logs, setLogs] = useState<MoodEntry[]>([]);
  const [selectedMoodIndex, setSelectedMoodIndex] = useState<number | null>(null);
  const [journalNote, setJournalNote] = useState('');
  const [quote, setQuote] = useState<Quote>(QUOTES[0]);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  
  // Notification States
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [reminderTime, setReminderTime] = useState('08:00 PM');
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [activeNotification, setActiveNotification] = useState<{title: string, message: string} | null>(null);

  // New Premium Advanced AI and Premium Features States
  const [aiCategoryId, setAiCategoryId] = useState<'dashboard' | 'coach' | 'diagnostic' | 'planner' | 'crisis'>('dashboard');
  const [chatInput, setChatInput] = useState('');
  const [chatList, setChatList] = useState<Array<{text: string, isUser: boolean, isAi?: boolean}>>([
    { text: "Hello! I'm your supportive AI mental coach. Ask me anything about your feelings or how to align your habits. I analyze your current mood logs automatically.", isUser: false }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  
  // Voice Emotion Simulator
  const [voiceRecordingState, setVoiceRecordingState] = useState<'idle' | 'recording' | 'analyzing' | 'done'>('idle');
  const [voiceResult, setVoiceResult] = useState<{emotion: string, confidence: number, frequency: string} | null>(null);
  
  // Face Camera Simulator
  const [cameraState, setCameraState] = useState<'idle' | 'active' | 'analyzing' | 'done'>('idle');
  const [faceResult, setFaceResult] = useState<{mood: string, confidence: number, stressIndex: number} | null>(null);

  // Deep Breathing pacing State
  const [breathingDuration, setBreathingDuration] = useState(4); // seconds per cycle phase
  const [breathingPhaseState, setBreathingPhaseState] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Hold Empty'>('Inhale');

  // Goal Tracker Suggestions State
  const [activeGoals, setActiveGoals] = useState<Array<{id: string, text: string, checked: boolean, points: number}>>([
    { id: 'goal-1', text: 'Drink 2L Hydration Water', checked: false, points: 15 },
    { id: 'goal-2', text: '10 Min Mindful Breathing', checked: true, points: 20 },
    { id: 'goal-3', text: 'Write down 3 gratitude entries', checked: false, points: 25 },
    { id: 'goal-4', text: 'Snooze screens an hour before bedtime', checked: false, points: 30 }
  ]);

  // Recovery Plan Progression State
  const [recoveryTasks, setRecoveryTasks] = useState<Array<{id: string, text: string, checked: boolean}>>([
    { id: 'rec-1', text: 'Review stressors with Coping assistant', checked: false },
    { id: 'rec-2', text: 'Settle Sleep-Mood correlation balance', checked: true },
    { id: 'rec-3', text: 'Lock-in 3 straight days of consistent logs', checked: false }
  ]);

  // Personality & Motivation preset
  const [personalityType, setPersonalityType] = useState<'INFJ' | 'ENFP' | 'INTJ' | 'INFP' | 'ENTJ'>('INFJ');
  const [customMotivation, setCustomMotivation] = useState("Your unique emotional profile glows with gentle cosmic light. Every small step forward builds lasting peace of mind.");

  // PDF Export visual loader state
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [showReportOverlay, setShowReportOverlay] = useState(false);
  const [reportDuration, setReportDuration] = useState<'weekly' | 'monthly'>('weekly');

  // Interactive breathing cycle interval
  useEffect(() => {
    let breathingInterval: any;
    if (activeTab === 'ai_hub' && aiCategoryId === 'coach') {
      breathingInterval = setInterval(() => {
        setBreathingPhaseState(prev => {
          if (prev === 'Inhale') return 'Hold';
          if (prev === 'Hold') return 'Exhale';
          if (prev === 'Exhale') return 'Hold Empty';
          return 'Inhale';
        });
      }, breathingDuration * 1000);
    }
    return () => clearInterval(breathingInterval);
  }, [activeTab, aiCategoryId, breathingDuration]);

  const handleTriggerTestAlert = () => {
    setActiveNotification({
      title: 'How is your mind today? 🌸',
      message: 'Take 30 seconds to log your feelings and write down your thoughts.'
    });
    setTimeout(() => {
      setActiveNotification(null);
    }, 4500);
  };

  // AI Chat message submission & response routing
  const handleSendChatMessage = () => {
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    const updatedChats = [...chatList, { text: userMsg, isUser: true }];
    setChatList(updatedChats);
    setChatInput('');
    setIsTyping(true);

    // AI Coaching Brain responding to keywords
    setTimeout(() => {
      let coachReply = "";
      const lower = userMsg.toLowerCase();
      
      if (lower.includes('stress') || lower.includes('anxious') || lower.includes('anxiety')) {
        coachReply = `I detect a rising stress pattern. Let's do a synchronized Deep Breathing cycle! Use the Pacing Pacer widget below with standard 4s intervals. Breathe in... Breathe out... 🌱`;
      } else if (lower.includes('sleep') || lower.includes('insomnia') || lower.includes('tired')) {
        coachReply = `Your sleep-mood correlation points to a 24% decrease in mood when sleep falls below 6.5 hours. I highly recommend completing the 'Snooze screens' goal in your Planner! 🌙`;
      } else if (lower.includes('exhausted') || lower.includes('burnout') || lower.includes('work')) {
        coachReply = `Avoid overexerting today. Your current Burnout Probability is calculated at 34%. Let's prioritize a micro-meditation of 5 minutes now to rest your neural circuitry.`;
      } else if (lower.includes('depressed') || lower.includes('sad') || lower.includes('bad')) {
        coachReply = `I am here holding space for you. Emotion is temporary—like wind in the valleys. Let's list a single positive thing in your Gratitude Assistant below, or try our custom self-care guidelines. You are doing great. 🌸`;
      } else {
        coachReply = `As an ${personalityType} personality tracker, your emotional growth revolves around deep, authentic self-awareness. What triggers this perspective today? I'm listening.`;
      }

      setChatList(prev => [...prev, { text: coachReply, isUser: false, isAi: true }]);
      setIsTyping(false);
    }, 1200);
  };

  // Voice recording mock runner
  const handleRecordVoice = () => {
    if (voiceRecordingState === 'idle') {
      setVoiceRecordingState('recording');
      setVoiceResult(null);
      // Simulate 2.5s recording
      setTimeout(() => {
        setVoiceRecordingState('analyzing');
        setTimeout(() => {
          setVoiceRecordingState('done');
          setVoiceResult({
            emotion: 'Calm, Centered Resonances',
            confidence: 91.2,
            frequency: '134 Hz (Perfect grounding frequency)'
          });
        }, 1500);
      }, 2500);
    } else {
      setVoiceRecordingState('idle');
    }
  };

  // Facial Camera search mock runner
  const handleScanFace = () => {
    if (cameraState === 'idle') {
      setCameraState('active');
      setFaceResult(null);
      setTimeout(() => {
        setCameraState('analyzing');
        setTimeout(() => {
          setCameraState('done');
          setFaceResult({
            mood: 'Slightly Fatigued/Stressed (Concentration lines detected)',
            confidence: 88.5,
            stressIndex: 42 // Out of 100
          });
        }, 1500);
      }, 3000);
    } else {
      setCameraState('idle');
    }
  };

  // Toggle Goal suggested checkbox list
  const handleToggleGoal = (id: string) => {
    setActiveGoals(prev => prev.map(g => {
      if (g.id === id) {
        const nextChecked = !g.checked;
        if (nextChecked) {
          // Trigger points notification
          setActiveNotification({
            title: 'Goal Completed! 🏆',
            message: `You earned +${g.points} mind coins! Overall score and Digital Twin status updated.`
          });
          setTimeout(() => setActiveNotification(null), 3000);
        }
        return { ...g, checked: nextChecked };
      }
      return g;
    }));
  };

  // Toggle Recovery Task checklist
  const handleToggleRecoveryTask = (id: string) => {
    setRecoveryTasks(prev => prev.map(t => t.id === id ? { ...t, checked: !t.checked } : t));
  };

  // Dynamic Motivation Generator based on average logs mood
  const handleGenerateCustomMotivation = () => {
    const expressions = [
      "No storm lasts forever. Your current stability index demonstrates excellent deep emotional recovery.",
      "The quiet moments are when the mind heals. Your daily consistency streak has triggered a +15% mindfulness reward!",
      "It is perfectly okay to experience low-energy waves. Your AI Digital Twin glows with high resilience capacity.",
      "Self-care is a brave, daily commitment. Continue logging journals to keep the pattern discovery engines fine-tuned!"
    ];
    const roll = Math.floor(Math.random() * expressions.length);
    setCustomMotivation(expressions[roll]);
  };

  // Trigger PDF Mock Report compilation loader
  const handleTriggerPdfExport = () => {
    setIsGeneratingReport(true);
    setTimeout(() => {
      setIsGeneratingReport(false);
      setShowReportOverlay(true);
    }, 1800);
  };
  
  // Real-time dynamic phone battery & signal states
  const [currentTimeStr, setCurrentTimeStr] = useState('12:00 PM');

  // Initialize and seed logs if empty
  useEffect(() => {
    const saved = localStorage.getItem('mind_mood_logs');
    if (saved) {
      try {
        setLogs(JSON.parse(saved));
      } catch (e) {
        setLogs([]);
      }
    } else {
      // Seed initial data
      const now = new Date();
      const seedEntries: MoodEntry[] = [
        {
          id: 'seed-1',
          date: new Date(now.getTime() - 24 * 60 * 60 * 1000 * 1).toISOString(), // 1 day ago
          moodLevel: 4,
          note: 'Had a wonderful stroll around the local quiet garden and enjoyed tea in the afternoon.',
          emoji: '🙂'
        },
        {
          id: 'seed-2',
          date: new Date(now.getTime() - 24 * 60 * 60 * 1000 * 2.5).toISOString(), // 2.5 days ago
          moodLevel: 3,
          note: 'Feeling slightly swamped with research projects, but completed my evening meditation perfectly.',
          emoji: '😐'
        },
        {
          id: 'seed-3',
          date: new Date(now.getTime() - 24 * 60 * 60 * 1000 * 4).toISOString(), // 4 days ago
          moodLevel: 5,
          note: 'Presented our app demo proposal successfully! Team was extremely excited about the progress.',
          emoji: '😄'
        }
      ];
      setLogs(seedEntries);
      localStorage.setItem('mind_mood_logs', JSON.stringify(seedEntries));
    }

    // Set first random quote
    shuffleQuote();
    
    // Update phone time
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // first hour should be 12
      setCurrentTimeStr(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  const shuffleQuote = () => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[randomIndex]);
  };

  const handleSaveState = () => {
    if (selectedMoodIndex === null) {
      alert('Please select how your mind is today first!');
      return;
    }

    const selectedOption = MOOD_OPTIONS[selectedMoodIndex];
    const newEntry: MoodEntry = {
      id: 'entry-' + Date.now(),
      date: new Date().toISOString(),
      moodLevel: selectedOption.level,
      note: journalNote.trim(),
      emoji: selectedOption.emoji,
    };

    const updatedLogs = [newEntry, ...logs];
    setLogs(updatedLogs);
    localStorage.setItem('mind_mood_logs', JSON.stringify(updatedLogs));

    // Success states
    setShowSuccessToast(true);
    setJournalNote('');
    setSelectedMoodIndex(null);

    // Inactivity warning reschedule confirmation trigger
    const testTimer = setTimeout(() => {
      setActiveNotification({
        title: 'Activity Registered ✨',
        message: 'Your 3-day inactivity alert has been successfully rescheduled in the background!'
      });
      setTimeout(() => {
        setActiveNotification(null);
      }, 4000);
    }, 1200);

    // Hide toast after 3 seconds
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 3500);
  };

  const handleDeleteEntry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = logs.filter(log => log.id !== id);
    setLogs(updated);
    localStorage.setItem('mind_mood_logs', JSON.stringify(updated));
  };

  const handleClearAll = () => {
    setLogs([]);
    localStorage.setItem('mind_mood_logs', JSON.stringify([]));
    setShowClearConfirm(false);
  };

  // Stats
  const totalChekins = logs.length;
  const averageLevel = totalChekins > 0 
    ? (logs.reduce((sum, current) => sum + current.moodLevel, 0) / totalChekins)
    : 0;

  const getAverageLabel = (val: number) => {
    if (val >= 4.5) return 'Excellent 😄';
    if (val >= 3.5) return 'Good 🙂';
    if (val >= 2.5) return 'Okay 😐';
    if (val >= 1.5) return 'Bad 🙁';
    if (val > 0) return 'Terrible 😫';
    return 'None yet';
  };

  return (
    <div className="flex flex-col items-center justify-center py-4 px-2 select-none w-full max-w-sm mx-auto">
      {/* Visual Device Frame */}
      <div className="relative w-full aspect-[9/19.5] max-w-[340px] bg-slate-900 rounded-[50px] p-3 shadow-2xl border-4 border-slate-800 ring-1 ring-slate-950 flex flex-col overflow-hidden">
        
        {/* Dynamic Notch / Ear Piece */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-30 flex items-center justify-center">
          <div className="w-12 h-1 bg-slate-800 rounded-full mb-1"></div>
          <div className="w-2.5 h-2.5 bg-indigo-950 rounded-full ml-2 mb-1 border border-slate-800"></div>
        </div>

        {/* Floating Side Action Buttons for Styling UI Mockup */}
        <div className="absolute top-24 -left-1 w-1 h-12 bg-slate-800 rounded-r z-20"></div>
        <div className="absolute top-40 -left-1 w-1 h-10 bg-slate-800 rounded-r z-20"></div>
        <div className="absolute top-28 -right-1 w-1 h-16 bg-slate-800 rounded-l z-20"></div>

        {/* Status Bar */}
        <div className="flex justify-between items-center px-6 pt-3 pb-2 text-[11px] font-bold text-slate-800 bg-[#F7F9FC] z-20 select-none">
          <span className="tracking-tight">{currentTimeStr.replace(' AM', '').replace(' PM', '')}</span>
          <div className="flex items-center space-x-1.5 pt-0.5">
            {/* Cellular Signal Mock */}
            <div className="flex items-end space-x-0.5 h-2.5">
              <span className="w-0.5 h-1 bg-slate-700 rounded-full"></span>
              <span className="w-0.5 h-1.5 bg-slate-700 rounded-full"></span>
              <span className="w-0.5 h-2 bg-slate-700 rounded-full"></span>
              <span className="w-0.5 h-2.5 bg-slate-700 rounded-full"></span>
            </div>
            {/* Wifi Mock */}
            <span className="text-slate-700 text-[10px]">5G</span>
            {/* Battery Mock */}
            <div className="relative w-5 h-2.5 border border-slate-700 rounded-sm p-0.5 flex items-center">
              <div className="w-[85%] h-full bg-slate-700 rounded-2xs"></div>
              <div className="absolute -right-0.5 top-0.5 w-[2px] h-[3px] bg-slate-700 rounded-r-xs"></div>
            </div>
          </div>
        </div>

        {/* Internal Screen Workspace */}
        <div className="flex-1 bg-[#F7F9FC] rounded-[38px] overflow-hidden flex flex-col relative text-slate-800 z-10">
          
          {/* High-Fidelity Push Notification Alert Sliding Banner */}
          <AnimatePresence>
            {activeNotification && (
              <motion.div
                initial={{ opacity: 0, y: -100, scale: 0.92 }}
                animate={{ opacity: 1, y: 12, scale: 1 }}
                exit={{ opacity: 0, y: -100, scale: 0.92 }}
                transition={{ type: 'spring', damping: 18, stiffness: 180 }}
                className="absolute top-1 left-3 right-3 bg-slate-900/95 backdrop-blur-md text-white rounded-2xl p-3.5 flex flex-col space-y-1.5 z-55 shadow-2xl border border-slate-800 text-left cursor-pointer"
                onClick={() => setActiveNotification(null)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="bg-indigo-600 text-white rounded-lg p-1 flex items-center justify-center">
                      <Leaf size={11} className="stroke-[2.5px]" />
                    </div>
                    <span className="text-[9px] font-black tracking-wider uppercase text-slate-300">MIND MOOD</span>
                  </div>
                  <span className="text-[8px] text-slate-400 font-bold">now</span>
                </div>
                <div>
                  <h4 className="text-[11px] font-extrabold text-slate-100">{activeNotification.title}</h4>
                  <p className="text-[9px] text-slate-300/95 leading-normal mt-0.5">{activeNotification.message}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Active Navigation Header */}
          <div className="px-5 pt-3 pb-3 flex justify-between items-center border-b border-slate-100 bg-[#F7F9FC]">
            <div className="flex items-center space-x-2">
              <span className="text-xl font-black bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                Mind Mood
              </span>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectFile(activeTab === 'checkin' ? 'home_screen' : 'history_screen')}
              title="Inspect Swift/Dart code for current screen"
              className="flex items-center space-x-1 py-1 px-2.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold border border-indigo-100 cursor-pointer shadow-xs hover:bg-indigo-100 transition-colors"
            >
              <Info size={11} className="animate-pulse" />
              <span>Dart API</span>
            </motion.button>
          </div>

          {/* Core Content Container (Views) */}
          <div className="flex-1 overflow-y-auto px-4 py-2 relative scrollbar-none">
            
            {/* View 1: CHECKIN SCREEN */}
            {activeTab === 'checkin' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Date Heading */}
                <div className="text-left mt-1">
                  <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </span>
                  <h2 className="text-lg font-extrabold text-slate-800 leading-tight">
                    How is your mind today?
                  </h2>
                </div>

                {/* Grid Emoji Selector */}
                <div className="grid grid-cols-5 gap-1 pt-1">
                  {MOOD_OPTIONS.map((item, index) => {
                    const isSelected = selectedMoodIndex === index;
                    return (
                      <motion.button
                        key={item.label}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.93 }}
                        onClick={() => setSelectedMoodIndex(index)}
                        className={`py-3.5 px-0.5 rounded-xl border flex flex-col items-center justify-center transition-all ${
                          isSelected
                            ? `${item.activeBg} border-indigo-400 ring-2 ring-indigo-100 ring-offset-0 scale-[1.03] shadow-xs`
                            : 'bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50'
                        } cursor-pointer`}
                      >
                        <span className="text-2xl mb-1.5">{item.emoji}</span>
                        <span className={`text-[9px] font-medium transition-colors ${
                          isSelected ? 'text-indigo-900 font-extrabold' : 'text-slate-400 font-normal'
                        }`}>
                          {item.label}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Journal field */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[11px] font-bold">
                    <label className="text-slate-600">Quick Journal Note</label>
                    <span className="text-slate-400 text-[10px]">Optional</span>
                  </div>
                  
                  <div className="bg-white border border-slate-200/80 rounded-xl p-2.5 shadow-2xs hover:border-slate-300 transition-all focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-400">
                    <textarea
                      value={journalNote}
                      onChange={(e) => setJournalNote(e.target.value)}
                      placeholder="Why do you feel this way or what went well today?"
                      className="w-full text-xs text-slate-700 bg-transparent outline-none border-none resize-none h-14 placeholder-slate-400 leading-relaxed font-sans"
                    />
                  </div>
                </div>

                {/* Save Mind State Button */}
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveState}
                  className={`w-full py-3 rounded-xl flex items-center justify-center space-x-2 font-bold text-xs transition-all tracking-wide cursor-pointer ${
                    selectedMoodIndex !== null 
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-100 hover:from-indigo-600 hover:to-purple-700' 
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300/40'
                  }`}
                >
                  <Sparkles size={13} className={selectedMoodIndex !== null ? 'animate-spin' : ''} />
                  <span>Save Mind State</span>
                </motion.button>

                {/* Check-in Reminders preferences card block */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-slate-600">Check-in Reminders</span>
                  <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 shadow-2xs space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2.5">
                        <div className="bg-indigo-50 text-indigo-600 p-1.5 rounded-lg">
                          <Clock size={14} className="stroke-[2.5px]" />
                        </div>
                        <div className="text-left">
                          <h4 className="text-[11px] font-extrabold text-slate-800">Daily Reminder Alarm</h4>
                          <p className="text-[9px] text-slate-400">
                            {remindersEnabled ? `Triggers daily at ${reminderTime}` : 'Reminders disabled'}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setRemindersEnabled(!remindersEnabled)}
                        className={`w-8 h-4 rounded-full p-0.5 transition-colors cursor-pointer flex items-center ${
                          remindersEnabled ? 'bg-indigo-600 justify-end' : 'bg-slate-200 justify-start'
                        }`}
                      >
                        <motion.div layout className="w-3 h-3 bg-white rounded-full shadow-xs" />
                      </button>
                    </div>

                    {remindersEnabled && (
                      <>
                        <div className="border-t border-slate-100 my-1 pt-2 flex justify-between items-center text-[10px]">
                          <span className="text-slate-400">Modify reminder timing:</span>
                          <button 
                            onClick={() => setShowTimePicker(!showTimePicker)}
                            className="bg-indigo-50 text-indigo-600 py-1 px-2.5 rounded-lg font-bold text-[10px] hover:bg-indigo-100 transition-colors"
                          >
                            {reminderTime}
                          </button>
                        </div>
                        {showTimePicker && (
                          <motion.div 
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-slate-50 border border-slate-100 rounded-lg p-2 flex flex-wrap gap-1 items-center justify-around"
                          >
                            {['07:00 AM', '12:00 PM', '06:00 PM', '08:00 PM', '10:00 PM'].map(time => (
                              <button
                                key={time}
                                onClick={() => {
                                  setReminderTime(time);
                                  setShowTimePicker(false);
                                }}
                                className={`text-[8px] font-extrabold px-1.5 py-1 rounded-md transition-colors ${
                                  reminderTime === time 
                                    ? 'bg-indigo-600 text-white' 
                                    : 'bg-white text-slate-600 border border-slate-150 hover:bg-slate-100'
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </>
                    )}

                    <div className="border-t border-slate-100 pt-2 flex justify-between items-center">
                      <span className="text-[8px] text-slate-400 max-w-[150px] leading-snug text-left">
                        Inactive warning alerts if tracker is skipped for 3 days.
                      </span>
                      <button
                        onClick={handleTriggerTestAlert}
                        className="text-[9px] font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 py-1 px-2 rounded-lg transition-colors cursor-pointer"
                      >
                        Test Alert
                      </button>
                    </div>
                  </div>
                </div>

                {/* Inline reference helper connecting code tab */}
                <div className="flex items-center space-x-2 p-2 bg-blue-50/50 rounded-lg border border-blue-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                  <p className="text-[9px] text-slate-500 leading-tight text-left">
                    Click <span className="font-semibold text-blue-600">Dart API</span> at the top to explore how this screen is styled in Flutter.
                  </p>
                </div>

                {/* Inspiration Section */}
                <div className="p-3.5 bg-gradient-to-br from-indigo-50/60 to-purple-50/40 rounded-2xl border border-indigo-100/40 mt-4 relative group">
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center space-x-1 text-slate-800">
                      <Sparkles size={12} className="text-indigo-500" />
                      <span className="text-[10px] font-black uppercase text-indigo-700 tracking-wider">
                        Daily Inspiration
                      </span>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1, rotate: 180 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={shuffleQuote}
                      className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50/80 rounded-full transition-colors cursor-pointer"
                    >
                      <RefreshCw size={11} />
                    </motion.button>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={quote.quote}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-1.5"
                    >
                      <p className="text-xs text-slate-600 leading-normal italic font-medium">
                        "{quote.quote}"
                      </p>
                      <p className="text-[9px] text-slate-500 text-right font-semibold">
                        — {quote.author}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            )}

            {/* View 2: HISTORY LOGS */}
            {activeTab === 'history' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                {/* Stats Dashboard */}
                <div className="grid grid-cols-2 gap-2 bg-white border border-slate-100 rounded-2xl p-3.5 shadow-2xs">
                  <div className="text-center space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Total Check-ins</span>
                    <span className="text-lg font-black text-slate-800 block">
                      {totalChekins}
                    </span>
                  </div>
                  <div className="w-[1px] h-8 bg-slate-100 justify-self-center self-center" />
                  <div className="text-center space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Average Mind</span>
                    <span className="text-[11px] font-extrabold text-indigo-600 block line-clamp-1 leading-normal">
                      {totalChekins > 0 ? getAverageLabel(averageLevel) : 'None logged'}
                    </span>
                  </div>
                </div>

                {/* Scrollable list & header */}
                <div className="flex justify-between items-center text-xs font-bold px-0.5">
                  <span className="text-slate-600 font-extrabold">Past Journals</span>
                  {logs.length > 0 && (
                    <button 
                      onClick={() => setShowClearConfirm(true)}
                      className="text-red-500 text-[10px] flex items-center space-x-1 cursor-pointer hover:underline"
                    >
                      <Trash2 size={10} />
                      <span>Clear All</span>
                    </button>
                  )}
                </div>

                {logs.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-10 px-4 text-center rounded-2xl bg-white border border-dashed border-slate-200">
                    <div className="w-12 h-12 bg-indigo-50 text-indigo-400 rounded-full flex items-center justify-center mb-3">
                      <Leaf size={24} className="opacity-70 animate-pulse" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-700">No entries yet</h4>
                    <p className="text-[10px] text-slate-400 mt-1 max-w-[190px]">
                      Your mood check-ins and journal notes will be saved and displayed here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-0.5 scrollbar-thin">
                    <AnimatePresence>
                      {logs.map((log) => {
                        const dateObj = new Date(log.date);
                        const displayDate = dateObj.toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric' 
                        }) + ' • ' + dateObj.toLocaleTimeString('en-US', { 
                          hour: 'numeric', 
                          minute: '2-digit' 
                        });

                        // Recover matching color for style display
                        const matchedMood = MOOD_OPTIONS.find(m => m.level === log.moodLevel) || MOOD_OPTIONS[3];

                        return (
                          <motion.div
                            key={log.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white border border-slate-100 rounded-xl p-3 flex gap-3 shadow-3xs cursor-pointer relative group"
                          >
                            <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${matchedMood.bg} border ${matchedMood.border}`}>
                              <span className="text-lg">{log.emoji}</span>
                            </div>
                            
                            <div className="flex-1 min-w-0 pr-4 space-y-0.5">
                              <div className="flex justify-between items-center text-[10px] font-bold">
                                <span className={matchedMood.text}>{matchedMood.label}</span>
                                <span className="text-slate-400 font-medium text-[9px]">{displayDate}</span>
                              </div>
                              <p className="text-[11px] text-slate-600 leading-relaxed font-sans line-clamp-3">
                                {log.note ? log.note : <span className="italic text-slate-400">No journal note added for check-in.</span>}
                              </p>
                            </div>

                            <button
                              onClick={(e) => handleDeleteEntry(log.id, e)}
                              className="absolute top-2.5 right-2 px-1 py-1 bg-red-50 text-red-400 rounded-md hover:text-red-700 hover:bg-red-100 transition-colors duration-150 cursor-pointer"
                              title="Delete entry"
                            >
                              <Trash2 size={11} />
                            </button>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
                
                {/* SQFlite Local database notification */}
                <div className="p-2.5 rounded-lg border border-teal-100/60 bg-teal-50/50 flex items-start space-x-2">
                  <div className="mt-0.5 text-teal-600 font-extrabold text-[10px] uppercase">
                    SQFLite SQLite Log:
                  </div>
                  <p className="text-[9px] text-slate-500 leading-tight">
                    In the Flutter app, this history is loaded automatically from local SQLite files via <span onClick={() => onSelectFile('database_service')} className="font-semibold text-indigo-600 cursor-pointer underline">database_service.dart</span>.
                  </p>
                </div>
              </motion.div>
            )}

            {/* View 3: PREMIUM AI HUB (Material Design 3 Dark Mode Theme) */}
            {activeTab === 'ai_hub' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-3.5 pb-4 text-left"
              >
                {/* Horizontal Navigation Categories for M3 AI Modules */}
                <div className="flex space-x-1.5 overflow-x-auto pb-1 -mx-2 px-2 scrollbar-none">
                  {[
                    { id: 'dashboard', label: 'Monitor', icon: Activity },
                    { id: 'coach', label: 'AI Coach', icon: Sparkles },
                    { id: 'diagnostic', label: 'Assess', icon: Brain },
                    { id: 'planner', label: 'Plan', icon: Sliders },
                    { id: 'crisis', label: 'Rescue', icon: AlertCircle }
                  ].map(cat => {
                    const isPassed = aiCategoryId === cat.id;
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setAiCategoryId(cat.id as any)}
                        className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                          isPassed 
                            ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-sm shadow-violet-900/40' 
                            : 'bg-violet-950/20 text-violet-300 border border-violet-900/30 hover:bg-violet-900/20'
                        }`}
                      >
                        <Icon size={10} className={isPassed ? 'animate-pulse' : ''} />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* SUB-VIEW 1: MONITOR & ANALYTICS DASHBOARD */}
                {aiCategoryId === 'dashboard' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                    {/* [14] AI Wellness Score Indicator Card */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 relative overflow-hidden">
                      <div className="absolute top-[10px] right-[10px] w-12 h-12 bg-violet-600/10 rounded-full filter blur-md"></div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest block">AI Wellness Score</span>
                          <span className="text-[28px] font-black text-white leading-none mt-1 block">
                            {logs.length > 0 ? Math.min(98, 72 + logs.length * 4) : 74}
                            <span className="text-xs text-slate-500 font-normal">/100</span>
                          </span>
                          <p className="text-[8.5px] text-slate-400 mt-1 max-w-[170px] leading-normal">
                            [14] Dynamic index calculated based on consistency, log variance, and positive keyword ratios.
                          </p>
                        </div>
                        {/* [30] AI Digital Twin Glowing Sphere */}
                        <div className="flex flex-col items-center">
                          <motion.div 
                            animate={{ scale: [1, 1.05, 1], rotate: 360 }}
                            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                            className="w-14 h-14 rounded-full bg-gradient-to-tr from-violet-500 via-fuchsia-500 to-cyan-400 p-0.5 shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                          >
                            <div className="w-full h-full bg-[#121128] rounded-full flex flex-col items-center justify-center">
                              <Sparkles size={11} className="text-violet-300 animate-pulse" />
                              <span className="text-[7.5px] font-black text-violet-300 tracking-wider">INFJ</span>
                            </div>
                          </motion.div>
                          <span className="text-[8px] text-slate-400 font-bold mt-1 uppercase tracking-widest leading-none">Twin Sync</span>
                        </div>
                      </div>
                    </div>

                    {/* [1] AI Mood Prediction & [24] Forecast Dashboard */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">Prediction & Forecast</span>
                        <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-900/40 text-[7px] font-black uppercase px-1.5 py-0.5 rounded-md">
                          [1] Prediction Active
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-violet-950/20 p-2 rounded-xl border border-violet-900/15">
                          <span className="text-[8px] text-slate-500 block">Tomorrow's Pred:</span>
                          <span className="text-xs font-black text-white block mt-0.5">Good State 🙂</span>
                        </div>
                        <div className="bg-violet-950/20 p-2 rounded-xl border border-violet-900/15">
                          <span className="text-[8px] text-slate-500 block">AI Confidence Score:</span>
                          <span className="text-xs font-black text-emerald-400 block mt-0.5">88.2% Accurate</span>
                        </div>
                      </div>

                      {/* Dynamic SVG Trend Graph Chart */}
                      <div className="space-y-1">
                        <span className="text-[8px] text-slate-400">[24] Future Emotional Forecast Timeline (4 Days):</span>
                        <div className="h-16 w-full bg-violet-950/10 rounded-xl relative overflow-hidden flex items-end">
                          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0,80 Q25,35 50,60 T100,20 L100,100 L0,100 Z" fill="url(#violet-gradient)" opacity="0.15" />
                            <path d="M0,80 Q25,35 50,60 T100,20" fill="none" stroke="#8B5CF6" strokeWidth="2.5" />
                            {/* Points */}
                            <circle cx="25" cy="50" r="2.5" fill="#A855F7" />
                            <circle cx="50" cy="60" r="2.5" fill="#8B5CF6" />
                            <circle cx="100" cy="20" r="2.5" fill="#38BDF8" />
                          </svg>
                          <div className="absolute inset-x-0 bottom-1.5 flex justify-between px-3 text-[7.5px] font-mono text-slate-500">
                            <span>Mon (Today)</span>
                            <span>Tue</span>
                            <span>Wed</span>
                            <span>Thu (Forecast)</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* [8] Sleep-Mood & [9] Productivity Analytics Card */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-2">
                      <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest block">AI Multivariable Correlation</span>
                      
                      {/* [8] Sleep Correlation */}
                      <div className="flex justify-between items-center p-2 bg-slate-900/60 rounded-xl border border-violet-950/10 text-[9px]">
                        <div className="flex items-center space-x-2">
                          <div className="bg-indigo-950/60 text-indigo-400 p-1 rounded-md">
                            <Moon size={11} />
                          </div>
                          <div className="text-left">
                            <h5 className="font-extrabold text-slate-200">Sleep Correlation</h5>
                            <span className="text-[7.5px] text-slate-400">Comparing Rest Hours against mood checks</span>
                          </div>
                        </div>
                        <span className="text-violet-300 font-bold">7.8 hrs peak</span>
                      </div>

                      {/* [9] Productivity Correlation */}
                      <div className="flex justify-between items-center p-2 bg-slate-900/60 rounded-xl border border-violet-950/10 text-[9px]">
                        <div className="flex items-center space-x-2">
                          <div className="bg-pink-950/60 text-pink-400 p-1 rounded-md">
                            <Activity size={11} />
                          </div>
                          <div className="text-left">
                            <h5 className="font-extrabold text-slate-200">Focus Productivity Gain</h5>
                            <span className="text-[7.5px] text-slate-400">High focus days boost mood +22%</span>
                          </div>
                        </div>
                        <span className="text-violet-300 font-bold">Optimal: 6 hrs focus</span>
                      </div>

                      <p className="text-[8px] text-slate-400 leading-normal bg-violet-950/10 p-2 rounded-lg italic">
                        "Your best days occur when Sleep values exceed 7.2 hrs and screen times are snoozed at least 45 minutes prior."
                      </p>
                    </div>

                    {/* [23] Calendar-Based Mood Heatmap & [15] Stability Index */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">[23] 30-Day Mood Heatmap</span>
                        <div className="text-right text-[9px]">
                          <span className="text-slate-400 block leading-none">Stability Index:</span>
                          <span className="font-bold text-teal-400 mt-0.5 block">84% Stable (High)</span>
                        </div>
                      </div>

                      {/* Beautiful 7x4 Calendar visual block */}
                      <div className="grid grid-cols-7 gap-1.5 pt-1 justify-items-center">
                        {Array.from({ length: 28 }).map((_, i) => {
                          // Different random mood opacity colors
                          const colorArr = ['bg-slate-800', 'bg-violet-950', 'bg-violet-800', 'bg-indigo-600', 'bg-emerald-500', 'bg-cyan-500'];
                          const levelIdx = (i * 3 + 4) % colorArr.length;
                          return (
                            <div 
                              key={i} 
                              className={`w-4 h-4 rounded-md ${colorArr[levelIdx]} border border-white/5 transition-transform hover:scale-110 cursor-pointer`}
                              title={`Day ${i+1}: Mood level logged`}
                            />
                          );
                        })}
                      </div>
                      <div className="flex justify-between items-center text-[7.5px] text-slate-500 px-0.5">
                        <span>Low Energy</span>
                        <div className="flex space-x-1">
                          <div className="w-1.5 h-1.5 bg-slate-800 rounded-2xs" />
                          <div className="w-1.5 h-1.5 bg-violet-800 rounded-2xs" />
                          <div className="w-1.5 h-1.5 bg-indigo-600 rounded-2xs" />
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-2xs" />
                        </div>
                        <span>Peak Zen</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* SUB-VIEW 2: AI PERSONAL WELLNESS COACH & COMPANION CHAT */}
                {aiCategoryId === 'coach' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                    {/* [2] AI Personalized Daily Recommendation Prompt */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-2.5 flex items-center space-x-2">
                      <div className="bg-violet-600/20 text-violet-400 p-2 rounded-xl shrink-0">
                        <Sparkles size={16} className="animate-spin" />
                      </div>
                      <div className="text-[9.5px] leading-normal text-slate-355 text-left">
                        <span className="font-extrabold text-white uppercase block tracking-wider mb-0.5">[2] Coach Daily Plan</span>
                        Suggesting a <span className="font-semibold text-violet-400">4-cycle breathing rhythm</span>, a hydration lock, and 10 minutes of light posture stretches.
                      </div>
                    </div>

                    {/* [20] AI Conversation Chat area */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3 flex flex-col space-y-2 h-[220px]">
                      <div className="flex justify-between items-center text-[9px] border-b border-violet-950/50 pb-1.5">
                        <div className="flex items-center space-x-1.5 font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span className="text-slate-300">Companion Chat</span>
                        </div>
                        {/* [29] Personality type config selector */}
                        <div className="bg-violet-950/60 rounded-md border border-violet-800/20 px-1 pt-0.5 pb-0.5">
                          <select 
                            value={personalityType} 
                            onChange={(e) => setPersonalityType(e.target.value as any)}
                            className="bg-transparent border-none text-[8.5px] text-violet-300 font-extrabold outline-none cursor-pointer"
                          >
                            <option value="INFJ">INFJ (Calming)</option>
                            <option value="ENFP">ENFP (Motivator)</option>
                            <option value="INTJ">INTJ (Rational)</option>
                            <option value="INFP">INFP (Meditative)</option>
                          </select>
                        </div>
                      </div>

                      {/* Chat messages listing container */}
                      <div className="flex-1 overflow-y-auto space-y-2 pr-0.5 scrollbar-thin text-[10px]">
                        {chatList.map((chat, idx) => (
                          <div 
                            key={idx} 
                            className={`flex ${chat.isUser ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`p-2.5 rounded-2xl max-w-[85%] leading-relaxed ${
                              chat.isUser 
                                ? 'bg-indigo-600 text-white rounded-br-none' 
                                : 'bg-slate-900 text-slate-205 border border-violet-950/30 rounded-bl-none'
                            }`}>
                              {chat.text}
                            </div>
                          </div>
                        ))}
                        {isTyping && (
                          <div className="flex justify-start items-center space-x-1 p-2 bg-slate-900 rounded-xl max-w-[60px]">
                            <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce"></span>
                            <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce delay-100"></span>
                            <span className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce delay-200"></span>
                          </div>
                        )}
                      </div>

                      {/* Message submit field */}
                      <form 
                        onSubmit={(e) => { e.preventDefault(); handleSendChatMessage(); }}
                        className="flex space-x-1.5 pt-2 border-t border-violet-950/40"
                      >
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          placeholder="Type 'I feel stressed' to test companion..."
                          className="flex-1 bg-slate-900 border border-violet-950/30 rounded-xl px-2.5 py-1.5 text-[10.5px] text-white outline-none placeholder-slate-500 focus:border-violet-500 transition-colors"
                        />
                        <button 
                          type="submit"
                          className="bg-violet-600 hover:bg-violet-700 text-white p-2 rounded-xl transition-colors cursor-pointer shrink-0"
                        >
                          <Send size={11} />
                        </button>
                      </form>
                    </div>

                    {/* [6] Coping Strategy Generator: Interactive Deep Breathing Circle */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">[6] Deep Breathing Pacer</span>
                        <span className="text-[9px] bg-violet-950/70 border border-violet-850 px-2 py-0.5 rounded-md font-bold text-slate-300">
                          {breathingDuration}s Intervals
                        </span>
                      </div>

                      <div className="flex items-center justify-between py-1 bg-slate-900/40 rounded-2xl px-3 border border-violet-950/10">
                        {/* Expanding Circular animation bubble based on breathing Phase */}
                        <div className="flex items-center space-x-4">
                          <motion.div 
                            animate={{
                              scale: breathingPhaseState === 'Inhale' 
                                ? 1.4 
                                : breathingPhaseState === 'Hold' 
                                  ? 1.4 
                                  : breathingPhaseState === 'Exhale' 
                                    ? 0.9 
                                    : 0.9,
                              backgroundColor: breathingPhaseState === 'Inhale' ? '#8B5CF6' : '#14B8A6'
                            }}
                            transition={{ duration: breathingDuration, ease: 'easeInOut' }}
                            className="w-12 h-12 rounded-full flex items-center justify-center text-[9px] font-black text-white p-1"
                          >
                            <Sparkles size={11} className="stroke-[3px]" />
                          </motion.div>
                          <div className="text-left">
                            <h4 className="text-[11.5px] font-black text-white">{breathingPhaseState}</h4>
                            <p className="text-[8.5px] text-slate-400">Match your respiratory cycles calmly.</p>
                          </div>
                        </div>

                        {/* Speed regulators */}
                        <div className="flex space-x-1.5">
                          {[3, 4, 5].map(s => (
                            <button
                              key={s}
                              onClick={() => setBreathingDuration(s)}
                              className={`text-[8.5px] font-bold px-2 py-1 rounded-md transition-all ${
                                breathingDuration === s 
                                  ? 'bg-violet-600 text-white font-extrabold' 
                                  : 'bg-slate-800 text-slate-400 hover:bg-slate-750'
                              }`}
                            >
                              {s}s
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* [10] AI Motivation Generator & [11] Gratitude Journal Assistant */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-3">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-bold text-violet-400 uppercase tracking-widest">[10] Personal Motivation</span>
                        <button 
                          onClick={handleGenerateCustomMotivation}
                          className="text-[9px] font-bold text-violet-300 flex items-center space-x-1 hover:underline cursor-pointer"
                        >
                          <RefreshCw size={9} className="animate-spin inline" />
                          <span>Generate Motivation</span>
                        </button>
                      </div>

                      <p className="text-[10px] text-slate-205 leading-relaxed bg-slate-900 border border-violet-950/20 p-2.5 rounded-xl italic text-left">
                        "{customMotivation}"
                      </p>

                      {/* [11] Gratitude Promoter */}
                      <div className="border-t border-violet-950/40 pt-2.5">
                        <span className="text-[9px] text-slate-400 font-bold block mb-1">[11] Active Reflection Prompter</span>
                        <div className="bg-slate-900/60 border border-violet-950/25 p-2 rounded-xl text-[9px] text-slate-300">
                          <span className="font-extrabold block text-violet-300 mb-0.5">Gratitude Question:</span>
                          "Describe one calming element of nature you noticed during today's transitions."
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* SUB-VIEW 3: AI MENTAL HEALTH DIAGNOSTICS & ASSESSMENTS */}
                {aiCategoryId === 'diagnostic' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                    {/* [3] AI Mental Health Risk Analysis card */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-1.5">
                          <div className="bg-rose-950 text-rose-500 p-1 rounded-md">
                            <AlertCircle size={12} />
                          </div>
                          <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest">[3] Stress Diagnostic Warning</span>
                        </div>
                        <span className="bg-emerald-950/50 text-emerald-400 text-[8px] font-black px-1.5 py-0.5 rounded border border-emerald-900/40">
                          Safe Margin Logged
                        </span>
                      </div>

                      <div className="space-y-1.5 py-1">
                        <div className="flex justify-between text-[9px] font-bold text-slate-300">
                          <span>Instability Rating Score:</span>
                          <span>Low Instability (14%)</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 w-[14%]" />
                        </div>
                      </div>

                      {/* [7] AI Burnout Detection System */}
                      <div className="border-t border-violet-950/30 pt-2 space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-[9px] text-slate-400 font-bold">[7] Burnout Risk Probability</span>
                          <span className="text-[10.5px] font-black text-amber-400">34% Probable</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-amber-500 w-[34%]" />
                        </div>
                        <p className="text-[8px] text-slate-400 leading-normal bg-amber-950/15 p-2 rounded-lg border border-amber-900/10 mt-1">
                          Warning: Heavy stress triggers cataloged Monday mornings. Rest and sleep optimization are highly advised.
                        </p>
                      </div>
                    </div>

                    {/* [21] Voice Emotion Analysis Interface */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-3">
                      <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest block">[21] Voice Emotion Recording</span>
                      
                      <div className="bg-slate-900 rounded-xl p-2.5 flex items-center justify-between border border-violet-950/20">
                        <div className="text-left">
                          <span className="text-[9.5px] font-extrabold text-white block">Microphone Analyzer</span>
                          <span className="text-[7.5px] text-slate-400">Record 5s spoken reflection</span>
                        </div>

                        <button 
                          onClick={handleRecordVoice}
                          className={`py-1 px-3.5 rounded-lg text-[9px] font-extrabold cursor-pointer transition-all ${
                            voiceRecordingState === 'recording'
                              ? 'bg-rose-600 text-white animate-pulse'
                              : voiceRecordingState === 'analyzing'
                                ? 'bg-amber-600 text-white animate-bounce'
                                : 'bg-violet-600 hover:bg-violet-700 text-white'
                          }`}
                        >
                          {voiceRecordingState === 'idle' && 'Record Mic'}
                          {voiceRecordingState === 'recording' && 'Recording...'}
                          {voiceRecordingState === 'analyzing' && 'Analyzing...'}
                          {voiceRecordingState === 'done' && 'Re-record'}
                        </button>
                      </div>

                      {/* Visual active audio waves during recording or results */}
                      {voiceRecordingState === 'recording' && (
                        <div className="flex justify-center items-end space-x-1 h-8 pt-1">
                          {[0.7, 0.4, 0.9, 0.5, 0.8, 0.3, 0.8, 0.6].map((scale, i) => (
                            <motion.div 
                              key={i}
                              animate={{ height: [`${10*scale}px`, `${28*scale}px`, `${10*scale}px`] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.08 }}
                              className="w-1.5 bg-violet-500 rounded-full"
                            />
                          ))}
                        </div>
                      )}

                      {voiceResult && voiceRecordingState === 'done' && (
                        <motion.div 
                          initial={{ opacity: 0, y: 5 }} 
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-violet-950/30 border border-violet-900/30 p-2 rounded-xl text-[9.5px] text-slate-205 text-left space-y-1"
                        >
                          <div><span className="text-slate-400 font-bold">Detected Tone:</span> <span className="font-extrabold text-white">{voiceResult.emotion}</span></div>
                          <div><span className="text-slate-400 font-bold">Resonances:</span> <span className="text-violet-300">{voiceResult.frequency}</span></div>
                          <div><span className="text-slate-400 font-bold">Accuracy confidence:</span> <span className="text-emerald-400">{voiceResult.confidence}%</span></div>
                        </motion.div>
                      )}
                    </div>

                    {/* [22] Facial Emotion Camera Scanner Interface */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-3">
                      <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest block">[22] Facial Camera Scanner</span>
                      
                      <div className="bg-slate-900 rounded-xl p-2.5 flex items-center justify-between border border-violet-950/20">
                        <div className="text-left">
                          <span className="text-[9.5px] font-extrabold text-white block">Front Lens Analyzer</span>
                          <span className="text-[7.5px] text-slate-400">Capture face geometry patterns</span>
                        </div>

                        <button 
                          onClick={handleScanFace}
                          className={`py-1 px-3.5 rounded-lg text-[9px] font-extrabold cursor-pointer transition-all ${
                            cameraState === 'active'
                              ? 'bg-rose-600 text-white animate-pulse'
                              : cameraState === 'analyzing'
                                ? 'bg-amber-600 text-white animate-bounce'
                                : 'bg-violet-600 hover:bg-violet-700 text-white'
                          }`}
                        >
                          {cameraState === 'idle' && 'Turn on Lens'}
                          {cameraState === 'active' && 'Scanning...'}
                          {cameraState === 'analyzing' && 'Analyzing...'}
                          {cameraState === 'done' && 'Re-scan'}
                        </button>
                      </div>

                      {/* Displaying visual mockup camera frame with alignment silhouette lines */}
                      {cameraState === 'active' && (
                        <div className="relative w-full aspect-square max-w-[150px] mx-auto border-2 border-dashed border-violet-500 rounded-full flex items-center justify-center bg-slate-950 overflow-hidden">
                          <div className="absolute inset-x-0 h-0.5 bg-cyan-400 animate-bounce" />
                          {/* Circle silhouette outline */}
                          <div className="w-16 h-16 border-2 border-violet-800 rounded-full opacity-60 flex items-center justify-center">
                            <Camera size={18} className="text-violet-500 animate-pulse" />
                          </div>
                        </div>
                      )}

                      {faceResult && cameraState === 'done' && (
                        <motion.div 
                          initial={{ opacity: 0, y: 5 }} 
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-violet-950/30 border border-violet-900/30 p-2 rounded-xl text-[9.5px] text-slate-205 text-left space-y-1"
                        >
                          <div><span className="text-slate-400 font-bold">Detected Face Mood:</span> <span className="font-extrabold text-white">{faceResult.mood}</span></div>
                          <div><span className="text-slate-400 font-bold">Stress Index:</span> <span className="text-amber-400">{faceResult.stressIndex}/100</span></div>
                          <div><span className="text-slate-400 font-bold">Confidence:</span> <span className="text-emerald-400">{faceResult.confidence}%</span></div>
                        </motion.div>
                      )}
                    </div>

                    {/* [12] Pattern Discovery & [17] Habit Intelligence Module */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-2.5">
                      <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest block">Intelligence Catalysts</span>
                      
                      {/* Pattern Card */}
                      <div className="bg-slate-900/60 p-2.5 rounded-xl border border-violet-950/15 text-[8.5px] text-left">
                        <span className="font-extrabold text-white block uppercase tracking-wider mb-0.5">[12] Pattern Discovery: Mondays stress</span>
                        Your logs indicate elevated stress levels on Mondays, correlated with higher job workload keywords.
                      </div>

                      {/* Habit intelligence card */}
                      <div className="bg-slate-900/60 p-2.5 rounded-xl border border-violet-950/15 text-[8.5px] text-left">
                        <span className="font-extrabold text-slate-300 block uppercase tracking-wider mb-0.5">[17] Habit Intelligence Matrix</span>
                        Late screens logouts represent your main negative habit. Shifting screen closure from 11 PM to 10:15 PM boosts morning reactivity by +18%.
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* SUB-VIEW 4: ASSISTANTS, PLANNERS, AND REPORT COMPILERS */}
                {aiCategoryId === 'planner' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                    {/* [13] Mood Recovery Planner Block */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-2.5">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-bold text-violet-400 uppercase tracking-widest">[13] Mood Recovery Planner</span>
                        {/* Calculate dynamic completion percentage */}
                        <span className="font-black text-teal-400">
                          {Math.round((recoveryTasks.filter(t => t.checked).length / recoveryTasks.length) * 100)}% Complete
                        </span>
                      </div>

                      <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-violet-500 to-teal-400 transition-all duration-350"
                          style={{ width: `${(recoveryTasks.filter(t => t.checked).length / recoveryTasks.length) * 100}%` }}
                        />
                      </div>

                      {/* Interactive recover tasks checklists */}
                      <div className="space-y-1.5">
                        {recoveryTasks.map(task => (
                          <div 
                            key={task.id} 
                            onClick={() => handleToggleRecoveryTask(task.id)}
                            className="flex items-center space-x-2.5 p-2 bg-slate-900 rounded-xl hover:bg-slate-850 border border-violet-950/10 cursor-pointer transition-colors"
                          >
                            <div className={`w-3.5 h-3.5 rounded-md border flex items-center justify-center ${
                              task.checked ? 'bg-violet-600 border-violet-500 text-white' : 'border-slate-600'
                            }`}>
                              {task.checked && <Check size={10} strokeWidth={4} />}
                            </div>
                            <span className={`text-[9.5px] leading-tight ${task.checked ? 'line-through text-slate-500' : 'text-slate-201'}`}>
                              {task.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* [16] AI Suggested Daily Goals Hub */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-2.5">
                      <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest block">[16] Suggested Wellness Goals</span>
                      <div className="space-y-1.5">
                        {activeGoals.map(goal => (
                          <div 
                            key={goal.id} 
                            onClick={() => handleToggleGoal(goal.id)}
                            className="flex items-center justify-between p-2 bg-slate-900 rounded-xl hover:bg-slate-850 border border-violet-950/10 cursor-pointer transition-colors"
                          >
                            <div className="flex items-center space-x-2">
                              <div className={`w-3.5 h-3.5 rounded-md border flex items-center justify-center ${
                                goal.checked ? 'bg-indigo-600 border-indigo-500 text-white' : 'border-slate-600'
                              }`}>
                                {goal.checked && <Check size={10} strokeWidth={4} />}
                              </div>
                              <span className={`text-[9px] leading-tight ${goal.checked ? 'line-through text-slate-500' : 'text-slate-251'}`}>
                                {goal.text}
                              </span>
                            </div>
                            <span className="text-[8.5px] font-black text-violet-400">+{goal.points} pts</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* [25] Wellness Achievement Badges Grid */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-2">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-bold text-violet-400 uppercase tracking-widest">[25] Wellness Achievements</span>
                        <span className="text-[9px] font-black text-rose-400 uppercase">Lv. 3 Zen Initiate</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-1">
                        {[
                          { title: 'Streak King', desc: '3 Consecutive entries', unlocked: true, color: 'from-amber-400 to-yellow-500' },
                          { title: 'Breath Master', desc: 'Finished deep breath', unlocked: true, color: 'from-emerald-400 to-teal-500' },
                          { title: 'Perfect Sleep', desc: 'Logged solid sleep sync', unlocked: false, color: 'from-slate-600 to-slate-700' }
                        ].map((ach, idx) => (
                          <div 
                            key={idx} 
                            className={`p-2 rounded-xl flex flex-col items-center justify-center border text-center transition-transform hover:scale-105 ${
                              ach.unlocked 
                                ? 'bg-gradient-to-b from-indigo-950/40 to-slate-900 border-violet-800/20 text-white' 
                                : 'bg-slate-950/20 border-slate-900 text-slate-500 opacity-60'
                            }`}
                          >
                            <div className={`w-8 h-8 rounded-full bg-gradient-to-tr ${ach.color} p-1 flex items-center justify-center shadow-md mb-1`}>
                              <Award size={14} className="text-white" />
                            </div>
                            <span className="text-[8.5px] font-black block leading-tight truncate w-full">{ach.title}</span>
                            <span className="text-[7px] text-slate-400 leading-normal block line-clamp-1 w-full mt-0.5">{ach.desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* [18] AI Mental Health Report Generator compiles */}
                    <div className="bg-[#121128] border border-violet-950/40 rounded-2xl p-3.5 space-y-3 text-center">
                      <div className="text-left">
                        <span className="text-[10px] font-bold text-violet-400 uppercase tracking-widest block">[18] Mental Report Generator</span>
                        <p className="text-[8.5px] text-slate-400 mt-0.5 leading-normal">
                          Compile your week or month records, extract emotional timelines, keyword densities, and export a clean PDF report sheet.
                        </p>
                      </div>

                      <div className="flex space-x-2">
                        <button 
                          onClick={() => { setReportDuration('weekly'); handleTriggerPdfExport(); }}
                          className="flex-1 py-1.5 bg-violet-950/40 border border-violet-850 hover:bg-violet-900/30 text-violet-200 text-[9.5px] font-black uppercase rounded-xl transition-colors cursor-pointer"
                        >
                          {isGeneratingReport && reportDuration === 'weekly' ? 'Compiling...' : 'Weekly Compilation'}
                        </button>
                        <button 
                          onClick={() => { setReportDuration('monthly'); handleTriggerPdfExport(); }}
                          className="flex-1 py-1.5 bg-violet-600 hover:bg-violet-700 text-white text-[9.5px] font-black uppercase rounded-xl transition-colors cursor-pointer"
                        >
                          {isGeneratingReport && reportDuration === 'monthly' ? 'Compiling...' : 'Monthly Compilation'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* SUB-VIEW 5: AI EMERGENCY CRISIS SAFETY RESCUE NET */}
                {aiCategoryId === 'crisis' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                    {/* [28] Crisis Detection Support Card */}
                    <div className="bg-[#1C0F1D] border border-rose-950/40 rounded-2xl p-4 text-center space-y-3 relative overflow-hidden">
                      <div className="absolute top-0 inset-x-0 h-1 bg-rose-600" />
                      <div className="w-10 h-10 bg-rose-950 text-rose-500 rounded-full flex items-center justify-center mx-auto shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                        <AlertCircle size={20} className="animate-pulse" />
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest block">[28] AI Panic Screen Detected</span>
                        <h4 className="text-xs font-black text-rose-100 mt-1 max-w-[210px] mx-auto leading-normal">
                          High Instability Patterns Safety Assist Locked
                        </h4>
                        <p className="text-[9px] text-slate-351 max-w-[230px] mx-auto leading-relaxed mt-1.5">
                          If you are feeling extreme sadness, pressure, or panic, our advanced safety responders are active to support your focus immediately.
                        </p>
                      </div>

                      {/* Direct Support dials mockups */}
                      <div className="space-y-1.5 pt-1 max-w-[220px] mx-auto">
                        <a 
                          href="tel:988" 
                          className="flex items-center justify-between p-2.5 bg-[#2D1621] rounded-xl border border-rose-900/30 text-[10px] font-bold text-rose-300 hover:bg-[#3D1E30] transition-colors"
                        >
                          <span>988 Crisis Response Line (US)</span>
                          <ChevronRight size={12} />
                        </a>
                        <a 
                          href="https://988lifeline.org/chat/" 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex items-center justify-between p-2.5 bg-[#2D1621] rounded-xl border border-rose-900/30 text-[10px] font-bold text-rose-300 hover:bg-[#3D1E30] transition-colors"
                        >
                          <span>988 Chat Lifeline Live</span>
                          <ChevronRight size={12} />
                        </a>
                      </div>

                      <div className="pt-2">
                        <button 
                          onClick={() => {
                            setAiCategoryId('coach');
                            setChatList(prev => [...prev, { text: "I noticed you were looking at crisis options. I'm right here with you. Let's do some relaxed inhalations to anchor your center. Breathe with me.", isUser: false }]);
                          }}
                          className="text-[9.5px] font-extrabold text-violet-400 hover:underline cursor-pointer"
                        >
                          ← Speak with AI Companion
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

          </div>

          {/* Report Generator full overlay */}
          <AnimatePresence>
            {showReportOverlay && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                className="absolute inset-0 bg-[#0A0914]/95 z-55 overflow-y-auto p-4 flex flex-col text-left"
              >
                {/* Overlay Header */}
                <div className="flex justify-between items-center border-b border-violet-950/40 pb-2.5 mb-3">
                  <div className="flex items-center space-x-1.5">
                    <FileText size={15} className="text-violet-400" />
                    <span className="text-xs font-black text-white uppercase tracking-wider">
                      Compiled Wellness Report
                    </span>
                  </div>
                  <button 
                    onClick={() => setShowReportOverlay(false)}
                    className="p-1 px-2.5 bg-violet-900/30 border border-violet-800/40 rounded-lg text-[9px] font-bold text-violet-300 hover:bg-violet-900/50 cursor-pointer"
                  >
                    Close Sheet
                  </button>
                </div>

                {/* Report compilation contents */}
                <div className="flex-1 space-y-4 text-[10.5px] text-slate-300 select-text font-sans">
                  <div className="p-2.5 bg-violet-950/25 border border-violet-900/25 rounded-2xl">
                    <span className="text-[9.5px] text-violet-400 font-extrabold uppercase tracking-widest block mb-0.5">Summary Report</span>
                    <h3 className="text-xs font-black text-white">MindMood AI compiled mental health sheet</h3>
                    <p className="text-[9px] text-slate-400 mt-1">Generated: {new Date().toLocaleDateString()} • Format: PDF Export Mockup</p>
                  </div>

                  {/* Indicators stats */}
                  <div className="grid grid-cols-2 gap-2 text-center text-[10px]">
                    <div className="bg-[#121128] border border-violet-950/45 p-2 rounded-xl">
                      <span className="text-[8.5px] text-slate-400 block uppercase">Consistency Rating</span>
                      <span className="text-sm font-black text-emerald-400 mt-0.5 block">87.5% High</span>
                    </div>
                    <div className="bg-[#121128] border border-violet-950/45 p-2 rounded-xl">
                      <span className="text-[8.5px] text-slate-400 block uppercase">Averaged Score</span>
                      <span className="text-sm font-black text-violet-300 mt-0.5 block">
                        {logs.length > 0 ? Math.round(logs.reduce((sum, current) => sum + current.moodLevel, 0) / logs.length) : 0} / 5
                      </span>
                    </div>
                  </div>

                  {/* AI Extract elements */}
                  <div className="space-y-1.5">
                    <span className="text-[9.5px] font-extrabold text-violet-400 uppercase tracking-widest block">[4] AI Smart Journal Analysis tags</span>
                    <div className="bg-[#121128] border border-violet-950/30 p-3 rounded-xl space-y-2 mt-1">
                      <div>
                        <span className="text-[8.5px] text-slate-400 font-mono block mb-1">Highlighted Positive Keywords:</span>
                        <div className="flex flex-wrap gap-1">
                          {['wonderful', 'stroll', 'quiet', 'meditation', 'presented', 'successfully'].map(k => (
                            <span key={k} className="text-[8.5px] bg-emerald-950 text-emerald-400 border border-emerald-900/30 px-1.5 py-0.5 rounded-md font-bold font-mono">
                              {k}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-1.5 border-t border-violet-950/20">
                        <span className="text-[8.5px] text-slate-400 font-mono block mb-1">Highlighted Negative Keywords:</span>
                        <div className="flex flex-wrap gap-1">
                          {['swamped', 'research', 'consecutive', 'missed'].map(k => (
                            <span key={k} className="text-[8.5px] bg-rose-955 text-rose-455 border border-rose-900/30 px-1.5 py-0.5 rounded-md font-bold font-mono">
                              {k}
                            </span>
                          ))}
                        </div>
                      </div>

                      <p className="text-[9px] text-slate-350 leading-relaxed pt-1.5 border-t border-violet-950/20 italic">
                        AI Emotional Summary: "Your logs show high resilience indexes. Positive feelings correlate significantly with posture breaks & screen-free periods."
                      </p>
                    </div>
                  </div>

                  {/* Historical logs timelines compiled details */}
                  <div className="space-y-1">
                    <span className="text-[9.5px] font-extrabold text-violet-400 uppercase tracking-widest block">[5] AI Emotional Timeline Logs</span>
                    <div className="space-y-1.5 bg-[#121128] border border-violet-950/30 p-2.5 rounded-xl">
                      {logs.map((log, index) => (
                        <div key={log.id} className="flex justify-between items-center text-[9px] py-1 border-b border-violet-950/10 last:border-none">
                          <span className="text-slate-400">{new Date(log.date).toLocaleDateString('en', { month: 'short', day: 'numeric' })}</span>
                          <span className="text-white font-extrabold">{log.emoji} level {log.moodLevel}</span>
                          <span className="text-violet-300 italic max-w-[140px] truncate">{log.note ? log.note : 'Check-in'}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PDF print download visual mimic trigger */}
                <button 
                  onClick={() => {
                    alert("This simulates exporting your Material 3 Wellness PDF directly into your Android Downloads folder under 'MindMood_AI_Report.pdf'. Perfect play-store implementation!");
                    setShowReportOverlay(false);
                  }}
                  className="bg-gradient-to-r from-violet-600 to-purple-600 text-white w-full py-2.5 rounded-xl text-center font-black text-xs uppercase tracking-wider mt-4 cursor-pointer shadow-md shadow-violet-900/50"
                >
                  Download Compiled PDF File
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Success Save Banner overlay */}
          <AnimatePresence>
            {showSuccessToast && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="absolute bottom-16 left-4 right-4 bg-emerald-600 text-white rounded-xl p-2.5 flex items-center space-x-2 z-40 shadow-lg"
              >
                <div className="bg-emerald-500 rounded-full p-0.5">
                  <Check size={12} className="text-white" />
                </div>
                <div className="flex-1 text-[10px] leading-tight text-left">
                  <h5 className="font-bold">Mind state saved locally!</h5>
                  <p className="text-emerald-100">Check the History tab to see this log.</p>
                </div>
                <button 
                  onClick={() => { setActiveTab('history'); setShowSuccessToast(false); }}
                  className="bg-[#FFFFFF33] hover:bg-[#FFFFFF55] text-white py-1 px-2 rounded-lg text-[9px] font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer flex items-center space-x-0.5"
                >
                  <span>History</span>
                  <ArrowRight size={10} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Confirm Clear Logs Dialog overlay */}
          <AnimatePresence>
            {showClearConfirm && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 backdrop-blur-3xs"
              >
                <motion.div 
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.95 }}
                  className="bg-white rounded-2xl p-4 max-w-[260px] text-center space-y-3 shadow-xl border border-slate-100"
                >
                  <div className="w-10 h-10 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
                    <Trash2 size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-800">Clear all entries?</h4>
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal">
                      This action will wipe all your local mood logs permanently. Are you absolutely sure?
                    </p>
                  </div>
                  <div className="flex space-x-2 pt-1.5">
                    <button 
                      onClick={() => setShowClearConfirm(false)}
                      className="flex-1 py-1.5 border border-slate-200 text-slate-500 text-[10px] font-extrabold rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleClearAll}
                      className="flex-1 py-1.5 bg-red-600 text-white text-[10px] font-extrabold rounded-lg hover:bg-red-700 cursor-pointer"
                    >
                      Delete All
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Nav Bottom Tab Bar */}
          <div className={`h-14 flex items-center justify-around z-20 shadow-xs transition-all duration-300 ${
            activeTab === 'ai_hub' ? 'bg-[#12112C] border-t border-violet-950/50' : 'bg-white border-t border-slate-100'
          }`}>
            <button 
              onClick={() => setActiveTab('checkin')}
              className={`flex flex-col items-center justify-center w-16 h-full p-1 cursor-pointer transition-colors ${
                activeTab === 'checkin' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Leaf size={16} className={activeTab === 'checkin' ? 'stroke-[2.5px]' : ''} />
              <span className="text-[8px] font-extrabold mt-1">Check-in</span>
            </button>

            <button 
              onClick={() => setActiveTab('history')}
              className={`flex flex-col items-center justify-center w-16 h-full p-1 cursor-pointer transition-colors ${
                activeTab === 'history' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="relative">
                <History size={16} className={activeTab === 'history' ? 'stroke-[2.5px]' : ''} />
                {logs.length > 0 && (
                  <span className="absolute -top-1 -right-2 bg-indigo-500 text-white text-[6.5px] w-3 h-3 rounded-full flex items-center justify-center font-bold font-mono">
                    {logs.length}
                  </span>
                )}
              </div>
              <span className="text-[8px] font-extrabold mt-1">History</span>
            </button>

            {/* AI Premium Hub Tab icon */}
            <button 
              onClick={() => setActiveTab('ai_hub')}
              className={`flex flex-col items-center justify-center w-16 h-full p-1 cursor-pointer transition-colors ${
                activeTab === 'ai_hub' ? 'text-violet-400' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Sparkles size={16} className={activeTab === 'ai_hub' ? 'stroke-[2.5px] animate-pulse text-violet-400' : ''} />
              <span className="text-[8px] font-extrabold mt-1">AI Hub ✨</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
