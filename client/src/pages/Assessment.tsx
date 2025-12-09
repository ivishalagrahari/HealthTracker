import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, Check, Clock, Activity, Moon, ArrowLeft } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { useApp } from '@/lib/app-context';

const ASSESSMENT_QUESTIONS = [
  { 
    id: 1, 
    question: "How would you describe your erection quality?", 
    options: [
      { text: "Very firm and reliable", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Usually good but inconsistent", edScore: 1, peScore: 0, bedtimeScore: 1 },
      { text: "Often soft or difficult to maintain", edScore: 2, peScore: 0, bedtimeScore: 2 },
      { text: "Rarely get full erections", edScore: 3, peScore: 0, bedtimeScore: 3 },
    ]
  },
  { 
    id: 2, 
    question: "How quickly do you typically ejaculate during intimacy?", 
    options: [
      { text: "Less than 1 minute", edScore: 0, peScore: 3, bedtimeScore: 3 },
      { text: "1-3 minutes", edScore: 0, peScore: 2, bedtimeScore: 2 },
      { text: "3-7 minutes", edScore: 0, peScore: 1, bedtimeScore: 1 },
      { text: "More than 7 minutes", edScore: 0, peScore: 0, bedtimeScore: 0 },
    ]
  },
  { 
    id: 3, 
    question: "Do you experience morning erections?", 
    options: [
      { text: "Every morning", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Most mornings", edScore: 1, peScore: 0, bedtimeScore: 0 },
      { text: "Rarely", edScore: 2, peScore: 0, bedtimeScore: 1 },
      { text: "Never", edScore: 3, peScore: 0, bedtimeScore: 2 },
    ]
  },
  { 
    id: 4, 
    question: "Can you control when you ejaculate?", 
    options: [
      { text: "Full control", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Moderate control", edScore: 0, peScore: 1, bedtimeScore: 1 },
      { text: "Little control", edScore: 0, peScore: 2, bedtimeScore: 2 },
      { text: "No control at all", edScore: 0, peScore: 3, bedtimeScore: 3 },
    ]
  },
  { 
    id: 5, 
    question: "How often do you feel performance anxiety before intimacy?", 
    options: [
      { text: "Never", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Sometimes", edScore: 1, peScore: 1, bedtimeScore: 1 },
      { text: "Often", edScore: 2, peScore: 2, bedtimeScore: 2 },
      { text: "Always", edScore: 3, peScore: 2, bedtimeScore: 3 },
    ]
  },
  { 
    id: 6, 
    question: "How quickly do you get aroused?", 
    options: [
      { text: "Very quickly (over-sensitive)", edScore: 0, peScore: 2, bedtimeScore: 2 },
      { text: "Normal pace", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Takes a while", edScore: 1, peScore: 0, bedtimeScore: 1 },
      { text: "Very difficult to get aroused", edScore: 2, peScore: 0, bedtimeScore: 2 },
    ]
  },
  { 
    id: 7, 
    question: "How would you rate your stress levels?", 
    options: [
      { text: "Very low", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Moderate", edScore: 1, peScore: 1, bedtimeScore: 1 },
      { text: "High", edScore: 2, peScore: 2, bedtimeScore: 2 },
      { text: "Extremely high", edScore: 3, peScore: 2, bedtimeScore: 3 },
    ]
  },
  { 
    id: 8, 
    question: "How is your overall physical fitness?", 
    options: [
      { text: "Very active & fit", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Moderately active", edScore: 1, peScore: 0, bedtimeScore: 0 },
      { text: "Mostly sedentary", edScore: 2, peScore: 1, bedtimeScore: 1 },
      { text: "Very inactive", edScore: 3, peScore: 1, bedtimeScore: 2 },
    ]
  },
  { 
    id: 9, 
    question: "How sensitive is your genital area?", 
    options: [
      { text: "Extremely sensitive (too much)", edScore: 0, peScore: 3, bedtimeScore: 2 },
      { text: "Very sensitive", edScore: 0, peScore: 2, bedtimeScore: 1 },
      { text: "Normal sensitivity", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Low sensitivity", edScore: 1, peScore: 0, bedtimeScore: 1 },
    ]
  },
  { 
    id: 10, 
    question: "Do you have difficulty maintaining erection during intimacy?", 
    options: [
      { text: "Never", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Sometimes", edScore: 1, peScore: 0, bedtimeScore: 1 },
      { text: "Often", edScore: 2, peScore: 0, bedtimeScore: 2 },
      { text: "Always", edScore: 3, peScore: 0, bedtimeScore: 3 },
    ]
  },
  { 
    id: 11, 
    question: "How long does your typical intimate session last?",
    options: [
      { text: "Less than 2 minutes", edScore: 1, peScore: 3, bedtimeScore: 3 },
      { text: "2-5 minutes", edScore: 0, peScore: 2, bedtimeScore: 2 },
      { text: "5-15 minutes", edScore: 0, peScore: 1, bedtimeScore: 1 },
      { text: "More than 15 minutes", edScore: 0, peScore: 0, bedtimeScore: 0 },
    ]
  },
  { 
    id: 12, 
    question: "Do you lose erection when changing positions?",
    options: [
      { text: "Never", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Sometimes", edScore: 1, peScore: 0, bedtimeScore: 1 },
      { text: "Often", edScore: 2, peScore: 0, bedtimeScore: 2 },
      { text: "Always", edScore: 3, peScore: 0, bedtimeScore: 3 },
    ]
  },
  { 
    id: 13, 
    question: "How many hours of sleep do you get per night?",
    options: [
      { text: "7-8 hours (optimal)", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "5-6 hours", edScore: 1, peScore: 1, bedtimeScore: 1 },
      { text: "Less than 5 hours", edScore: 2, peScore: 2, bedtimeScore: 2 },
      { text: "Irregular sleep pattern", edScore: 2, peScore: 2, bedtimeScore: 3 },
    ]
  },
  { 
    id: 14, 
    question: "What time do you usually go to bed?",
    options: [
      { text: "Before 10 PM", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "10 PM - 12 AM", edScore: 0, peScore: 0, bedtimeScore: 1 },
      { text: "12 AM - 2 AM", edScore: 1, peScore: 1, bedtimeScore: 2 },
      { text: "After 2 AM", edScore: 2, peScore: 1, bedtimeScore: 3 },
    ]
  },
  { 
    id: 15, 
    question: "Do you use screens (phone/laptop) before bed?",
    options: [
      { text: "No, I avoid screens 1hr before bed", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Sometimes, for 15-30 mins", edScore: 0, peScore: 0, bedtimeScore: 1 },
      { text: "Yes, for about an hour", edScore: 1, peScore: 1, bedtimeScore: 2 },
      { text: "Yes, until I fall asleep", edScore: 2, peScore: 1, bedtimeScore: 3 },
    ]
  },
  { 
    id: 16, 
    question: "How is your sleep quality?",
    options: [
      { text: "Excellent - wake up refreshed", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Good - occasional restlessness", edScore: 1, peScore: 0, bedtimeScore: 1 },
      { text: "Fair - often wake up tired", edScore: 2, peScore: 1, bedtimeScore: 2 },
      { text: "Poor - trouble sleeping", edScore: 3, peScore: 2, bedtimeScore: 3 },
    ]
  },
  { 
    id: 17, 
    question: "Do you watch adult content before bed?",
    options: [
      { text: "Never", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Rarely (monthly)", edScore: 1, peScore: 1, bedtimeScore: 1 },
      { text: "Sometimes (weekly)", edScore: 2, peScore: 2, bedtimeScore: 2 },
      { text: "Often (daily)", edScore: 3, peScore: 3, bedtimeScore: 3 },
    ]
  },
  { 
    id: 18, 
    question: "How satisfied is your partner with your intimate performance?",
    options: [
      { text: "Very satisfied", edScore: 0, peScore: 0, bedtimeScore: 0 },
      { text: "Somewhat satisfied", edScore: 1, peScore: 1, bedtimeScore: 1 },
      { text: "Not very satisfied", edScore: 2, peScore: 2, bedtimeScore: 2 },
      { text: "Single / Prefer not to say", edScore: 1, peScore: 1, bedtimeScore: 1 },
    ]
  },
];

export default function Assessment() {
  const [, setLocation] = useLocation();
  const { completeOnboarding } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{[key: number]: { edScore: number, peScore: number, bedtimeScore: number }}>({});
  const [showResults, setShowResults] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeProgress, setAnalyzeProgress] = useState(0);

  const currentQuestion = ASSESSMENT_QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === ASSESSMENT_QUESTIONS.length - 1;
  const progress = ((currentIndex + 1) / ASSESSMENT_QUESTIONS.length) * 100;

  const handleOptionSelect = (option: { text: string, edScore: number, peScore: number, bedtimeScore: number }) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: { edScore: option.edScore, peScore: option.peScore, bedtimeScore: option.bedtimeScore }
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
    let totalBedtimeScore = 0;

    let maxEdScore = 0;
    let maxPeScore = 0;
    let maxBedtimeScore = 0;
    
    ASSESSMENT_QUESTIONS.forEach(q => {
      maxEdScore += Math.max(...q.options.map(o => o.edScore));
      maxPeScore += Math.max(...q.options.map(o => o.peScore));
      maxBedtimeScore += Math.max(...q.options.map(o => o.bedtimeScore));
    });

    Object.values(answers).forEach(answer => {
      totalEdScore += answer.edScore;
      totalPeScore += answer.peScore;
      totalBedtimeScore += answer.bedtimeScore;
    });

    const edPercentage = maxEdScore > 0 ? Math.round((totalEdScore / maxEdScore) * 100) : 0;
    const pePercentage = maxPeScore > 0 ? Math.round((totalPeScore / maxPeScore) * 100) : 0;
    const bedtimeIssueScore = maxBedtimeScore > 0 ? Math.round((totalBedtimeScore / maxBedtimeScore) * 100) : 0;
    
    const currentBedtime = calculateCurrentBedtime(bedtimeIssueScore);
    const idealBedtime = calculateIdealBedtime(bedtimeIssueScore);

    return { edPercentage, pePercentage, bedtimeIssueScore, currentBedtime, idealBedtime };
  };

  const calculateCurrentBedtime = (issueScore: number) => {
    if (issueScore < 20) return "5-10 min";
    if (issueScore < 40) return "3-5 min";
    if (issueScore < 60) return "2-3 min";
    if (issueScore < 80) return "1-2 min";
    return "< 1 min";
  };

  const calculateIdealBedtime = (issueScore: number) => {
    if (issueScore < 30) return "15-20 min";
    if (issueScore < 50) return "12-18 min";
    if (issueScore < 70) return "10-15 min";
    return "8-12 min";
  };

  const handleContinue = () => {
    const { edPercentage, pePercentage } = calculateResults();
    const primaryCondition = edPercentage > pePercentage ? 'ED' : 'PE';
    completeOnboarding(primaryCondition);
    setLocation('/subscription');
  };

  if (isAnalyzing) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center">
        <div className="w-48 h-48 mb-8">
          <CircularProgressbar
            value={analyzeProgress}
            text={`${analyzeProgress}%`}
            styles={buildStyles({
              pathColor: 'hsl(217, 91%, 60%)',
              textColor: 'hsl(222, 47%, 11%)',
              trailColor: 'hsl(220, 14%, 96%)',
              textSize: '16px',
            })}
          />
        </div>
        <h2 className="text-xl font-bold text-foreground mb-2">Analyzing Your Responses...</h2>
        <p className="text-muted-foreground max-w-xs">
          Our AI is identifying patterns and creating your personalized assessment.
        </p>
      </div>
    );
  }

  if (showResults) {
    const { edPercentage, pePercentage, currentBedtime, idealBedtime } = calculateResults();
    const primaryCondition = edPercentage > pePercentage ? 'ED' : 'PE';

    return (
      <div className="min-h-screen bg-background flex flex-col p-5">
        <div className="flex-1 flex flex-col max-w-md mx-auto w-full">
          <div className="text-center mb-6">
            <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Activity className="w-7 h-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Your Results</h1>
            <p className="text-sm text-muted-foreground">Based on your 18 responses</p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-foreground">Erectile Function</span>
                <span className="text-xl font-bold text-primary">{edPercentage}%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${edPercentage}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {edPercentage < 30 ? 'Mild indicators' : edPercentage < 60 ? 'Moderate indicators' : 'Significant indicators'}
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-foreground">Ejaculation Control</span>
                <span className="text-xl font-bold text-purple-500">{pePercentage}%</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-purple-500 rounded-full transition-all duration-500"
                  style={{ width: `${pePercentage}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {pePercentage < 30 ? 'Good control' : pePercentage < 60 ? 'Needs improvement' : 'Significant concerns'}
              </p>
            </div>

            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Moon className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground">Hypothetical Bed Time</h3>
                  <p className="text-xs text-muted-foreground">Predicted intimate session duration</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Current</p>
                  <p className="text-lg font-bold text-red-500">{currentBedtime}</p>
                </div>
                <div className="bg-white rounded-lg p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">Goal (After 30 Days)</p>
                  <p className="text-lg font-bold text-green-500">{idealBedtime}</p>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground mb-1">
                    Primary Focus: {primaryCondition === 'ED' ? 'Erectile Strength' : 'Lasting Longer'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Your personalized 30-day plan will target {primaryCondition === 'ED' ? 'improving blood flow and erection quality' : 'building control and extending duration'}.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Button 
            onClick={handleContinue}
            className="w-full bg-primary text-white font-bold py-4 rounded-xl text-lg"
            data-testid="button-continue-to-plan"
          >
            Get My Personalized Plan
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-4 px-4">
            This assessment is for informational purposes only and does not constitute medical advice.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="pt-6 pb-4 px-4 flex items-center justify-between bg-card border-b border-border sticky top-0 z-10">
        <Button variant="ghost" size="icon" onClick={handleBack} className="text-muted-foreground hover:text-foreground -ml-2">
          <ChevronLeft />
        </Button>
        <span className="text-sm font-medium text-muted-foreground">
          {currentIndex + 1} of {ASSESSMENT_QUESTIONS.length}
        </span>
        <div className="w-8" />
      </div>

      <div className="px-4 py-2">
        <Progress value={progress} className="h-2" />
      </div>

      <div className="flex-1 px-4 py-6 flex flex-col max-w-md mx-auto w-full">
        <h2 className="text-xl font-bold text-foreground mb-6 leading-tight">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = answers[currentQuestion.id]?.edScore === option.edScore && 
                              answers[currentQuestion.id]?.peScore === option.peScore &&
                              answers[currentQuestion.id]?.bedtimeScore === option.bedtimeScore;
            return (
              <Button
                key={idx}
                variant="outline"
                className={`w-full justify-between h-auto py-4 px-4 text-left rounded-xl border-2 transition-all ${
                  isSelected 
                    ? "border-primary bg-primary/5 text-foreground" 
                    : "border-border bg-card text-foreground hover:border-primary/50"
                }`}
                onClick={() => handleOptionSelect(option)}
                data-testid={`button-option-${idx}`}
              >
                <span>{option.text}</span>
                {isSelected && <Check className="w-5 h-5 text-primary" />}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
