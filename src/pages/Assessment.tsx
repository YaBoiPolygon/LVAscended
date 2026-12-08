import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { assessmentQuestions } from "../utils/mockData";
import { calculateInitialLevel, calculateXpRequired } from "../utils/levelCalculator";
import { AttributeType } from "../types";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";
import { CheckCircle2, Award, ArrowRight, ArrowLeft, SkipForward } from "lucide-react";

const Assessment = () => {
  const navigate = useNavigate();
  const { user, isLoggedIn, setHasCompletedAssessment, updateUserAttributes } = useAuthStore();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const questionsByAttribute: Record<AttributeType, typeof assessmentQuestions> = {
    knowledge: assessmentQuestions.filter((q) => q.attributeType === "knowledge"),
    intelligence: assessmentQuestions.filter((q) => q.attributeType === "intelligence"),
    strength: assessmentQuestions.filter((q) => q.attributeType === "strength"),
    health: assessmentQuestions.filter((q) => q.attributeType === "health"),
  };

  const flattenedQuestions = [
    ...questionsByAttribute.knowledge,
    ...questionsByAttribute.intelligence,
    ...questionsByAttribute.strength,
    ...questionsByAttribute.health,
  ];

  const currentQuestion = flattenedQuestions[currentQuestionIndex];
  const progressPercentage = Math.round(
    ((currentQuestionIndex + 1) / flattenedQuestions.length) * 100
  );

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/auth");
    }
  }, [isLoggedIn, navigate]);

  const completeAssessment = (finalAnswers: Record<string, number>) => {
    if (!user) return;

    const scores: Record<AttributeType, number> = {
      knowledge: 0,
      intelligence: 0,
      strength: 0,
      health: 0,
    };

    const counts: Record<AttributeType, number> = {
      knowledge: 0,
      intelligence: 0,
      strength: 0,
      health: 0,
    };

    Object.entries(finalAnswers).forEach(([questionId, value]) => {
      const question = assessmentQuestions.find((q) => q.id === questionId);
      if (question) {
        scores[question.attributeType] += value;
        counts[question.attributeType] += 1;
      }
    });

    (Object.keys(scores) as AttributeType[]).forEach((attributeType) => {
      scores[attributeType] =
        counts[attributeType] > 0 ? scores[attributeType] / counts[attributeType] : 1;
    });

    const updatedAttributes = user.attributes.map((attr) => {
      const score = scores[attr.type];
      const initialLevel = calculateInitialLevel(score);
      const xpRequired = calculateXpRequired(initialLevel);

      return {
        ...attr,
        level: initialLevel,
        xpCurrent: 0,
        xpRequired,
        subAttributes: attr.subAttributes.map((subAttr) => ({
          ...subAttr,
          level: initialLevel,
          xpCurrent: 0,
          xpRequired,
        })),
      };
    });

    updateUserAttributes(updatedAttributes);
    setHasCompletedAssessment(true);
    setIsCompleted(true);

    toast({
      title: "Assessment Completed!",
      description: "Your initial attributes have been set based on your responses.",
    });
  };

  const handleOptionSelect = (value: number) => {
    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: value,
    };
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < flattenedQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      completeAssessment(updatedAnswers);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSkip = () => {
    setHasCompletedAssessment(true);
    toast({
      title: "Assessment Skipped",
      description: "Starting at Level 1 across all attributes. You can level up anytime!",
    });
    navigate("/dashboard");
  };

  const handleContinue = () => {
    navigate("/dashboard");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="max-w-lg w-full space-y-6">
        {!isCompleted ? (
          <>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gradient">Initial Assessment</h1>
              <p className="mt-2 text-muted-foreground">
                Answer honestly to set an accurate starting point for your attributes.
              </p>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestionIndex + 1} of {flattenedQuestions.length}
              </span>
              <span className="text-sm font-medium capitalize">
                {currentQuestion?.attributeType}
              </span>
            </div>

            <Progress value={progressPercentage} />

            <Card className="glass shadow-xl">
              <CardContent className="pt-6">
                <div className="mb-6">
                  <h2 className="text-xl font-medium mb-4">{currentQuestion?.question}</h2>
                  <div className="space-y-3">
                    {currentQuestion?.options.map((option) => {
                      const isSelected = answers[currentQuestion.id] === option.value;
                      return (
                        <Button
                          key={option.text}
                          onClick={() => handleOptionSelect(option.value)}
                          variant={isSelected ? "default" : "outline"}
                          className="w-full justify-start text-left h-auto py-3 px-4"
                        >
                          {option.text}
                        </Button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleBack}
                    disabled={currentQuestionIndex === 0}
                  >
                    <ArrowLeft className="mr-1.5 h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleSkip}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    Skip Assessment
                    <SkipForward className="ml-1.5 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <Card className="glass shadow-xl">
            <CardContent className="pt-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-primary/20 p-4 rounded-full">
                  <CheckCircle2 className="h-12 w-12 text-primary" />
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-2">Assessment Complete!</h2>
              <p className="mb-6 text-muted-foreground">
                Based on your responses, we've calibrated your starting attribute levels.
                You can now level up by logging real-world activities.
              </p>

              <div className="flex items-center justify-center mb-6">
                <div className="w-24 h-24 rounded-full bg-secondary flex items-center justify-center border-2 border-white/30 animate-pulse-glow">
                  <Award className="h-12 w-12 text-primary" />
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {user.attributes.map((attr) => (
                  <div
                    key={attr.type}
                    className="px-3 py-1 rounded-full flex items-center"
                    style={{ backgroundColor: attr.color + "40", color: attr.color }}
                  >
                    <span className="font-medium">
                      {attr.name}: Level {attr.level}
                    </span>
                  </div>
                ))}
              </div>

              <Button onClick={handleContinue} className="w-full">
                Continue to Dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Assessment;
