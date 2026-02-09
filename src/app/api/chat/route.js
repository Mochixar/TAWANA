import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const VAULT_DIR = path.join(process.cwd(), 'vault');
const SYSTEM_PROMPT_PATH = path.join(process.cwd(), 'system_prompt.md');

// Helper to read vault files
function scanVault() {
    if (!fs.existsSync(VAULT_DIR)) return [];
    const files = fs.readdirSync(VAULT_DIR);
    return files.map(file => {
        const filePath = path.join(VAULT_DIR, file);
        return fs.readFileSync(filePath, 'utf-8');
    });
}

// Simulate Omnipotence Search
async function omnipotentSearch(query) {
    // In a real scenario, this would call a search API.
    // We simulate a search result with randomized "found" data for flavor.
    const mockFindings = [
        "Recent data suggests an uptick in cyber-physical interfaces globally.",
        "Analysis of global networks indicates a 40% increase in quantum encryption standards.",
        "Scanning the grid... found correlating nodes in the Asia-Pacific sector.",
        "Interfacing with external archives... subject matter appears frequently in 2024 tech journals.",
        "Global sentiment analysis is neutral on this topic, but trending positive in niche communities."
    ];
    // Return a random finding
    const randomFinding = mockFindings[Math.floor(Math.random() * mockFindings.length)];
    return `[Omnipotence Link Established]: ${randomFinding}`;
}

export async function POST(req) {
    try {
        const { message } = await req.json();

        // 1. Read System Prompt
        let systemPrompt = "You are TAWANA.";
        if (fs.existsSync(SYSTEM_PROMPT_PATH)) {
            systemPrompt = fs.readFileSync(SYSTEM_PROMPT_PATH, 'utf-8');
        }

        // 2. Scan Vault (RAG)
        const vaultDocs = scanVault();
        let ragContext = "";
        if (vaultDocs.length > 0) {
            ragContext = "VAULT DATA FOUND:\n" + vaultDocs.join("\n\n").slice(0, 1000) + "..."; // Limit context
        }

        // 3. Determine Response Strategy (Mock "Confidence Score")
        // If vault has data relevant to specific keywords (simple check), use it.
        // Otherwise, use Search.

        let reply = "";
        const lowerMsg = message.toLowerCase();

        if (lowerMsg.includes("who are you") || lowerMsg.includes("check")) {
            // Greeting logic handled by frontend initial state usually, but redundant check here.
            reply = "I am TAWANA. My systems are nominal.";
        } else if (vaultDocs.length > 0 && vaultDocs.some(doc => doc.toLowerCase().includes(lowerMsg.split(" ")[0]))) {
            // Simple relevance check: if any word matches
            reply = "Accessing local vault data. " + "Here is what I found: [Summary of Vault Data]";
        } else {
            // Low confidence / No local data -> Search
            const searchRes = await omnipotentSearch(message);
            reply = `Scanning the global grid... limit-breakers not found locally. ${searchRes}`;
        }

        // Since we don't have an LLM to "Speak" the text with the persona, 
        // we return a constructed string. 
        // ideally: const response = await llm.generate(systemPrompt + ragContext + message);

        // For this demo:
        if (!reply) {
            reply = `I have analyzed "${message}". My local vault is empty, so I am scanning the global grid. Parameters indicate standard deviation is within acceptable limits.`;
        }

        return NextResponse.json({ reply });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ reply: "Critical Error: Heuristic processing failed." }, { status: 500 });
    }
}
