import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-muted-foreground">
          Welcome to your AI Knowledge Hub
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="shadow-sm">
  <CardHeader>
    <CardTitle className="text-sm text-slate-500">
      Knowledge Sources
    </CardTitle>
  </CardHeader>

  <CardContent>
    <p className="text-4xl font-bold text-slate-900">
      0
    </p>

    <p className="mt-2 text-sm text-slate-500">
      Connected sources
    </p>
  </CardContent>
</Card>

       <Card className="shadow-sm">
  <CardHeader>
    <CardTitle className="text-sm text-slate-500">
      Knowledge Sources
    </CardTitle>
  </CardHeader>

  <CardContent>
    <p className="text-4xl font-bold text-slate-900">
      0
    </p>

    <p className="mt-2 text-sm text-slate-500">
      Connected sources
    </p>
  </CardContent>
</Card>

      <Card className="shadow-sm">
  <CardHeader>
    <CardTitle className="text-sm text-slate-500">
      Knowledge Sources
    </CardTitle>
  </CardHeader>

  <CardContent>
    <p className="text-4xl font-bold text-slate-900">
      0
    </p>

    <p className="mt-2 text-sm text-slate-500">
      Connected sources
    </p>
  </CardContent>
</Card>
      </div>
    </div>
  );
}