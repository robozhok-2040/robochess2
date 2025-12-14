import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function StudentPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900">
          Student Dashboard
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Your training overview
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-md transition">
          <CardHeader>
            <CardTitle>Puzzles</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-600">
              Solve tactical and positional puzzles
            </p>
            <Link href="/student/puzzles">
              <Button className="w-full">Open</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition">
          <CardHeader>
            <CardTitle>Visualization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-600">
              Train blind chess and calculation
            </p>
            <Link href="/student/visualization">
              <Button className="w-full">Open</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="opacity-60">
          <CardHeader>
            <CardTitle>Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-600">
              Track your learning progress
            </p>
            <Button disabled className="w-full">
              Coming soon
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
