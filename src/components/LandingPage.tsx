import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOCKS_META, HERO_VISUAL_URL } from '../data/careerData';
import type { WorkspaceTabId } from '../types/career';

interface LandingPageProps {
  onOpenOS: (tab: WorkspaceTabId) => void;
}

export function LandingPage({ onOpenOS }: LandingPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="min-h-screen bg-[#090C12] text-[#E6ECF5] flex flex-col">
      {/* Top Navigation: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-[#1E293B] bg-[#090C12]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            CareerOS
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#blocks"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Building Blocks
            </a>
            <a
              href="#career-graph"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Career Graph
            </a>
            <button
              type="button"
              onClick={() => onOpenOS('discover')}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Interactive Workspace
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onOpenOS('roadmap')}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Launch Workspace</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split */}
        <section className="max-w-7xl mx-auto px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-indigo-400 tracking-wide mb-4">
                Unified Student Career Operating System
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', textWrap: 'balance' }}
              >
                Turn career confusion into structured, verifiable readiness.
              </h1>

              <p className="mt-5 text-base text-slate-400 max-w-xl leading-relaxed">
                A connected workspace linking career discovery, adaptive learning roadmaps, GitHub
                project verification, live ATS resumes, and internship matching through one shared
                Career Graph.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenOS('discover')}
                  className="px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Start 30s Career Discovery</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenOS('build')}
                  className="px-5 py-3 rounded-lg border border-[#1E293B] bg-[#101520] hover:bg-[#161D2B] text-slate-200 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Live Workspace
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl overflow-hidden border border-[#1E293B] bg-[#101520] min-h-[280px] lg:h-full">
                {!imgFailed ? (
                  <img
                    src={HERO_VISUAL_URL}
                    alt="Connected CareerOS workstation and architectural skill graph"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[300px] bg-gradient-to-br from-[#101520] via-[#131B2E] to-[#090C12] flex flex-col justify-end p-8">
                    <p className="font-display text-lg font-semibold text-white">
                      Unified Career Graph Architecture
                    </p>
                    <p className="text-sm text-slate-400 mt-1">
                      Discovery, Roadmaps, Verified Code, and Opportunity Matching in one loop.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Mechanism Strip: Unified Career Graph */}
        <section id="career-graph" className="border-y border-[#1E293B] bg-[#0D111A]">
          <div className="max-w-7xl mx-auto px-6 py-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#1E293B]">
              <div>
                <p className="text-xs font-medium text-indigo-400 mb-1.5">
                  Synchronized System Loop
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Every completed milestone updates your entire profile.
                </h2>
              </div>
              <p className="text-sm text-slate-400 max-w-md">
                Changes propagate immediately from verified code to your resume, skill graph, and
                recruiter match scores.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
              <div>
                <p className="font-mono text-xs text-indigo-400 tabular-nums mb-2">01. Build & Verify</p>
                <h3 className="font-display text-base font-semibold text-white">
                  Audit a GitHub repository
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  Analyze repository structure and technical stack to verify practical engineering
                  competencies.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-indigo-400 tabular-nums mb-2">02. Roadmap Sync</p>
                <h3 className="font-display text-base font-semibold text-white">
                  Auto-complete milestones
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  Verified skills close matching roadmap steps and recalculate weekly study hours.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-indigo-400 tabular-nums mb-2">03. Identity Update</p>
                <h3 className="font-display text-base font-semibold text-white">
                  Rewrite ATS resume bullets
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  Quantified project summaries and verified skill entries update live for export.
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-indigo-400 tabular-nums mb-2">04. Agent Trigger</p>
                <h3 className="font-display text-base font-semibold text-white">
                  Recalibrate job fit scores
                </h3>
                <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                  Transparent match percentages and mock interview prompts adapt to your latest work.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8 Building Blocks Grid */}
        <section id="blocks" className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-indigo-400 mb-1.5">System Architecture</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                The 8 Connected Building Blocks
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              Select any block below to open that interactive module inside CareerOS.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {BLOCKS_META.map((block) => {
              const targetTab: WorkspaceTabId = block.id === 'agent' ? 'roadmap' : block.id;
              return (
                <button
                  key={block.id}
                  type="button"
                  onClick={() => onOpenOS(targetTab)}
                  className="text-left group p-5 rounded-xl bg-[#101520] hover:bg-[#151C2B] border border-[#1E293B] hover:border-indigo-500/50 transition-colors flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 tabular-nums mb-3">
                      <span>{block.index}.</span>
                      <span className="text-slate-500 group-hover:text-indigo-400 transition-colors inline-flex items-center gap-1">
                        Open <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-white">{block.title}</h3>
                    <p className="text-xs font-medium text-indigo-300 mt-1">{block.question}</p>
                    <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">
                      {block.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#1E293B] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>CareerOS · Unified Career Graph Workspace</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenOS('discover')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Discovery
            </button>
            <button
              type="button"
              onClick={() => onOpenOS('identity')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              ATS Resume
            </button>
            <button
              type="button"
              onClick={() => onOpenOS('jobs')}
              className="hover:text-slate-300 transition-colors cursor-pointer"
            >
              Internships
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
