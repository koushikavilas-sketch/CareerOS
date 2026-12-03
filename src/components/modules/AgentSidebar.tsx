import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Loader2, Send, Sparkles, X } from 'lucide-react';
import { TRACKS } from '../../data/careerData';
import type { AgentMessage, CareerState, WorkspaceTabId } from '../../types/career';

interface AgentSidebarProps {
  state: CareerState;
  readiness: number;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onNavigate: (tab: WorkspaceTabId) => void;
  onAppendMessages: (messages: AgentMessage[]) => void;
}

export function AgentSidebar({
  state,
  readiness,
  isOpenMobile,
  onCloseMobile,
  onNavigate,
  onAppendMessages,
}: AgentSidebarProps) {
  const [inputValue, setInputValue] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const track = TRACKS[state.activeTrack];
  const missingSkills = track.coreSkills.filter((s) => !state.verifiedSkills.includes(s));
  const nextMilestone = track.roadmap.find((r) => !state.completedRoadmaps[r.id]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [state.agentMessages, isThinking]);

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || isThinking) return;

    const userMsg: AgentMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    onAppendMessages([userMsg]);
    setIsThinking(true);

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          careerGraph: {
            activeTrack: track.name,
            pace: state.pace,
            readinessPercent: readiness,
            verifiedSkills: state.verifiedSkills,
            missingCoreSkills: missingSkills,
            nextMilestone: nextMilestone ? nextMilestone.title : 'All core milestones complete',
            syncedProjects: state.syncedProjects.map((p) => p.title),
            appliedJobsCount: state.appliedJobs.length,
          },
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Agent request failed.');
      }

      const validTabs: WorkspaceTabId[] = [
        'discover',
        'roadmap',
        'learn',
        'build',
        'opportunities',
        'identity',
        'jobs',
      ];

      const safeActions = Array.isArray(data.actions)
        ? data.actions.filter(
            (a: { label?: string; tab?: string }) =>
              a?.label && a?.tab && validTabs.includes(a.tab as WorkspaceTabId)
          )
        : [];

      onAppendMessages([
        {
          id: `agent-${Date.now()}`,
          role: 'agent',
          text: data.reply,
          actions: safeActions,
        },
      ]);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Unable to reach the CareerOS Agent service.';
      onAppendMessages([
        {
          id: `err-${Date.now()}`,
          role: 'agent',
          text: errorMessage,
          isError: true,
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = inputValue;
    setInputValue('');
    void sendPrompt(msg);
  };

  return (
    <aside
      className={`fixed xl:static inset-y-0 right-0 z-30 w-80 sm:w-96 bg-[#0D111A] border-l border-[#1E293B] flex flex-col transform transition-transform duration-200 pt-14 xl:pt-0 max-h-screen xl:max-h-[calc(100vh-3.5rem)] ${
        isOpenMobile ? 'translate-x-0' : 'translate-x-full xl:translate-x-0'
      }`}
    >
      <div className="p-4 border-b border-[#1E293B] flex items-center justify-between bg-[#101520]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-300">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-display text-sm font-bold text-white">CareerOS Agent</h2>
            <p className="text-xs text-slate-400">08. Connected Career Intelligence</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close AI Career Agent"
          className="xl:hidden p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Live Context Strip (Clean typographic metadata, zero pills) */}
      <div className="px-4 py-2.5 bg-[#090C12] border-b border-[#1E293B] text-xs text-slate-400 flex flex-wrap items-center gap-2 tabular-nums">
        <span className="text-indigo-300 font-medium truncate max-w-[170px]">{track.name}</span>
        <span className="text-slate-600" aria-hidden="true">
          ·
        </span>
        <span className="text-emerald-400 font-mono">
          {state.syncedProjects.length} Project{state.syncedProjects.length === 1 ? '' : 's'}
        </span>
        <span className="text-slate-600" aria-hidden="true">
          ·
        </span>
        <span className="font-mono text-slate-300">{readiness}%</span>
      </div>

      {/* Message Stream */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {state.agentMessages.map((msg) => {
          if (msg.role === 'user') {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[85%] rounded-xl rounded-tr-sm bg-indigo-600 text-white px-3.5 py-2.5 text-xs leading-relaxed">
                  {msg.text}
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex justify-start">
              <div
                className={`max-w-[92%] rounded-xl rounded-tl-sm px-3.5 py-2.5 text-xs leading-relaxed border ${
                  msg.isError
                    ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                    : 'bg-[#101520] border-[#1E293B] text-slate-300'
                }`}
              >
                <p>{msg.text}</p>
                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {msg.actions.map((action) => (
                      <button
                        key={`${msg.id}-${action.tab}-${action.label}`}
                        type="button"
                        onClick={() => onNavigate(action.tab)}
                        className="px-2.5 py-1 rounded-md bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-300 text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>{action.label}</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isThinking && (
          <div className="flex justify-start">
            <div className="rounded-xl rounded-tl-sm bg-[#101520] border border-[#1E293B] text-slate-400 px-3.5 py-2.5 text-xs inline-flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-400" aria-hidden="true" />
              <span>Analyzing your Career Graph...</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Prompts + Chat Input */}
      <div className="p-3 border-t border-[#1E293B] bg-[#101520]">
        <div className="flex gap-1.5 overflow-x-auto pb-2.5">
          {[
            { label: 'What next?', prompt: 'What should I work on next this weekend?' },
            { label: 'Skill gaps', prompt: 'Analyze my missing core skill gaps.' },
            { label: 'Internship ready?', prompt: 'Am I ready to apply for internships?' },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              disabled={isThinking}
              onClick={() => void sendPrompt(preset.prompt)}
              className="shrink-0 text-xs px-2.5 py-1 rounded-md bg-[#0D111A] hover:bg-[#161D2B] border border-[#1E293B] text-slate-300 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask CareerOS Agent..."
            aria-label="Ask CareerOS Agent"
            className="flex-1 bg-[#090C12] border border-[#1E293B] focus:border-indigo-500 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 outline-none"
          />
          <button
            type="submit"
            disabled={isThinking || !inputValue.trim()}
            aria-label="Send message"
            className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </aside>
  );
}
