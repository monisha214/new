import React from 'react';
import { ArrowDown, ArrowUp, RotateCcw } from 'lucide-react';
import {
  EXAM_ERROR_ITEMS,
  EXAM_MCQS,
  EXAM_TF,
  EXAM_VOCAB_MATCHES,
  EXAM_WRITTEN_PROMPTS,
} from '../../data/curriculumAdvanced';
import { ExamAttemptState } from '../../types/notebook';
import { AutoTextarea } from '../StationeryDecor';

const EXAM_SEQUENCE_SCRAMBLED = [
  'She sets the cup gently down and smiles warmly at the lens.',
  'Starting frame: Medium shot of Maya seated calmly at a marble café table with a ceramic espresso cup.',
  'She blinks naturally, looks at the cup, and lifts it smoothly two inches with her right hand.',
  'Locked tripod eye-level camera, zero zoom, background café steady and unchanged.',
];

const EXAM_SEQUENCE_CORRECT = [
  'Starting frame: Medium shot of Maya seated calmly at a marble café table with a ceramic espresso cup.',
  'She blinks naturally, looks at the cup, and lifts it smoothly two inches with her right hand.',
  'She sets the cup gently down and smiles warmly at the lens.',
  'Locked tripod eye-level camera, zero zoom, background café steady and unchanged.',
];

interface FinalExamChapterProps {
  exam: ExamAttemptState;
  onUpdateExam: (patch: Partial<ExamAttemptState>) => void;
  onJumpToGraduation: () => void;
}

