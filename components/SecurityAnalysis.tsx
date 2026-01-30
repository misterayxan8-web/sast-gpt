"use client";

import React from "react";
import { AlertTriangle, Info, XCircle } from "lucide-react";

export interface SecurityIssue {
    issue: string;
    severity: "high" | "medium" | "low";
    explanation: string;
    fix_logic: string;
}

interface SecurityAnalysisProps {
    issues: SecurityIssue[];
}

export function SecurityAnalysis({ issues }: SecurityAnalysisProps) {
    const getSeverityConfig = (severity: string) => {
        switch (severity) {
            case "high":
                return {
                    color: "border-red-500/50 bg-red-500/10",
                    textColor: "text-red-400",
                    icon: XCircle,
                    label: "High Severity",
                };
            case "medium":
                return {
                    color: "border-yellow-500/50 bg-yellow-500/10",
                    textColor: "text-yellow-400",
                    icon: AlertTriangle,
                    label: "Medium Severity",
                };
            case "low":
                return {
                    color: "border-blue-500/50 bg-blue-500/10",
                    textColor: "text-blue-400",
                    icon: Info,
                    label: "Low Severity",
                };
            default:
                return {
                    color: "border-slate-500/50 bg-slate-500/10",
                    textColor: "text-slate-400",
                    icon: Info,
                    label: "Unknown",
                };
        }
    };

    if (issues.length === 0) {
        return (
            <div className="flex items-center justify-center h-full text-slate-400">
                <div className="text-center">
                    <Shield className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">No security issues found</p>
                    <p className="text-sm mt-2">Run an analysis to see results</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4 p-6 overflow-y-auto h-full">
            {issues.map((issue, index) => {
                const config = getSeverityConfig(issue.severity);
                const Icon = config.icon;

                return (
                    <div
                        key={index}
                        className={`border rounded-lg p-5 ${config.color} transition-all hover:shadow-lg`}
                    >
                        <div className="flex items-start gap-3 mb-3">
                            <Icon className={`w-5 h-5 mt-0.5 ${config.textColor} flex-shrink-0`} />
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-semibold text-slate-100 text-lg">
                                        {issue.issue}
                                    </h3>
                                    <span
                                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${config.textColor} border ${config.color}`}
                                    >
                                        {config.label}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 ml-8">
                            <div>
                                <h4 className="text-sm font-semibold text-slate-300 mb-1">
                                    🔴 The Threat:
                                </h4>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    {issue.explanation}
                                </p>
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold text-slate-300 mb-1">
                                    🟢 The Fix:
                                </h4>
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    {issue.fix_logic}
                                </p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function Shield({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
        </svg>
    );
}
