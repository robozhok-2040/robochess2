import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">Select your dashboard</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all">
          <CardHeader className="p-6">
            <CardTitle className="text-xl font-semibold">Student Dashboard</CardTitle>
            <CardDescription className="text-sm text-slate-600">
              Access puzzles, training exercises, and track your progress
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <Link href="/student">
              <Button className="w-full">Enter Dashboard</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all">
          <CardHeader className="p-6">
            <CardTitle className="text-xl font-semibold">Coach Dashboard</CardTitle>
            <CardDescription className="text-sm text-slate-600">
              Manage students, create lessons, and monitor performance
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <Link href="/coach">
              <Button className="w-full">Enter Dashboard</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all">
          <CardHeader className="p-6">
            <CardTitle className="text-xl font-semibold">Admin Dashboard</CardTitle>
            <CardDescription className="text-sm text-slate-600">
              System administration and platform management
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <Link href="/admin">
              <Button className="w-full">Enter Dashboard</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg hover:-translate-y-0.5 transition-all">
          <CardHeader className="p-6">
            <CardTitle className="text-xl font-semibold">Login / Auth</CardTitle>
            <CardDescription className="text-sm text-slate-600">
              Sign in or create an account to get started
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <Link href="/auth/login">
              <Button className="w-full">Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
