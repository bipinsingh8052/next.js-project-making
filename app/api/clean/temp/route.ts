import { NextResponse } from "next/server";
import fs from "fs-extra";
import path from "path";

const RECYCLE_BIN = path.join(process.cwd(), "recycle-bin");

export async function POST(req: Request) {
  const { filePath } = await req.json();
  const fileName = path.basename(filePath);
  const targetPath = path.join(RECYCLE_BIN, fileName);

  try {
    await fs.ensureDir(RECYCLE_BIN);
    await fs.move(filePath, targetPath, { overwrite: true });
    return NextResponse.json({ success: true, message: "Moved to recycle bin" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
