'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Brain, Heart, Smile, Frown, AlertCircle, Users, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

interface MentalHealthQuizProps {
  compact?: boolean;
  onComplete?: (result: string) => void;
}

const mentalHealthQuestions = [
  {
    question: "How often do you feel overwhelmed by your studies or responsibilities?",
    options: [
      "Rarely",
      "Sometimes", 
      "Often",
      "Almost always"
    ]
  },
  {
    question: "When faced with failure or setbacks, how do you usually react?",
    options: [
      "Analyze and try again calmly",
      "Feel disappointed but recover after some time",
      "Feel anxious and avoid the task",
      "Lose motivation for a while"
    ]
  },
  {
    question: "How often do you experience tension, nervousness, or worry about exams/future?",
    options: [
      "Rarely",
      "Occasionally",
      "Frequently", 
      "Almost daily"
    ]
  },
  {
    question: "When stressed, which of these best describes your reaction?",
    options: [
      "I take a break or use relaxation techniques",
      "I talk to someone I trust about it",
      "I try to push through but feel anxious",
      "I avoid work or procrastinate"
    ]
  },
  {
    question: "How confident are you in overcoming difficult situations?",
    options: [
      "Very confident",
      "Somewhat confident",
      "Neutral",
      "Not confident"
    ]
  },
  {
    question: "When you feel stressed or low, what do you usually do?",
    options: [
      "Talk to someone I trust",
      "Engage in a hobby or activity",
      "Try to manage alone but feel anxious",
      "Avoid the issue"
    ]
  }
];

export function MentalHealthQuiz({ compact = false, onComplete }: MentalHealthQuizProps) {
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const calculateScore = (answers: string[]) => {
    let score = 0;
    answers.forEach((answer, index) => {
      const optionIndex = mentalHealthQuestions[index].options.indexOf(answer);
      score += optionIndex; // Lower index = better mental health
    });
    return score;
  };

  const getMentalHealthStatus = (score: number) => {
    const maxScore = mentalHealthQuestions.length * 3;
    const percentage = (score / maxScore) * 100;

    if (percentage <= 25) {
      return {
        status: "Thriving",
        description: "You're managing stress well and have healthy coping mechanisms. Keep up the great work!",
        icon: <Smile className="h-8 w-8 text-green-600" />,
        color: "text-green-600",
        bgColor: "bg-green-50",
        borderColor: "border-green-200",
        showCounselor: false
      };
    } else if (percentage <= 50) {
      return {
        status: "Balanced", 
        description: "You're handling challenges reasonably well. Remember to take regular breaks and practice self-care.",
        icon: <Brain className="h-8 w-8 text-blue-600" />,
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        borderColor: "border-blue-200",
        showCounselor: false
      };
    } else if (percentage <= 75) {
      return {
        status: "Needs Attention",
        description: "You might be experiencing some stress. Consider incorporating relaxation techniques and don't hesitate to reach out for support.",
        icon: <Heart className="h-8 w-8 text-amber-600" />,
        color: "text-amber-600",
        bgColor: "bg-amber-50",
        borderColor: "border-amber-200",
        showCounselor: true
      };
    } else {
      return {
        status: "Support Recommended",
        description: "It seems you're facing significant challenges. Remember that seeking help is a sign of strength, and our counselors are here to support you.",
        icon: <Frown className="h-8 w-8 text-red-600" />,
        color: "text-red-600",
        bgColor: "bg-red-50",
        borderColor: "border-red-200",
        showCounselor: true
      };
    }
  };

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answer;
    setAnswers(newAnswers);

    if (currentQuestion < mentalHealthQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const score = calculateScore(newAnswers);
      const result = getMentalHealthStatus(score);
      setShowResult(true);
      onComplete?.(result.status);
    }
  };

  const handleRetake = () => {
    setAnswers([]);
    setCurrentQuestion(0);
    setShowResult(false);
  };

  const selectedAnswer = answers[currentQuestion];

  if (compact && !showQuiz) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center space-y-0 pb-2">
          <Brain className="h-6 w-6 text-primary mr-2" />
          <CardTitle className="text-lg">Mental Well-being Check</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription className="mb-4">
            Take a quick 2-minute check to understand your current stress levels and get personalized wellness tips.
          </CardDescription>
          <div className="flex gap-2">
            <Button onClick={() => setShowQuiz(true)} variant="default" className="flex-1">
              Start Quick Check
            </Button>
            <Link href="/dashboard/mental-health">
              <Button variant="outline">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!compact && !showQuiz) {
    return (
      <Button onClick={() => setShowQuiz(true)} variant="default" className="w-full justify-start">
        <Brain className="mr-2 h-4 w-4" />
        Mental Well-being Check
      </Button>
    );
  }

  if (showResult) {
    const score = calculateScore(answers);
    const result = getMentalHealthStatus(score);

    return (
      <Card className={`${result.bgColor} ${result.borderColor} border-2`}>
        <CardHeader>
          <div className="flex items-center space-x-3">
            {result.icon}
            <div>
              <CardTitle className={result.color}>Your Well-being Status: {result.status}</CardTitle>
              <CardDescription>{result.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-sm text-muted-foreground">
            <p>This is based on your responses and is meant for self-reflection only.</p>
          </div>

          {result.showCounselor && (
            <div className="rounded-lg bg-secondary/30 p-4 space-y-3">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-amber-600" />
                <h4 className="font-semibold text-amber-800">Consider Professional Support</h4>
              </div>
              <p className="text-sm text-amber-700">
                Talking to a mental health professional can provide valuable support and coping strategies.
              </p>
              <Link href="/counseling?type=mental-health">
                <Button variant="default" className="w-full bg-amber-600 hover:bg-amber-700">
                  <Users className="mr-2 h-4 w-4" />
                  Connect with Counselor
                </Button>
              </Link>
            </div>
          )}

          <div className="flex gap-2">
            <Button onClick={handleRetake} variant="outline" className="flex-1">
              Retake Check
            </Button>
            <Button onClick={() => {
              setShowQuiz(false);
              setShowResult(false);
            }} variant="outline" className="flex-1">
              Close
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Brain className="h-5 w-5 mr-2 text-primary" />
          Well-being Check
          <span className="ml-auto text-sm font-normal text-muted-foreground">
            {currentQuestion + 1}/{mentalHealthQuestions.length}
          </span>
        </CardTitle>
        <CardDescription>
          Your responses are completely private and anonymous
        </CardDescription>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6">
              {mentalHealthQuestions[currentQuestion].question}
            </h3>
            <RadioGroup
              value={selectedAnswer}
              onValueChange={handleAnswer}
              className="space-y-3"
            >
              {mentalHealthQuestions[currentQuestion].options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem 
                    value={option} 
                    id={`mental-health-${currentQuestion}-${index}`}
                  />
                  <Label
                    htmlFor={`mental-health-${currentQuestion}-${index}`}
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

        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => {
              setShowQuiz(false);
              setCurrentQuestion(0);
              setAnswers([]);
            }}
          >
            Cancel
          </Button>
          <div className="text-sm text-muted-foreground flex items-center">
            All responses are confidential
          </div>
        </div>
      </CardContent>
    </Card>
  );
}