'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserInput, BrandPlaybook, Style } from '@/lib/engine/types';
import { generateBrandPlaybook } from '@/lib/engine';
import { ChevronRight, Target, Zap, LayoutDashboard, Copy, Code, CheckCircle2, RotateCw, Flame } from 'lucide-react';

const STYLES: Style[] = ['Analytical', 'Bold', 'Founder', 'Minimal'];

export default function BrandEngine() {
  const [mounted, setMounted] = useState(false);
  const [input, setInput] = useState<UserInput>({
    name: '',
    role: '',
    skills: '', // e.g. "React, System Design, UX"
    audience: '',
    style: 'Bold'
  });
  const [playbook, setPlaybook] = useState<BrandPlaybook | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('brand_engine_input');
    if (saved) {
      try {
        setInput(JSON.parse(saved));
      } catch (e) {}
    }
    const savedPlaybook = localStorage.getItem('brand_engine_playbook');
    if (savedPlaybook) {
      try {
        setPlaybook(JSON.parse(savedPlaybook));
      } catch (e) {}
    }
  }, []);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const output = generateBrandPlaybook(input);
      setPlaybook(output);
      localStorage.setItem('brand_engine_input', JSON.stringify(input));
      localStorage.setItem('brand_engine_playbook', JSON.stringify(output));
      setIsGenerating(false);
    }, 600); // Artificial delay to make it feel like "generation"
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* LEFT PANEL: Inputs */}
      <div className="w-full lg:w-[400px] shrink-0 bg-white/5 border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-medium text-white flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-indigo-400" />
            Parameters
          </h2>
          {playbook && (
            <button
              onClick={() => {
                setPlaybook(null);
                localStorage.removeItem('brand_engine_playbook');
              }}
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              Reset
            </button>
          )}
        </div>

        <div className="space-y-5">
          <InputGroup label="Name" id="name">
            <input
              id="name"
              type="text"
              placeholder="e.g. Alice"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
              value={input.name}
              onChange={(e) => setInput({ ...input, name: e.target.value })}
            />
          </InputGroup>

          <InputGroup label="Role" id="role">
            <input
              id="role"
              type="text"
              placeholder="e.g. AI Engineer"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
              value={input.role}
              onChange={(e) => setInput({ ...input, role: e.target.value })}
            />
          </InputGroup>

          <InputGroup label="Skills (comma-separated)" id="skills">
            <input
              id="skills"
              type="text"
              placeholder="e.g. LLMs, UI Design, Strategy"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
              value={input.skills}
              onChange={(e) => setInput({ ...input, skills: e.target.value })}
            />
          </InputGroup>

          <InputGroup label="Target Audience" id="audience">
            <input
              id="audience"
              type="text"
              placeholder="e.g. Early-stage Founders"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
              value={input.audience}
              onChange={(e) => setInput({ ...input, audience: e.target.value })}
            />
          </InputGroup>

          <InputGroup label="Brand Style" id="style">
            <div className="grid grid-cols-2 gap-2">
              {STYLES.map((s) => (
                <button
                  key={s}
                  onClick={() => setInput({ ...input, style: s })}
                  className={`px-3 py-2 text-sm rounded-lg border transition-all duration-200 ${
                    input.style === s
                      ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300 shadow-[0_0_15px_rgba(99,102,241,0.2)]'
                      : 'bg-black/20 border-white/5 text-slate-400 hover:bg-white/5'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </InputGroup>

          <button
            onClick={handleGenerate}
            disabled={!input.role || !input.skills || !input.audience || isGenerating}
            className="w-full mt-4 bg-white text-black font-semibold rounded-xl px-4 py-3 text-sm hover:bg-slate-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
          >
            {isGenerating ? (
              <RotateCw className="w-4 h-4 animate-spin" />
            ) : (
              <>
                Generate Brand
                <Zap className="w-4 h-4 text-indigo-500 group-hover:scale-110 transition-transform" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* RIGHT PANEL: Outputs */}
      <div className="flex-1 w-full min-h-[500px]">
        <AnimatePresence mode="wait">
          {!playbook ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="h-full flex flex-col items-center justify-center text-center p-12 border border-white/5 border-dashed rounded-2xl bg-white/[0.02]"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-slate-500" />
              </div>
              <h3 className="text-xl font-medium text-white mb-2">Awaiting Parameters</h3>
              <p className="text-sm text-slate-400 max-w-sm">
                Fill in the details on the left to generate your customized brand positioning, content strategy, and voice profile.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="playbook"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* TOP ROW */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                {/* POSITIONING */}
                <Card icon={<Target className="w-5 h-5 text-fuchsia-400" />} title="Positioning">
                  <div className="relative group">
                    <p className="text-lg lg:text-xl font-medium text-white leading-relaxed pr-8">
                      "{playbook.positioning}"
                    </p>
                    <CopyBtn onClick={() => handleCopy(playbook.positioning, 'pos')} copied={copiedKey === 'pos'} />
                  </div>
                </Card>

                {/* BRAND VOICE */}
                <Card icon={<Zap className="w-5 h-5 text-amber-400" />} title="Brand Voice">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-1 block">Tone</span>
                    <div className="bg-amber-500/10 text-amber-300 text-sm px-3 py-1 rounded-full border border-amber-500/20">
                      {playbook.brandVoice.tone}
                    </div>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2 block">Rules</span>
                    <ul className="space-y-2">
                      {playbook.brandVoice.rules.map((rule, idx) => (
                        <li key={idx} className="text-sm text-slate-300 flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </div>

              {/* MIDDLE ROW: Content Strategy */}
              <Card icon={<LayoutDashboard className="w-5 h-5 text-blue-400" />} title="Content Pillars">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {playbook.contentStrategy.map((pillar, idx) => (
                    <div key={idx} className="bg-black/30 border border-white/5 rounded-xl p-4 hover:border-blue-500/30 hover:bg-blue-500/5 transition-all group">
                      <h4 className="font-semibold text-white mb-1 group-hover:text-blue-400 transition-colors">{pillar.topic}</h4>
                      <div className="text-xs font-medium text-slate-500 mb-3">{pillar.angle}</div>
                      <div className="text-sm text-slate-300 bg-white/5 p-3 rounded-lg flex gap-2">
                        <Code className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                        <span className="italic">{pillar.exampleIdea}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* POST IDEAS */}
              <Card icon={<Code className="w-5 h-5 text-emerald-400" />} title="High-Signal Post Ideas">
                <div className="space-y-3">
                  {playbook.postIdeas.map((post, idx) => {
                    const parts = post.split(/(Hook:|Insight:|Takeaway:)/g).filter(Boolean);
                    return (
                      <div key={idx} className="bg-black/20 border border-white/5 rounded-xl p-4 flex gap-4 group">
                        <div className="shrink-0 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-xs font-bold text-slate-500 group-hover:text-emerald-400 transition-colors">
                          {idx + 1}
                        </div>
                        <div className="text-sm space-y-1 relative w-full pr-8">
                          <p><span className="text-emerald-400/80 font-medium tracking-wide">HOOK: </span> <span className="text-white">{parts[1]?.trim()}</span></p>
                          <p><span className="text-blue-400/80 font-medium tracking-wide">INSIGHT: </span> <span className="text-slate-300">{parts[3]?.trim()}</span></p>
                          <p><span className="text-amber-400/80 font-medium tracking-wide">TAKEAWAY: </span> <span className="text-slate-300">{parts[5]?.trim()}</span></p>
                          
                          <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity">
                            <CopyBtn onClick={() => handleCopy(post, `post-${idx}`)} copied={copiedKey === `post-${idx}`} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* ROAST (IMPORTANT) */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-rose-500/10 to-orange-500/10 border border-rose-500/20 rounded-2xl p-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Flame className="w-32 h-32 text-rose-500" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-rose-400 flex items-center gap-2 mb-4">
                    <Flame className="w-5 h-5" />
                    Roast My Brand
                  </h3>
                  <div className="space-y-4 max-w-3xl">
                    <div className="bg-black/40 backdrop-blur-md rounded-xl p-4 border border-rose-500/10">
                      <div className="text-xs font-semibold uppercase tracking-wider text-rose-500/70 mb-1">Critique</div>
                      <p className="text-slate-300 text-sm leading-relaxed">{playbook.roast.critique}</p>
                    </div>
                    <div className="bg-black/40 backdrop-blur-md rounded-xl p-4 border border-green-500/20">
                      <div className="text-xs font-semibold uppercase tracking-wider text-green-500/70 mb-1">Suggestion</div>
                      <p className="text-white text-sm leading-relaxed">{playbook.roast.suggestion}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function InputGroup({ label, id, children }: { label: string, id: string, children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-slate-400 pl-1">
        {label}
      </label>
      {children}
    </div>
  );
}

function Card({ title, icon, children }: { title: string, icon: React.ReactNode, children: React.ReactNode }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 shadow-xl backdrop-blur-md">
      <h3 className="text-lg font-medium text-white flex items-center gap-2 mb-4">
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
}

function CopyBtn({ onClick, copied }: { onClick: () => void, copied: boolean }) {
  return (
    <button
      onClick={onClick}
      className="absolute top-0 right-0 p-2 bg-black/50 border border-white/10 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-all"
      title="Copy to clipboard"
    >
      {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
    </button>
  );
}
