/* ============================================
   APTI AI Tutor - Chatbot Widget JavaScript
   Floating Chatbot with AI Responses
   ============================================ */

// ===== CHATBOT TOGGLE =====
function toggleChatbot() {
    const window_ = document.getElementById('chatbotWindow');
    const toggle = document.getElementById('chatbotToggle');
    const isOpen = window_.classList.contains('open');

    if (isOpen) {
        window_.classList.remove('open');
        toggle.classList.remove('active');
    } else {
        window_.classList.add('open');
        toggle.classList.add('active');
        // Remove notification badge
        const badge = toggle.querySelector('.badge-count');
        if (badge) badge.style.display = 'none';
        // Focus input
        setTimeout(() => {
            const input = document.getElementById('chatbotInput');
            if (input) input.focus();
        }, 400);
    }
}

function closeChatbot() {
    const window_ = document.getElementById('chatbotWindow');
    const toggle = document.getElementById('chatbotToggle');
    window_.classList.remove('open');
    toggle.classList.remove('active');
}

// ===== CHATBOT SEND MESSAGE =====
function sendChatbotMsg() {
    const input = document.getElementById('chatbotInput');
    const msg = input.value.trim();
    if (!msg) return;

    addChatbotMsg(msg, 'user');
    input.value = '';

    // Show typing indicator
    const typing = document.createElement('div');
    typing.className = 'chatbot-msg bot';
    typing.id = 'cbTyping';
    typing.innerHTML = `
        <div class="chatbot-msg-avatar">🤖</div>
        <div class="typing-indicator"><span></span><span></span><span></span></div>
    `;
    document.getElementById('chatbotMessages').appendChild(typing);
    scrollChatbot();

    setTimeout(() => {
        typing.remove();
        addChatbotMsg(getChatbotResponse(msg), 'bot');
    }, 1200 + Math.random() * 800);
}

function chatbotQuickReply(text) {
    document.getElementById('chatbotInput').value = text;
    sendChatbotMsg();
}

function addChatbotMsg(content, type) {
    const container = document.getElementById('chatbotMessages');
    const div = document.createElement('div');
    div.className = `chatbot-msg ${type}`;
    const avatar = type === 'bot' ? '🤖' : '👤';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    div.innerHTML = `
        <div class="chatbot-msg-avatar">${avatar}</div>
        <div>
            <div class="chatbot-msg-bubble">${content}</div>
            <div class="chatbot-msg-time">${time}</div>
        </div>
    `;
    container.appendChild(div);
    scrollChatbot();
}

function scrollChatbot() {
    const el = document.getElementById('chatbotMessages');
    el.scrollTop = el.scrollHeight;
}

// ===== CHATBOT AI RESPONSES =====
function getChatbotResponse(msg) {
    const lower = msg.toLowerCase();

    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        return "Hello! 👋 Welcome to <b>APTI AI Tutor</b>! How can I help you today? You can ask me about:<br>• Aptitude topics<br>• Programming help<br>• Exam preparation<br>• Course details";
    }
    if (lower.includes('percentage') || lower.includes('percent')) {
        return "📐 <b>Percentages</b> — X% of Y = (X×Y)/100<br><br>Example: 20% of 250 = (20×250)/100 = <b>50</b><br><br>Quick Trick: 20% = 1/5, so 250÷5 = 50 ✨<br><br>Want more examples or a practice quiz?";
    }
    if (lower.includes('binary') || lower.includes('search')) {
        return "🔍 <b>Binary Search</b> finds elements in sorted arrays by halving the search space each step.<br><br>Time: <b>O(log n)</b><br>Space: <b>O(1)</b><br><br>Want me to show the code or give a practice problem?";
    }
    if (lower.includes('price') || lower.includes('plan') || lower.includes('cost') || lower.includes('subscription')) {
        return "💰 Our plans:<br>• <b>Free</b> — 10 AI queries/day, basic quizzes<br>• <b>Pro ₹299/mo</b> — Unlimited queries, all subjects<br>• <b>Premium ₹499/mo</b> — Mock tests + mentor support<br><br>Want to start with the free plan?";
    }
    if (lower.includes('exam') || lower.includes('cat') || lower.includes('gate') || lower.includes('jee')) {
        return "📝 We cover major exams:<br>• <b>CAT</b> — Quant, DILR, VARC<br>• <b>GATE</b> — CS, EC, ME topics<br>• <b>JEE</b> — Math, Physics, Chemistry<br>• <b>Placements</b> — Aptitude + Coding<br><br>Which exam are you preparing for?";
    }
    if (lower.includes('algebra') || lower.includes('equation') || lower.includes('solve')) {
        return "🧮 Let me help with algebra!<br><br>Example: 3x + 7 = 22<br>Step 1: 3x = 15<br>Step 2: x = <b>5</b> ✓<br><br>Share your equation and I'll solve it step by step!";
    }
    if (lower.includes('thank')) {
        return "You're welcome! 😊 Happy to help. Keep learning and you'll ace it! 🚀";
    }
    if (lower.includes('bye') || lower.includes('goodbye')) {
        return "Goodbye! 👋 Come back anytime you need help. Happy learning! 🎓";
    }

    return `Great question! 🎯 I'd love to help with "<b>${msg}</b>".<br><br>In the full version, I provide detailed step-by-step explanations with examples and practice problems.<br><br>💡 Try asking about: percentages, binary search, algebra, exam prep, or pricing!`;
}

// ===== WHATSAPP CONTACT =====
function openWhatsApp() {
    const phone = '919876543210'; // Replace with actual WhatsApp number
    const message = encodeURIComponent('Hi! I\'m interested in APTI AI Tutor. Can you help me?');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
}

// ===== INPUT ENTER KEY HANDLER =====
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('chatbotInput');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendChatbotMsg();
        });
    }
});
