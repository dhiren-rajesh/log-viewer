import fs from "fs/promises";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        const filePath = "./file.txt";
        const fileContent = await fs.readFile(filePath, "utf-8");
        const fileLog = fileContent.split("\n");
        const fileResponse = NextResponse.json({ fileLog });
        return fileResponse;
    } catch(err){
        return NextResponse.json({ error: "Error reading the file" }, { status: 500 });
    }
}