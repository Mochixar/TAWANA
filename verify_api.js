
const fs = require('fs');
const path = require('path');

async function testChat() {
    console.log("Testing /api/chat...");
    try {
        const res = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: "System check" })
        });

        if (!res.ok) throw new Error(`Status: ${res.status}`);
        const data = await res.json();
        console.log("Chat Response:", data);
        return true;
    } catch (e) {
        console.error("Chat Test Failed:", e.message);
        return false;
    }
}

async function testUpload() {
    console.log("\nTesting /api/upload...");
    const testFilePath = path.join(__dirname, 'test_upload.md');
    fs.writeFileSync(testFilePath, '# Test Data\nThis is a test.');

    try {
        // Create a boundary
        const boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW';

        // Manual multipart construction because node fetch native FormData support can be tricky in some envs without polyfills, 
        // but let's try standard fetch dealing with File objects if version allows, or just construct body.
        // Easier to just use a custom body for a simple text file test without external deps.

        const fileContent = fs.readFileSync(testFilePath);
        const filename = 'test_upload.md';

        let body = `--${boundary}\r\n`;
        body += `Content-Disposition: form-data; name="file"; filename="${filename}"\r\n`;
        body += `Content-Type: text/markdown\r\n\r\n`;
        body += fileContent;
        body += `\r\n--${boundary}--\r\n`;

        const res = await fetch("http://localhost:3000/api/upload", {
            method: "POST",
            headers: {
                "Content-Type": `multipart/form-data; boundary=${boundary}`
            },
            body: Buffer.from(body)
        });

        if (!res.ok) throw new Error(`Status: ${res.status}`);
        const data = await res.json();
        console.log("Upload Response:", data);

        // Cleanup
        fs.unlinkSync(testFilePath);
        return true;
    } catch (e) {
        console.error("Upload Test Failed:", e.message);
        try { fs.unlinkSync(testFilePath); } catch { }
        return false;
    }
}

async function run() {
    const chatOk = await testChat();
    const uploadOk = await testUpload();

    if (chatOk && uploadOk) {
        console.log("\n✅ API Verification Successful");
        process.exit(0);
    } else {
        console.error("\n❌ API Verification Failed");
        process.exit(1);
    }
}

run();
