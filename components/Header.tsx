"use client";

import React from "react";
import { Settings, Shield, CheckCircle2, Zap } from "lucide-react";
import { useApiKey } from "@/contexts/ApiKeyContext";

interface HeaderProps {
    onOpenSettings: () => void;
    isDemoMode?: boolean;
    onToggleDemo?: () => void;
}

export function Header({ onOpenSettings, isDemoMode = false, onToggleDemo }: HeaderProps) {
    const { apiKey } = useApiKey();

    return (
        <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
            <div className="container mx-auto px-6 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <Shield className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-slate-100">AI-Powered SAST Tool</h1>
                            <p className="text-xs text-slate-400">
                                Security Analysis & Code Hardening
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {isDemoMode && (
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/10 border border-purple-500/30 rounded-md">
                                <Zap className="w-4 h-4 text-purple-400" />
                                <span className="text-sm text-purple-300">Demo Mode</span>
                            </div>
                        )}
                        {apiKey ? (
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-md">
                                <CheckCircle2 className="w-4 h-4 text-green-400" />
                                <span className="text-sm text-green-300">API Key Set</span>
                            </div>
                        ) : (
                            <div className="px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/30 rounded-md">
                                <span className="text-sm text-yellow-300">No API Key</span>
                            </div>
                        )}
                        {onToggleDemo && (
                            <button
                                onClick={onToggleDemo}
                                className={`flex items-center gap-2 px-4 py-2 border rounded-md text-sm font-medium transition ${isDemoMode
                                        ? "bg-purple-600 hover:bg-purple-700 border-purple-500 text-white"
                                        : "bg-slate-700 hover:bg-slate-600 border-slate-600 text-slate-200"
                                    }`}
                            >
                                <Zap className="w-4 h-4" />
                                <span>{isDemoMode ? "Exit Demo" : "Demo Mode"}</span>
                            </button>
                        )}
                        <button
                            onClick={onOpenSettings}
                            className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-md text-slate-200 transition"
                        >
                            <Settings className="w-4 h-4" />
                            <span className="text-sm font-medium">Settings</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
