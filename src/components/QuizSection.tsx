import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  calculateQuizResult,
  type DrinkId,
} from '../data/chillchaData';
import { BerryClusterAccent, IceCubeAccent, MintSprigAccent } from './BotanicalAccents';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface QuizSectionProps {
  onSelectDrink: (id: DrinkId) => void;
}

export function QuizSection({ onSelectDrink }: QuizSectionProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResult, setShowResult] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const currentQuestion = QUIZ_QUESTIONS[step];
  const recommendedDrink = showResult ? calculateQuizResult(answers) : null;

  const handleChooseOption = (optionKey: string) => {
    const updated = { ...answers, [currentQuestion.id]: optionKey };
    setAnswers(updated);

    if (step < totalQuestions - 1) {
      setStep(step + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (showResult) {
      setShowResult(false);
      setStep(totalQuestions - 1);
    } else if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setStep(0);
    setShowResult(false);
  };

  return (
    <section id="quiz" className="relative overflow-x-clip bg-tea py-20 text-cream sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="text-center">
            <p className="text-sm font-semibold text-cream/90">Find Your Chill</p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-tight text-cream text-balance">
              WHAT&apos;S YOUR CHILLCHA VIBE?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-cream/85 sm:text-[0.975rem]">
              Answer four quick questions and we&apos;ll match your mood to one of our six signature
              drinks.
            </p>
          </div>

          <div className="relative mt-11">
            <BerryClusterAccent className="pointer-events-none absolute -left-8 -top-7 hidden h-16 w-16 animate-float-slow lg:block" />
            <MintSprigAccent className="pointer-events-none absolute -bottom-7 -right-8 hidden h-16 w-16 animate-float-delayed lg:block" />
            <IceCubeAccent className="pointer-events-none absolute -right-6 top-8 hidden h-11 w-11 animate-float-slow lg:block" />

            <div className="rounded-[2rem] bg-cream p-6 text-charcoal shadow-[0_28px_64px_-24px_rgba(24,14,10,0.45)] sm:p-10 lg:p-12">
              {!showResult && currentQuestion && (
                <div key={currentQuestion.id} className="animate-step-in">
                  {/* Segmented progress indicator */}
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-xs font-semibold text-tea tabular-nums">
                      Question {step + 1} of {totalQuestions}
                    </p>
                    {step > 0 && (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-charcoal-soft transition-colors duration-150 hover:bg-charcoal/5 hover:text-charcoal"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Previous
                      </button>
                    )}
                  </div>

                  <div
                    role="progressbar"
                    aria-valuemin={1}
                    aria-valuemax={totalQuestions}
                    aria-valuenow={step + 1}
                    aria-label={`Quiz progress: question ${step + 1} of ${totalQuestions}`}
                    className="mt-3 grid grid-cols-4 gap-2"
                  >
                    {QUIZ_QUESTIONS.map((q, idx) => (
                      <span
                        key={q.id}
                        aria-hidden="true"
                        className={`h-2 rounded-full transition-colors duration-200 ${
                          idx <= step ? 'bg-tea' : 'bg-charcoal/12'
                        }`}
                      />
                    ))}
                  </div>

                  <h3 className="mt-8 text-2xl font-bold leading-snug tracking-tight text-charcoal sm:text-[1.75rem] text-balance">
                    {currentQuestion.prompt}
                  </h3>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                    {currentQuestion.options.map((option) => {
                      const isSelected = answers[currentQuestion.id] === option.key;
                      return (
                        <button
                          key={option.key}
                          type="button"
                          onClick={() => handleChooseOption(option.key)}
                          className={`group flex min-h-[60px] items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-150 active:scale-[0.99] ${
                            isSelected
                              ? 'border-tea bg-tea text-cream'
                              : 'border-charcoal/14 bg-cream-light text-charcoal hover:-translate-y-0.5 hover:border-tea/60 hover:bg-peach/15'
                          }`}
                        >
                          <span className="flex items-center gap-3.5">
                            <span
                              className={`font-display text-sm font-bold shrink-0 ${
                                isSelected ? 'text-cream' : 'text-tea'
                              }`}
                            >
                              {option.key}.
                            </span>
                            <span className="text-sm font-medium leading-snug sm:text-[0.9375rem]">
                              {option.label}
                            </span>
                          </span>
                          {isSelected && <Check className="h-4 w-4 shrink-0 text-peach" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {showResult && recommendedDrink && (
                <div className="animate-step-in grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-5">
                    <div className="mx-auto aspect-[640/680] max-w-[300px] overflow-hidden rounded-3xl bg-cream-soft">
                      <ResilientImage
                        src={recommendedDrink.image}
                        alt={recommendedDrink.imageAlt}
                        fallbackLabel={recommendedDrink.name}
                        fallbackGradientClass={recommendedDrink.fallbackGradientClass}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <p className="text-xs font-semibold text-tea">
                      Your CHILLCHA Match <span aria-hidden="true">·</span>{' '}
                      {recommendedDrink.personality}
                    </p>
                    <h3 className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                      {recommendedDrink.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-charcoal-soft">
                      {recommendedDrink.subtitle} <span aria-hidden="true">—</span>{' '}
                      {recommendedDrink.quizTagline}
                    </p>
                    <p className="mt-4 text-sm leading-[1.7] text-charcoal-soft sm:text-[0.975rem]">
                      {recommendedDrink.quizMatchCopy}
                    </p>
                    <p className="mt-4 text-xs text-charcoal-soft">
                      <span className="font-semibold text-charcoal">Flavour profile:</span>{' '}
                      {recommendedDrink.flavourProfile}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => onSelectDrink(recommendedDrink.id)}
                        className={`inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] ${recommendedDrink.buttonClass}`}
                      >
                        Explore {recommendedDrink.name}
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleRetake}
                        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-charcoal/25 px-6 py-3 text-sm font-semibold text-charcoal whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-charcoal/5"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Retake Quiz
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
