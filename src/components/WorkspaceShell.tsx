import { useState } from 'react';
import { Menu, RotateCcw, Sparkles, X } from 'lucide-react';
import { BLOCKS_META, STUDENT_AVATAR_URL, TRACKS, calculateReadiness } from '../data/careerData';
import type {
  AgentMessage,
  CareerState,
  PaceMode,
  SyncedProject,
  TrackId,
  WorkspaceTabId,
} from '../types/career';
import { AgentSidebar } from './modules/AgentSidebar';
import { BuildModule } from './modules/BuildModule';
import { DiscoverModule } from './modules/DiscoverModule';
import { IdentityModule } from './modules/IdentityModule';
import { JobsModule } from './modules/JobsModule';
import { LearnModule } from './modules/LearnModule';
import { OpportunitiesModule } from './modules/OpportunitiesModule';
import { RoadmapModule } from './modules/RoadmapModule';

interface WorkspaceShellProps {
  state: CareerState;
  onShowLanding: () => void;
  onReset: () => void;
  onSwitchTab: (tab: WorkspaceTabId) => void;
  onSetDiscoverAnswer: (q: 'q1' | 'q2', val: string) => void;
  onSelectTrack: (track: TrackId) => void;
  onSetPace: (pace: PaceMode) => void;
  onToggleMilestone: (id: string, skill: string, title: string) => void;
  onVerifySkill: (skill: string) => void;
  onProjectSynced: (project: SyncedProject) => void;
  onJoinSquad: (opId: string, title: string) => void;
  onChangeResumeRole: (role: TrackId) => void;
  onApplyJob: (jobId: string, role: string) => void;
  onAppendAgentMessages: (messages: AgentMessage[]) => void;
  onNotify: (message: string, variant?: 'success' | 'info') => void;
}

