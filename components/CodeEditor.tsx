"use client";

import React from "react";
import Editor from "@monaco-editor/react";

interface CodeEditorProps {
    value: string;
    onChange: (value: string) => void;
    language?: string;
    readOnly?: boolean;
}

export function CodeEditor({ value, onChange, language = "javascript", readOnly = false }: CodeEditorProps) {
    return (
        <div className="h-full bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
            <Editor
                height="100%"
                language={language}
                value={value}
                onChange={(value) => onChange(value || "")}
                theme="vs-dark"
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                    wordWrap: "on",
                    padding: { top: 16, bottom: 16 },
                    readOnly: readOnly,
                }}
            />
        </div>
    );
}
