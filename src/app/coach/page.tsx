"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { StudentRow } from "@/types/studentRow";
import { StudentActivity } from "@/types/studentActivity";

export default function Coach() {
  const [nickname, setNickname] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [students, setStudents] = useState<StudentRow[]>([]);

  const convertToStudentRow = (data: StudentActivity): StudentRow => {
    return {
      nickname: data.nickname,
      platform: data.platform,
      games: {
        blitz7d: data.games.blitz.last7d,
        rapid7d: data.games.rapid.last7d,
        blitzRating: data.games.blitz.rating,
        rapidRating: data.games.rapid.rating,
      },
      puzzles: {
        solved: data.puzzles.solved,
        rating: data.puzzles.rating,
      },
      homework: null,
    };
  };

  const handleFetch = async () => {
    if (!nickname.trim()) {
      setError("Please enter a nickname");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/student", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nickname: nickname.trim() }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch student data");
      }

      const result = await response.json();
      
      if (!result.activePlatforms || result.activePlatforms.length === 0) {
        throw new Error("No active account found");
      }

      // Add each active platform as a separate row
      const newStudents: StudentRow[] = [];
      
      for (const activePlatform of result.activePlatforms) {
        const studentRow = convertToStudentRow(activePlatform);
        
        // Check for duplicates (same nickname + platform)
        const isDuplicate = students.some(
          (s) => s.nickname === studentRow.nickname && s.platform === studentRow.platform
        );

        if (!isDuplicate) {
          newStudents.push(studentRow);
        }
      }

      if (newStudents.length > 0) {
        setStudents([...students, ...newStudents]);
        setNickname(""); // Clear input on success
      } else {
        setError("All platforms for this student already exist in the table");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-slate-900">Coach Dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">Manage students and training programs</p>
      </div>

      {/* Add Student Section */}
      <Card>
        <CardHeader>
          <CardTitle>Add Student</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Enter student nickname"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !loading) {
                  handleFetch();
                }
              }}
              className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              disabled={loading}
            />
            <Button onClick={handleFetch} disabled={loading}>
              {loading ? "Checking..." : "Add Student"}
            </Button>
          </div>

          {error && (
            <div className="rounded-md bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Students Activity Table */}
      {students.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Students Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Nickname</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Platform</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Blitz (7d)</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Rapid (7d)</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Blitz Rating</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Rapid Rating</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Puzzles Solved</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Puzzle Rating</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-slate-900">Homework</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student, index) => (
                    <tr key={`${student.nickname}-${student.platform}-${index}`} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4 text-sm text-slate-900">{student.nickname}</td>
                      <td className="py-3 px-4 text-sm">
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          student.platform === "chess.com"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                        }`}>
                          {student.platform}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-slate-700">{student.games.blitz7d}</td>
                      <td className="py-3 px-4 text-sm text-slate-700">{student.games.rapid7d}</td>
                      <td className="py-3 px-4 text-sm text-slate-700">{student.games.blitzRating || "—"}</td>
                      <td className="py-3 px-4 text-sm text-slate-700">{student.games.rapidRating || "—"}</td>
                      <td className="py-3 px-4 text-sm text-slate-700">{student.puzzles.solved}</td>
                      <td className="py-3 px-4 text-sm text-slate-700">{student.puzzles.rating || "—"}</td>
                      <td className="py-3 px-4 text-sm text-slate-500">—</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-md transition">
          <CardHeader>
            <CardTitle>Students</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600">View and manage your students</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition">
          <CardHeader>
            <CardTitle>Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600">Create and assign training lessons</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition">
          <CardHeader>
            <CardTitle>Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600">Track student progress and performance</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
