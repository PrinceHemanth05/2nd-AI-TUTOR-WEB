/* ============================================
   APTI AI Tutor - Main AI Chat Page JavaScript
   Full-page AI Tutor Chat Interface
   ============================================ */

const aiResponses = {
    'percentages': `<b>📐 Understanding Percentages</b><br><br>A percentage is a fraction with denominator 100.<br><br><b>Key Formulas:</b><br>• X% of Y = (X × Y) / 100<br>• % Change = [(New - Old) / Old] × 100<br><br><b>Example:</b> What is 20% of 250?<br>= (20 × 250) / 100 = <b>50</b> ✓<br><br><b>Quick Trick:</b> 20% = 1/5, so 250/5 = 50<br><br>Want to try a practice question?`,
    'binary search': `<b>🔍 Binary Search Algorithm</b><br><br>Binary search finds an element in a <b>sorted array</b> by repeatedly dividing the search space in half.<br><br><b>How it works:</b><br>1. Find the middle element<br>2. If target == middle → Found!<br>3. If target < middle → search left half<br>4. If target > middle → search right half<br><br><b>Time Complexity:</b> O(log n)<br><br><b>Example:</b> Find 7 in [1,3,5,7,9,11]<br>• mid=5, 7>5 → search [7,9,11]<br>• mid=9, 7<9 → search [7]<br>• mid=7 → Found! ✓`,
    'algebra': `<b>🧮 Solving: 3x + 7 = 22</b><br><br><b>Step 1:</b> Subtract 7 from both sides<br>3x = 15<br><br><b>Step 2:</b> Divide by 3<br><b>x = 5</b> ✓<br><br><b>Verification:</b> 3(5) + 7 = 22 ✓<br><br>Want to try another equation?`,
    'syllogism': `<b>🧩 Understanding Syllogisms</b><br><br>Derive conclusions from given statements.<br><br><b>Example:</b><br>All cats are dogs. All dogs are birds.<br>✅ All cats are birds → <b>Follows</b><br>❌ All birds are cats → <b>No</b><br><br><b>Key Rules:</b><br>• ALL + ALL = ALL<br>• ALL + NO = NO<br><br>Want a practice syllogism?`
};

function sendMessage() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;
    addPageChatMessage(msg, 'user');
    input.value = '';

    const typing = document.createElement('div');
    typing.className = 'chat-msg ai';
    typing.id = 'pageTyping';
    typing.innerHTML = `<div class="chat-msg-avatar">🤖</div><div class="typing-indicator"><span></span><span></span><span></span></div>`;
    document.getElementById('chatMessages').appendChild(typing);
    scrollPageChat();

    setTimeout(() => {
        typing.remove();
        addPageChatMessage(getAIPageResponse(msg), 'ai');
    }, 1500);
}

function askSuggestion(text) {
    document.getElementById('chatInput').value = text;
    sendMessage();
}

function addPageChatMessage(content, type) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${type}`;
    const avatar = type === 'ai' ? '🤖' : '👤';
    msgDiv.innerHTML = `<div class="chat-msg-avatar">${avatar}</div><div class="chat-msg-content">${content}</div>`;
    document.getElementById('chatMessages').appendChild(msgDiv);
    scrollPageChat();
}

function scrollPageChat() {
    const chat = document.getElementById('chatMessages');
    if (chat) chat.scrollTop = chat.scrollHeight;
}

function getAIPageResponse(msg) {
    const l = msg.toLowerCase();
    if (l.includes('percentage') || l.includes('percent')) return aiResponses['percentages'];
    if (l.includes('binary search') || l.includes('searching')) return aiResponses['binary search'];
    if (l.includes('3x') || l.includes('algebra') || l.includes('equation') || l.includes('solve')) return aiResponses['algebra'];
    if (l.includes('syllogism') || l.includes('syllog')) return aiResponses['syllogism'];
    return `Great question! 🎯<br><br>I'd help you with "<b>${msg}</b>" with step-by-step explanations.<br><br>💡 <b>Try asking about:</b> percentages, binary search, algebra, or syllogisms!`;
}

// Enter key handler for main chat
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('chatInput');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });
    }
});
