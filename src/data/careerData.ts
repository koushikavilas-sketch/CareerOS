import type {
  BlockMeta,
  CareerState,
  JobItem,
  LearnModuleItem,
  OpportunityItem,
  SquadCandidate,
  TrackConfig,
  TrackId,
} from '../types/career';

export const HERO_VISUAL_URL = '/src/assets/images/careeros_hero_visual_1796310051423.jpg';
export const STUDENT_AVATAR_URL = '/src/assets/images/student_avatar_aarav_1796310052242.jpg';

export const BLOCKS_META: BlockMeta[] = [
  {
    id: 'discover',
    index: '01',
    title: 'Discover',
    question: 'Where should I start?',
    description: 'Scenario-based diagnostic and Career Fit Matrix calibrated to aptitude and market demand.',
  },
  {
    id: 'roadmap',
    index: '02',
    title: 'Roadmap',
    question: 'What comes next?',
    description: 'Adaptive timeline that recalculates weekly hours and verifies skills as milestones close.',
  },
  {
    id: 'learn',
    index: '03',
    title: 'Learn & Upskill',
    question: 'What should I study?',
    description: 'Gap-driven micro-labs with AI proof-of-learning checkpoints that verify technical depth.',
  },
  {
    id: 'build',
    index: '04',
    title: 'Build & Showcase',
    question: 'What can I create?',
    description: 'Anti-clone capstone generator and live GitHub audit syncing directly to your portfolio.',
  },
  {
    id: 'opportunities',
    index: '05',
    title: 'Opportunities',
    question: 'Where can I compete?',
    description: 'Hackathons, open-source programs, and fellowships paired with complementary teammate matching.',
  },
  {
    id: 'identity',
    index: '06',
    title: 'Professional Identity',
    question: 'How do I present myself?',
    description: 'Role-tailored ATS resume and verified case studies updated automatically from real code.',
  },
  {
    id: 'jobs',
    index: '07',
    title: 'Internships & Jobs',
    question: 'How do I get selected?',
    description: 'Explainable fit scores, skill-gap bridges, and role-calibrated AI mock interviews.',
  },
  {
    id: 'agent',
    index: '08',
    title: 'AI Career Agent',
    question: 'How does it stay connected?',
    description: 'Persistent advisor reading your live Career Graph across all modules to recommend next moves.',
  },
];

