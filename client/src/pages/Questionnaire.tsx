import { useState, useEffect } from 'react';
import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, Check } from 'lucide-react';

const ED_QUESTIONS = [
  { id: 1, question: "How would you rate your erection hardness?", options: ["Very hard (Cucumber)", "Hard (Banana)", "Soft (Tofu)", "Marshmallow"] },
  { id: 2, question: "Do you get morning erections?", options: ["Every day", "A few times a week", "Rarely", "Never"] },
  { id: 3, question: "How often do you feel stressed or anxious?", options: ["Always", "Often", "Sometimes", "Rarely"] },
  { id: 4, question: "How often do you watch pornography?", options: ["Daily", "Weekly", "Monthly", "Never"] },
  { id: 5, question: "How frequently do you masturbate?", options: ["Daily", "Several times a week", "Weekly", "Rarely"] },
  { id: 6, question: "Rate your relationship satisfaction.", options: ["Very Happy", "Content", "Unhappy", "Single"] },
  { id: 7, question: "How confident are you sexually?", options: ["Very Confident", "Somewhat Confident", "Not Confident", "Anxious"] },
  { id: 8, question: "Do you smoke or drink alcohol?", options: ["Both frequently", "Alcohol only", "Smoke only", "Neither/Rarely"] },
  { id: 9, question: "How is your sleep quality?", options: ["Great (7-8hrs)", "Okay (5-6hrs)", "Poor (<5hrs)", "Insomniac"] },
  { id: 10, question: "How physically active are you?", options: ["Athlete", "Active (3x/week)", "Light activity", "Sedentary"] },
  { id: 11, question: "Do you have any health conditions (Diabetes, BP)?", options: ["Yes, diagnosed", "Maybe", "No", "Prefer not to say"] },
  { id: 12, question: "Are you taking any medication?", options: ["Yes", "No"] },
];

const PE_QUESTIONS = [
  { id: 1, question: "How long does it take to ejaculate?", options: ["< 1 min", "1-2 mins", "2-5 mins", "5+ mins"] },
  { id: 2, question: "Can you stop ejaculation once it starts?", options: ["Easily", "With difficulty", "Rarely", "Never"] },
  { id: 3, question: "How sensitive is your penis?", options: ["Extremely", "Very", "Normal", "Low"] },
  { id: 4, question: "Do you feel anxious before sex?", options: ["Always", "Often", "Sometimes", "Never"] },
  { id: 5, question: "Do you feel pressure from your partner?", options: ["Yes, a lot", "Some pressure", "No pressure", "Single"] },
  { id: 6, question: "How quickly do you get fully aroused?", options: ["Instantly", "Fast", "Average", "Slow"] },
  { id: 7, question: "What is your masturbation style?", options: ["Fast (to finish)", "Slow (enjoyment)", "Edging", "Varied"] },
  { id: 8, question: "Have you tried the 'Start-Stop' technique?", options: ["Yes, works well", "Yes, didn't work", "No, never heard", "No, want to try"] },
  { id: 9, question: "Are you aware of your pelvic floor muscles?", options: ["Yes, can control", "Vaguely", "No idea", "What is that?"] },
  { id: 10, question: "Rate your daily stress level.", options: ["High", "Moderate", "Low", "None"] },
  { id: 11, question: "How is your general lifestyle?", options: ["Healthy", "Average", "Unhealthy", "Chaotic"] },
  { id: 12, question: "How often does PE happen?", options: ["Every time", "Most times", "Half the time", "Rarely"] },
];

export default function Questionnaire() {
  const { condition, setAnswer, answers, submitAssessment } = useApp();
  const [, setLocation] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const questions = condition === 'PE' ? PE_QUESTIONS : ED_QUESTIONS;
  const safeIndex = Math.min(currentIndex, questions.length - 1);
  const currentQuestion = questions[safeIndex];
  const isLastQuestion = safeIndex === questions.length - 1;
  const progress = ((safeIndex + 1) / questions.length) * 100;

  // Guard against undefined currentQuestion
  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-white">Loading questions...</p>
      </div>
    );
  }

  const handleOptionSelect = (option: string) => {
    setAnswer(currentQuestion.id, option);
    
    if (isLastQuestion) {
      // Submit on last question
      setIsSubmitting(true);
    } else {
      // Move to next question
      setCurrentIndex(prev => prev + 1);
    }
  };

  // Handle submission after last question is answered
  useEffect(() => {
    if (isSubmitting && isLastQuestion) {
      const submitAndNavigate = async () => {
        await submitAssessment();
        setLocation('/analysis');
      };
      submitAndNavigate();
    }
  }, [isSubmitting, isLastQuestion]);

  const handleBack = () => {
    if (safeIndex > 0) {
      setCurrentIndex(prev => Math.max(0, prev - 1));
    } else {
      setLocation('/condition');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="pt-12 pb-4 px-6 flex items-center justify-between bg-background/50 backdrop-blur-sm sticky top-0 z-10">
        <Button variant="ghost" size="icon" onClick={handleBack} className="text-muted-foreground hover:text-white -ml-2" disabled={isSubmitting}>
          <ChevronLeft />
        </Button>
        <span className="text-sm font-medium text-muted-foreground">
          Question {safeIndex + 1} of {questions.length}
        </span>
        <div className="w-8" />
      </div>

      <div className="px-6 mb-8">
        <Progress value={progress} className="h-2 bg-muted" />
      </div>

      <div className="flex-1 px-6 flex flex-col max-w-md mx-auto w-full pb-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={safeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col"
          >
            <h2 className="text-2xl font-bold text-white mb-8 leading-tight">
              {currentQuestion.question}
            </h2>

            <div className="space-y-3">
              {currentQuestion.options.map((option) => {
                const isSelected = answers[currentQuestion.id] === option;
                return (
                  <Button
                    key={option}
                    variant="outline"
                    disabled={isSubmitting}
                    className={`w-full justify-between h-auto py-4 px-5 text-left text-lg rounded-xl border-2 transition-all ${
                      isSelected 
                        ? "border-primary bg-primary/10 text-primary" 
                        : "border-muted bg-card/50 text-muted-foreground hover:border-primary/50 hover:text-white"
                    }`}
                    onClick={() => handleOptionSelect(option)}
                  >
                    <span>{option}</span>
                    {isSelected && <Check className="w-5 h-5 text-primary" />}
                  </Button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}