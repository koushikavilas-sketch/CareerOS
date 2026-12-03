import { useState } from 'react';
import { Check } from 'lucide-react';
import { LEARN_MODULES, TRACKS } from '../../data/careerData';
import type { TrackId } from '../../types/career';

interface LearnModuleProps {
  activeTrack: TrackId;
  verifiedSkills: string[];
  onVerifySkill: (skill: string) => void;
  onNotify: (message: string, variant?: 'success' | 'info') => void;
}

export function LearnModule({
  activeTrack,
  verifiedSkills,
  onVerifySkill,
  onNotify,
}: LearnModuleProps) {
  const track = TRACKS[activeTrack];
  const missingSkills = track.coreSkills.filter((skill) => !verifiedSkills.includes(skill));
  const [selectedWrong, setSelectedWrong] = useState<Record<string, number | null>>({});

  const handleAnswer = (modId: string, picked: number, correct: number, skill: string) => {
    if (picked === correct) {
      setSelectedWrong((prev) => ({ ...prev, [modId]: null }));
      onVerifySkill(skill);
    } else {
      setSelectedWrong((prev) => ({ ...prev, [modId]: picked }));
      onNotify('Not quite—consider system runtime behavior and try again.', 'info');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-indigo-400">03. Learn & Upskill</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
          What should I study next?
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          High-signal micro-labs mapped strictly to your skill gaps. Pass the checkpoint to verify
          the skill.
        </p>
      </div>

      <div className="py-3 px-4 rounded-xl bg-[#101520] border border-[#1E293B] text-xs flex flex-wrap items-center gap-2">
        <span className="text-slate-400 font-medium">Current gaps for {track.name}:</span>
        {missingSkills.length > 0 ? (
          <span className="font-mono text-amber-300">{missingSkills.join(' · ')}</span>
        ) : (
          <span className="text-emerald-400 font-medium">
            All core skills verified. Focus on capstone builds and interview prep.
          </span>
        )}
      </div>

      <div className="space-y-4">
        {LEARN_MODULES.map((mod) => {
          const isVerified = verifiedSkills.includes(mod.skill);
          const wrongIdx = selectedWrong[mod.id];

          return (
            <div key={mod.id} className="p-5 rounded-xl bg-[#101520] border border-[#1E293B]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1E293B]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="font-mono text-indigo-300 font-medium">{mod.skill}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{mod.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{mod.source}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-white mt-1">{mod.title}</h3>
                </div>

                <span
                  className={`text-xs font-medium inline-flex items-center gap-1.5 shrink-0 ${
                    isVerified ? 'text-emerald-400' : 'text-slate-400'
                  }`}
                >
                  {isVerified && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{isVerified ? 'Verified' : 'Checkpoint pending'}</span>
                </span>
              </div>

              <div className="pt-4">
                <p className="text-xs font-medium text-indigo-300 mb-1.5">
                  Proof-of-Learning Checkpoint
                </p>
                <p className="text-sm font-medium text-white mb-3">{mod.question}</p>
                <div className="space-y-2">
                  {mod.options.map((option, idx) => {
                    const isCorrectDone = isVerified && idx === mod.answerIndex;
                    const isWrongPicked = wrongIdx === idx;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleAnswer(mod.id, idx, mod.answerIndex, mod.skill)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                          isCorrectDone
                            ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200 font-medium'
                            : isWrongPicked
                              ? 'bg-rose-500/10 border-rose-500/40 text-rose-200'
                              : 'bg-[#0D111A] hover:bg-[#161D2B] border-[#1E293B] text-slate-300'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
