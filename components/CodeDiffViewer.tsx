"use client";

import { DiffEditor } from "@monaco-editor/react";

interface CodeDiffViewerProps {
    original: string;
    modified: string;
    language?: string;
}

export function CodeDiffViewer({ original, modified, language = "javascript" }: CodeDiffViewerProps) {
    return (
        <div className="h-full bg-slate-900 rounded-lg border border-slate-700 overflow-hidden">
            <DiffEditor
                height="100%"
                language={language}
                original={original}
                modified={modified}
                theme="vs-dark"
                options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    readOnly: true,
                    renderSideBySide: true,
                    enableSplitViewResizing: false,
                    padding: { top: 16, bottom: 16 },
                }}
            />
        </div>
    );
}
