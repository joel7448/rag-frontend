import Link from "next/link";
import {
  LayoutDashboard,
  Database,
  MessageSquare,
  Settings,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-white">
        <div className="border-b p-6">
          <h1 className="text-xl font-bold">
            Knowledge Hub
          </h1>

          <p className="text-sm text-slate-500">
            AI Company Knowledge
          </p>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            <li>
              <Link
                href="/dashboard"
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                href="/sources"
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                <Database size={18} />
                Sources
              </Link>
            </li>

            <li>
              <Link
                href="/chats"
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                <MessageSquare size={18} />
                Chats
              </Link>
            </li>

            <li>
              <Link
                href="/settings"
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-100"
              >
                <Settings size={18} />
                Settings
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Content */}
      <div className="flex flex-1 flex-col">
  <header className="border-b bg-white px-6 py-4">
    <div className="flex items-center justify-between">
     <h2 className="font-semibold text-slate-900">
  Workspace
</h2>

<div className="text-slate-600">
  User
</div>
    </div>
  </header>

  <main className="flex-1 overflow-auto bg-slate-50">
  <div className="mx-auto max-w-7xl p-8">
    {children}
  </div>
</main>
</div>
    </div>
  );
}