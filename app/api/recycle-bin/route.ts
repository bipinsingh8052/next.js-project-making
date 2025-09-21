import { NextResponse } from "next/server";
import fs from "fs-extra";
import path from "path";

const RECYCLE_BIN = path.join(process.cwd(), "recycle-bin");

export async function GET() {
  try {
    await fs.ensureDir(RECYCLE_BIN);
    const files = await fs.readdir(RECYCLE_BIN);
    return NextResponse.json({ success: true, files });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
