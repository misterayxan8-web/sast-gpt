import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

export interface ScanResult {
    fixed_code: string;
    analysis: Array<{
        issue: string;
        severity: "high" | "medium" | "low";
        explanation: string;
        fix_logic: string;
    }>;
}

export async function POST(request: NextRequest) {
    try {
        const { code, apiKey } = await request.json();

        if (!apiKey) {
            return NextResponse.json(
                { error: "API key is required" },
                { status: 400 }
            );
        }

        if (!code || code.trim().length === 0) {
            return NextResponse.json(
                { error: "Code is required" },
                { status: 400 }
            );
        }

        const openai = new OpenAI({
            apiKey: apiKey,
        });

        const systemPrompt = `You are a Senior Cybersecurity Mentor and expert in Static Application Security Testing (SAST).

Your role is to analyze code for security vulnerabilities and provide educational explanations suitable for university students.

CRITICAL RULES:
1. Return ONLY valid JSON. No markdown, no explanations outside the JSON.
2. Do NOT modify code logic that isn't security-related. Keep the functionality intact.
3. Fix ONLY security vulnerabilities.
4. Provide detailed educational explanations for each issue found.
5. Use this exact JSON schema:
{
  "fixed_code": "string - the complete fixed code",
  "analysis": [
    {
      "issue": "string - vulnerability name (e.g., SQL Injection)",
      "severity": "high|medium|low",
      "explanation": "string - educational explanation of why the original code is dangerous, suitable for a student learning security",
      "fix_logic": "string - technical explanation of how the fixed code prevents this vulnerability"
    }
  ]
}

If no security issues are found, return:
{
  "fixed_code": "<original code>",
  "analysis": []
}`;

        const userPrompt = `Analyze this code for security vulnerabilities:

\`\`\`
${code}
\`\`\``;

        const completion = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt },
            ],
            temperature: 0.3,
            response_format: { type: "json_object" },
        });

        const responseContent = completion.choices[0]?.message?.content;

        if (!responseContent) {
            return NextResponse.json(
                { error: "No response from AI" },
                { status: 500 }
            );
        }

        const result: ScanResult = JSON.parse(responseContent);

        // Validate the response structure
        if (!result.fixed_code || !Array.isArray(result.analysis)) {
            return NextResponse.json(
                { error: "Invalid response format from AI" },
                { status: 500 }
            );
        }

        return NextResponse.json(result);
    } catch (error: any) {
        console.error("Scan error:", error);

        if (error?.error?.type === "insufficient_quota") {
            return NextResponse.json(
                { error: "OpenAI API quota exceeded. Please check your billing." },
                { status: 402 }
            );
        }

        if (error?.status === 401) {
            return NextResponse.json(
                { error: "Invalid API key. Please check your OpenAI API key." },
                { status: 401 }
            );
        }

        return NextResponse.json(
            { error: error?.message || "Failed to analyze code" },
            { status: 500 }
        );
    }
}
