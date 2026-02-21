import { NextRequest, NextResponse } from "next/server";
import { getItems, createItem } from "@/lib/store";

export async function GET() {
  const items = getItems();
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { title, content } = body;

  if (!title?.trim() || !content?.trim()) {
    return NextResponse.json(
      { error: "title と content は必須です" },
      { status: 400 }
    );
  }

  const item = createItem(title.trim(), content.trim());
  return NextResponse.json(item, { status: 201 });
}
