export default function ChatPage() {
  return (
    <div className="flex h-[80vh] flex-col">
      <div className="flex-1 overflow-auto rounded-lg border p-6">
        Messages will appear here
      </div>

      <div className="mt-4">
        <input
          className="w-full rounded-lg border p-3"
          placeholder="Ask a question..."
        />
      </div>
    </div>
  );
}