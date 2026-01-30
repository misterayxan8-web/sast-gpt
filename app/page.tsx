"use client";

import React, { useState } from "react";
import { Play, Loader2, Code2, FileSearch } from "lucide-react";
import { useApiKey } from "@/contexts/ApiKeyContext";
import { Header } from "@/components/Header";
import { SettingsModal } from "@/components/SettingsModal";
import { CodeEditor } from "@/components/CodeEditor";
import { CodeDiffViewer } from "@/components/CodeDiffViewer";
import { SecurityIssue } from "@/components/SecurityAnalysis";

type TabType = "diff" | "fixed";

export default function Home() {
  const { apiKey } = useApiKey();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [userCode, setUserCode] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>("diff");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fixedCode, setFixedCode] = useState<string>("");
  const [analysis, setAnalysis] = useState<SecurityIssue[]>([]);

  // Demo code constant
  const demoCode = `function loginUser(username, password) {
  const query = "SELECT * FROM users WHERE username = '" + username + "' AND password = '" + password + "'";
  return db.execute(query);
}`;

  // Computed code value based on demo mode
  const code = isDemoMode ? demoCode : userCode;

  const getMockAnalysis = () => {
    return {
      fixed_code: `function loginUser(username, password) {
  const query = "SELECT * FROM users WHERE username = ? AND password = ?";
  return db.execute(query, [username, password]);
}`,
      analysis: [
        {
          issue: "SQL Injection Vulnerability",
          severity: "high" as const,
          explanation: "The original code directly concatenates user input (username and password) into the SQL query string. This allows attackers to inject malicious SQL commands. For example, an attacker could input username as \"admin' --\" to bypass authentication, or use \"'; DROP TABLE users; --\" to delete the entire users table. This is one of the most dangerous security vulnerabilities in web applications.",
          fix_logic: "The fixed code uses parameterized queries (prepared statements) with placeholders (?). The database engine treats the user inputs as data values, not as executable SQL code. This completely prevents SQL injection attacks because user input can never be interpreted as SQL commands, regardless of what characters or syntax the attacker tries to inject."
        },
        {
          issue: "Plaintext Password Handling",
          severity: "medium" as const,
          explanation: "While not directly visible in this code snippet, storing or comparing passwords in plaintext is a security risk. If the database is compromised, all user passwords would be exposed. Additionally, comparing passwords directly in SQL queries can lead to timing attacks where attackers can determine valid usernames.",
          fix_logic: "Best practice is to hash passwords using a strong hashing algorithm (like bcrypt, Argon2, or PBKDF2) before storing them in the database. The authentication should retrieve the hashed password and compare it using the hashing library's comparison function, which includes protection against timing attacks."
        }
      ]
    };
  };

  const handleAnalyze = async () => {
    if (!apiKey && !isDemoMode) {
      setError("Please set your OpenAI API key in Settings, or enable Demo Mode to test the interface");
      setIsSettingsOpen(true);
      return;
    }

    if (!code.trim()) {
      setError("Please enter some code to analyze");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setFixedCode("");
    setAnalysis([]);

    try {
      // Demo mode - use mock data
      if (isDemoMode) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockData = getMockAnalysis();
        setFixedCode(mockData.fixed_code);
        setAnalysis(mockData.analysis);
        return;
      }

      // Real API mode
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code, apiKey }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze code");
      }

      setFixedCode(data.fixed_code);
      setAnalysis(data.analysis);
    } catch (err: any) {
      setError(err.message || "An error occurred during analysis");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header
        onOpenSettings={() => setIsSettingsOpen(true)}
        isDemoMode={isDemoMode}
        onToggleDemo={() => setIsDemoMode(!isDemoMode)}
      />
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <main className="flex-1 container mx-auto px-6 py-6 flex flex-col gap-6 min-h-0">
        <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
          {/* Left Panel - Code Input */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-semibold text-slate-200">
                  Code Input
                </h2>
              </div>
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || (!apiKey && !isDemoMode)}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg font-medium transition shadow-lg hover:shadow-blue-500/50"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Analyze Code
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-red-300 text-sm flex-shrink-0">
                {error}
              </div>
            )}

            <div className="flex-1 relative min-h-0 max-h-full overflow-hidden">
              <CodeEditor value={code} onChange={setUserCode} readOnly={isDemoMode} />
              {isAnalyzing && (
                <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center rounded-lg">
                  <div className="text-center">
                    <div className="relative w-16 h-16 mx-auto mb-4">
                      <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
                    </div>
                    <p className="text-blue-400 font-medium">Scanning for threats...</p>
                    <p className="text-slate-400 text-sm mt-2">AI is analyzing your code</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Results */}
          <div className="flex flex-col gap-3 min-h-0">
            <div className="flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2">
                <FileSearch className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-semibold text-slate-200">
                  Security Analysis Results
                </h2>
              </div>
              {fixedCode && (
                <button
                  onClick={() => setActiveTab(activeTab === "diff" ? "fixed" : "diff")}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-md text-slate-200 text-sm transition"
                >
                  {activeTab === "diff" ? (
                    <>
                      <Code2 className="w-4 h-4" />
                      Show Fixed Code
                    </>
                  ) : (
                    <>
                      <FileSearch className="w-4 h-4" />
                      Show Diff
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex-1 flex flex-col gap-3 min-h-0 overflow-hidden">
              {fixedCode ? (
                <>
                  {/* Top: Code Viewer (Diff or Fixed) */}
                  <div className="flex-1 min-h-0 bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
                    {activeTab === "diff" ? (
                      <CodeDiffViewer original={code} modified={fixedCode} />
                    ) : (
                      <CodeEditor value={fixedCode} onChange={() => { }} />
                    )}
                  </div>

                  {/* Bottom: Security Analysis */}
                  {analysis.length > 0 && (
                    <div className="h-64 bg-slate-900 rounded-lg border border-slate-700 overflow-y-auto flex-shrink-0">
                      <div className="p-4 border-b border-slate-700 bg-slate-800/50 sticky top-0 z-10">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-2 px-2.5 py-1 bg-red-500/20 text-red-400 rounded-full text-xs font-semibold">
                            {analysis.length} {analysis.length === 1 ? 'Issue' : 'Issues'} Found
                          </div>
                        </div>
                      </div>
                      <div className="p-4 space-y-3">
                        {analysis.map((issue, index) => {
                          const getSeverityConfig = (severity: string) => {
                            switch (severity) {
                              case "high":
                                return {
                                  color: "border-red-500/50 bg-red-500/10",
                                  textColor: "text-red-400",
                                  label: "High",
                                };
                              case "medium":
                                return {
                                  color: "border-yellow-500/50 bg-yellow-500/10",
                                  textColor: "text-yellow-400",
                                  label: "Medium",
                                };
                              case "low":
                                return {
                                  color: "border-blue-500/50 bg-blue-500/10",
                                  textColor: "text-blue-400",
                                  label: "Low",
                                };
                              default:
                                return {
                                  color: "border-slate-500/50 bg-slate-500/10",
                                  textColor: "text-slate-400",
                                  label: "Unknown",
                                };
                            }
                          };

                          const config = getSeverityConfig(issue.severity);

                          return (
                            <div
                              key={index}
                              className={`border rounded-lg p-4 ${config.color}`}
                            >
                              <div className="flex items-start justify-between mb-2">
                                <h3 className="font-semibold text-slate-100">
                                  {issue.issue}
                                </h3>
                                <span
                                  className={`px-2 py-0.5 rounded text-xs font-medium ${config.textColor}`}
                                >
                                  {config.label}
                                </span>
                              </div>

                              <div className="space-y-2 text-sm">
                                <div>
                                  <span className="text-slate-300 font-medium">🔴 Threat: </span>
                                  <span className="text-slate-400">{issue.explanation}</span>
                                </div>
                                <div>
                                  <span className="text-slate-300 font-medium">🟢 Fix: </span>
                                  <span className="text-slate-400">{issue.fix_logic}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center bg-slate-900 rounded-lg border border-slate-700">
                  <div className="text-center text-slate-400">
                    <Code2 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">No analysis yet</p>
                    <p className="text-sm mt-2">Click "Analyze Code" to scan for vulnerabilities</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

