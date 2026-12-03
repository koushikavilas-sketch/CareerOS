import { useEffect, useState } from 'react';
import { Check, Info } from 'lucide-react';
import { LandingPage } from './components/LandingPage';
import { WorkspaceShell } from './components/WorkspaceShell';
import { TRACKS, createDefaultCareerState } from './data/careerData';
import type {
  AgentMessage,
  CareerState,
  PaceMode,
  SyncedProject,
  TrackId,
  WorkspaceTabId,
} from './types/career';

const STORAGE_KEY = 'careeros_graph_v1';

interface ToastItem {
  id: string;
  message: string;
  variant: 'success' | 'info';
}

function loadInitialState(): CareerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultCareerState();
    const parsed = JSON.parse(raw) as Partial<CareerState>;
    const defaults = createDefaultCareerState();
    return {
      ...defaults,
      ...parsed,
      discoverAnswers: parsed.discoverAnswers ?? defaults.discoverAnswers,
      verifiedSkills: Array.isArray(parsed.verifiedSkills)
        ? parsed.verifiedSkills
        : defaults.verifiedSkills,
      completedRoadmaps: parsed.completedRoadmaps ?? defaults.completedRoadmaps,
      syncedProjects: Array.isArray(parsed.syncedProjects)
        ? parsed.syncedProjects
        : defaults.syncedProjects,
      joinedSquads: Array.isArray(parsed.joinedSquads)
        ? parsed.joinedSquads
        : defaults.joinedSquads,
      appliedJobs: Array.isArray(parsed.appliedJobs)
        ? parsed.appliedJobs
        : defaults.appliedJobs,
      agentMessages:
        Array.isArray(parsed.agentMessages) && parsed.agentMessages.length > 0
          ? parsed.agentMessages
          : defaults.agentMessages,
    };
  } catch {
    return createDefaultCareerState();
  }
}

