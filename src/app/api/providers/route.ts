
import { NextResponse } from "next/server";
import { providers } from "@/data/providers";

export async function GET() {
  try {
    return NextResponse.json({
      success: true,
      count: providers.length,
      data: providers,
    });
  } catch (error) {
    console.error("Provider API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to retrieve providers",
      },
      { status: 500 }
    );
  }
}
