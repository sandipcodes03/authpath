
import { NextRequest, NextResponse } from "next/server";
import { getOpenAIClient } from "@/lib/openai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const appName =
      typeof body.appName === "string" ? body.appName.trim() : "";

    const appUrl =
      typeof body.appUrl === "string" ? body.appUrl.trim() : "";

    if (!appName) {
      return NextResponse.json(
        { success: false, message: "Application name is required." },
        { status: 400 }
      );
    }

    if (appName.length > 100 || appUrl.length > 500) {
      return NextResponse.json(
        { success: false, message: "Input is too long." },
        { status: 400 }
      );
    }

    if (appUrl) {
      try {
        const parsedUrl = new URL(appUrl);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
          throw new Error("Invalid protocol");
        }
      } catch {
        return NextResponse.json(
          { success: false, message: "Please provide a valid HTTP or HTTPS URL." },
          { status: 400 }
        );
      }
    }

    const openai = getOpenAIClient();

    const response = await openai.responses.create({
      model: "gpt-6-luna",
      tools: [{ type: "web_search" }],
      input: [
        {
          role: "system",
          content: `
You are AuthPath, an OAuth integration research assistant.

Investigate the application using live web search.
Prioritize official developer documentation and official provider sources.

Explain:
1. OAuth protocol and integration type.
2. Developer prerequisites.
3. OAuth app registration and configuration steps.
4. Relevant scopes and permissions.
5. Security, verification, review and approval requirements.
6. Estimated active developer effort, separately from external waiting time.
7. Common blockers and troubleshooting.
8. Which tasks require a human and which can be assisted by an AI agent.

Never invent requirements, scopes, approval timelines or URLs.
Clearly label uncertain information.
Distinguish verified facts from estimates.
Include useful source links in your answer.
If official documentation cannot confirm a detail, say so.

Return a practical, structured guide with clear headings.
          `,
        },
        {
          role: "user",
          content: `Research OAuth integration for:
Application: ${appName}
Application URL: ${appUrl || "Not provided"}

Prepare an evidence-led OAuth setup guide.`,
        },
      ],
    });

    return NextResponse.json({
      success: true,
      status: "completed",
      data: {
        appName,
        appUrl: appUrl || null,
        guide: response.output_text,
        researchEngine: "openai_web_search",
        generatedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("AuthPath research error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Research could not be completed.",
      },
      { status: 500 }
    );
  }
}