export const TRACKS: Record<TrackId, TrackConfig> = {
  ai_eng: {
    id: 'ai_eng',
    name: 'AI & ML Systems Engineer',
    salary: '₹12–28 LPA / $90k+ Global',
    demand: '+34% YoY',
    summary:
      'Designs production LLM pipelines, RAG architectures, FastAPI backends, and scalable ML inference services.',
    coreSkills: ['Python', 'FastAPI', 'RAG & Vector DBs', 'PyTorch', 'Docker', 'SQL'],
    roadmap: [
      {
        id: 'r1',
        phase: 'Phase 1 · Foundations',
        title: 'Python Data Structures & Clean APIs',
        hours: 12,
        skill: 'Python',
        defaultDone: true,
      },
      {
        id: 'r2',
        phase: 'Phase 1 · Foundations',
        title: 'Relational Databases & SQL Modeling',
        hours: 8,
        skill: 'SQL',
        defaultDone: true,
      },
      {
        id: 'r3',
        phase: 'Phase 2 · Core AI Stack',
        title: 'Build Production Async APIs with FastAPI',
        hours: 14,
        skill: 'FastAPI',
        defaultDone: false,
      },
      {
        id: 'r4',
        phase: 'Phase 2 · Core AI Stack',
        title: 'Embeddings, Vector Search & RAG Pipelines',
        hours: 16,
        skill: 'RAG & Vector DBs',
        defaultDone: false,
      },
      {
        id: 'r5',
        phase: 'Phase 3 · Deployment',
        title: 'Containerize ML Services with Docker',
        hours: 10,
        skill: 'Docker',
        defaultDone: false,
      },
      {
        id: 'r6',
        phase: 'Phase 4 · Hiring Ready',
        title: 'Ship End-to-End AI Capstone & System Design Prep',
        hours: 20,
        skill: 'PyTorch',
        defaultDone: false,
      },
    ],
    capstoneIdeas: [
      {
        title: 'FinPulse: Real-Time Earnings Call RAG Copilot',
        stack: ['FastAPI', 'pgvector', 'React'],
        rationale:
          'Avoids generic PDF chatbots by parsing structured financial tables with verifiable line-level citations.',
      },
      {
        title: 'RepoDoc: Automated Architecture Drift Detector',
        stack: ['Python', 'AST Parser', 'LLM Eval'],
        rationale:
          'Solves real engineering maintenance pain by flagging when documentation diverges from implementation.',
      },
    ],
  },
  fullstack: {
    id: 'fullstack',
    name: 'Full-Stack Product Engineer',
    salary: '₹10–24 LPA / $85k+ Global',
    demand: '+22% YoY',
    summary:
      'Ships polished end-to-end web products using TypeScript, React, Next.js, relational databases, and containerized deployment.',
    coreSkills: ['TypeScript', 'React', 'Next.js', 'PostgreSQL', 'System Design', 'Docker'],
    roadmap: [
      {
        id: 'f1',
        phase: 'Phase 1 · Frontend Core',
        title: 'Modern React Hooks, State & Responsive UI',
        hours: 12,
        skill: 'React',
        defaultDone: true,
      },
      {
        id: 'f2',
        phase: 'Phase 1 · Language',
        title: 'TypeScript Strict Typing & Discriminated Unions',
        hours: 10,
        skill: 'TypeScript',
        defaultDone: false,
      },
      {
        id: 'f3',
        phase: 'Phase 2 · Full-Stack',
        title: 'Next.js App Router, Auth & Server Actions',
        hours: 16,
        skill: 'Next.js',
        defaultDone: false,
      },
      {
        id: 'f4',
        phase: 'Phase 2 · Data Layer',
        title: 'PostgreSQL Indexing, Transactions & Migrations',
        hours: 12,
        skill: 'PostgreSQL',
        defaultDone: false,
      },
      {
        id: 'f5',
        phase: 'Phase 3 · Scale',
        title: 'Docker, CI/CD & Caching Architecture',
        hours: 12,
        skill: 'Docker',
        defaultDone: false,
      },
      {
        id: 'f6',
        phase: 'Phase 4 · Architecture',
        title: 'Distributed Rate Limiting & System Design',
        hours: 14,
        skill: 'System Design',
        defaultDone: false,
      },
    ],
    capstoneIdeas: [
      {
        title: 'SplitSmart: Collaborative Receipt OCR & Expense Engine',
        stack: ['Next.js', 'PostgreSQL', 'TypeScript'],
        rationale:
          'Demonstrates optimistic UI updates, role-based permissions, and ACID ledger transactions.',
      },
      {
        title: 'QueueWatch: Developer Webhook Debugger & Replay Console',
        stack: ['React', 'Node.js', 'Redis'],
        rationale:
          'Resonates with engineering hiring managers by solving real developer webhook reliability problems.',
      },
    ],
  },
  data_prod: {
    id: 'data_prod',
    name: 'Data & Product Analyst',
    salary: '₹8–18 LPA / $75k+ Global',
    demand: '+19% YoY',
    summary:
      'Turns raw product telemetry into growth insights using SQL, Python, A/B experimentation, and cohort diagnostics.',
    coreSkills: ['SQL', 'Python', 'A/B Testing', 'Product Metrics', 'Data Visualization', 'dbt'],
    roadmap: [
      {
        id: 'd1',
        phase: 'Phase 1 · Query Mastery',
        title: 'Advanced SQL Window Functions & Cohort Analysis',
        hours: 10,
        skill: 'SQL',
        defaultDone: true,
      },
      {
        id: 'd2',
        phase: 'Phase 1 · Scripting',
        title: 'Python Pandas & Automated Telemetry Cleaning',
        hours: 12,
        skill: 'Python',
        defaultDone: true,
      },
      {
        id: 'd3',
        phase: 'Phase 2 · Experimentation',
        title: 'A/B Testing, Hypothesis Stats & Funnel Metrics',
        hours: 12,
        skill: 'A/B Testing',
        defaultDone: false,
      },
      {
        id: 'd4',
        phase: 'Phase 2 · Strategy',
        title: 'North Star Metrics & Retention Teardowns',
        hours: 10,
        skill: 'Product Metrics',
        defaultDone: false,
      },
      {
        id: 'd5',
        phase: 'Phase 3 · BI & Pipelines',
        title: 'Interactive Telemetry Dashboards & dbt Models',
        hours: 14,
        skill: 'Data Visualization',
        defaultDone: false,
      },
      {
        id: 'd6',
        phase: 'Phase 4 · Warehousing',
        title: 'Analytics Engineering & Data Modeling with dbt',
        hours: 12,
        skill: 'dbt',
        defaultDone: false,
      },
    ],
    capstoneIdeas: [
      {
        title: 'UPI Retention Teardown: Cohort Churn & Funnel Simulator',
        stack: ['SQL', 'Python', 'Plotly'],
        rationale:
          'Demonstrates sharp product judgment using realistic consumer fintech funnel benchmarks.',
      },
      {
        title: 'SaaS Pricing Elasticity & A/B Experiment Analyzer',
        stack: ['Python', 'SciPy', 'SQL'],
        rationale:
          'Proves statistical experimentation rigor rather than surface-level dashboarding.',
      },
    ],
  },
};

