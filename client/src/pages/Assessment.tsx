import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, Check, AlertTriangle, Activity } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { useApp } from '@/lib/app-context';

const ASSESSMENT_QUESTIONS = [
  { 
    id: 1, 
    question: "How would you describe your erection quality?", 
    options: [
      { text: "Very firm and reliable", edScore: 0, peScore: 0 },
      { text: "Usually good but inconsistent", edScore: 1, peScore: 0 },
      { text: "Often soft or difficult to maintain", edScore: 2, peScore: 0 },
      { text: "Rarely get full erections", edScore: 3, peScore: 0 },
    ]
  },
  { 
    id: 2, 
    question: "How quickly do you typically ejaculate during intimacy?", 
    options: [
      { text: "Less than 1 minute", edScore: 0, peScore: 3 },
      { text: "1-3 minutes", edScore: 0, peScore: 2 },
      { text: "3-7 minutes", edScore: 0, peScore: 1 },
      { text: "More than 7 minutes", edScore: 0, peScore: 0 },
    ]
  },
  { 
    id: 3, 
    question: "Do you experience morning erections?", 
    options: [
      { text: "Every morning", edScore: 0, peScore: 0 },
      { text: "Most mornings", edScore: 1, peScore: 0 },
      { text: "Rarely", edScore: 2, peScore: 0 },
      { text: "Never", edScore: 3, peScore: 0 },
    ]
  },
  { 
    id: 4, 
    question: "Can you control when you ejaculate?", 
    options: [
      { text: "Full control", edScore: 0, peScore: 0 },
      { text: "Moderate control", edScore: 0, peScore: 1 },
      { text: "Little control", edScore: 0, peScore: 2 },
      { text: "No control at all", edScore: 0, peScore: 3 },
    ]
  },
  { 
    id: 5, 
    question: "How often do you feel performance anxiety before intimacy?", 
    options: [
      { text: "Never", edScore: 0, peScore: 0 },
      { text: "Sometimes", edScore: 1, peScore: 1 },
      { text: "Often", edScore: 2, peScore: 2 },
      { text: "Always", edScore: 3, peScore: 2 },
    ]
  },
  { 
    id: 6, 
    question: "How quickly do you get aroused?", 
    options: [
      { text: "Very quickly (over-sensitive)", edScore: 0, peScore: 2 },
      { text: "Normal pace", edScore: 0, peScore: 0 },
      { text: "Takes a while", edScore: 1, peScore: 0 },
      { text: "Very difficult to get aroused", edScore: 2, peScore: 0 },
    ]
  },
  { 
    id: 7, 
    question: "How would you rate your stress levels?", 
    options: [
      { text: "Very low", edScore: 0, peScore: 0 },
      { text: "Moderate", edScore: 1, peScore: 1 },
      { text: "High", edScore: 2, peScore: 2 },
      { text: "Extremely high", edScore: 3, peScore: 2 },
    ]
  },
  { 
    id: 8, 
    question: "How is your overall physical fitness?", 
    options: [
      { text: "Very active & fit", edScore: 0, peScore: 0 },
      { text: "Moderately active", edScore: 1, peScore: 0 },
      { text: "Mostly sedentary", edScore: 2, peScore: 1 },
      { text: "Very inactive", edScore: 3, peScore: 1 },
    ]
  },
  { 
    id: 9, 
    question: "How sensitive is your genital area?", 
    options: [
      { text: "Extremely sensitive (too much)", edScore: 0, peScore: 3 },
      { text: "Very sensitive", edScore: 0, peScore: 2 },
      { text: "Normal sensitivity", edScore: 0, peScore: 0 },
      { text: "Low sensitivity", edScore: 1, peScore: 0 },
    ]
  },
  { 
    id: 10, 
    question: "Do you have difficulty maintaining erection during intimacy?", 
    options: [
      { text: "Never", edScore: 0, peScore: 0 },
      { text: "Sometimes", edScore: 1, peScore: 0 },
      { text: "Often", edScore: 2, peScore: 0 },
      { text: "Always", edScore: 3, peScore: 0 },
    ]
  },
];

