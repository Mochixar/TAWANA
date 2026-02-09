
async function test() {
    try {
        const res = await fetch("http://localhost:3000/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: "search for latest cybernetics" })
        });
        const data = await res.json();
        console.log("Response:", data.reply);
    } catch (e) {
        console.error("Error:", e.message);
    }
}
test();