export const LEARN_MODULES: LearnModuleItem[] = [
  {
    id: 'lm1',
    skill: 'FastAPI',
    title: 'Async Python APIs & Pydantic Validation',
    duration: '45 mins',
    source: 'Official Docs + Lab',
    question: 'Why use async def in FastAPI for LLM or database I/O calls?',
    options: [
      'It prevents blocking the event loop while waiting on external network I/O',
      'It compiles Python functions directly into native C++ binaries',
      'It automatically provisions a distributed SQL cluster',
    ],
    answerIndex: 0,
  },
  {
    id: 'lm2',
    skill: 'RAG & Vector DBs',
    title: 'Chunking Strategies & Cosine Similarity Search',
    duration: '60 mins',
    source: 'Interactive Retrieval Lab',
    question: 'What happens if document chunks are too large in a RAG retrieval pipeline?',
    options: [
      'Retrieval precision drops because unrelated context dilutes embedding similarity',
      'Vector embeddings lose all dimensional coordinates',
      'Database foreign keys stop working',
    ],
    answerIndex: 0,
  },
  {
    id: 'lm3',
    skill: 'TypeScript',
    title: 'Discriminated Unions & API Response Safety',
    duration: '40 mins',
    source: 'TypeScript Handbook Lab',
    question: 'What is the primary engineering benefit of strict TypeScript in product teams?',
    options: [
      'Catching API contract mismatches at compile time before code ships to production',
      'Eliminating the need for CSS stylesheets',
      'Increasing network download bandwidth inside browsers',
    ],
    answerIndex: 0,
  },
  {
    id: 'lm4',
    skill: 'Docker',
    title: 'Multi-Stage Dockerfiles for Lean Containers',
    duration: '50 mins',
    source: 'Container Sandbox',
    question: 'Why use multi-stage builds when packaging production services in Docker?',
    options: [
      'To exclude build toolchains from the final runtime image, shrinking size and attack surface',
      'To emulate Windows kernels inside macOS browsers',
      'To bypass TLS certificate verification in production',
    ],
    answerIndex: 0,
  },
  {
    id: 'lm5',
    skill: 'A/B Testing',
    title: 'Sample Size, P-Values & Novelty Effects',
    duration: '45 mins',
    source: 'Experimentation Case Lab',
    question: 'Why should teams avoid stopping an A/B test on Day 1 simply because p < 0.05?',
    options: [
      'Continuous peeking inflates false positives and ignores weekday or novelty bias',
      'Statistical significance only applies on business Fridays',
      'SQL analytics tables drop rows after 24 hours',
    ],
    answerIndex: 0,
  },
];

export const OPPORTUNITIES_DATA: OpportunityItem[] = [
  {
    id: 'op1',
    type: 'Hackathon',
    title: 'Smart India Hackathon (SIH) 2026',
    org: 'Ministry of Education · National',
    deadline: 'Closes in 12 days',
    tags: ['Python', 'FastAPI', 'React'],
    prize: '₹1,00,000 + Govt Deployment',
    squadNeeded: ['Frontend UI', 'AI/Backend'],
  },
  {
    id: 'op2',
    type: 'Open Source',
    title: 'Google Summer of Code (GSoC) Prep Track',
    org: 'Global Open Source Orgs',
    deadline: 'Rolling Mentorship',
    tags: ['Python', 'Git & GitHub', 'Docker'],
    prize: '$3,000 Stipend + Global Credibility',
    squadNeeded: ['Solo / Mentor Match'],
  },
  {
    id: 'op3',
    type: 'Hackathon',
    title: 'AI Agents Buildathon Bengaluru',
    org: 'Bengaluru · Hybrid',
    deadline: 'Closes in 19 days',
    tags: ['RAG & Vector DBs', 'TypeScript', 'Next.js'],
    prize: '$25,000 Prize Pool',
    squadNeeded: ['AI Engineer', 'Full-Stack'],
  },
  {
    id: 'op4',
    type: 'Fellowship',
    title: 'Flipkart GRiD Engineering Track',
    org: 'Flipkart India',
    deadline: 'Closes in 9 days',
    tags: ['SQL', 'System Design', 'Python'],
    prize: 'PPO / ₹1L+ Internship',
    squadNeeded: ['Backend', 'Data/ML'],
  },
];