export default function Assessment() {
  const [, setLocation] = useLocation();
  const { setCondition, completeOnboarding } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{[key: number]: { edScore: number, peScore: number }}>({});
  const [showResults, setShowResults] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeProgress, setAnalyzeProgress] = useState(0);

  const currentQuestion = ASSESSMENT_QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === ASSESSMENT_QUESTIONS.length - 1;
  const progress = ((currentIndex + 1) / ASSESSMENT_QUESTIONS.length) * 100;

  const handleOptionSelect = (option: { text: string, edScore: number, peScore: number }) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: { edScore: option.edScore, peScore: option.peScore }
    }));
    
    if (isLastQuestion) {
      setIsAnalyzing(true);
      let prog = 0;
      const interval = setInterval(() => {
        prog += 2;
        setAnalyzeProgress(prog);
        if (prog >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsAnalyzing(false);
            setShowResults(true);
          }, 300);
        }
      }, 40);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else {
      setLocation('/');
    }
  };

  const calculateResults = () => {
    let totalEdScore = 0;
    let totalPeScore = 0;

    let maxEdScore = 0;
    let maxPeScore = 0;
    ASSESSMENT_QUESTIONS.forEach(q => {
      maxEdScore += Math.max(...q.options.map(o => o.edScore));
      maxPeScore += Math.max(...q.options.map(o => o.peScore));
    });

    Object.values(answers).forEach(answer => {
      totalEdScore += answer.edScore;
      totalPeScore += answer.peScore;
    });

    const edPercentage = maxEdScore > 0 ? Math.round((totalEdScore / maxEdScore) * 100) : 0;
    const pePercentage = maxPeScore > 0 ? Math.round((totalPeScore / maxPeScore) * 100) : 0;

    return { edPercentage, pePercentage };
  };

  const handleContinue = () => {
    const { edPercentage, pePercentage } = calculateResults();
    const primaryCondition = edPercentage > pePercentage ? 'ED' : 'PE';
    setCondition(primaryCondition);
    completeOnboarding();
    setLocation('/subscription');
  };

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-48 h-48 mb-8">
          <CircularProgressbar
            value={analyzeProgress}
            text={`${analyzeProgress}%`}
            styles={buildStyles({
              pathColor: '#3b82f6',
              textColor: '#1f2937',
              trailColor: '#e5e7eb',
              textSize: '16px',
            })}
          />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Analyzing Your Responses...</h2>
        <p className="text-gray-500 max-w-xs">
          Our AI is identifying patterns and creating your personalized assessment.
        </p>
      </div>
    );
  }

  if (showResults) {
    const { edPercentage, pePercentage } = calculateResults();
    const primaryCondition = edPercentage > pePercentage ? 'ED' : 'PE';
    const primaryPercentage = Math.max(edPercentage, pePercentage);

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col p-6">
        <div className="flex-1 flex flex-col items-center justify-center max-w-md mx-auto w-full">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-full mb-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Your Assessment Results</h1>
                <p className="text-sm text-gray-500">Based on your responses</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-700">Erectile Dysfunction (ED)</span>
                  <span className="text-2xl font-bold text-blue-600">{edPercentage}%</span>
                </div>
                <div className="w-full h-3 bg-blue-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-blue-500 rounded-full transition-all duration-500"
                    style={{ width: `${edPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {edPercentage < 30 ? 'Low indicators' : edPercentage < 60 ? 'Moderate indicators' : 'Significant indicators'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-700">Premature Ejaculation (PE)</span>
                  <span className="text-2xl font-bold text-purple-600">{pePercentage}%</span>
                </div>
                <div className="w-full h-3 bg-purple-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-purple-500 rounded-full transition-all duration-500"
                    style={{ width: `${pePercentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {pePercentage < 30 ? 'Low indicators' : pePercentage < 60 ? 'Moderate indicators' : 'Significant indicators'}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">
                    Primary Focus: {primaryCondition === 'ED' ? 'Erectile Dysfunction' : 'Premature Ejaculation'}
                  </p>
                  <p className="text-sm text-gray-600">
                    Your responses indicate {primaryPercentage}% likelihood. We'll create a personalized 30-day program targeting this condition.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Button 
            onClick={handleContinue}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl text-lg"
            data-testid="button-continue-to-plan"
          >
            Get My Personalized Plan
          </Button>

          <p className="text-xs text-gray-400 text-center mt-4 px-4">
            This assessment is for informational purposes only and does not constitute medical advice. 
            Consult a healthcare professional for diagnosis.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="pt-6 pb-4 px-4 flex items-center justify-between bg-white border-b border-gray-100 sticky top-0 z-10">
        <Button variant="ghost" size="icon" onClick={handleBack} className="text-gray-600 hover:text-gray-900 -ml-2">
          <ChevronLeft />
        </Button>
        <span className="text-sm font-medium text-gray-500">
          Question {currentIndex + 1} of {ASSESSMENT_QUESTIONS.length}
        </span>
        <div className="w-8" />
      </div>

      <div className="px-4 py-2">
        <Progress value={progress} className="h-2 bg-gray-200" />
      </div>

      <div className="flex-1 px-4 py-6 flex flex-col max-w-md mx-auto w-full">
        <h2 className="text-xl font-bold text-gray-900 mb-6 leading-tight">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = answers[currentQuestion.id]?.edScore === option.edScore && 
                              answers[currentQuestion.id]?.peScore === option.peScore;
            return (
              <Button
                key={idx}
                variant="outline"
                className={`w-full justify-between h-auto py-4 px-4 text-left rounded-xl border-2 transition-all ${
                  isSelected 
                    ? "border-blue-500 bg-blue-50 text-blue-700" 
                    : "border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:bg-blue-50/50"
                }`}
                onClick={() => handleOptionSelect(option)}
                data-testid={`button-option-${idx}`}
              >
                <span>{option.text}</span>
                {isSelected && <Check className="w-5 h-5 text-blue-500" />}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
