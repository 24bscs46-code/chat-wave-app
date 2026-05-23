

const chatBody     = document.getElementById('chatBody');
const msgInput     = document.getElementById('msgInput');
const sendBtn      = document.getElementById('sendBtn');
const typingEl     = document.getElementById('typingIndicator');
const headerSub    = document.querySelector('.header-sub');

const SESSION_KEY  = 'chatwave_current_session';
const ALL_SESSIONS = 'chatwave_all_sessions';

const botReplies = {
  greet: [
    "Hey there! 👋 Kya haal hai?",
    "Hello! Aao baat karte hain 😊",
    "Hi! Kaise ho? Main yahan hoon help ke liye! ⚡",
    "Hukam Mery Aaka! Kaise madad kar sakta hoon? 😄" 

  ],
  intro: [
    "Wah! CS 3rd year student! Bahut acha naam hai 😄 Aur future goals bhi solid hain!",
    "Nice to meet you! CS 3rd year — already thinking about future, that's great! 💪",
    "22 saal mein itna clear vision? Mashallah! Data Science aur Web Dev dono hot fields hain 🔥"
  ],
  career_ds: [
    "Data Science bohot solid choice hai! Python, Pandas, ML — yeh seekho. AI replace nahi karega Data Scientists ko 🤖📊",
    "Data Science ke liye: Python → Statistics → Machine Learning → Deep Learning. Step by step jao! 📈",
    "Data Science mein future bright hai! Python aur SQL se shuru karo 🐍"
  ],
  career_web: [
    "Web Development mein AI replace nahi karega — creativity AI nahi kar sakta! React + Node.js seekho 💻",
    "Web Dev ka scope zabardast hai! Frontend ke liye React, Backend ke liye Node.js. Portfolio banao! 🚀",
    "Full Stack Developer bano — 6 mahine mein freelancing shuru kar sakte ho! 💰"
  ],
  career_ai: [
    "AI/ML field mein jaana hai? Python + Math strong karo. TensorFlow aur PyTorch seekho 🧠",
    "AI se replace na hone ka tarika: AI use karna seekho! Prompt Engineering — inhe apna weapon banao ⚡",
    "AI Engineer banna chahte ho? CS background perfect hai! 🔥"
  ],
  software: [
    "Software Developer ka career solid hai! Data Structures + Algorithms mazboot karo. LeetCode practice karo 💪",
    "Software Engineering mein OOP, DSA, aur System Design — yeh 3 cheezein master karo! 🖥️"
  ],
  future: [
    "Future ke baare mein soch rahe ho? Bohot acha! CS 3rd year se hi planning shuru karna smart move hai 🎯",
    "Future-proof career: Data Science, Cloud Computing, Cybersecurity — yeh fields grow kar rahi hain! 📈",
    "Jo AI ke saath kaam karna seekhega, wo safe rahega. Khud ko upgrade karte raho! 🚀"
  ],
  study: [
    "3rd year mein ho? Final year se pehle ek solid project aur internship zaroor karo! 🏆",
    "CS student ke liye: DSA + Projects + Internship = Job ready. Consistency key hai bhai! 💪",
    "3rd year — ab serious hone ka waqt hai! Kaggle competitions, GitHub projects, LinkedIn update karo 🎯"
  ],
  how: [
    "Main bilkul theek hoon! Tumse mil ke acha laga 😊",
    "Zabardast! Teri baat sun ke energy aa gayi ⚡",
    "All good! Batao kya help chahiye?"
  ],
  name: [
    "Main Nova hoon — tumhari AI chat companion! ⚡🌟",
    "Nova bolte hain mujhe! ChatWave ka bot 😄",
    "Main Nova — always online, always helpful! 🤖"
  ],
  help: [
    "Bilkul help karunga! Poochho jo bhi chahiye 🙌",
    "Haan bhai, bolo — career advice, study tips, ya sirf baat — sab chalega! 😊"
  ],
  bye: [
    "Allah hafiz! Dobara aana 👋😊",
    "Bye bye! Take care 🌊",
    "Alvida! Chat karte rehna 😄"
  ],
  thanks: [
    "Koi baat nahi! 😊 Khush raho",
    "Anytime bhai! 🙌",
    "No problem! Aur kuch chahiye to batana ✨"
  ],
  joke: [
    "Programmer ne apni girlfriend ko message bheja: 'Tum mere liye perfect ho... lekin undefined exception aa raha hai' 😂",
    "CS student: 'Main Google mein kaam karunga.' Teacher: 'Pehle assignment submit karo!' 😂",
    "Why don't scientists trust atoms? Because they make up everything! 😄",
    "Ek programmer dukaan gaya: 'Mujhe sirf 2 cheezein chahiye: 0 aur 1' 🤣"
  ],
  weather: [
    "Weather toh main check nahi kar sakta ☀️ but hope hai acha ho!",
    "Real-time weather mere paas nahi hai — Pakistan mein usually garam hi hota hai 😅🌤️"
  ],
  time: [
    `Abhi ${new Date().toLocaleTimeString('en-PK', {hour:'2-digit', minute:'2-digit'})} baj rahe hain! ⏰`
  ],
  default: [
    "Wah! Interesting baat hai — aur batao! 👂",
    "Samajh aa gaya! Kya plan hai aage? 🤔",
    "Acha acha! Iske baare mein aur poochho 💬",
    "Theek hai bhai! Kuch aur poochna ho to batao 😊",
    "Yeh toh acha hai! Aur kya chal raha hai? ✨"
  ]
};

