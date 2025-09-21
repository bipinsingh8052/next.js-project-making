import { NextResponse } from "next/server";
import { exec } from "child_process";

export async function POST() {
  try {
    await new Promise((resolve, reject) => {
      exec("PowerShell.exe Clear-RecycleBin -Force", (err) => {
        if (err) reject(err);
        else resolve(true);
      });
    });

    return NextResponse.json({ success: true, message: "Recycle Bin emptied!" });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
