'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Brain, Heart, MessageCircle, BookOpen, Users, Sparkles, Shield } from 'lucide-react';
import { MentalHealthQuiz } from '@/components/mental-health-quiz';
import Link from 'next/link';

export default function MentalHealthPage() {
  const [userMessage, setUserMessage] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAIChat = async () => {
    if (!userMessage.trim()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/mental-health/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();
      setAiResponse(data.response);
    } catch (error) {
      console.error('Error calling AI:', error);
      setAiResponse('Sorry, I encountered an error. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const resources = [
    {
      title: "Crisis Helpline",
      description: "24/7 mental health support",
      contact: "1-800-273-8255",
      icon: <Heart className="h-6 w-6 text-red-500" />
    },
    {
      title: "Student Counseling",
      description: "University mental health services",
      contact: "Contact your campus health center",
      icon: <Users className="h-6 w-6 text-blue-500" />
    },
    {
      title: "Meditation Guide",
      description: "Mindfulness and relaxation techniques",
      contact: "Available in resources section",
      icon: <Brain className="h-6 w-6 text-green-500" />
    },
    {
      title: "Self-Care Resources",
      description: "Articles and exercises for well-being",
      contact: "Explore our resource library",
      icon: <BookOpen className="h-6 w-6 text-purple-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-to-r from-blue-50 to-purple-50 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-4 mb-4">
            <Brain className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold font-headline">Mental Well-being Center</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Your safe space for mental health support, resources, and guidance. 
            Everything here is confidential and designed to help you thrive.
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Quick Assessment */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Sparkles className="h-6 w-6 mr-2 text-primary" />
                Well-being Check
              </CardTitle>
              <CardDescription>
                Take a 2-minute assessment to understand your current mental state and get personalized suggestions.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MentalHealthQuiz />
            </CardContent>
          </Card>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* AI Chat Support */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="h-6 w-6 mr-2 text-primary" />
                AI Support Chat
              </CardTitle>
              <CardDescription>
                Talk to our AI assistant about anything on your mind. Get immediate, confidential support.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Textarea
                  placeholder="What's on your mind? I'm here to listen and help..."
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  className="min-h-[100px]"
                />
                <Button 
                  onClick={handleAIChat} 
                  disabled={isLoading || !userMessage.trim()}
                  className="w-full"
                >
                  {isLoading ? 'Thinking...' : 'Get Support'}
                </Button>
              </div>
              
              {aiResponse && (
                <Card className="bg-muted">
                  <CardContent className="pt-6">
                    <p className="text-sm whitespace-pre-wrap">{aiResponse}</p>
                  </CardContent>
                </Card>
              )}

              <div className="flex items-center text-xs text-muted-foreground">
                <Shield className="h-3 w-3 mr-1" />
                Your conversations are private and anonymous
              </div>
            </CardContent>
          </Card>

          {/* Resources & Immediate Help */}
          <Card>
            <CardHeader>
              <CardTitle>Resources & Immediate Support</CardTitle>
              <CardDescription>
                Quick access to professional help and self-care resources
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {resources.map((resource, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 rounded-lg border">
                  {resource.icon}
                  <div className="flex-1">
                    <h4 className="font-semibold">{resource.title}</h4>
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                    <p className="text-sm font-medium mt-1">{resource.contact}</p>
                  </div>
                </div>
              ))}

              <Link href="/counseling?type=mental-health">
                <Button variant="default" className="w-full mt-4">
                  <Users className="mr-2 h-4 w-4" />
                  Book Professional Counseling Session
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Self-Help Tips */}
        <Card>
          <CardHeader>
            <CardTitle>Daily Well-being Practices</CardTitle>
            <CardDescription>
              Simple habits to maintain mental wellness
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "Take 5-minute breathing breaks",
                "Stay connected with friends",
                "Get regular physical activity",
                "Practice gratitude daily",
                "Maintain a sleep schedule",
                "Limit social media use",
                "Try mindfulness meditation",
                "Seek sunlight daily"
              ].map((tip, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 rounded-lg bg-secondary/50">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <span className="text-sm">{tip}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}