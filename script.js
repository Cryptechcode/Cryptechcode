// SERVICE CARD SCROLL ANIMATION
const reveals = document.querySelectorAll(".reveal");
function revealOnScroll() {
    reveals.forEach((item) => {
        const windowHeight = window.innerHeight;
        const elementTop = item.getBoundingClientRect().top;
        const visiblePoint = 120;
        if (elementTop < windowHeight - visiblePoint) {
            item.classList.add("active");
        }
    });
}
window.addEventListener(
    "scroll",
    revealOnScroll
);
revealOnScroll();



// PROJECT
(function () {
    const projects = [
        { name: "Weather App", url: "https://weather-advance.vercel.app/", image: "images/weather-app.png" },

        { name: "Reservation App", url: "https://school-projeect.vercel.app", image: "images/hotel-app.png" },

        { name: "Financialflow", url: "https://financialflow-dashboard.vercel.app/", image: "images/Financialflow-Dashboard.png" },

        { name: "School Management System", url: "https://school-management-system-lac-eight.vercel.app/", image: "images/EduManage.png" },

        { name: "AI Chatbot Assistant", url: "https://ai-chatbot-demo.vercel.app", image: "images/Ai-Assistant.png" },

        { name: "Calculator App", url: "https://csc-project-coral.vercel.app", image: "images/calculator-app.png" },

    ];

    const track = document.getElementById('pfTrack');
    const dotsWrap = document.getElementById('pfDots');
    const prevBtn = document.querySelector('.pf-arrow-prev');
    const nextBtn = document.querySelector('.pf-arrow-next');

    function hostname(url) {
        try { return new URL(url).hostname.replace(/^www\./, ''); }
        catch (e) { return url; }
    }

    projects.forEach((p) => {
        const card = document.createElement('a');
        card.className = 'pf-card';
        card.href = p.url;
        card.target = '_blank';
        card.rel = 'noopener';
        card.innerHTML = `
      <div class="pf-thumb">
        <img src="${p.image}" alt="Screenshot of ${p.name}" loading="lazy">
        <div class="pf-overlay">
          <div>
            <div class="pf-overlay-name">${p.name}</div>
            <span class="pf-overlay-link">${hostname(p.url)}</span>
          </div>
        </div>
      </div>
      <div class="pf-caption">
        <p class="pf-caption-name">${p.name}</p>
        <p class="pf-caption-link">${hostname(p.url)}</p>
      </div>
    `;
        track.appendChild(card);
    });

    // dots — one per card, scrolls that card into view on click
    const cards = Array.from(track.children);
    cards.forEach((card, i) => {
        const dot = document.createElement('button');
        dot.className = 'pf-dot' + (i === 0 ? ' is-active' : '');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Go to project ' + (i + 1));
        dot.addEventListener('click', () => {
            card.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        });
        dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    function updateActiveDot() {
        const trackRect = track.getBoundingClientRect();
        let closest = 0;
        let closestDist = Infinity;
        cards.forEach((card, i) => {
            const dist = Math.abs(card.getBoundingClientRect().left - trackRect.left);
            if (dist < closestDist) { closestDist = dist; closest = i; }
        });
        dots.forEach((d, i) => d.classList.toggle('is-active', i === closest));
    }
    track.addEventListener('scroll', () => {
        window.requestAnimationFrame(updateActiveDot);
    }, { passive: true });

    function scrollByCards(dir) {
        const card = cards[0];
        if (!card) return;
        const style = getComputedStyle(track);
        const gap = parseFloat(style.gap) || 20;
        const amount = (card.getBoundingClientRect().width + gap) * dir;
        track.scrollBy({ left: amount, behavior: 'smooth' });
    }
    prevBtn.addEventListener('click', () => scrollByCards(-1));
    nextBtn.addEventListener('click', () => scrollByCards(1));
})();



// Terminal typing effect – services list
const lines = [
    "We design, build, and ship digital products that work as good as they look. From your first sketch of an idea to a fully working website, app, or brand, we handle every layer ourselves design, frontend, backend, all of it, so nothing gets lost between hand-offs. Whether you're starting from scratch or leveling up something that already exists, let's turn your idea into something real.",

];

const el = document.getElementById('typeOut');
let lineIndex = 0;
let charIndex = 0;

function typeLine() {

    const currentLine = lines[lineIndex];

    if (charIndex <= currentLine.length) {
        el.innerHTML = lines.slice(0, lineIndex).map(l => l).join('<br>') +
            (lineIndex > 0 ? '<br>' : '') +
            currentLine.slice(0, charIndex);
        charIndex++;
        setTimeout(typeLine, 32); // typing speed
    } else {
        // finished one line → short pause then next line
        lineIndex++;
        charIndex = 0;
        setTimeout(typeLine, 600);
    }
}
setTimeout(typeLine, 500);



// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', targetTheme);
});

// Mobile Nav Menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });
}

// Back-to-Top Toggle & Scroll
const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});




// AI CHATBOT

const input = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const chatBox = document.getElementById("chatBox");
const clearBtn = document.getElementById("clearChat");
const voiceBtn = document.getElementById("voiceBtn");
const statusText = document.getElementById("statusText");
const suggestions = document.getElementById("suggestions");

// Launcher — opens/closes the whole widget, closed by default
const chatContainer = document.getElementById("chatContainer");
const chatLauncher = document.getElementById("chatLauncher");
const closeChatBtn = document.getElementById("closeChat");

function toggleChatOpen(open) {
    chatContainer.classList.toggle("open", open);
    chatLauncher.classList.toggle("open", open);
    if (open) input.focus();
}

chatLauncher.addEventListener("click", () => {
    toggleChatOpen(!chatContainer.classList.contains("open"));
});

closeChatBtn.addEventListener("click", () => toggleChatOpen(false));

