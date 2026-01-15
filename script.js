/**
 * SafeWeather - Main Logic Script
 * Integrated with myCuaca Simulation & Mandatory Features
 */

// 1. THEME TOGGLE (Light/Dark Mode)
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// 2. MYCUACA (MET MALAYSIA) SIMULATION LOGIC
// We use simulation to ensure 100% stability during presentation
async function updateWeather(status) {
    const cityDisplay = document.getElementById('city-name');
    const tempDisplay = document.getElementById('temp');
    const descDisplay = document.getElementById('weather-desc');
    const alertBox = document.getElementById('alert-box');
    const alertText = document.getElementById('alert-text');

    // Visual loading effect
    cityDisplay.innerText = "Syncing with MET Malaysia...";
    
    setTimeout(() => {
        cityDisplay.innerText = "Kuala Lumpur (Official MET Data)";
        
        if (status === 'storm') {
            tempDisplay.innerText = "24°C";
            descDisplay.innerText = "THUNDERSTORM & HEAVY RAIN";
            alertBox.className = "alert-red";
            alertText.innerText = "DANGER: High risk of flash floods. Drivers advised to halt transport.";
        } else {
            tempDisplay.innerText = "31°C";
            descDisplay.innerText = "CLEAR / SUNNY";
            alertBox.className = "alert-green";
            alertText.innerText = "SAFE: Ideal conditions for student transportation.";
        }
    }, 800);
}

// Initialize with Clear weather
updateWeather('clear');

// 3. BILINGUAL SUPPORT (BM/EN)
const langData = {
    en: {
        title: "Weather Alert System",
        map: "Hazard Zone Map",
        gallery: "Safety Guidelines"
    },
    bm: {
        title: "Sistem Amaran Cuaca",
        map: "Peta Zon Bahaya",
        gallery: "Panduan Keselamatan"
    }
};

document.getElementById('lang-switch').addEventListener('change', (e) => {
    const lang = e.target.value;
    document.getElementById('txt-title').innerText = langData[lang].title;
    document.getElementById('txt-map-title').innerText = langData[lang].map;
    document.getElementById('txt-gallery-title').innerText = langData[lang].gallery;
});

// 4. CHATBOT LOGIC (SafeBot)
const chatTrigger = document.getElementById('chat-trigger');
const chatWindow = document.getElementById('chat-window');
const chatInput = document.getElementById('chat-input');
const chatContent = document.getElementById('chat-content');

chatTrigger.addEventListener('click', () => {
    chatWindow.classList.toggle('hidden');
});

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && chatInput.value !== "") {
        const userMsg = chatInput.value.toLowerCase();
        chatContent.innerHTML += `<div class="user-msg"><b>You:</b> ${chatInput.value}</div>`;
        
        let botReply = "I'm sorry, I don't understand. Try asking 'weather' or 'safety'.";
        
        if(userMsg.includes("weather") || userMsg.includes("status")) {
            botReply = "Currently, I'm monitoring data from MET Malaysia. Please refer to the dashboard color.";
        } else if(userMsg.includes("safety") || userMsg.includes("tips")) {
            botReply = "Always check your bus brakes during rainy days and maintain safe distance.";
        } else if(userMsg.includes("hello")) {
            botReply = "Hello! I am SafeBot. How can I assist you today?";
        }

        setTimeout(() => {
            chatContent.innerHTML += `<div class="bot-msg"><b>SafeBot:</b> ${botReply}</div>`;
            chatContent.scrollTop = chatContent.scrollHeight;
        }, 500);

        chatInput.value = "";
    }
});

// 5. GALLERY FILTER SYSTEM (Section 5.5.3)
function filterSelection(c) {
    const items = document.getElementsByClassName("column");
    if (c === "all") c = "";
    for (let i = 0; i < items.length; i++) {
        items[i].classList.remove("show");
        if (items[i].className.indexOf(c) > -1) {
            items[i].classList.add("show");
        }
    }
}

// 6. ADMIN CONTROL (For your Presentation Demo)
// This allows you to toggle the "Danger" mode using keyboard keys:
// Press 'S' for Storm, 'C' for Clear
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 's') updateWeather('storm');
    if (e.key.toLowerCase() === 'c') updateWeather('clear');
});