export const SQUAD_CANDIDATES: SquadCandidate[] = [
  {
    id: 'sq1',
    name: 'Diya Nair',
    role: 'Frontend & UI Systems',
    verified: 'React · TypeScript · Figma · 2 Hackathon Wins',
    synergy: 94,
  },
  {
    id: 'sq2',
    name: 'Rohan Verma',
    role: 'Cloud & DevOps Infrastructure',
    verified: 'Docker · AWS · PostgreSQL · GSoC Contributor',
    synergy: 89,
  },
];

export const JOBS_DATA: JobItem[] = [
  {
    id: 'j1',
    role: 'AI Engineering Intern',
    company: 'Sarvam AI Labs',
    location: 'Bengaluru · Hybrid',
    stipend: '₹45,000 / mo',
    required: ['Python', 'FastAPI', 'RAG & Vector DBs', 'SQL', 'Docker'],
    interviewQuestion:
      'Walk me through a project you built. How would you handle latency spikes if 500 concurrent users hit your LLM or API endpoint?',
  },
  {
    id: 'j2',
    role: 'Full-Stack Software Intern',
    company: 'Razorpay Tech',
    location: 'Bengaluru / Remote',
    stipend: '₹50,000 / mo',
    required: ['React', 'TypeScript', 'Next.js', 'PostgreSQL', 'Git & GitHub'],
    interviewQuestion:
      'How do you prevent duplicate payment or form submissions on an unreliable mobile network from frontend to database?',
  },
  {
    id: 'j3',
    role: 'Product & Data Analyst Intern',
    company: 'Swiggy Growth Team',
    location: 'Remote / Bengaluru',
    stipend: '₹35,000 / mo',
    required: ['SQL', 'Python', 'A/B Testing', 'Product Metrics'],
    interviewQuestion:
      'Delivery cancellations jumped 8% in one city yesterday. Which SQL cuts and product hypotheses do you inspect first?',
  },
];

export function createDefaultCareerState(): CareerState {
  return {
    activeTab: 'discover',
    activeTrack: 'ai_eng',
    pace: 'balanced',
    discoverAnswers: { q1: null, q2: null },
    verifiedSkills: ['Python', 'SQL', 'Git & GitHub', 'React'],
    completedRoadmaps: {
      r1: true,
      r2: true,
      f1: true,
      d1: true,
      d2: true,
    },
    syncedProjects: [
      {
        id: 'p1',
        repoName: 'aarav-dev/campus-pulse-analytics',
        title: 'CampusPulse: Placement & Skill Trend Analyzer',
        summary:
          'Built an automated SQL + Python pipeline analyzing 4,000+ student placement records to surface top hiring skill clusters.',
        skills: ['Python', 'SQL'],
        impact: 'Reduced manual placement report preparation time by 70% across 3 departments.',
        verified: true,
      },
    ],
    resumeRole: 'ai_eng',
    joinedSquads: [],
    appliedJobs: [],
    agentMessages: [
      {
        id: 'welcome-1',
        role: 'agent',
        text: 'Your Career Graph is initialized with 4 verified skills and 1 audited repository. Run Career Discovery or sync a GitHub repo in Build & Showcase to watch your Roadmap, ATS Resume, and Job Fit scores recalculate live.',
        actions: [
          { label: 'Run Discovery', tab: 'discover' },
          { label: 'Sync GitHub Repo', tab: 'build' },
        ],
      },
    ],
  };
}

export function calculateReadiness(state: CareerState): number {
  const track = TRACKS[state.activeTrack];
  const totalSteps = track.roadmap.length;
  const doneSteps = track.roadmap.filter((item) => state.completedRoadmaps[item.id]).length;
  const coreTotal = track.coreSkills.length;
  const coreHave = track.coreSkills.filter((skill) => state.verifiedSkills.includes(skill)).length;
  const projectBonus = Math.min(state.syncedProjects.length * 10, 20);
  const raw = Math.round((doneSteps / totalSteps) * 45 + (coreHave / coreTotal) * 35 + projectBonus);
  return Math.min(100, Math.max(15, raw));
}

export function getJobMatch(job: JobItem, verifiedSkills: string[]) {
  const matched = job.required.filter((s) => verifiedSkills.includes(s));
  const missing = job.required.filter((s) => !verifiedSkills.includes(s));
  const pct = Math.round((matched.length / job.required.length) * 100);
  return { matched, missing, pct };
}
