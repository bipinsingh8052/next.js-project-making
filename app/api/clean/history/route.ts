import { NextResponse } from "next/server";
import fs from "fs-extra";
import path from "path";
import os from "os";

export async function POST() {
  try {
    const userDir = os.homedir();
    // Chrome history DB location
    const chromeHistory = path.join(userDir, "AppData/Local/Google/Chrome/User Data/Default/History");
    await fs.remove(chromeHistory);

    // Edge history (optional)
    const edgeHistory = path.join(userDir, "AppData/Local/Microsoft/Edge/User Data/Default/History");
    await fs.remove(edgeHistory);

    return NextResponse.json({ success: true, message: "Browser history cleared!" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
