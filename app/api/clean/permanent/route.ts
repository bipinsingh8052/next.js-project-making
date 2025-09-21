import { NextResponse } from "next/server";
import fs from "fs-extra";

export async function POST(req: Request) {
  const { filePath } = await req.json();

  try {
    await fs.remove(filePath);
    return NextResponse.json({ success: true, message: "Deleted permanently" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
