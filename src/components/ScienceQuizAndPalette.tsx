import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question:
      'What primary gas do microalgae absorb as their carbon source during photosynthesis?',
    options: ['Nitrogen (N₂)', 'Carbon Dioxide (CO₂)', 'Argon (Ar)', 'Methane (CH₄)'],
    correctIndex: 1,
    explanation:
      'Dissolved CO₂ acts as the inorganic carbon input converted into organic algal biomass using light energy.',
  },
  {
    question:
      'How does the prototype CO₂ sensor determine carbon dioxide concentration in PPM?',
    options: [
      'Measuring infrared light absorbed at a specific wavelength',
      'Weighing air samples on a micro-scale',
      'Counting water bubbles manually',
      'Detecting sound frequency changes',
    ],
    correctIndex: 0,
    explanation:
      'NDIR CO₂ sensors emit infrared light; CO₂ molecules absorb a specific wavelength, and the detector calculates concentration from remaining light.',
  },
  {
    question:
      'Why does the Algae Green Panel continuously circulate liquid through the Water Motor and Collection Tank?',
    options: [
      'To freeze the algae culture',
      'To turn off the LED light automatically',
      'To distribute nutrients, prevent settling, and improve light exposure',
      'To block oxygen from escaping',
    ],
    correctIndex: 2,
    explanation:
      'Continuous circulation mixes cells evenly, prevents sedimentation at the tank bottom, and rotates cells toward the illuminated glass surface.',
  },
  {
    question:
      'Which microcontroller processes electrical signals from the O₂ and CO₂ sensors in this prototype?',
    options: ['Arduino', 'Hydraulic Valve', 'Acrylic Tank', 'Air Stone'],
    correctIndex: 0,
    explanation:
      'An Arduino microcontroller reads sensor signals, converts them into readable % and PPM values, and displays them on an LCD.',
  },
  {
    question:
      'What does the prototype realistically demonstrate in its current 13 cm benchtop form?',
    options: [
      'Eliminating all pollution across an entire city',
      'Biological CO₂ utilisation, O₂ release, biomass growth, and smart monitoring',
      'Powering an entire commercial skyscraper grid',
      'Replacing all municipal parks immediately',
    ],
    correctIndex: 1,
    explanation:
      'The benchtop prototype demonstrates core biological and sensor principles; large-scale urban deployment requires further engineering and testing.',
  },
];

export default function ScienceQuizSection() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIdx];

  const handleSelect = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section className="border-b border-[#DCE5E0] bg-[#F8FAF9] py-10 sm:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#059669]">
              10 · Interactive Knowledge Check
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0F0D] sm:text-4xl">
              Test Your Bio-Engineering Understanding
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3D4F46] sm:text-base">
              Review key principles behind microalgae photosynthesis, fluid
              mixing, and smart Arduino sensing.
            </p>
            <div className="mt-5 flex items-center gap-6 border-t border-[#DCE5E0] pt-4 text-xs font-mono">
              <div>
                <span className="text-[#52655C]">Progress: </span>
                <span className="font-bold text-[#059669] tabular-nums">
                  {finished ? QUIZ_QUESTIONS.length : currentIdx + 1} / {QUIZ_QUESTIONS.length}
                </span>
              </div>
              <div>
                <span className="text-[#52655C]">Score: </span>
                <span className="font-bold text-[#0A0F0D] tabular-nums">
                  {score} / {QUIZ_QUESTIONS.length}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE5E0] bg-white p-5 sm:p-7 lg:col-span-7">
            {!finished ? (
              <div>
                <p className="font-mono text-xs font-bold text-[#059669]">
                  Question 0{currentIdx + 1}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0A0F0D] sm:text-xl">
                  {currentQ.question}
                </h3>

                <div className="mt-4 space-y-2">
                  {currentQ.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctIndex;
                    const showResult = selectedOption !== null;

                    let styleClass =
                      'border-[#DCE5E0] bg-[#F8FAF9] text-[#0A0F0D] hover:border-[#0A0F0D]';
                    if (showResult && isCorrect) {
                      styleClass =
                        'border-[#059669] bg-[#ECFDF5] text-[#065F46] font-semibold';
                    } else if (showResult && isPicked && !isCorrect) {
                      styleClass =
                        'border-rose-500 bg-rose-50 text-rose-900';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelect(idx)}
                        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors ${styleClass}`}
                      >
                        <span>{opt}</span>
                        {showResult && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                        )}
                        {showResult && isPicked && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <div className="mt-4 rounded-xl border border-[#DCE5E0] bg-[#F8FAF9] p-4">
                    <p className="text-xs leading-relaxed text-[#3D4F46]">
                      {currentQ.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="mt-3 min-h-[40px] rounded-xl bg-[#0A0F0D] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#059669]"
                    >
                      {currentIdx + 1 < QUIZ_QUESTIONS.length
                        ? 'Next Question'
                        : 'View Summary'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-5 text-center">
                <p className="font-mono text-xs font-bold text-[#059669]">
                  Knowledge Check Complete
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0A0F0D] sm:text-3xl">
                  You scored {score} out of {QUIZ_QUESTIONS.length}
                </h3>
                <p className="mx-auto mt-2.5 max-w-md text-sm text-[#3D4F46]">
                  Every subsystem—photosynthesis, hydraulic mixing, and smart
                  gas sensing—works together to drive this compact prototype.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0A0F0D] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#059669]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Try Quiz Again</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
