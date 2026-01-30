"use client";

import React, { useState } from "react";
import { X, Key, Check, AlertCircle } from "lucide-react";
import { useApiKey } from "@/contexts/ApiKeyContext";

interface SettingsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
    const { apiKey, setApiKey, clearApiKey } = useApiKey();
    const [inputKey, setInputKey] = useState("");
    const [showKey, setShowKey] = useState(false);

    React.useEffect(() => {
        if (isOpen && apiKey) {
            setInputKey(apiKey);
        }
    }, [isOpen, apiKey]);

    const handleSave = () => {
        if (inputKey.trim()) {
            setApiKey(inputKey.trim());
            onClose();
        }
    };

    const handleRemove = () => {
        clearApiKey();
        setInputKey("");
    };

    if (!isOpen) return null;

    const isValidKey = inputKey.trim().startsWith("sk-");

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="bg-slate-800/95 border border-slate-700 rounded-lg shadow-2xl w-full max-w-md p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Key className="w-5 h-5 text-blue-400" />
                        <h2 className="text-xl font-semibold text-slate-100">API Settings</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-200 transition"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-md p-3 text-sm text-blue-300">
                        <div className="flex gap-2">
                            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <div>
                                <p className="font-medium">Bring Your Own Key (BYOK)</p>
                                <p className="text-blue-200/80 mt-1">
                                    Your API key is stored locally in your browser and never sent to our servers.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            OpenAI API Key
                        </label>
                        <div className="flex gap-2">
                            <input
                                type={showKey ? "text" : "password"}
                                value={inputKey}
                                onChange={(e) => setInputKey(e.target.value)}
                                placeholder="sk-..."
                                className="flex-1 bg-slate-900 border border-slate-700 rounded-md px-3 py-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <button
                                type="button"
                                onClick={() => setShowKey(!showKey)}
                                className="px-3 py-2 bg-slate-700 hover:bg-slate-600 border border-slate-600 rounded-md text-slate-300 text-sm transition"
                            >
                                {showKey ? "Hide" : "Show"}
                            </button>
                        </div>
                        {inputKey && !isValidKey && (
                            <p className="text-red-400 text-sm mt-1">
                                API key should start with "sk-"
                            </p>
                        )}
                    </div>

                    <div className="flex gap-2 pt-2">
                        <button
                            onClick={handleSave}
                            disabled={!isValidKey}
                            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 text-white px-4 py-2 rounded-md font-medium transition"
                        >
                            <Check className="w-4 h-4" />
                            Save Key
                        </button>
                        {apiKey && (
                            <button
                                onClick={handleRemove}
                                className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 border border-red-600/50 text-red-400 rounded-md font-medium transition"
                            >
                                Remove
                            </button>
                        )}
                    </div>

                    <div className="text-xs text-slate-400">
                        <p>Get your API key from{" "}
                            <a
                                href="https://platform.openai.com/api-keys"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-400 hover:text-blue-300 underline"
                            >
                                OpenAI Platform
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
