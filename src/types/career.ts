export type TrackId = 'ai_eng' | 'fullstack' | 'data_prod';

export type PaceMode = 'sprint' | 'balanced' | 'exam';

export type WorkspaceTabId =
  | 'discover'
  | 'roadmap'
  | 'learn'
  | 'build'
  | 'opportunities'
  | 'identity'
  | 'jobs';

export type BlockId = WorkspaceTabId | 'agent';

export interface BlockMeta {
  id: BlockId;
  index: string;
  title: string;
  question: string;
  description: string;
}

export interface RoadmapStep {
  id: string;
  phase: string;
  title: string;
  hours: number;
  skill: string;
  defaultDone: boolean;
}

export interface CapstoneIdea {
  title: string;
  stack: string[];
  rationale: string;
}

export interface TrackConfig {
  id: TrackId;
  name: string;
  salary: string;
  demand: string;
  summary: string;
  coreSkills: string[];
  roadmap: RoadmapStep[];
  capstoneIdeas: CapstoneIdea[];
}

export interface LearnModuleItem {
  id: string;
  skill: string;
  title: string;
  duration: string;
  source: string;
  question: string;
  options: string[];
  answerIndex: number;
}

export interface OpportunityItem {
  id: string;
  type: 'Hackathon' | 'Open Source' | 'Fellowship';
  title: string;
  org: string;
  deadline: string;
  tags: string[];
  prize: string;
  squadNeeded: string[];
}

export interface SquadCandidate {
  id: string;
  name: string;
  role: string;
  verified: string;
  synergy: number;
}

export interface JobItem {
  id: string;
  role: string;
  company: string;
  location: string;
  stipend: string;
  required: string[];
  interviewQuestion: string;
}

export interface SyncedProject {
  id: string;
  repoName: string;
  title: string;
  summary: string;
  skills: string[];
  impact: string;
  verified: boolean;
}

export interface AgentAction {
  label: string;
  tab: WorkspaceTabId;
}

export interface AgentMessage {
  id: string;
  role: 'agent' | 'user';
  text: string;
  actions?: AgentAction[];
  isError?: boolean;
}

export interface DiscoverAnswers {
  q1: 'systems' | 'ui' | 'insights' | null;
  q2: 'llm' | 'product' | 'metrics' | null;
}

export interface InterviewEvaluation {
  score: number;
  verdict: string;
  strengths: string[];
  improvements: string[];
  sampleUpgrade: string;
}

export interface CareerState {
  activeTab: WorkspaceTabId;
  activeTrack: TrackId;
  pace: PaceMode;
  discoverAnswers: DiscoverAnswers;
  verifiedSkills: string[];
  completedRoadmaps: Record<string, boolean>;
  syncedProjects: SyncedProject[];
  resumeRole: TrackId;
  joinedSquads: string[];
  appliedJobs: string[];
  agentMessages: AgentMessage[];
}
