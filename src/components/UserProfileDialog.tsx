import { useState } from "react";
import { User } from "../types";
import { useAuthStore } from "../store/authStore";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import RadarChart from "./RadarChart";
import { Flame, Send, UserCheck, UserCircle, UserPlus } from "lucide-react";

interface UserProfileDialogProps {
  profileUser: User | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  focusMessage?: boolean;
}

const UserProfileDialog = ({
  profileUser,
  open,
  onOpenChange,
  focusMessage = false,
}: UserProfileDialogProps) => {
  const { user: currentUser, addFriend, removeFriend } = useAuthStore();
  const [messageText, setMessageText] = useState("");

  if (!profileUser) return null;

  const isSelf = currentUser?.id === profileUser.id;
  const isFriend = currentUser?.friends.includes(profileUser.id) || false;

  const handleToggleFriend = () => {
    if (isSelf) return;
    if (isFriend) {
      removeFriend(profileUser.id);
      toast({
        title: "Friend Removed",
        description: `${profileUser.displayName || profileUser.username} was removed from your friends.`,
      });
    } else {
      addFriend(profileUser.id);
      toast({
        title: "Friend Added",
        description: `${profileUser.displayName || profileUser.username} was added to your friends.`,
      });
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    toast({
      title: `Message sent to ${profileUser.displayName || profileUser.username}`,
      description: `"${messageText.trim()}"`,
    });
    setMessageText("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg glass border-white/15">
        <DialogHeader>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="h-14 w-14 border border-white/20">
                <AvatarImage src={profileUser.profileImage || ""} />
                <AvatarFallback>
                  <UserCircle className="h-8 w-8" />
                </AvatarFallback>
              </Avatar>
              {profileUser.isOnline && (
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-background" />
              )}
            </div>
            <div className="flex-1 text-left">
              <DialogTitle className="text-xl flex items-center gap-2">
                {profileUser.displayName || profileUser.username}
                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-semibold">
                  LVL {profileUser.level}
                </span>
              </DialogTitle>
              <DialogDescription className="flex items-center gap-3 mt-1">
                <span>@{profileUser.username}</span>
                <span className="inline-flex items-center text-xs text-amber-400">
                  <Flame className="h-3.5 w-3.5 mr-1" />
                  {profileUser.streakDays}d streak
                </span>
              </DialogDescription>
            </div>
            {!isSelf && (
              <Button
                type="button"
                variant={isFriend ? "secondary" : "default"}
                size="sm"
                onClick={handleToggleFriend}
              >
                {isFriend ? (
                  <>
                    <UserCheck className="h-4 w-4 mr-1.5" />
                    Friends
                  </>
                ) : (
                  <>
                    <UserPlus className="h-4 w-4 mr-1.5" />
                    Add Friend
                  </>
                )}
              </Button>
            )}
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          <p className="text-sm text-muted-foreground">
            {profileUser.bio || "No bio added yet."}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {profileUser.attributes.map((attr) => (
              <div
                key={attr.type}
                className="rounded-lg p-2.5 text-center"
                style={{ backgroundColor: attr.color + "20" }}
              >
                <div className="text-lg font-bold" style={{ color: attr.color }}>
                  Lvl {attr.level}
                </div>
                <div className="text-xs text-muted-foreground">{attr.name}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 p-2">
            <RadarChart attributes={profileUser.attributes} size="sm" />
          </div>

          {!isSelf && (
            <form onSubmit={handleSendMessage} className="flex gap-2 pt-1">
              <Input
                autoFocus={focusMessage}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder={`Send encouragement to ${profileUser.displayName || profileUser.username}...`}
              />
              <Button type="submit" size="icon" aria-label="Send message">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UserProfileDialog;
