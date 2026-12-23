
import { NextResponse, connection } from "next/server";
import { providers } from "@/data/providers";

export async function GET(request: Request) {
  // Keep this outside try/catch.
  await connection();

  try {
    const query = new URL(request.url)
      .searchParams
      .get("q")
      ?.trim()
      .toLowerCase();

    if (!query) {
      return NextResponse.json({
        success: true,
        count: providers.length,
        data: providers,
      });
    }

    const results = providers.filter((provider) => {
      return (
        provider.name.toLowerCase().includes(query) ||
        provider.category.toLowerCase().includes(query) ||
        provider.description.toLowerCase().includes(query) ||
        provider.oauthType.toLowerCase().includes(query)
      );
    });

    return NextResponse.json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error("Provider search error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to search providers.",
      },
      { status: 500 }
    );
  }
}
