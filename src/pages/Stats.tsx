import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Navbar from "../components/Navbar";
import RadarChart from "../components/RadarChart";
import { calculateLevelProgress } from "../utils/levelCalculator";
import { AttributeType } from "../types";
import {
  Award,
  Calendar,
  Activity as ActivityIcon,
  Target,
  BookOpen,
  Brain,
  Dumbbell,
  Heart,
  TrendingUp,
  Clock,
  History,
  Zap,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";

const Stats = () => {
  const navigate = useNavigate();
  const { user, activities, isLoggedIn } = useAuthStore();
  const [activeTab, setActiveTab] = useState("overview");
  const [attributeFilter, setAttributeFilter] = useState<"all" | AttributeType>("all");

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/auth");
    }
  }, [isLoggedIn, navigate]);

  const userActivities = useMemo(() => {
    if (!user) return [];
    return activities
      .filter((a) => a.userId === user.id)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [activities, user]);

  const filteredActivities = useMemo(() => {
    if (attributeFilter === "all") return userActivities;
    return userActivities.filter((a) => a.attributeType === attributeFilter);
  }, [userActivities, attributeFilter]);

  const dailyXpData = useMemo(() => {
    const days: { key: string; label: string; xp: number; sessions: number }[] = [];
    const now = new Date();

    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const label = d.toLocaleDateString("en-US", { weekday: "short" });
      days.push({ key, label, xp: 0, sessions: 0 });
    }

    userActivities.forEach((act) => {
      const d = new Date(act.timestamp);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      const bucket = days.find((day) => day.key === key);
      if (bucket) {
        bucket.xp += act.xpGained;
        bucket.sessions += 1;
      }
    });

    return days;
  }, [userActivities]);

  const attributeLevelData = useMemo(() => {
    if (!user) return [];
    return user.attributes.map((attr) => ({
      name: attr.name,
      level: attr.level,
      color: attr.color,
      xpCurrent: attr.xpCurrent,
    }));
  }, [user]);

  if (!user) return null;

  const dominantAttribute = [...user.attributes].sort((a, b) => b.level - a.level)[0];
  const daysActive = Math.max(
    1,
    Math.floor((Date.now() - new Date(user.joinDate).getTime()) / (1000 * 60 * 60 * 24))
  );
  const totalXpLogged = userActivities.reduce((sum, a) => sum + a.xpGained, 0);

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Your Stats</h1>
          <p className="text-muted-foreground mt-2">
            Track your XP velocity, attribute levels, and activity history.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList>
            <TabsTrigger value="overview">
              <ActivityIcon className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="history">
              <History className="h-4 w-4 mr-2" />
              Activity History ({userActivities.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <Card className="glass shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center">
                    <Award className="h-4 w-4 mr-2 text-primary" />
                    Current Level
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold">{user.level}</div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {totalXpLogged} XP logged total
                  </p>
                </CardContent>
              </Card>

              <Card className="glass shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-amber-400" />
                    Streak
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold">{user.streakDays}</div>
                  <p className="text-sm text-muted-foreground mt-2">days in a row</p>
                </CardContent>
              </Card>

              <Card className="glass shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center">
                    <ActivityIcon className="h-4 w-4 mr-2" />
                    Dominant Attribute
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold" style={{ color: dominantAttribute.color }}>
                    {dominantAttribute.name}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Level {dominantAttribute.level}
                  </p>
                </CardContent>
              </Card>

              <Card className="glass shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center">
                    <Target className="h-4 w-4 mr-2 text-emerald-400" />
                    Days Active
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold">{daysActive}</div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {userActivities.length} activities recorded
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <Card className="glass shadow-lg lg:col-span-2">
                <CardHeader className="pb-2 flex flex-row items-center justify-between">
                  <CardTitle className="flex items-center">
                    <ActivityIcon className="h-5 w-5 mr-2 text-primary" />
                    XP Gained (Last 7 Days)
                  </CardTitle>
                  {userActivities.length === 0 && (
                    <Button size="sm" variant="outline" onClick={() => navigate("/level-up")}>
                      <Zap className="h-3.5 w-3.5 mr-1.5" />
                      Log First Activity
                    </Button>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="h-72 w-full pt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={dailyXpData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                        <XAxis
                          dataKey="label"
                          stroke="#9ca3af"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#9ca3af"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                          allowDecimals={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(255,255,255,0.05)" }}
                          contentStyle={{
                            backgroundColor: "#18181b",
                            borderColor: "rgba(255,255,255,0.12)",
                            borderRadius: "8px",
                            color: "#fafafa",
                          }}
                          formatter={(value: number) => [`${value} XP`, "Earned"]}
                        />
                        <Bar dataKey="xp" fill="#3B82F6" radius={[6, 6, 0, 0]} maxBarSize={44} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Attribute Balance
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-center">
                  <div className="w-full">
                    <RadarChart attributes={user.attributes} size="md" />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
              <Card className="glass shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2 text-primary" />
                    Attribute Levels
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-72 w-full pt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={attributeLevelData}
                        margin={{ top: 10, right: 12, left: -16, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                        <XAxis
                          dataKey="name"
                          stroke="#9ca3af"
                          fontSize={11}
                          tickLine={false}
                          axisLine={false}
                        />
                        <YAxis
                          stroke="#9ca3af"
                          fontSize={12}
                          tickLine={false}
                          axisLine={false}
                          allowDecimals={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(255,255,255,0.05)" }}
                          contentStyle={{
                            backgroundColor: "#18181b",
                            borderColor: "rgba(255,255,255,0.12)",
                            borderRadius: "8px",
                            color: "#fafafa",
                          }}
                          formatter={(value: number) => [`Level ${value}`, "Attribute"]}
                        />
                        <Bar dataKey="level" radius={[6, 6, 0, 0]} maxBarSize={42}>
                          {attributeLevelData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass shadow-lg lg:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle>Attribute Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {user.attributes.map((attr) => (
                      <div key={attr.type} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            {attr.type === "knowledge" && (
                              <BookOpen className="h-5 w-5 mr-2" style={{ color: attr.color }} />
                            )}
                            {attr.type === "intelligence" && (
                              <Brain className="h-5 w-5 mr-2" style={{ color: attr.color }} />
                            )}
                            {attr.type === "strength" && (
                              <Dumbbell className="h-5 w-5 mr-2" style={{ color: attr.color }} />
                            )}
                            {attr.type === "health" && (
                              <Heart className="h-5 w-5 mr-2" style={{ color: attr.color }} />
                            )}
                            <span className="font-medium">{attr.name}</span>
                          </div>
                          <div className="text-sm font-medium">Level {attr.level}</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Progress
                            value={calculateLevelProgress(attr.xpCurrent, attr.xpRequired)}
                            className="h-2"
                            style={
                              {
                                backgroundColor: attr.color + "20",
                                "--progress-background": attr.color,
                              } as React.CSSProperties
                            }
                          />
                          <span className="text-xs w-20 text-right">
                            {attr.xpCurrent}/{attr.xpRequired} XP
                          </span>
                        </div>

                        <div className="space-y-3">
                          {attr.subAttributes.map((subAttr) => (
                            <div key={subAttr.name} className="pl-6">
                              <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center">
                                  <div
                                    className="w-2 h-2 rounded-full mr-2"
                                    style={{ backgroundColor: attr.color }}
                                  />
                                  <span className="capitalize">{subAttr.name}</span>
                                </div>
                                <span className="text-xs">Lvl {subAttr.level}</span>
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <Progress
                                  value={calculateLevelProgress(subAttr.xpCurrent, subAttr.xpRequired)}
                                  className="h-1.5"
                                  style={
                                    {
                                      backgroundColor: attr.color + "20",
                                      "--progress-background": attr.color,
                                    } as React.CSSProperties
                                  }
                                />
                                <span className="text-xs w-20 text-right">
                                  {subAttr.xpCurrent}/{subAttr.xpRequired}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history">
            <Card className="glass shadow-lg">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <CardTitle className="flex items-center">
                    <History className="h-5 w-5 mr-2" />
                    Activity History
                  </CardTitle>
                  <div className="flex flex-wrap gap-2">
                    {(["all", "knowledge", "intelligence", "strength", "health"] as const).map(
                      (filterKey) => (
                        <Button
                          key={filterKey}
                          size="sm"
                          variant={attributeFilter === filterKey ? "default" : "outline"}
                          onClick={() => setAttributeFilter(filterKey)}
                          className="capitalize"
                        >
                          {filterKey}
                        </Button>
                      )
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {filteredActivities.length > 0 ? (
                  <div className="space-y-4">
                    {filteredActivities.map((activity) => {
                      const attribute = user.attributes.find(
                        (attr) => attr.type === activity.attributeType
                      );
                      return (
                        <div
                          key={activity.id}
                          className="flex items-start justify-between p-4 rounded-lg border border-border/40 bg-card/30"
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className="p-2 rounded-full"
                              style={{ backgroundColor: (attribute?.color || "#3B82F6") + "20" }}
                            >
                              {activity.attributeType === "knowledge" && (
                                <BookOpen className="h-5 w-5" style={{ color: attribute?.color }} />
                              )}
                              {activity.attributeType === "intelligence" && (
                                <Brain className="h-5 w-5" style={{ color: attribute?.color }} />
                              )}
                              {activity.attributeType === "strength" && (
                                <Dumbbell className="h-5 w-5" style={{ color: attribute?.color }} />
                              )}
                              {activity.attributeType === "health" && (
                                <Heart className="h-5 w-5" style={{ color: attribute?.color }} />
                              )}
                            </div>
                            <div>
                              <h4 className="font-medium">{activity.description}</h4>
                              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mt-1">
                                <span className="flex items-center">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {formatDate(activity.timestamp)}
                                </span>
                                <span className="flex items-center capitalize">
                                  <ActivityIcon className="h-3 w-3 mr-1" />
                                  {activity.attributeType}
                                  {activity.subAttributeName && ` › ${activity.subAttributeName}`}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="text-sm font-semibold text-primary whitespace-nowrap ml-4">
                            +{activity.xpGained} XP
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <ActivityIcon className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                    <h3 className="text-lg font-medium mb-2">
                      {attributeFilter === "all"
                        ? "No activities logged yet"
                        : `No ${attributeFilter} activities yet`}
                    </h3>
                    <p className="text-muted-foreground max-w-md mx-auto mb-4">
                      Track your study sessions, workouts, and daily habits on the Level Up page to build your history.
                    </p>
                    <Button onClick={() => navigate("/level-up")}>
                      <Zap className="h-4 w-4 mr-2" />
                      Go to Level Up
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Stats;
