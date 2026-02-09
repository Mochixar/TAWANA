import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';
import fs from 'fs';

const VAULT_DIR = path.join(process.cwd(), 'vault');

export async function POST(req) {
    try {
        const formData = await req.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json({ error: "No file received." }, { status: 400 });
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        // Sanitize filename
        const filename = file.name.replace(/[^a-z0-9.]/gi, '_');

        if (!fs.existsSync(VAULT_DIR)) {
            fs.mkdirSync(VAULT_DIR);
        }

        await writeFile(path.join(VAULT_DIR, filename), buffer);

        return NextResponse.json({ message: "Upload successful" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Upload failed." }, { status: 500 });
    }
}
