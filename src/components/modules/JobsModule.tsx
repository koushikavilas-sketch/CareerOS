import { useState } from 'react';
import { Check, Loader2, Mic, X } from 'lucide-react';
import { JOBS_DATA, getJobMatch } from '../../data/careerData';
import type {
  InterviewEvaluation,
  JobItem,
  SyncedProject,
  WorkspaceTabId,
} from '../../types/career';

interface JobsModuleProps {
  verifiedSkills: string[];
  syncedProjects: SyncedProject[];
  appliedJobs: string[];
  onApplyJob: (jobId: string, role: string) => void;
  onNavigate: (tab: WorkspaceTabId) => void;
}

export function JobsModule({
  verifiedSkills,
  syncedProjects,
  appliedJobs,
  onApplyJob,
  onNavigate,
}: JobsModuleProps) {
  const [interviewJob, setInterviewJob] = useState<JobItem | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);

  const openInterview = (job: JobItem) => {
    setInterviewJob(job);
    setAnswerText('');
    setEvaluation(null);
    setEvalError(null);
  };

  const handleEvaluate = async () => {
    if (!interviewJob || !answerText.trim()) return;
    setIsEvaluating(true);
    setEvalError(null);
    setEvaluation(null);

    try {
      const response = await fetch('/api/interview/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: interviewJob.role,
          company: interviewJob.company,
          question: interviewJob.interviewQuestion,
          answer: answerText,
          projects: syncedProjects.map((p) => ({ title: p.title, impact: p.impact })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to evaluate interview response.');
      }
      setEvaluation(data as InterviewEvaluation);
    } catch (err) {
      setEvalError(
        err instanceof Error ? err.message : 'Failed to evaluate your interview answer.'
      );
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-indigo-400">07. Internships & Jobs</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
          How do I get selected?
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Transparent match breakdowns showing verified skills versus missing requirements, plus a
          live Gemini AI mock interviewer.
        </p>
      </div>

      <div className="space-y-4">
        {JOBS_DATA.map((job) => {
          const match = getJobMatch(job, verifiedSkills);
          const applied = appliedJobs.includes(job.id);

          return (
            <div key={job.id} className="p-5 rounded-xl bg-[#101520] border border-[#1E293B]">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`font-mono font-bold tabular-nums ${
                        match.pct >= 75 ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      {match.pct}% Match
                    </span>
                    <span className="text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-400">{job.location}</span>
                    <span className="text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-300 tabular-nums">{job.stipend}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white mt-1.5">{job.role}</h3>
                  <p className="text-xs text-indigo-300 font-medium">{job.company}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => openInterview(job)}
                    className="px-3.5 py-2 rounded-lg bg-[#0D111A] hover:bg-[#161D2B] border border-[#1E293B] text-xs font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <Mic className="w-3.5 h-3.5 text-indigo-400" aria-hidden="true" />
                    <span>AI Mock Interview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onApplyJob(job.id, job.role)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
                      applied
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    }`}
                  >
                    {applied && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{applied ? 'Applied with Resume' : '1-Click Tailored Apply'}</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-[#1E293B] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="font-mono text-emerald-400 mb-1.5">Verified in your graph</p>
                  <p className="font-mono text-slate-300">
                    {match.matched.length > 0 ? match.matched.join(' · ') : 'None yet'}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-amber-400 mb-1.5">Missing to reach 100%</p>
                  {match.missing.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {match.missing.map((skill) => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => onNavigate('learn')}
                          className="font-mono text-amber-300 hover:text-amber-200 underline underline-offset-2 cursor-pointer"
                        >
                          + Study {skill}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-emerald-300 font-medium">
                      Zero gaps remaining. Strong match.
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* AI Mock Interview Modal */}
      {interviewJob && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="interview-modal-title"
        >
          <div className="w-full max-w-xl rounded-xl bg-[#101520] border border-[#1E293B] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-5 border-b border-[#1E293B] flex items-center justify-between shrink-0">
              <div>
                <p className="text-xs font-medium text-indigo-400">AI Mock Interview Copilot</p>
                <h3
                  id="interview-modal-title"
                  className="font-display text-base font-bold text-white mt-0.5"
                >
                  {interviewJob.role} · {interviewJob.company}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInterviewJob(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#161D2B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto">
              <div className="p-4 rounded-lg bg-[#0D111A] border border-[#1E293B] text-xs text-slate-200 leading-relaxed">
                <p className="text-indigo-300 font-semibold mb-1">
                  Interviewer Question (Calibrated to {syncedProjects[0]?.title || 'your projects'}):
                </p>
                <p>&ldquo;{interviewJob.interviewQuestion}&rdquo;</p>
              </div>

              <textarea
                rows={4}
                value={answerText}
                onChange={(e) => setAnswerText(e.target.value)}
                placeholder="Write a structured response covering root cause, architectural trade-offs, and measurable safeguards..."
                className="w-full bg-[#090C12] border border-[#1E293B] focus:border-indigo-500 rounded-lg p-3 text-xs text-white placeholder-slate-500 outline-none"
              />

              {evalError && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs text-rose-200"
                >
                  {evalError}
                </div>
              )}

              {evaluation && (
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-emerald-300 text-sm">
                      {evaluation.verdict}
                    </span>
                    <span className="font-mono font-bold text-white tabular-nums">
                      Score: {evaluation.score} / 10
                    </span>
                  </div>
                  {evaluation.strengths?.length > 0 && (
                    <div>
                      <p className="font-semibold text-emerald-200">Strengths</p>
                      <ul className="list-disc list-inside text-slate-200 mt-0.5 space-y-0.5">
                        {evaluation.strengths.map((s) => (
                          <li key={s}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {evaluation.improvements?.length > 0 && (
                    <div>
                      <p className="font-semibold text-amber-200">Next Improvements</p>
                      <ul className="list-disc list-inside text-slate-200 mt-0.5 space-y-0.5">
                        {evaluation.improvements.map((imp) => (
                          <li key={imp}>{imp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {evaluation.sampleUpgrade && (
                    <p className="text-slate-300 pt-1 border-t border-emerald-500/20">
                      <strong className="text-white">Stronger framing:</strong>{' '}
                      {evaluation.sampleUpgrade}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-[#1E293B] bg-[#0D111A] flex justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setInterviewJob(null)}
                className="px-4 py-2 rounded-lg border border-[#1E293B] text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                disabled={isEvaluating || answerText.trim().length < 5}
                onClick={handleEvaluate}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {isEvaluating && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
                <span>{isEvaluating ? 'Evaluating...' : 'Evaluate Answer'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
