import fs from "fs/promises";
import { NextResponse } from "next/server";

export async function GET(){
    try {
        const filePath = "./file.txt"; //fetch file path
        const fileContent = await fs.readFile(filePath, "utf-8"); //fetch file content from the file
        const fileLog = fileContent.split("\n"); //split the contnet
        const fileResponse = NextResponse.json({ fileLog }); //convert the content into json format
        return fileResponse; // return the response
    } catch(err){
        return NextResponse.json({ error: "Error reading the file" }, { status: 500 });
    }
}