'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Lightbulb, Send, UserCheck, Timer, AlertCircle } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

type QuizLevel = '8th' | '10th' | '12th';

const quizStructure = {
  '8th': {
    title: "For Class 8th (Early Interest)",
    questions: [
      {
        question: "Which subject do you like the most?",
        options: ["Maths", "Science", "Social Studies", "Arts", "Languages"],
      },
      {
        question: "Do you enjoy logical problem-solving or creative activities?",
        options: ["Logical problem-solving", "Creative activities"],
      },
      {
        question: "Do you like experiments, lab work, or gadgets?",
        options: ["Yes, I love them!", "No, not really"],
      },
      {
        question: "Would you rather study books or learn by doing things?",
        options: ["Study books", "Learn by doing things"],
      },
    ],
  },
  '10th': {
    title: "For Class 10th (Stream Decision)",
    questions: [
      {
        question: "Which subjects are your strongest?",
        options: ["Physics, Chemistry, Maths (PCM)", "Physics, Chemistry, Biology (PCB)", "Commerce subjects (Accounts, Business)", "Arts subjects (History, Pol. Science)", "All are average"],
      },
      {
        question: "Do you like to study deep theory or practical hands-on skills?",
        options: ["Deep theory", "Practical hands-on skills"],
      },
      {
        question: "Which career path attracts you most?",
        options: ["Doctor/Engineer/Scientist", "Businessman/CA/Banking", "Artist/Writer/Media", "Technician/Polytechnic/IT diploma"],
      },
      {
        question: "Do you want to pursue higher studies (degree) or start a job early?",
        options: ["Higher studies (degree)", "Start a job early"],
      },
    ],
  },
  '12th': {
    title: "For Class 12th (Career Roadmap)",
    questions: [
      {
        question: "Which subject group do you enjoy most?",
        options: ["PCM", "PCB", "Commerce", "Humanities/Arts"],
      },
      {
        question: "Do you want to prepare for competitive exams?",
        options: ["Yes (e.g., JEE, NEET, UPSC, CAT)", "No, I prefer direct admission"],
      },
      {
        question: "What field do you lean towards?",
        options: ["Technology", "Management", "Creativity", "Social Service"],
      },
      {
        question: "Do you want to study in India or Abroad?",
        options: ["Study in India", "Study Abroad"],
      },
    ],
  },
};

