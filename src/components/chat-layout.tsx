import { AvatarPanel } from "./avatar-panel";
import { ChatPanel } from "./chat-panel";

export function ChatLayout() {
  return (
    <div className="flex h-[calc(100vh-4rem)] w-full max-w-7xl rounded-lg border shadow-lg bg-card overflow-hidden">
      <AvatarPanel />
      <ChatPanel />
    </div>
  );
}
