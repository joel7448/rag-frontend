import { Button } from "@/components/ui/button";
import Link from "next/link";
export default function ChatsPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Chats
          </h1>

          <p className="text-muted-foreground">
            Ask questions about company knowledge
          </p>
        </div>

        <Link href="/chats/new">
  <Button>New Chat</Button>
</Link>
      </div>

      <div className="rounded-lg border p-12 text-center">
        No chats yet
      </div>
    </div>
  );
}