export function FinalExamChapter({
  exam,
  onUpdateExam,
  onJumpToGraduation,
}: FinalExamChapterProps) {
  const sequenceList = exam.sequenceAnswers['exam-seq-1'] || EXAM_SEQUENCE_SCRAMBLED;

  const moveSeq = (idx: number, delta: -1 | 1) => {
    if (exam.submitted) return;
    const target = idx + delta;
    if (target < 0 || target >= sequenceList.length) return;
    const next = [...sequenceList];
    const [item] = next.splice(idx, 1);
    next.splice(target, 0, item);
    onUpdateExam({
      sequenceAnswers: { ...exam.sequenceAnswers, 'exam-seq-1': next },
    });
  };

  const handleSubmitExam = () => {
    let correct = 0;
    let total = 0;

    for (const q of EXAM_MCQS) {
      total += 1;
      if (exam.mcqAnswers[q.id] === q.correctIndex) correct += 1;
    }
    for (const tf of EXAM_TF) {
      total += 1;
      if (exam.tfAnswers[tf.id] === tf.correctAnswer) correct += 1;
    }
    for (const err of EXAM_ERROR_ITEMS) {
      total += 1;
      if (exam.errorAnswers[err.id] === err.correctIndex) correct += 1;
    }
    for (const vm of EXAM_VOCAB_MATCHES) {
      total += 1;
      if (exam.vocabMatchAnswers[vm.id] === vm.correctTerm) correct += 1;
    }
    total += 1;
    if (EXAM_SEQUENCE_CORRECT.every((step, i) => sequenceList[i] === step)) {
      correct += 1;
    }

    const percent = Math.round((correct / total) * 100);
    onUpdateExam({
      submitted: true,
      scorePercent: percent,
      totalObjective: total,
      correctObjective: correct,
      submittedAt: new Date().toISOString(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    onUpdateExam({
      mcqAnswers: {},
      tfAnswers: {},
      errorAnswers: {},
      vocabMatchAnswers: {},
      sequenceAnswers: {},
      submitted: false,
      scorePercent: null,
      totalObjective: 0,
      correctObjective: 0,
    });
  };

  return (
    <div className="space-y-9">
      {/* Handwritten Score Banner After Submission */}
      {exam.submitted && exam.scorePercent !== null && (
        <section className="rounded-xl border-2 border-[#D4AF77] bg-[#FFFDF7] p-6 flex flex-wrap items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#9A7139]">
              Final Exam Graded · Objective Sections
            </span>
            <h2 className="font-hand text-3xl sm:text-4xl font-bold text-[#3A3138]">
              {exam.scorePercent >= 80
                ? 'Wonderful Work, Graduate! ♡'
                : 'Good Effort — Review Your Notes & Retake Anytime!'}
            </h2>
            <p className="text-sm text-[#4F4852]">
              You scored <strong className="tabular-nums">{exam.correctObjective} out of {exam.totalObjective}</strong> on the objective questions. Review any red-marked explanations below, compare your written prompts against the instructor rubric, and proceed to your Graduation Page!
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onJumpToGraduation}
                className="rounded-lg bg-[#D85B91] px-4 py-2 text-xs font-semibold text-white hover:bg-[#C2477C]"
              >
                View Report Card &amp; Certificate →
              </button>
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5C5D5] bg-white px-4 py-2 text-xs font-semibold text-[#555158] hover:bg-[#FCE4EC]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retake Exam
              </button>
            </div>
          </div>

          {/* Handwritten Red-Pencil Score Circle */}
          <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-[#D85B91] bg-[#FCE4EC]/45 -rotate-6 shadow-sm">
            <span className="font-hand text-4xl font-bold text-[#B83E53] leading-none tabular-nums">
              {exam.scorePercent}%
            </span>
            <span className="font-pencil text-xs text-[#6D2B4C] mt-1 tabular-nums">
              {exam.correctObjective}/{exam.totalObjective}
            </span>
          </div>
        </section>
      )}

      {/* Part 1: Multiple Choice */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Part I · Multiple Choice
        </h2>
        {EXAM_MCQS.map((q, idx) => {
          const chosen = exam.mcqAnswers[q.id];
          const isCorrect = chosen === q.correctIndex;
          return (
            <div key={q.id} className="rounded-xl border border-[#EAD2DF] bg-[#FFFDF8] p-5 space-y-3">
              <p className="font-medium text-sm text-[#3A3138]">
                {idx + 1}. {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const selected = chosen === optIdx;
                  let cls = 'border-[#EAD2DF] bg-white text-[#453F48] hover:bg-[#FAF2F6]';
                  if (exam.submitted) {
                    if (optIdx === q.correctIndex) {
                      cls = 'border-[#5CA46D] bg-[#EDF7EF] text-[#22512D] font-semibold';
                    } else if (selected) {
                      cls = 'border-[#D16B7A] bg-[#FCEBEC] text-[#7D222E]';
                    }
                  } else if (selected) {
                    cls = 'border-[#D85B91] bg-[#FCE4EC] text-[#5B2542] font-semibold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={exam.submitted}
                      onClick={() =>
                        onUpdateExam({ mcqAnswers: { ...exam.mcqAnswers, [q.id]: optIdx } })
                      }
                      className={`block w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {exam.submitted && (
                <p className={`text-xs leading-relaxed ${isCorrect ? 'text-[#22512D]' : 'text-[#8D2835]'}`}>
                  <strong>{isCorrect ? 'Correct: ' : 'Review: '}</strong>
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </section>

      {/* Part 2: True or False */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Part II · True or False
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {EXAM_TF.map((tf, idx) => {
            const chosen = exam.tfAnswers[tf.id];
            const isCorrect = chosen === tf.correctAnswer;
            return (
              <div key={tf.id} className="rounded-xl border border-[#EAD2DF] bg-[#FFFDF8] p-4 space-y-3">
                <p className="text-sm font-medium text-[#3A3138]">
                  {idx + 1}. {tf.statement}
                </p>
                <div className="flex gap-2">
                  {[true, false].map((val) => {
                    const selected = chosen === val;
                    let cls = 'border-[#EAD2DF] bg-white text-[#453F48]';
                    if (exam.submitted) {
                      if (val === tf.correctAnswer) {
                        cls = 'border-[#5CA46D] bg-[#EDF7EF] text-[#22512D] font-semibold';
                      } else if (selected) {
                        cls = 'border-[#D16B7A] bg-[#FCEBEC] text-[#7D222E]';
                      }
                    } else if (selected) {
                      cls = 'border-[#D85B91] bg-[#FCE4EC] text-[#5B2542] font-semibold';
                    }
                    return (
                      <button
                        key={String(val)}
                        type="button"
                        disabled={exam.submitted}
                        onClick={() =>
                          onUpdateExam({ tfAnswers: { ...exam.tfAnswers, [tf.id]: val } })
                        }
                        className={`flex-1 rounded-lg border py-2 text-xs font-semibold ${cls}`}
                      >
                        {val ? 'True' : 'False'}
                      </button>
                    );
                  })}
                </div>
                {exam.submitted && (
                  <p className={`text-xs ${isCorrect ? 'text-[#22512D]' : 'text-[#8D2835]'}`}>
                    {tf.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Part 3: Identify the Error */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Part III · Identify the Prompt Error
        </h2>
        {EXAM_ERROR_ITEMS.map((item, idx) => {
          const chosen = exam.errorAnswers[item.id];
          const isCorrect = chosen === item.correctIndex;
          return (
            <div key={item.id} className="rounded-xl border border-[#EAD2DF] bg-[#FFFDF8] p-5 space-y-3">
              <p className="text-xs font-semibold text-[#B8487D]">
                Scenario {idx + 1} · Goal: {item.goal}
              </p>
              <p className="rounded bg-[#FAF2F6] p-3 text-sm italic text-[#3A3138]">
                “{item.promptSnippet}”
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {item.options.map((opt, optIdx) => {
                  const selected = chosen === optIdx;
                  let cls = 'border-[#EAD2DF] bg-white text-[#453F48]';
                  if (exam.submitted) {
                    if (optIdx === item.correctIndex) {
                      cls = 'border-[#5CA46D] bg-[#EDF7EF] text-[#22512D] font-semibold';
                    } else if (selected) {
                      cls = 'border-[#D16B7A] bg-[#FCEBEC] text-[#7D222E]';
                    }
                  } else if (selected) {
                    cls = 'border-[#D85B91] bg-[#FCE4EC] text-[#5B2542] font-semibold';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={exam.submitted}
                      onClick={() =>
                        onUpdateExam({
                          errorAnswers: { ...exam.errorAnswers, [item.id]: optIdx },
                        })
                      }
                      className={`rounded-lg border px-3.5 py-2.5 text-left text-xs ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {exam.submitted && (
                <p className={`text-xs ${isCorrect ? 'text-[#22512D]' : 'text-[#8D2835]'}`}>
                  {item.explanation}
                </p>
              )}
            </div>
          );
        })}
      </section>

      {/* Part 4: Visual Terminology Matching */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Part IV · Visual Terminology Matching
        </h2>
        <div className="space-y-3">
          {EXAM_VOCAB_MATCHES.map((vm, idx) => {
            const chosen = exam.vocabMatchAnswers[vm.id];
            const isCorrect = chosen === vm.correctTerm;
            return (
              <div key={vm.id} className="rounded-xl border border-[#EAD2DF] bg-[#FFFDF8] p-4 space-y-2.5">
                <p className="text-sm font-medium text-[#3A3138]">
                  {idx + 1}. {vm.scenario}
                </p>
                <div className="flex flex-wrap gap-2">
                  {vm.options.map((opt) => {
                    const selected = chosen === opt;
                    let cls = 'border-[#EAD2DF] bg-white text-[#453F48]';
                    if (exam.submitted) {
                      if (opt === vm.correctTerm) {
                        cls = 'border-[#5CA46D] bg-[#EDF7EF] text-[#22512D] font-semibold';
                      } else if (selected) {
                        cls = 'border-[#D16B7A] bg-[#FCEBEC] text-[#7D222E]';
                      }
                    } else if (selected) {
                      cls = 'border-[#D85B91] bg-[#FCE4EC] text-[#5B2542] font-semibold';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={exam.submitted}
                        onClick={() =>
                          onUpdateExam({
                            vocabMatchAnswers: { ...exam.vocabMatchAnswers, [vm.id]: opt },
                          })
                        }
                        className={`rounded-lg border px-3.5 py-2 text-xs font-medium ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {exam.submitted && (
                  <p className={`text-xs ${isCorrect ? 'text-[#22512D]' : 'text-[#8D2835]'}`}>
                    {vm.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Part 5: Video Sequencing */}
      <section className="space-y-4">
        <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
          Part V · Video Action Sequencing
        </h2>
        <div className="rounded-xl border border-[#EAD2DF] bg-[#FFFDF8] p-5 space-y-3">
          <p className="text-sm text-[#4A444C]">
            Order these 4 lines chronologically: Starting Frame → Action → Ending State → Camera Lock.
          </p>
          <div className="space-y-2">
            {sequenceList.map((step, i) => {
              const match = step === EXAM_SEQUENCE_CORRECT[i];
              return (
                <div
                  key={step}
                  className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-sm ${
                    exam.submitted
                      ? match
                        ? 'border-[#5CA46D] bg-[#EDF7EF] text-[#22512D]'
                        : 'border-[#D16B7A] bg-[#FCEBEC] text-[#7D222E]'
                      : 'border-[#EAD2DF] bg-white text-[#3A3138]'
                  }`}
                >
                  <span>
                    <strong className="mr-2 tabular-nums">{i + 1}.</strong>
                    {step}
                  </span>
                  {!exam.submitted && (
                    <div className="flex gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={i === 0}
                        onClick={() => moveSeq(i, -1)}
                        className="h-8 w-8 inline-flex items-center justify-center rounded border border-[#E5C5D5] disabled:opacity-35"
                        aria-label="Move up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={i === sequenceList.length - 1}
                        onClick={() => moveSeq(i, 1)}
                        className="h-8 w-8 inline-flex items-center justify-center rounded border border-[#E5C5D5] disabled:opacity-35"
                        aria-label="Move down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Part 6: Written Assignments with Transparent Self-Assessment Rubric */}
      <section className="space-y-4">
        <div>
          <h2 className="font-hand text-3xl font-bold text-[#3A3138]">
            Part VI · Written Prompt Practicals (Self-Assessed Rubric)
          </h2>
          <p className="text-xs text-[#6B5F66] mt-1">
            Because Prompt Couture operates 100% offline without external AI grading APIs, review your written answers transparently against each rubric item and instructor sample after submitting.
          </p>
        </div>

        {EXAM_WRITTEN_PROMPTS.map((wp) => (
          <div key={wp.id} className="rounded-xl border border-[#EAD2DF] bg-[#FFFDF8] p-5 space-y-3">
            <h3 className="font-hand text-2xl font-bold text-[#B8487D]">{wp.title}</h3>
            <p className="text-sm text-[#4A444C]">{wp.instructions}</p>
            <AutoTextarea
              value={exam.writtenPrompts[wp.id] || ''}
              onChange={(e) =>
                onUpdateExam({
                  writtenPrompts: { ...exam.writtenPrompts, [wp.id]: e.target.value },
                })
              }
              placeholder="Write your complete practical prompt here..."
            />

            <div className="space-y-1.5 pt-1">
              <p className="text-xs font-semibold text-[#555158]">Self-Check Rubric:</p>
              {wp.rubric.map((r) => {
                const key = `${wp.id}:${r}`;
                return (
                  <label key={key} className="flex items-start gap-2 text-xs text-[#4A444C] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(exam.writtenChecklist[key])}
                      onChange={() =>
                        onUpdateExam({
                          writtenChecklist: {
                            ...exam.writtenChecklist,
                            [key]: !exam.writtenChecklist[key],
                          },
                        })
                      }
                      className="mt-0.5 h-3.5 w-3.5 accent-[#D85B91]"
                    />
                    <span>{r}</span>
                  </label>
                );
              })}
            </div>

            {exam.submitted && (
              <div className="rounded-lg border border-[#E5D9F2] bg-[#F8F4FC] p-4 text-xs leading-relaxed text-[#3E354C]">
                <strong>Instructor Reference Solution:</strong> {wp.sampleSolution}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Submit Action */}
      {!exam.submitted && (
        <div className="pt-2">
          <button
            type="button"
            onClick={handleSubmitExam}
            className="rounded-lg bg-[#D85B91] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#C2477C]"
          >
            Submit Final Exam &amp; Calculate Objective Score
          </button>
        </div>
      )}
    </div>
  );
}
