"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface ApiKeyContextType {
    apiKey: string | null;
    setApiKey: (key: string) => void;
    clearApiKey: () => void;
}

const ApiKeyContext = createContext<ApiKeyContextType | undefined>(undefined);

export function ApiKeyProvider({ children }: { children: React.ReactNode }) {
    const [apiKey, setApiKeyState] = useState<string | null>(null);

    // Load API key from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem("openai_api_key");
        if (stored) {
            setApiKeyState(stored);
        }
    }, []);

    const setApiKey = (key: string) => {
        setApiKeyState(key);
        localStorage.setItem("openai_api_key", key);
    };

    const clearApiKey = () => {
        setApiKeyState(null);
        localStorage.removeItem("openai_api_key");
    };

    return (
        <ApiKeyContext.Provider value={{ apiKey, setApiKey, clearApiKey }}>
            {children}
        </ApiKeyContext.Provider>
    );
}

export function useApiKey() {
    const context = useContext(ApiKeyContext);
    if (context === undefined) {
        throw new Error("useApiKey must be used within an ApiKeyProvider");
    }
    return context;
}
