import { NextResponse } from "next/server";
import fs from "fs-extra";
import path from "path";
import os from "os";

export async function POST() {
  try {
    const userDir = os.homedir();
    const chromeCookies = path.join(userDir, "AppData/Local/Google/Chrome/User Data/Default/Cookies");
    await fs.remove(chromeCookies);

    const edgeCookies = path.join(userDir, "AppData/Local/Microsoft/Edge/User Data/Default/Cookies");
    await fs.remove(edgeCookies);

    return NextResponse.json({ success: true, message: "Cookies cleared!" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