function getBotReply(msg) {
  const m = msg.toLowerCase();

  if (/\b(hi|hello|hey|yo|howdy|sup|salam|assalam|hii|helo|aoa)\b/.test(m))
    return pick(botReplies.greet);

  if (/(mera nam|mera name|main vishal|i am|my name|nam hai|name is|vishal|maharaj|apna naam)/.test(m))
    return pick(botReplies.intro);

  if (/(data science|data scientist|machine learning|ml model|pandas|tensorflow|kaggle|data analyst)/.test(m))
    return pick(botReplies.career_ds);

  if (/(web dev|web development|frontend|backend|full stack|react|node js|html|css|javascript|website)/.test(m))
    return pick(botReplies.career_web);

  if (/(artificial intelligence|ai replace|ai engineer|deep learning|neural|chatgpt|llm|ai ki)/.test(m))
    return pick(botReplies.career_ai);

  if (/(software developer|software engineer|software devloper|programmer|coding|dsa|leetcode|code)/.test(m))
    return pick(botReplies.software);

  if (/(future|career|scope|jobs|job|field|kaunsa|konsa|ks side|kis side|best field|kaun sa|kon sa)/.test(m))
    return pick(botReplies.future);

  if (/(cs|computer science|3rd year|third year|university|college|semester|assignment|exam|study|padhai|student)/.test(m))
    return pick(botReplies.study);

  if (/(how are you|how r u|kya haal|kaise ho|theek ho|how you|kya chal|kaisa hai)/.test(m))
    return pick(botReplies.how);

  if (/(your name|who are you|tera naam|apna naam|kya naam|what are you|bot ka naam|tu kaun)/.test(m))
    return pick(botReplies.name);

  if (/(help|madad|assist|support|guide|guidance|batao|bata)/.test(m))
    return pick(botReplies.help);

  if (/(bye|goodbye|see you|later|cya|allah hafiz|khuda hafiz|alvida|band karo)/.test(m))
    return pick(botReplies.bye);

  if (/(thank|thanks|thx|shukriya|mehrbani|shukria|shukar)/.test(m))
    return pick(botReplies.thanks);

  if (/(joke|funny|hasao|hasa|laugh|lol|mazak|maza|hansi)/.test(m))
    return pick(botReplies.joke);

  if (/(weather|mausam|sunny|rain|hot|cold|garmi|sardi|barish)/.test(m))
    return pick(botReplies.weather);

  if (/(time|waqt|clock|kitne baje|baj rahe|ghanta)/.test(m))
    return pick(botReplies.time);

  return pick(botReplies.default);
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ── Session Management ─────────────────────
function getCurrentSessionKey() {
  let key = sessionStorage.getItem(SESSION_KEY);
  if (!key) {
    key = 'session_' + Date.now();
    sessionStorage.setItem(SESSION_KEY, key);
    const all = getAllSessionKeys();
    all.push(key);
    localStorage.setItem(ALL_SESSIONS, JSON.stringify(all));
  }
  return key;
}

function getAllSessionKeys() {
  try { return JSON.parse(localStorage.getItem(ALL_SESSIONS)) || []; }
  catch { return []; }
}

function saveMessage(msgObj) {
  const key = getCurrentSessionKey();
  const all = loadMessages();
  all.push(msgObj);
  localStorage.setItem(key, JSON.stringify(all));
}

function loadMessages() {
  const key = getCurrentSessionKey();
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch { return []; }
}

function loadHistory() {
  const messages = loadMessages();
  if (messages.length === 0) {
    showWelcome();
    setTimeout(() => {
      const botMsg = { text: "Salam! Main Nova hoon ⚡ Kaise help kar sakta hoon aaj? 😊", sender: 'bot', time: getTime() };
      renderMessage(botMsg);
      saveMessage(botMsg);
    }, 800);
    return;
  }
  messages.forEach(m => renderMessage(m, false));
}

function renderMessage({ text, sender, time }, animate = true) {
  const isSent = sender === 'user';

  const row = document.createElement('div');
  row.className = `msg-row ${isSent ? 'sent' : 'recv'}`;
  if (!animate) row.style.animation = 'none';

  const miniAv = document.createElement('div');
  miniAv.className = 'mini-avatar';
  miniAv.textContent = isSent ? 'ME' : 'AI';

  const content = document.createElement('div');
  content.className = 'msg-content';

  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;

  const timeEl = document.createElement('div');
  timeEl.className = 'msg-time';
  timeEl.innerHTML = isSent
    ? `${time} <span class="tick">✓✓</span>`
    : time;

  content.appendChild(bubble);
  content.appendChild(timeEl);

  if (isSent) {
    row.appendChild(content);
    row.appendChild(miniAv);
  } else {
    row.appendChild(miniAv);
    row.appendChild(content);
  }

  chatBody.appendChild(row);
  row.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

function showWelcome() {
  const el = document.createElement('div');
  el.className = 'welcome-msg';
  el.id = 'welcomeEl';
  el.innerHTML = `
    <span class="w-icon">⚡</span>
    <h2>Welcome to ChatWave</h2>
    <p>Nova Bot se baat karo!<br/>Chat history save hoti hai.</p>
    <div class="chips">
      <button class="chip" onclick="quickSend(this)">👋 Say Hello</button>
      <button class="chip" onclick="quickSend(this)">😄 Ek joke sunao</button>
      <button class="chip" onclick="quickSend(this)">❓ Tera naam kya hai?</button>
      <button class="chip" onclick="quickSend(this)">💻 Web Dev career kaisa hai?</button>
    </div>
  `;
  chatBody.appendChild(el);
}

function quickSend(btn) {
  const text = btn.textContent.slice(2).trim();
  msgInput.value = text;
  sendMessage();
}

function removeWelcome() {
  const el = document.getElementById('welcomeEl');
  if (el) el.remove();
}

function sendMessage() {
  const text = msgInput.value.trim();
  if (!text) return;

  removeWelcome();
  msgInput.value = '';
  msgInput.focus();

  const userMsg = { text, sender: 'user', time: getTime() };
  renderMessage(userMsg);
  saveMessage(userMsg);

  showTyping(true);

  const delay = 700 + Math.random() * 900;
  setTimeout(() => {
    showTyping(false);
    const reply = getBotReply(text);
    const botMsg = { text: reply, sender: 'bot', time: getTime() };
    renderMessage(botMsg);
    saveMessage(botMsg);
  }, delay);
}

function showTyping(state) {
  if (state) {
    typingEl.classList.add('show');
    headerSub.textContent = 'Typing...';
    headerSub.style.color = '#facc15';
    typingEl.scrollIntoView({ behavior: 'smooth', block: 'end' });
  } else {
    typingEl.classList.remove('show');
    headerSub.textContent = '● Online';
    headerSub.style.color = '#4ade80';
  }
}

// New Chat — purani chat localStorage mein rahti hai, naya session shuru
function clearChat() {
  sessionStorage.removeItem(SESSION_KEY);
  chatBody.innerHTML = '<div class="date-divider"><span>Today</span></div>';
  showWelcome();
  setTimeout(() => {
    const botMsg = { text: "Naya conversation shuru! Kya baat karni hai? 😊⚡", sender: 'bot', time: getTime() };
    renderMessage(botMsg);
    saveMessage(botMsg);
  }, 600);
}

sendBtn.addEventListener('click', sendMessage);

msgInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

loadHistory();