let chats = JSON.parse(localStorage.getItem("cryptechChat")) || [];

function saveChat() {
    localStorage.setItem("cryptechChat", JSON.stringify(chats));
}

// Escape user-provided text before inserting into the DOM to prevent XSS
function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

function addMessage(text, type, save = true) {

    let div = document.createElement("div");
    div.className = `message ${type}`;
    div.innerHTML = `<p>${escapeHTML(text)}</p>`;
    chatBox.appendChild(div);

    if (save) {
        chats.push({ text, type });
        saveChat();
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}

function loadChat() {

    if (chats.length === 0) {
        addMessage("Hello 👋 I'm Cryptech AI. How can I help you today?", "ai");
        return;
    }

    chats.forEach(chat => {
        addMessage(chat.text, chat.type, false);
    });
}

function typing() {

    let div = document.createElement("div");
    div.className = "message ai typing";
    div.innerHTML = `<span></span><span></span><span></span>`;
    div.id = "typing";
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;

    statusText.textContent = "Typing...";
    sendBtn.disabled = true;
}

function removeTyping() {

    let t = document.getElementById("typing");
    if (t) t.remove();

    statusText.textContent = "Smart Digital Assistant";
    sendBtn.disabled = false;
}


const intents = [
    {
        keywords: ["hello", "hi", "hey", "good morning", "good afternoon"],
        reply: "Hello 👋 Welcome to CryptechCode. What digital solution can we help you build?"
    },
    {
        keywords: ["price", "pricing", "cost", "quote", "budget"],
        reply: "Our pricing depends on project requirements. Contact CryptechCode for a custom quote."
    },
    {
        keywords: ["contact", "email", "phone", "reach you", "get in touch"],
        reply: "You can reach the CryptechCode team through our contact page, and we'll get back to you shortly."
    },
    {
        keywords: ["mobile app", "android", "ios", "mobile"],
        reply: "Our team develops Android and iOS apps with modern UI and smooth performance."
    },
    {
        keywords: ["website", "web app", "landing page", "web development"],
        reply: "We design modern websites, landing pages, business websites, and web applications."
    },
    {
        keywords: ["ai development", "artificial intelligence", "chatbot", "automation", "machine learning"],
        reply: "We create AI chatbots, automation systems, and intelligent digital solutions."
    },
    {
        keywords: ["thank", "thanks", "Alright"],
        reply: "You're welcome! Let me know if there's anything else you'd like to know about CryptechCode."
    }
];

function findReply(msg) {
    const lower = msg.toLowerCase();

    for (const intent of intents) {
        if (intent.keywords.some(kw => lower.includes(kw))) {
            return intent.reply;
        }
    }

    return "I understand your request. A CryptechCode specialist can help you create the right technology solution.";
}

function botResponse(msg) {

    const reply = findReply(msg);

    typing();

    setTimeout(() => {
        removeTyping();
        addMessage(reply, "ai");
        input.focus();
    }, 1200);
}

function sendMessage() {

    let text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    botResponse(text);
}

sendBtn.onclick = sendMessage;

input.addEventListener("keypress", e => {
    if (e.key === "Enter") sendMessage();
});

// Clickable suggestion chips
suggestions.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => {
        input.value = btn.dataset.msg || btn.textContent.trim();
        sendMessage();
    };
});

clearBtn.onclick = () => {
    localStorage.removeItem("cryptechChat");
    chats = [];
    chatBox.innerHTML = "";
    addMessage("Chat cleared. How can I help you?", "ai");
};

// Voice Input — feature-detect since SpeechRecognition isn't supported everywhere
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

// Speech recognition requires a secure context: https:// or http://localhost.
// On file:// pages Chrome blocks mic access outright.
const isSecureEnough = window.isSecureContext || location.hostname === "localhost";

function showVoiceStatus(msg, revert = true) {
    statusText.textContent = msg;
    if (revert) {
        setTimeout(() => { statusText.textContent = "Smart Digital Assistant"; }, 3000);
    }
}

if (SpeechRecognitionAPI && isSecureEnough) {

    let recognition = null;
    let listening = false;

    voiceBtn.onclick = () => {

        if (listening) {
            recognition.stop();
            return;
        }

        recognition = new SpeechRecognitionAPI();
        recognition.lang = "en-US";
        recognition.interimResults = true;   // show text as it's being recognized
        recognition.continuous = false;      // stop automatically after a pause

        listening = true;
        voiceBtn.classList.add("listening");
        showVoiceStatus("Listening...", false);

        recognition.start();

        recognition.onresult = event => {
            // Concatenate all results so far (interim + final) into the input
            let transcript = "";
            for (let i = 0; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
            }
            input.value = transcript;
        };

        recognition.onerror = event => {
            listening = false;
            voiceBtn.classList.remove("listening");

            let message = "Voice input failed";
            switch (event.error) {
                case "not-allowed":
                case "service-not-allowed":
                    message = "Microphone permission denied — check browser/site settings";
                    break;
                case "no-speech":
                    message = "Didn't catch that — try again";
                    break;
                case "audio-capture":
                    message = "No microphone found";
                    break;
                case "network":
                    message = "Network error during voice recognition";
                    break;
            }
            showVoiceStatus(message);
            console.error("Speech recognition error:", event.error);
        };

        recognition.onend = () => {
            listening = false;
            voiceBtn.classList.remove("listening");
            statusText.textContent = "Smart Digital Assistant";
            input.focus();
        };
    };

} else {
    voiceBtn.disabled = true;
    voiceBtn.title = !SpeechRecognitionAPI
        ? "Voice input not supported in this browser"
        : "Voice input requires HTTPS (or localhost)";
    voiceBtn.style.opacity = "0.4";
}

loadChat();