export default function App() {
  const [view, setView] = useState<'landing' | 'workspace'>('landing');
  const [careerState, setCareerState] = useState<CareerState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(careerState));
    } catch {
      // Ignore storage quota errors
    }
  }, [careerState]);

  const notify = (message: string, variant: 'success' | 'info' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const openOS = (tab: WorkspaceTabId) => {
    setCareerState((prev) => ({ ...prev, activeTab: tab }));
    setView('workspace');
    window.scrollTo({ top: 0 });
  };

  const appendAgentEvent = (
    text: string,
    actions?: { label: string; tab: WorkspaceTabId }[]
  ) => {
    setCareerState((prev) => ({
      ...prev,
      agentMessages: [
        ...prev.agentMessages,
        {
          id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          role: 'agent',
          text,
          actions,
        },
      ],
    }));
  };

  const handleSetDiscoverAnswer = (q: 'q1' | 'q2', val: string) => {
    setCareerState((prev) => ({
      ...prev,
      discoverAnswers: {
        ...prev.discoverAnswers,
        [q]: val,
      },
    }));
  };

  const handleSelectTrack = (trackId: TrackId) => {
    const track = TRACKS[trackId];
    setCareerState((prev) => ({
      ...prev,
      activeTrack: trackId,
      resumeRole: trackId,
      agentMessages: [
        ...prev.agentMessages,
        {
          id: `track-${Date.now()}`,
          role: 'agent',
          text: `Switched your Career Graph to ${track.name}. Your Roadmap milestones, Capstone Ideas, and ATS Resume have been recalibrated.`,
          actions: [
            { label: 'View Roadmap', tab: 'roadmap' },
            { label: 'Check Job Matches', tab: 'jobs' },
          ],
        },
      ],
    }));
    notify(`Active track set to ${track.name}.`);
  };

  const handleSetPace = (pace: PaceMode) => {
    setCareerState((prev) => ({ ...prev, pace }));
    notify(`Roadmap schedule updated to ${pace} pace.`, 'info');
  };

  const handleToggleMilestone = (id: string, skill: string, title: string) => {
    setCareerState((prev) => {
      const nextDone = !prev.completedRoadmaps[id];
      const nextSkills =
        nextDone && !prev.verifiedSkills.includes(skill)
          ? [...prev.verifiedSkills, skill]
          : prev.verifiedSkills;

      const addedNewSkill = nextDone && !prev.verifiedSkills.includes(skill);
      const nextMessages = addedNewSkill
        ? [
            ...prev.agentMessages,
            {
              id: `ms-${Date.now()}`,
              role: 'agent' as const,
              text: `Milestone "${title}" completed. Added ${skill} to your Verified Skill Graph and recalculated your internship match percentages.`,
              actions: [
                { label: 'Check Job Fit', tab: 'jobs' as WorkspaceTabId },
                { label: 'Build a Capstone', tab: 'build' as WorkspaceTabId },
              ],
            },
          ]
        : prev.agentMessages;

      return {
        ...prev,
        completedRoadmaps: { ...prev.completedRoadmaps, [id]: nextDone },
        verifiedSkills: nextSkills,
        agentMessages: nextMessages,
      };
    });
    notify(`Updated milestone: ${title}`);
  };

  const handleVerifySkill = (skill: string) => {
    setCareerState((prev) => {
      if (prev.verifiedSkills.includes(skill)) return prev;
      return {
        ...prev,
        verifiedSkills: [...prev.verifiedSkills, skill],
        agentMessages: [
          ...prev.agentMessages,
          {
            id: `sk-${Date.now()}`,
            role: 'agent',
            text: `Proof-of-Learning checkpoint passed for ${skill}. It is now verified on your ATS Resume and Career Graph.`,
            actions: [{ label: 'Apply Skill in Build', tab: 'build' }],
          },
        ],
      };
    });
    notify(`${skill} verified on your Career Graph.`);
  };

  const handleProjectSynced = (project: SyncedProject) => {
    setCareerState((prev) => {
      const track = TRACKS[prev.activeTrack];
      const mergedSkills = Array.from(new Set([...prev.verifiedSkills, ...project.skills]));
      const updatedRoadmaps = { ...prev.completedRoadmaps };
      track.roadmap.forEach((step) => {
        if (project.skills.includes(step.skill)) {
          updatedRoadmaps[step.id] = true;
        }
      });

      return {
        ...prev,
        verifiedSkills: mergedSkills,
        completedRoadmaps: updatedRoadmaps,
        syncedProjects: [project, ...prev.syncedProjects],
        agentMessages: [
          ...prev.agentMessages,
          {
            id: `repo-${Date.now()}`,
            role: 'agent',
            text: `Audited ${project.repoName} and verified ${project.skills.join(', ')}. Matching roadmap steps, ATS Resume bullets, and job match scores are updated.`,
            actions: [
              { label: 'Inspect ATS Resume', tab: 'identity' },
              { label: 'View Job Matches', tab: 'jobs' },
            ],
          },
        ],
      };
    });
  };

  const handleJoinSquad = (opId: string, title: string) => {
    setCareerState((prev) => ({
      ...prev,
      joinedSquads: prev.joinedSquads.includes(opId)
        ? prev.joinedSquads
        : [...prev.joinedSquads, opId],
    }));
    appendAgentEvent(
      `Squad confirmed for ${title}. Once you push your submission repository, audit it in Build & Showcase to add the project to your resume.`,
      [{ label: 'Go to Build', tab: 'build' }]
    );
    notify(`Squad registered for ${title}.`);
  };

  const handleChangeResumeRole = (role: TrackId) => {
    setCareerState((prev) => ({ ...prev, resumeRole: role }));
    notify(`ATS resume tailored for ${TRACKS[role].name}.`, 'info');
  };

  const handleApplyJob = (jobId: string, role: string) => {
    setCareerState((prev) => ({
      ...prev,
      appliedJobs: prev.appliedJobs.includes(jobId)
        ? prev.appliedJobs
        : [...prev.appliedJobs, jobId],
    }));
    appendAgentEvent(
      `Submitted your tailored CareerOS portfolio for ${role}. Practice with the AI Mock Interview Copilot to sharpen your technical framing.`,
      [{ label: 'Review ATS Resume', tab: 'identity' }]
    );
    notify(`Applied to ${role} with auto-tailored resume.`);
  };

  const handleAppendAgentMessages = (messages: AgentMessage[]) => {
    setCareerState((prev) => ({
      ...prev,
      agentMessages: [...prev.agentMessages, ...messages],
    }));
  };

  const handleReset = () => {
    const fresh = createDefaultCareerState();
    fresh.activeTab = careerState.activeTab;
    setCareerState(fresh);
    notify('Career Graph reset to initial state.', 'info');
  };

  return (
    <>
      {view === 'landing' ? (
        <LandingPage onOpenOS={openOS} />
      ) : (
        <WorkspaceShell
          state={careerState}
          onShowLanding={() => setView('landing')}
          onReset={handleReset}
          onSwitchTab={(tab) => setCareerState((prev) => ({ ...prev, activeTab: tab }))}
          onSetDiscoverAnswer={handleSetDiscoverAnswer}
          onSelectTrack={handleSelectTrack}
          onSetPace={handleSetPace}
          onToggleMilestone={handleToggleMilestone}
          onVerifySkill={handleVerifySkill}
          onProjectSynced={handleProjectSynced}
          onJoinSquad={handleJoinSquad}
          onChangeResumeRole={handleChangeResumeRole}
          onApplyJob={handleApplyJob}
          onAppendAgentMessages={handleAppendAgentMessages}
          onNotify={notify}
        />
      )}

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto px-4 py-2.5 rounded-lg bg-[#101520] border shadow-2xl text-xs font-medium inline-flex items-center gap-2 ${
              toast.variant === 'success'
                ? 'border-emerald-500/40 text-emerald-200'
                : 'border-indigo-500/40 text-indigo-200'
            }`}
          >
            {toast.variant === 'success' ? (
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
            ) : (
              <Info className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </>
  );
}
