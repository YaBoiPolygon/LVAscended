import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import { Award, Sparkles, ArrowLeft } from "lucide-react";

const Auth = () => {
  const navigate = useNavigate();
  const { login, loginAsDemo, register, isLoggedIn, hasCompletedAssessment } = useAuthStore();

  const [isLoginMode, setIsLoginMode] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (isLoggedIn) {
      navigate(hasCompletedAssessment ? "/dashboard" : "/assessment");
    }
  }, [isLoggedIn, hasCompletedAssessment, navigate]);

  const handleDemoLogin = () => {
    loginAsDemo();
    toast({
      title: "Demo Mode Activated",
      description: "Welcome, Demo Explorer! Explore stats, timers, and leaderboards.",
    });
    navigate("/dashboard");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isLoginMode) {
        const success = await login(email, password);
        if (success) {
          toast({
            title: "Welcome back!",
            description: "You've successfully logged in.",
          });
          navigate(hasCompletedAssessment ? "/dashboard" : "/assessment");
        } else {
          toast({
            title: "Login failed",
            description: "Invalid email or password.",
            variant: "destructive",
          });
        }
      } else {
        if (password !== confirmPassword) {
          toast({
            title: "Registration failed",
            description: "Passwords do not match.",
            variant: "destructive",
          });
          return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          toast({
            title: "Registration failed",
            description: "Please enter a valid email address.",
            variant: "destructive",
          });
          return;
        }

        if (username.trim().length < 3) {
          toast({
            title: "Registration failed",
            description: "Username must be at least 3 characters.",
            variant: "destructive",
          });
          return;
        }

        if (password.length < 6) {
          toast({
            title: "Registration failed",
            description: "Password must be at least 6 characters.",
            variant: "destructive",
          });
          return;
        }

        const success = await register(username, email, password);
        if (success) {
          toast({
            title: "Welcome to LevelAtop!",
            description: "Your account has been created successfully.",
          });
          navigate("/assessment");
        } else {
          toast({
            title: "Registration failed",
            description: "Username or email already exists.",
            variant: "destructive",
          });
        }
      }
    } catch {
      toast({
        title: "An error occurred",
        description: "Please try again later.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-primary/20 p-4 rounded-full">
              <Award className="h-12 w-12 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gradient">LVAscended · LevelAtop</h1>
          <p className="mt-2 text-muted-foreground">
            Transform your real-life experiences into measurable growth
          </p>
        </div>

        <Card className="glass shadow-xl">
          <CardContent className="pt-6 space-y-5">
            <Button
              type="button"
              variant="secondary"
              className="w-full bg-primary/20 hover:bg-primary/30 border border-primary/40 text-white"
              onClick={handleDemoLogin}
            >
              <Sparkles className="mr-2 h-4 w-4 text-primary" />
              Try Live Demo (1-Click Explorer)
            </Button>

            <div className="relative flex items-center">
              <div className="flex-grow border-t border-white/10" />
              <span className="mx-3 text-xs uppercase text-muted-foreground">or continue with account</span>
              <div className="flex-grow border-t border-white/10" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-center">
                <h2 className="text-xl font-bold">
                  {isLoginMode ? "Sign In" : "Create Account"}
                </h2>
              </div>

              {!isLoginMode && (
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    placeholder="Username"
                    className="mt-1"
                  />
                </div>
              )}

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="mt-1"
                />
              </div>

              {!isLoginMode && (
                <div>
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="mt-1"
                  />
                </div>
              )}

              <Button type="submit" className="w-full">
                {isLoginMode ? "Sign In" : "Create Account"}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsLoginMode(!isLoginMode)}
                  className="text-primary hover:underline text-sm"
                >
                  {isLoginMode
                    ? "Don't have an account? Sign Up"
                    : "Already have an account? Sign In"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Auth;
