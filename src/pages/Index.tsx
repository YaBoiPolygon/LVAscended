import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import {
  Award,
  BookOpen,
  Brain,
  Dumbbell,
  Heart,
  ChevronRight,
  Users,
  BarChart,
  Trophy,
  Sparkles,
} from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const { isLoggedIn, hasCompletedAssessment, loginAsDemo } = useAuthStore();

  useEffect(() => {
    if (isLoggedIn) {
      navigate(hasCompletedAssessment ? "/dashboard" : "/assessment");
    }
  }, [isLoggedIn, hasCompletedAssessment, navigate]);

  const handleTryDemo = () => {
    loginAsDemo();
    toast({
      title: "Demo Mode Activated",
      description: "Exploring as Demo Explorer — all progress is saved locally.",
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-white/10 backdrop-blur-md bg-background/80 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold text-gradient">LVAscended</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25 hidden sm:inline-block">
              LevelAtop
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
              <Link to="/auth">Sign In</Link>
            </Button>
            <Button size="sm" className="px-3 text-xs sm:text-sm" onClick={handleTryDemo}>
              <Sparkles className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
              Try Demo
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-radial from-primary/20 via-background to-background" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/20 p-4 rounded-full animate-pulse-glow border border-primary/30">
                <Award className="h-16 w-16 text-primary" />
              </div>
            </div>
            <p className="text-sm uppercase tracking-widest text-primary font-semibold mb-3">
              LVAscended · LevelAtop
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-6">
              Level Up Your Real Life
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Transform daily study, workouts, deep focus, and wellness habits into RPG progression across Knowledge, Intelligence, Strength, and Health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={handleTryDemo} className="shadow-lg shadow-primary/25">
                <Sparkles className="mr-2 h-5 w-5" />
                Try Live Demo
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link to="/auth">
                  Get Started
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#features">Explore Attributes</a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Attributes Section */}
      <div id="features" className="py-20 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Four Core Attributes</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              LevelAtop breaks personal growth into four core attributes and 17 specialized sub-attributes, visualized in real time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="glass shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-knowledge/20 flex items-center justify-center mb-4">
                    <BookOpen className="h-6 w-6 text-knowledge" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Knowledge</h3>
                  <p className="text-muted-foreground text-sm">
                    Track your learning journey through academic mastery, practical skills, and worldly understanding.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-intelligence/20 flex items-center justify-center mb-4">
                    <Brain className="h-6 w-6 text-intelligence" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Intelligence</h3>
                  <p className="text-muted-foreground text-sm">
                    Develop creative thinking, social awareness, analytical reasoning, foresight, and influence.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-strength/20 flex items-center justify-center mb-4">
                    <Dumbbell className="h-6 w-6 text-strength" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Strength</h3>
                  <p className="text-muted-foreground text-sm">
                    Build physical power, endurance, agility, and durability through consistent training and exercise.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="glass shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="h-12 w-12 rounded-full bg-health/20 flex items-center justify-center mb-4">
                    <Heart className="h-6 w-6 text-health" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Health</h3>
                  <p className="text-muted-foreground text-sm">
                    Sustain physical and mental wellbeing through nutrition, restorative sleep, and life balance.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* System Features */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <BarChart className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Detailed Analytics</h3>
              <p className="text-muted-foreground">
                Visualize your balance with interactive radar charts, XP timelines, and filterable activity logs.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Users className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Social Leaderboards</h3>
              <p className="text-muted-foreground">
                Inspect community profiles, connect with friends, and compare category leaders across every attribute.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="h-14 w-14 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Trophy className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Focus Timer & XP Logger</h3>
              <p className="text-muted-foreground">
                Run timed study sprints or log real-world workouts and projects to level up your stats immediately.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Ascend?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Jump straight into the live sandbox as Demo Explorer or create your own profile with a personalized baseline assessment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={handleTryDemo}>
                <Sparkles className="mr-2 h-5 w-5" />
                Try Live Demo
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/auth">
                  Create Your Account
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Award className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">LVAscended · LevelAtop</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link to="/auth" className="hover:text-foreground transition-colors">
                Sign In
              </Link>
              <button onClick={handleTryDemo} className="hover:text-foreground transition-colors">
                Live Demo
              </button>
              <span>© {new Date().getFullYear()} LVAscended · LevelAtop</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
