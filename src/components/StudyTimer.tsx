import { useState, useEffect } from "react";
import { useAuthStore } from "../store/authStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { toast } from "@/components/ui/use-toast";
import { Play, Pause, RotateCcw } from "lucide-react";

const StudyTimer = () => {
  const { user, addXp } = useAuthStore();

  const [sessionMinutes, setSessionMinutes] = useState(25);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [subject, setSubject] = useState("");
  const [selectedSubAttribute, setSelectedSubAttribute] = useState("academic");

  const calculateXp = (mins: number) => Math.max(5, Math.floor(mins * 2));

  const formatTime = (mins: number, secs: number) => {
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const toggleTimer = () => {
    setIsActive((prev) => !prev);
  };

  const resetTimer = () => {
    setIsActive(false);
    setMinutes(sessionMinutes);
    setSeconds(0);
  };

  const setDuration = (mins: number) => {
    if (!isActive) {
      setSessionMinutes(mins);
      setMinutes(mins);
      setSeconds(0);
    }
  };

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      if (seconds === 0) {
        if (minutes === 0) {
          clearInterval(interval);
          setIsActive(false);
          setMinutes(sessionMinutes);
          setSeconds(0);

          const xpGained = calculateXp(sessionMinutes);
          const description = subject.trim()
            ? `Studied ${subject.trim()} (${sessionMinutes}m)`
            : `Focus session (${sessionMinutes}m)`;

          addXp("knowledge", selectedSubAttribute, xpGained, description);
          toast({
            title: "Study Session Complete!",
            description: `You gained ${xpGained} XP in ${selectedSubAttribute} knowledge.`,
          });
        } else {
          setMinutes((m) => m - 1);
          setSeconds(59);
        }
      } else {
        setSeconds((s) => s - 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, minutes, seconds, sessionMinutes, subject, selectedSubAttribute, addXp]);

  const knowledgeAttribute = user?.attributes.find((attr) => attr.type === "knowledge");
  const subAttributes = knowledgeAttribute?.subAttributes || [];

  return (
    <div className="bg-card glass rounded-xl p-6 shadow-lg">
      <h3 className="text-xl font-bold text-knowledge mb-4">Study Timer</h3>

      <div className="flex flex-col space-y-6">
        <div className="text-5xl font-bold text-center py-4 font-mono">
          {formatTime(minutes, seconds)}
        </div>

        <div className="flex justify-center space-x-4">
          <Button
            onClick={toggleTimer}
            className="w-28"
            variant={isActive ? "destructive" : "default"}
          >
            {isActive ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
            {isActive ? "Pause" : "Start"}
          </Button>
          <Button onClick={resetTimer} variant="outline">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset
          </Button>
        </div>

        <div className="mt-2">
          <div className="flex justify-between items-center mb-2">
            <Label className="text-sm text-muted-foreground">Duration (minutes)</Label>
            <span className="text-sm font-medium">{sessionMinutes} min</span>
          </div>
          <Slider
            min={5}
            max={60}
            step={5}
            value={[sessionMinutes]}
            onValueChange={(value) => setDuration(value[0])}
            disabled={isActive}
            className="my-4"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>5 min</span>
            <span>60 min</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          {[5, 15, 25, 30, 45, 60].map((preset) => (
            <Button
              key={preset}
              variant={sessionMinutes === preset ? "default" : "outline"}
              size="sm"
              onClick={() => setDuration(preset)}
              disabled={isActive}
              className="w-14"
            >
              {preset}m
            </Button>
          ))}
        </div>

        {!isActive && (
          <div className="space-y-4 mt-2">
            <div>
              <Label htmlFor="subject">Study Subject</Label>
              <Input
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What are you studying?"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="subAttribute">Knowledge Type</Label>
              <Select
                value={selectedSubAttribute}
                onValueChange={setSelectedSubAttribute}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select knowledge type" />
                </SelectTrigger>
                <SelectContent>
                  {subAttributes.map((subAttr) => (
                    <SelectItem key={subAttr.name} value={subAttr.name}>
                      {subAttr.name.charAt(0).toUpperCase() + subAttr.name.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        <div className="text-center text-sm text-muted-foreground">
          <p>Completing this {sessionMinutes}m session awards {calculateXp(sessionMinutes)} XP</p>
        </div>
      </div>
    </div>
  );
};

export default StudyTimer;
