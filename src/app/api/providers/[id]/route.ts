
import { NextResponse } from "next/server";
import { providers } from "@/data/providers";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const provider = providers.find(
    (item) => item.id.toLowerCase() === id.toLowerCase()
  );

  if (!provider) {
    return NextResponse.json(
      { success: false, message: `Provider '${id}' not found` },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: provider,
  });
}
