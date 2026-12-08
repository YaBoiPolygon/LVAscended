import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { AttributeType, User } from "../types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/use-toast";
import Navbar from "../components/Navbar";
import LeaderboardCard from "../components/LeaderboardCard";
import UserProfileDialog from "../components/UserProfileDialog";
import {
  Search,
  UserCircle,
  UserPlus,
  UserMinus,
  UserCheck,
  MessageSquare,
  Users,
  Trophy,
} from "lucide-react";

const Social = () => {
  const navigate = useNavigate();
  const { user, isLoggedIn, getUsers, addFriend, removeFriend } = useAuthStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [activeTab, setActiveTab] = useState("leaderboard");
  const [dialogUser, setDialogUser] = useState<User | null>(null);
  const [dialogFocusMessage, setDialogFocusMessage] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/auth");
    }
  }, [isLoggedIn, navigate]);

  const communityUsers = getUsers();
  const otherUsers = communityUsers.filter((u) => u.id !== user?.id);
  const friends = user ? otherUsers.filter((u) => user.friends.includes(u.id)) : [];
  const friendsWithSelf = user ? [user, ...friends] : friends;

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results = otherUsers.filter(
      (u) =>
        u.username.toLowerCase().includes(query) ||
        (u.displayName && u.displayName.toLowerCase().includes(query))
    );

    setSearchResults(results);
  };

  const isFriend = (userId: string) => {
    return user?.friends.includes(userId) || false;
  };

  const handleFriendAction = (userId: string) => {
    if (isFriend(userId)) {
      removeFriend(userId);
      toast({
        title: "Friend Removed",
        description: "User has been removed from your friends.",
      });
    } else {
      addFriend(userId);
      toast({
        title: "Friend Added",
        description: "User has been added to your friends.",
      });
    }
  };

  const openProfileDialog = (targetUser: User, focusMessage = false) => {
    setDialogFocusMessage(focusMessage);
    setDialogUser(targetUser);
  };

  const getSortedAttributeLeaders = (type: AttributeType) => {
    return [...communityUsers]
      .sort((a, b) => {
        const aLevel = a.attributes.find((attr) => attr.type === type)?.level || 0;
        const bLevel = b.attributes.find((attr) => attr.type === type)?.level || 0;
        return bLevel - aLevel;
      })
      .slice(0, 5);
  };

  if (!user) return null;

  const attributeLeaderboards: {
    type: AttributeType;
    title: string;
    badgeClass: string;
  }[] = [
    {
      type: "intelligence",
      title: "Intelligence Leaders",
      badgeClass: "bg-intelligence/20 text-intelligence",
    },
    {
      type: "knowledge",
      title: "Knowledge Leaders",
      badgeClass: "bg-knowledge/20 text-knowledge",
    },
    {
      type: "strength",
      title: "Strength Leaders",
      badgeClass: "bg-strength/20 text-strength",
    },
    {
      type: "health",
      title: "Health Leaders",
      badgeClass: "bg-health/20 text-health",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Social</h1>
          <p className="text-muted-foreground mt-2">
            Connect with other users, view leaderboards, and inspect community profiles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column - Search & Friends */}
          <div className="md:col-span-1 space-y-6">
            <Card className="glass shadow-lg">
              <CardHeader>
                <CardTitle>Find Users</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Search by name or @username"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  />
                  <Button onClick={handleSearch} aria-label="Search users">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>

                <div className="mt-4 space-y-3">
                  {searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <div
                        key={result.id}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5"
                      >
                        <button
                          type="button"
                          onClick={() => openProfileDialog(result)}
                          className="flex items-center text-left min-w-0 flex-1"
                        >
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={result.profileImage || ""} />
                            <AvatarFallback>
                              <UserCircle className="h-6 w-6" />
                            </AvatarFallback>
                          </Avatar>
                          <div className="ml-3 min-w-0">
                            <p className="font-medium truncate hover:underline">
                              {result.displayName || result.username}
                            </p>
                            <p className="text-xs text-muted-foreground">Level {result.level}</p>
                          </div>
                        </button>
                        <div className="flex space-x-2 ml-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleFriendAction(result.id)}
                            aria-label="Toggle friend"
                          >
                            {isFriend(result.id) ? (
                              <UserCheck className="h-4 w-4" />
                            ) : (
                              <UserPlus className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openProfileDialog(result)}
                            aria-label="View profile"
                          >
                            <UserCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : searchQuery ? (
                    <p className="text-center py-4 text-muted-foreground">No users found</p>
                  ) : null}
                </div>
              </CardContent>
            </Card>

            <Card className="glass shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  Friends ({friends.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {friends.length > 0 ? (
                  <div className="space-y-3">
                    {friends.map((friend) => (
                      <div
                        key={friend.id}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5"
                      >
                        <button
                          type="button"
                          onClick={() => openProfileDialog(friend)}
                          className="flex items-center text-left min-w-0 flex-1"
                        >
                          <div className="relative">
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={friend.profileImage || ""} />
                              <AvatarFallback>
                                <UserCircle className="h-6 w-6" />
                              </AvatarFallback>
                            </Avatar>
                            {friend.isOnline && (
                              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 ring-1 ring-white" />
                            )}
                          </div>
                          <div className="ml-3 min-w-0">
                            <p className="font-medium truncate hover:underline">
                              {friend.displayName || friend.username}
                            </p>
                            <p className="text-xs text-muted-foreground">Level {friend.level}</p>
                          </div>
                        </button>
                        <div className="flex space-x-2 ml-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openProfileDialog(friend, true)}
                            aria-label={`Message ${friend.displayName || friend.username}`}
                          >
                            <MessageSquare className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleFriendAction(friend.id)}
                            aria-label={`Remove ${friend.displayName || friend.username}`}
                          >
                            <UserMinus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>You haven't added any friends yet.</p>
                    <p className="mt-2 text-sm">
                      Click any user or search above to add them as friends.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Middle & Right Column - Leaderboards */}
          <div className="md:col-span-2">
            <Card className="glass shadow-lg">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center">
                      <Trophy className="h-5 w-5 mr-2" />
                      Leaderboards
                    </CardTitle>
                    <TabsList>
                      <TabsTrigger value="leaderboard">Global</TabsTrigger>
                      <TabsTrigger value="friends">Friends</TabsTrigger>
                    </TabsList>
                  </div>
                </CardHeader>
                <CardContent>
                  <TabsContent value="leaderboard" className="pt-4 mt-0">
                    <LeaderboardCard
                      users={communityUsers}
                      title="Global Leaderboard"
                      maxUsers={10}
                    />
                  </TabsContent>
                  <TabsContent value="friends" className="pt-4 mt-0">
                    <LeaderboardCard
                      users={friendsWithSelf}
                      title="Friends Leaderboard"
                      maxUsers={10}
                      showAddFriend={false}
                    />
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {attributeLeaderboards.map((board) => (
                <Card key={board.type} className="glass shadow-lg">
                  <CardHeader>
                    <CardTitle>{board.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {getSortedAttributeLeaders(board.type).map((leader) => (
                        <button
                          key={leader.id}
                          type="button"
                          onClick={() => openProfileDialog(leader)}
                          className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-white/5 transition-colors text-left"
                        >
                          <div className="flex items-center min-w-0">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={leader.profileImage || ""} />
                              <AvatarFallback>
                                <UserCircle className="h-4 w-4" />
                              </AvatarFallback>
                            </Avatar>
                            <span className="ml-2 font-medium truncate hover:underline">
                              {leader.displayName || leader.username}
                            </span>
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs ${board.badgeClass}`}>
                            Level {leader.attributes.find((attr) => attr.type === board.type)?.level || 0}
                          </div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      <UserProfileDialog
        profileUser={dialogUser}
        open={Boolean(dialogUser)}
        focusMessage={dialogFocusMessage}
        onOpenChange={(open) => {
          if (!open) {
            setDialogUser(null);
            setDialogFocusMessage(false);
          }
        }}
      />
    </div>
  );
};

export default Social;