export default function QuizPage() {
  const [selectedLevel, setSelectedLevel] = useState<QuizLevel | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [timer, setTimer] = useState(0);
  const [responseTimes, setResponseTimes] = useState<number[]>([]);
  const [quickAnswerWarning, setQuickAnswerWarning] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const router = useRouter();

  // Timer effect
  useEffect(() => {
    if (!selectedLevel) return;
    
    setTimer(0);
    const interval = setInterval(() => setTimer((prev) => prev + 1), 1000);
    return () => clearInterval(interval);
  }, [currentStep, selectedLevel]);

  const startQuiz = (level: QuizLevel) => {
    setSelectedLevel(level);
    const questionCount = quizStructure[level].questions.length;
    setAnswers(new Array(questionCount).fill(''));
    setResponseTimes(new Array(questionCount).fill(0));
    setShowDisclaimer(true);
  };

  const currentQuestions = selectedLevel ? quizStructure[selectedLevel].questions : [];
  
  const handleAnswer = (answer: string) => {
    // Quick answer validation (less than 3 seconds)
    if (timer < 3) {
      setQuickAnswerWarning(true);
      setTimeout(() => setQuickAnswerWarning(false), 3000);
      return;
    }

    const newAnswers = [...answers];
    const newTimes = [...responseTimes];
    
    newAnswers[currentStep] = answer;
    newTimes[currentStep] = timer;
    
    setAnswers(newAnswers);
    setResponseTimes(newTimes);
    setQuickAnswerWarning(false);

    // Auto-advance after short delay
    setTimeout(() => {
      if (currentStep < currentQuestions.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    }, 300);
  };
  
  const handleBack = () => {
    if(currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  const handleNext = () => {
    if (currentStep < currentQuestions.length - 1 && answers[currentStep]) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSubmit = () => {
    if (!selectedLevel) return;

    const quizResults = {
      level: selectedLevel,
      answers: currentQuestions.map((q, i) => ({
        question: q.question,
        answer: answers[i],
        timeTaken: responseTimes[i] || 0,
        behavior: getAnswerBehavior(responseTimes[i] || 0)
      })),
      totalTime: responseTimes.reduce((acc, time) => acc + time, 0),
      completedAt: new Date().toISOString()
    };

    const encodedResults = encodeURIComponent(JSON.stringify(quizResults));
    router.push(`/quiz/results?results=${encodedResults}`);
  };

  const getAnswerBehavior = (time: number): string => {
    if (time < 3) return 'quick';
    if (time > 30) return 'thoughtful';
    return 'normal';
  };

  const progressValue = selectedLevel ? ((currentStep + 1) / currentQuestions.length) * 100 : 0;
  const selectedAnswer = answers[currentStep];

  const renderLevelSelector = () => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-xl font-semibold mb-6 text-center">First, which class are you in?</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(Object.keys(quizStructure) as QuizLevel[]).map((level) => (
          <Card 
            key={level} 
            className="text-center p-6 cursor-pointer hover:bg-accent hover:text-accent-foreground hover:shadow-lg transition-all"
            onClick={() => startQuiz(level)}
          >
            <CardTitle>Class {level}</CardTitle>
          </Card>
        ))}
      </div>
    </motion.div>
  );

  const renderDisclaimer = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
    >
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex items-center gap-2 text-amber-600">
            <AlertCircle className="h-6 w-6" />
            <CardTitle>Important Disclaimer</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            📊 <strong>This quiz provides guidance only</strong> - it's not a definitive career prescription.
          </p>
          <p className="text-sm text-muted-foreground">
            ⏱️ <strong>Take your time</strong> - answers under 3 seconds will trigger a warning for more thoughtful responses.
          </p>
          <p className="text-sm text-muted-foreground">
            🎯 <strong>Consult professionals</strong> - always discuss career decisions with parents, teachers, and counselors.
          </p>
          <p className="text-sm text-muted-foreground">
            🔄 <strong>Interests evolve</strong> - your career preferences may change as you grow and learn.
          </p>
        </CardContent>
        <CardFooter>
          <Button 
            onClick={() => setShowDisclaimer(false)} 
            className="w-full bg-accent hover:bg-accent/90"
          >
            I Understand - Start Quiz
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );

  const renderQuiz = () => (
    <>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center gap-2 text-primary mb-2">
              <Lightbulb/>
              <span className="font-semibold">{selectedLevel && quizStructure[selectedLevel].title}</span>
            </div>
            <CardTitle className="text-2xl font-headline">Uncover Your Path</CardTitle>
            <CardDescription>Answer thoughtfully for accurate recommendations</CardDescription>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setSelectedLevel(null)}>
              <UserCheck className="mr-2 h-4 w-4"/> Change Class
            </Button>
            <div className="flex items-center gap-2 text-green-700 bg-green-50 px-3 py-1 rounded-lg">
              <Timer className="h-4 w-4" />
              <span className="font-semibold text-sm">{timer}s</span>
            </div>
          </div>
        </div>
        <Progress value={progressValue} className="mt-4" />
        <div className="text-sm text-muted-foreground mt-2">
          Question {currentStep + 1} of {currentQuestions.length}
        </div>
      </CardHeader>

      <CardContent className="min-h-[300px]">
        {quickAnswerWarning && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-amber-600 font-semibold mb-4 p-3 bg-amber-50 rounded-lg border border-amber-200"
          >
            ⚠️ Take a moment to think carefully before answering
          </motion.div>
        )}
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6">
              {currentQuestions[currentStep].question}
            </h3>
            <RadioGroup
              value={selectedAnswer}
              onValueChange={handleAnswer}
              className="space-y-3"
            >
              {currentQuestions[currentStep].options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem 
                    value={option} 
                    id={`option-${currentStep}-${index}`}
                  />
                  <Label 
                    htmlFor={`option-${currentStep}-${index}`}
                    className={`flex flex-1 items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedAnswer === option 
                        ? 'bg-primary text-primary-foreground border-primary' 
                        : 'hover:bg-muted border-gray-200'
                    }`}
                  >
                    <span className="font-medium">{option}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </motion.div>
        </AnimatePresence>
      </CardContent>

      <CardFooter className="flex justify-between items-center">
        <Button variant="ghost" onClick={handleBack} disabled={currentStep === 0}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>
        
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {selectedAnswer ? '✓ Answer selected' : 'Select an answer to continue'}
          </span>
        </div>

        {currentStep === currentQuestions.length - 1 ? (
          <Button onClick={handleSubmit} disabled={!selectedAnswer} className='bg-accent hover:bg-accent/90'>
            Get My Results <Send className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={handleNext} disabled={!selectedAnswer}>
            Next <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </>
  );

  return (
    <div className="container mx-auto flex min-h-[80vh] items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        {!selectedLevel ? renderLevelSelector() : renderQuiz()}
      </Card>
      
      {/* Disclaimer Modal */}
      {showDisclaimer && renderDisclaimer()}
    </div>
  );
}