export function WorkspaceShell({
  state,
  onShowLanding,
  onReset,
  onSwitchTab,
  onSetDiscoverAnswer,
  onSelectTrack,
  onSetPace,
  onToggleMilestone,
  onVerifySkill,
  onProjectSynced,
  onJoinSquad,
  onChangeResumeRole,
  onApplyJob,
  onAppendAgentMessages,
  onNotify,
}: WorkspaceShellProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileAgentOpen, setMobileAgentOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const track = TRACKS[state.activeTrack];
  const readiness = calculateReadiness(state);
  const activeBlockMeta = BLOCKS_META.find((b) => b.id === state.activeTab) ?? BLOCKS_META[0];

  const handleSelectTab = (tab: WorkspaceTabId) => {
    onSwitchTab(tab);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090C12] text-[#E6ECF5]">
      {/* Top Workspace Header */}
      <header className="h-14 border-b border-[#1E293B] bg-[#0D111A] sticky top-0 z-30 px-4 sm:px-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            aria-label="Toggle workspace navigation"
            className="lg:hidden p-1.5 rounded-lg bg-[#101520] border border-[#1E293B] text-slate-300 cursor-pointer"
          >
            {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onShowLanding}
            className="font-display font-bold text-base text-white tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            CareerOS
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs text-slate-400 truncate">
            <span className="text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="text-slate-300 truncate">{track.name}</span>
            <span className="text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="text-white font-medium truncate">{activeBlockMeta.title}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline text-xs text-slate-400 tabular-nums whitespace-nowrap">
            Readiness{' '}
            <strong className="font-mono text-emerald-400 font-semibold">{readiness}%</strong>
          </span>

          <button
            type="button"
            onClick={() => setMobileAgentOpen(true)}
            className="xl:hidden px-3 py-1.5 rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>AI Agent</span>
          </button>

          <button
            type="button"
            onClick={onShowLanding}
            className="px-3 py-1.5 rounded-lg bg-[#101520] hover:bg-[#161D2B] border border-[#1E293B] text-xs text-slate-300 transition-colors whitespace-nowrap cursor-pointer"
          >
            Overview
          </button>
        </div>
      </header>

      {/* 3-Column OS Body */}
      <div className="flex-1 flex relative overflow-hidden">
        {/* Left Navigation Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-[#0D111A] border-r border-[#1E293B] flex flex-col justify-between transform transition-transform duration-200 pt-14 lg:pt-0 max-h-screen lg:max-h-[calc(100vh-3.5rem)] ${
            mobileNavOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          <div className="p-4 overflow-y-auto flex-1 space-y-6">
            {/* Student Profile Summary */}
            <div className="pb-5 border-b border-[#1E293B]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#1E293B] bg-[#151C2B] shrink-0 flex items-center justify-center">
                  {!avatarFailed ? (
                    <img
                      src={STUDENT_AVATAR_URL}
                      alt="Aarav Sharma"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-display text-xs font-bold text-white">AS</span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">Aarav Sharma</p>
                  <p className="text-xs text-slate-400 truncate">B.Tech CSE · 3rd Year</p>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1.5 tabular-nums">
                  <span className="text-slate-400">Career Readiness</span>
                  <span className="font-mono text-emerald-400 font-semibold">{readiness}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#161D2B] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 transition-all duration-300"
                    style={{ width: `${readiness}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Module Nav */}
            <div>
              <p className="text-xs font-medium text-slate-500 px-2 mb-2">Workspace Modules</p>
              <nav className="space-y-1">
                {BLOCKS_META.slice(0, 7).map((block) => {
                  const tab = block.id as WorkspaceTabId;
                  const active = state.activeTab === tab;
                  return (
                    <button
                      key={block.id}
                      type="button"
                      onClick={() => handleSelectTab(tab)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-indigo-600/20 text-white border border-indigo-500/40'
                          : 'text-slate-400 hover:text-white hover:bg-[#101520] border border-transparent'
                      }`}
                    >
                      <span className="font-mono text-slate-500 tabular-nums">{block.index}</span>
                      <span className="truncate">{block.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Verified Skill Graph (Unboxed typographic list) */}
            <div className="px-2 pt-4 border-t border-[#1E293B]">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2 tabular-nums">
                <span>Verified Skill Graph</span>
                <span className="font-mono text-indigo-400">{state.verifiedSkills.length}</span>
              </div>
              <p className="text-xs font-mono text-emerald-300/90 leading-relaxed">
                {state.verifiedSkills.join(' · ')}
              </p>
            </div>
          </div>

          <div className="p-3.5 border-t border-[#1E293B] text-xs text-slate-500 flex items-center justify-between">
            <span>Career Graph Synced</span>
            <button
              type="button"
              onClick={onReset}
              className="text-slate-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </aside>

        {/* Center Main Workspace */}
        <main className="flex-1 overflow-y-auto p-5 sm:p-8 max-h-[calc(100vh-3.5rem)]">
          <div className="max-w-4xl mx-auto pb-12">
            {state.activeTab === 'discover' && (
              <DiscoverModule
                answers={state.discoverAnswers}
                activeTrack={state.activeTrack}
                onSetAnswer={onSetDiscoverAnswer}
                onSelectTrack={onSelectTrack}
              />
            )}

            {state.activeTab === 'roadmap' && (
              <RoadmapModule
                activeTrack={state.activeTrack}
                pace={state.pace}
                completedRoadmaps={state.completedRoadmaps}
                onSetPace={onSetPace}
                onToggleMilestone={onToggleMilestone}
                onNavigate={onSwitchTab}
              />
            )}

            {state.activeTab === 'learn' && (
              <LearnModule
                activeTrack={state.activeTrack}
                verifiedSkills={state.verifiedSkills}
                onVerifySkill={onVerifySkill}
                onNotify={onNotify}
              />
            )}

            {state.activeTab === 'build' && (
              <BuildModule
                activeTrack={state.activeTrack}
                syncedProjects={state.syncedProjects}
                onProjectSynced={onProjectSynced}
                onNotify={onNotify}
              />
            )}

            {state.activeTab === 'opportunities' && (
              <OpportunitiesModule
                verifiedSkills={state.verifiedSkills}
                joinedSquads={state.joinedSquads}
                onJoinSquad={onJoinSquad}
              />
            )}

            {state.activeTab === 'identity' && (
              <IdentityModule
                resumeRole={state.resumeRole}
                verifiedSkills={state.verifiedSkills}
                syncedProjects={state.syncedProjects}
                readiness={readiness}
                onChangeResumeRole={onChangeResumeRole}
                onNotify={onNotify}
              />
            )}

            {state.activeTab === 'jobs' && (
              <JobsModule
                verifiedSkills={state.verifiedSkills}
                syncedProjects={state.syncedProjects}
                appliedJobs={state.appliedJobs}
                onApplyJob={onApplyJob}
                onNavigate={onSwitchTab}
              />
            )}
          </div>
        </main>

        {/* Right Sidebar: Block 8 AI Career Agent */}
        <AgentSidebar
          state={state}
          readiness={readiness}
          isOpenMobile={mobileAgentOpen}
          onCloseMobile={() => setMobileAgentOpen(false)}
          onNavigate={handleSelectTab}
          onAppendMessages={onAppendAgentMessages}
        />
      </div>
    </div>
  );
}
