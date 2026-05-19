function createParticles() {
  const c = document.getElementById('particles-bg');
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const s = Math.random() * 4 + 1;
    p.style.cssText = `width:${s}px;height:${s}px;left:${Math.random()*100}%;animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*10}s;`;
    c.appendChild(p);
  }
}
createParticles();

window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

const teacherLines = [
  'Привет! Я Ada — твой AI-преподаватель по Python.',
  'Давай начнём — что такое переменная?',
  'В Python нет нужды объявлять тип переменной.',
  'Попробуй: name = "Алишер" и запусти print(name)!',
  'Отлично! Теперь изучим функции вместе.',
];
let lineIdx = 0, charIdx = 0;
function typeLoop() {
  const el = document.getElementById('typingText');
  if (!el) return;
  if (charIdx < teacherLines[lineIdx].length) {
    el.textContent += teacherLines[lineIdx][charIdx++];
    setTimeout(typeLoop, 42);
  } else {
    setTimeout(() => { el.textContent = ''; charIdx = 0; lineIdx = (lineIdx+1) % teacherLines.length; typeLoop(); }, 2200);
  }
}
typeLoop();

function openModal(id) {
  document.getElementById(id).classList.add('active');
  if (id === 'dashboardModal') showDashTab('home');
  if (id === 'adminModal') showAdminTab('overview');
}
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
function switchModal(a, b) { closeModal(a); openModal(b); }
document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', e => { if (e.target === el) el.classList.remove('active'); });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
});

const state = {
  user: null, faceCaptured: false, voiceEnabled: true,
  currentTeacher: 'Ada', trophies: 12,
  groups: [
    { id:1, name:'Python стартеры', icon:'🐍', members:8 },
    { id:2, name:'JS разработчики', icon:'⚡', members:12 },
    { id:3, name:'React мастера', icon:'⚛️', members:6 },
  ],
  students: [
    { name:'Алишер М.', email:'alisher@mail.com', trophies:247, status:'active', joined:'01.03.2025' },
    { name:'Зарина К.', email:'zarina@mail.com', trophies:198, status:'active', joined:'10.03.2025' },
    { name:'Бобур Т.', email:'bobur@mail.com', trophies:165, status:'active', joined:'15.03.2025' },
    { name:'Камола Р.', email:'kamola@mail.com', trophies:142, status:'active', joined:'20.03.2025' },
    { name:'Санжар У.', email:'sanjar@mail.com', trophies:118, status:'pending', joined:'25.03.2025' },
  ],
  payments: [
    { name:'Алишер М.', amount:'100,000', status:'paid', date:'01.04.2025' },
    { name:'Зарина К.', amount:'100,000', status:'paid', date:'10.04.2025' },
    { name:'Санжар У.', amount:'100,000', status:'pending', date:'25.04.2025' },
  ],
  aiTeachers: [
    { name:'Ada', spec:'Python & AI/ML', color:'#8b5cf6', lessons:52 },
    { name:'Max', spec:'JavaScript & React', color:'#3b82f6', lessons:86 },
    { name:'Sara', spec:'HTML & CSS', color:'#06b6d4', lessons:54 },
    { name:'Alex', spec:'C++ & Algorithms', color:'#f59e0b', lessons:72 },
  ]
};

function handleLogin() {
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPassword').value;
  if (!email || !pass) { showToast('Заполните все поля', 'error'); return; }
  if (email === 'admin@codeai.uz' && pass === 'admin123') {
    closeModal('loginModal');
    showToast('Добро пожаловать, Администратор!', 'success');
    openModal('adminModal');
    return;
  }
  state.user = { name: email.split('@')[0], email };
  closeModal('loginModal');
  showToast('Добро пожаловать! 🎉', 'success');
  openModal('dashboardModal');
}

function handleRegister() {
  const ids = ['regFirstName','regLastName','regMiddleName','regBirthYear','regEmail','regPassword'];
  for (const id of ids) { if (!document.getElementById(id).value) { showToast('Заполните все поля', 'error'); return; } }
  if (!state.faceCaptured) { showToast('Пожалуйста, сканируйте лицо', 'error'); return; }
  state.user = { name: document.getElementById('regFirstName').value, email: document.getElementById('regEmail').value };
  closeModal('registerModal');
  showToast('Регистрация успешна! 🚀', 'success');
  openModal('payModal');
}

let faceStream = null;
async function startFaceScan() {
  const video = document.getElementById('faceVideo');
  const status = document.getElementById('faceStatus');
  const btn = document.getElementById('scanBtn');
  try {
    faceStream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = faceStream; video.style.display = 'block';
    status.innerHTML = '<i class="fas fa-circle" style="color:#ef4444"></i><span>Смотрите в камеру...</span>';
    setTimeout(() => {
      state.faceCaptured = true;
      status.innerHTML = '<i class="fas fa-check-circle" style="color:#10b981"></i><span>Лицо распознано!</span>';
      btn.textContent = '✅ Сканирование завершено';
      showToast('Лицо успешно сканировано ✅', 'success');
    }, 3000);
  } catch(e) {
    state.faceCaptured = true;
    status.innerHTML = '<i class="fas fa-check-circle" style="color:#10b981"></i><span>Лицо распознано (демо)!</span>';
    btn.textContent = '✅ Готово';
    showToast('Сканирование выполнено (демо) ✅', 'success');
  }
}

function copyCard() {
  navigator.clipboard?.writeText('5614681873869188').catch(()=>{});
  showToast('Номер карты скопирован! 📋', 'success');
}

function handlePayment() {
  const name = document.getElementById('payName').value;
  const phone = document.getElementById('payPhone').value;
  if (!name || !phone) { showToast('Заполните имя и телефон', 'error'); return; }
  closeModal('payModal');
  showToast('Заявка отправлена! Обучение начнётся после проверки 🎉', 'success');
  setTimeout(() => { if (!state.user) state.user = { name, email: '' }; openModal('dashboardModal'); }, 1500);
}

function previewScreenshot(input) {
  if (input.files[0]) {
    const url = URL.createObjectURL(input.files[0]);
    document.getElementById('screenshotPreview').innerHTML = `<img src="${url}" alt="Скриншот">`;
  }
}

function showDashTab(tab) {
  document.querySelectorAll('#dashboardModal .dn-links a').forEach(a => a.classList.remove('active'));
  const tabs = ['home','courses','editor','groups','chat','awards'];
  const idx = tabs.indexOf(tab);
  const links = document.querySelectorAll('#dashboardModal .dn-links a');
  if (links[idx]) links[idx].classList.add('active');
  const c = document.getElementById('dashboardContent');
  const name = state.user?.name || 'Ученик';

  if (tab === 'home') {
    c.innerHTML = `
      <div class="dash-greeting">Привет, ${name}! 👋</div>
      <div class="dash-stats">
        <div class="dash-stat"><div class="dash-stat-num">🏆 ${state.trophies}</div><div class="dash-stat-label">Трофеев</div></div>
        <div class="dash-stat"><div class="dash-stat-num" style="color:#10b981">4</div><div class="dash-stat-label">Курсов</div></div>
        <div class="dash-stat"><div class="dash-stat-num" style="color:#8b5cf6">38</div><div class="dash-stat-label">Уроков</div></div>
        <div class="dash-stat"><div class="dash-stat-num" style="color:#f59e0b">7</div><div class="dash-stat-label">Дней подряд</div></div>
      </div>
      <div class="dash-section-title">Мои курсы</div>
      <div class="progress-list">
        <div class="progress-item"><div class="pi-top"><span>🐍 Python</span><span style="color:var(--accent2)">65%</span></div><div class="pi-bar"><div class="pi-fill" style="width:65%"></div></div></div>
        <div class="progress-item"><div class="pi-top"><span>🌐 HTML/CSS</span><span style="color:var(--green)">90%</span></div><div class="pi-bar"><div class="pi-fill" style="width:90%;background:linear-gradient(90deg,var(--green),#059669)"></div></div></div>
        <div class="progress-item"><div class="pi-top"><span>⚡ JavaScript</span><span style="color:var(--orange)">30%</span></div><div class="pi-bar"><div class="pi-fill" style="width:30%;background:linear-gradient(90deg,var(--orange),#d97706)"></div></div></div>
      </div>`;
  } else if (tab === 'courses') {
    c.innerHTML = `
      <div class="dash-greeting">Мои курсы</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px">
        ${[['🐍','Python',65,12],['🌐','HTML',90,18],['🎨','CSS',75,14],['⚡','JavaScript',30,6],['⚛️','React',15,3],['🖥️','C++',5,1]].map(([ic,nm,pct,ls]) => `
        <div class="course-card" style="cursor:pointer" onclick="openTeacherChat('Ada');closeModal('dashboardModal')">
          <div style="font-size:2rem;margin-bottom:10px">${ic}</div>
          <h3>${nm}</h3>
          <div class="pi-bar" style="margin:10px 0"><div class="pi-fill" style="width:${pct}%"></div></div>
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text3)"><span>${pct}%</span><span>Урок ${ls}</span></div>
        </div>`).join('')}
      </div>`;
  } else if (tab === 'editor') {
    c.innerHTML = `
      <div class="code-editor-wrapper">
        <div class="dash-greeting">Редактор кода</div>
        <div class="editor-toolbar">
          <select class="editor-lang-select" id="editorLang" onchange="updateTemplate()">
            <option value="python">🐍 Python</option>
            <option value="javascript">⚡ JavaScript</option>
            <option value="html">🌐 HTML</option>
            <option value="cpp">🖥️ C++</option>
          </select>
          <button class="btn-run" onclick="runCode()"><i class="fas fa-play"></i> Запустить</button>
          <button class="btn-run" style="background:linear-gradient(135deg,var(--purple),#7c3aed)" onclick="explainCode()"><i class="fas fa-robot"></i> AI объяснит</button>
          <button class="btn-run" style="background:linear-gradient(135deg,var(--orange),#d97706)" onclick="document.getElementById('codeEditor').value='';document.getElementById('codeOutput').textContent=''"><i class="fas fa-trash"></i> Очистить</button>
        </div>
        <div class="editor-area">
          <div class="code-input-area">
            <div class="code-header"><span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span><span class="code-title" id="editorTitle">main.py</span></div>
            <textarea id="codeEditor" spellcheck="false">print("Привет, мир!")
name = "CodeAI"
print(f"Добро пожаловать в {name}!")</textarea>
          </div>
          <div class="output-area">
            <div class="output-header"><i class="fas fa-terminal" style="color:var(--green)"></i> Вывод</div>
            <div id="codeOutput">Нажми "Запустить"...</div>
          </div>
        </div>
      </div>`;
  } else if (tab === 'groups') {
    c.innerHTML = `
      <div class="groups-section">
        <div class="groups-header">
          <div class="dash-greeting" style="margin:0">Группы</div>
          <button class="btn-add-group" onclick="createGroup()" title="Создать группу">+</button>
        </div>
        <div class="groups-grid">
          ${state.groups.map(g => `
          <div class="group-card">
            <div class="group-icon">${g.icon}</div>
            <h4>${g.name}</h4>
            <p><i class="fas fa-users" style="margin-right:4px"></i>${g.members} участников</p>
            <button class="btn-join" onclick="showDashTab('chat')">Войти в чат</button>
          </div>`).join('')}
        </div>
      </div>`;
  } else if (tab === 'chat') {
    c.innerHTML = `
      <div style="display:flex;flex-direction:column;height:100%;gap:0">
        <div class="dash-greeting">Групповой чат — Python стартеры 🐍</div>
        <div id="gcMsgs" style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:10px;max-height:380px;padding:4px">
          ${[['Алишер М.','Всем привет! Кто понял урок про функции?','10:21',false],['Зарина К.','Да, Ada объяснила очень хорошо 🤖','10:22',false],['Бобур Т.','Попросил Ada объяснить снова — теперь ок!','10:23',false]].map(([u,m,t,s]) => `
          <div class="msg ${s?'user':'ai'}">
            ${!s?`<div style="font-size:0.72rem;color:var(--accent2);font-weight:600;margin-bottom:3px">${u}</div>`:''}
            <div class="msg-bubble">${m}</div>
            <div class="msg-meta">${t}</div>
          </div>`).join('')}
        </div>
        <div class="chat-input-row" style="border-top:1px solid var(--border);padding-top:12px;margin-top:12px">
          <input type="text" id="gcInput" placeholder="Написать в группу..." style="flex:1;padding:10px 13px;border-radius:10px;background:var(--surface);border:1px solid var(--border);color:var(--text);font-family:var(--font);font-size:0.88rem" onkeydown="if(event.key==='Enter')sendGC()">
          <button class="btn-send" onclick="sendGC()"><i class="fas fa-paper-plane"></i></button>
        </div>
      </div>`;
  } else if (tab === 'awards') {
    const awards = [
      {e:'🏆',n:'Первый трофей',d:'Завершил первый урок',earned:true},
      {e:'🔥',n:'Streak 7 дней',d:'Учился 7 дней подряд',earned:true},
      {e:'⭐',n:'10 уроков',d:'Прошёл 10 уроков',earned:true},
      {e:'🚀',n:'Python джуниор',d:'50% курса Python',earned:true},
      {e:'💎',n:'Эксперт',d:'100 трофеев',earned:false},
      {e:'👑',n:'ЛЕГЕНДА',d:'Лучший ученик',earned:false},
      {e:'🎯',n:'Без ошибок',d:'5 уроков без ошибок',earned:false},
      {e:'🤝',n:'Командный',d:'Помог 3 ученикам',earned:false},
    ];
    c.innerHTML = `
      <div class="dash-greeting">Мои награды 🏆</div>
      <p style="color:var(--text3);margin-bottom:22px">Трофеев: <strong style="color:var(--accent2)">${state.trophies}</strong></p>
      <div class="awards-grid">
        ${awards.map(a => `
        <div class="award-card ${a.earned?'earned':''}">
          <div class="award-emoji">${a.e}</div>
          <h4>${a.n}</h4>
          <p>${a.d}</p>
          <p style="font-size:0.72rem;margin-top:6px;font-weight:700;color:${a.earned?'var(--green)':'var(--text3)'}">${a.earned?'✅ Получено':'🔒 Заблокировано'}</p>
        </div>`).join('')}
      </div>`;
  }
}

function sendGC() {
  const input = document.getElementById('gcInput');
  const msg = input.value.trim();
  if (!msg) return;
  const c = document.getElementById('gcMsgs');
  const el = document.createElement('div');
  el.className = 'msg user';
  el.innerHTML = `<div class="msg-bubble">${msg}</div><div class="msg-meta">Только что</div>`;
  c.appendChild(el); c.scrollTop = c.scrollHeight; input.value = '';
}

function createGroup() {
  const name = prompt('Название новой группы:');
  if (name) {
    const icons = ['🌟','🔥','⚡','🎯','💡','🚀'];
    state.groups.push({ id: Date.now(), name, icon: icons[Math.floor(Math.random()*icons.length)], members: 1 });
    showDashTab('groups');
    showToast(`Группа "${name}" создана! ✅`, 'success');
  }
}

function updateTemplate() {
  const lang = document.getElementById('editorLang').value;
  const t = { python:{f:'main.py',c:'print("Привет, мир!")\nname = "CodeAI"\nprint(f"Добро пожаловать в {name}!")'}, javascript:{f:'main.js',c:'const name = "CodeAI";\nconsole.log(`Привет от ${name}!`);\n\nfunction sum(a,b){ return a+b; }\nconsole.log(sum(5,3));'}, html:{f:'index.html',c:'<!DOCTYPE html>\n<html>\n<head><title>Мой сайт</title></head>\n<body>\n  <h1>Привет, мир!</h1>\n  <p>Создан в CodeAI 🚀</p>\n</body>\n</html>'}, cpp:{f:'main.cpp',c:'#include <iostream>\nusing namespace std;\n\nint main(){\n  cout << "Привет, мир!" << endl;\n  return 0;\n}'} };
  document.getElementById('codeEditor').value = t[lang].c;
  document.getElementById('editorTitle').textContent = t[lang].f;
}

function runCode() {
  const code = document.getElementById('codeEditor').value;
  const lang = document.getElementById('editorLang').value;
  const out = document.getElementById('codeOutput');
  out.textContent = ''; out.style.color = '#10b981';
  if (lang === 'python') {
    const lines = code.split('\n'); const results = []; const vars = {};
    for (const line of lines) {
      const t = line.trim();
      if (t.startsWith('print(')) {
        let content = t.slice(6,-1);
        content = content.replace(/f"([^"]*)"/, (_,tmpl) => tmpl.replace(/\{(\w+)\}/g, (__,v) => vars[v]||v));
        content = content.replace(/^["'](.*?)["']$/, '$1');
        results.push(content);
      } else if (t.includes('=') && !t.startsWith('if') && !t.startsWith('while') && !t.startsWith('for')) {
        const [n,v] = t.split('=').map(s=>s.trim());
        vars[n] = v.replace(/["']/g,'');
      }
    }
    out.textContent = results.length ? results.join('\n') : '(нет вывода)';
  } else if (lang === 'javascript') {
    const logs = [];
    try { new Function('console', code)({ log: (...a) => logs.push(a.map(String).join(' ')) }); out.textContent = logs.join('\n') || '(нет вывода)'; }
    catch(e) { out.style.color='#ef4444'; out.textContent='❌ Ошибка: '+e.message; }
  } else if (lang === 'html') {
    out.innerHTML = ''; const iframe = document.createElement('iframe');
    iframe.style.cssText = 'width:100%;height:200px;border:none;border-radius:8px;background:#fff';
    out.appendChild(iframe); iframe.srcdoc = code;
  } else { out.textContent = '> Компиляция...\n> Запуск...\nПривет, мир!'; }
  state.trophies++;
  showToast('Код выполнен! 🏆 +1 трофей', 'success');
}

function explainCode() {
  const code = document.getElementById('codeEditor').value;
  closeModal('dashboardModal');
  openTeacherChat('Ada');
  setTimeout(() => addAiMsg(`Разберём твой код:\n\`\`\`\n${code.substring(0,80)}\n\`\`\`\nЭтот код выводит текст. \`print()\` — функция вывода. \`name\` — переменная строка. Отличное начало! 🚀`), 800);
}

function logout() { state.user = null; closeModal('dashboardModal'); showToast('Вы вышли', 'success'); }

let currentTeacher = 'Ada';
let voiceOn = true;
const synth = window.speechSynthesis;

function openTeacherChat(name) {
  currentTeacher = name;
  document.getElementById('chatTeacherName').textContent = name;
  document.getElementById('chatMessages').innerHTML = '';
  openModal('teacherChatModal');
  const greets = {
    Ada: 'Привет! Я Ada — специалист по Python и AI. С чего начнём сегодня? 🤖',
    Max: 'Йоу! Я Max — JavaScript и React мои стихии. Что изучаем? 💻',
    Sara: 'Привет! Я Sara — покажу красоту HTML и CSS! 🎨',
    Alex: 'Добро пожаловать! Я Alex — C++ и алгоритмы. Готов к серьёзной работе? ⚙️',
  };
  setTimeout(() => addAiMsg(greets[name] || 'Привет! Чем могу помочь?'), 500);
}

function addAiMsg(text) {
  const c = document.getElementById('chatMessages');
  const el = document.createElement('div'); el.className = 'msg ai';
  let html = text.replace(/```([\s\S]*?)```/g, '<div class="chat-code-block">$1</div>');
  el.innerHTML = `<div class="msg-bubble">${html}</div><div class="msg-meta">${currentTeacher} • Сейчас</div>`;
  c.appendChild(el); c.scrollTop = c.scrollHeight;
  if (voiceOn) speakText(text.replace(/```[\s\S]*?```/g,'смотри код'));
}

function addUserMsg(text) {
  const c = document.getElementById('chatMessages');
  const el = document.createElement('div'); el.className = 'msg user';
  el.innerHTML = `<div class="msg-bubble">${text}</div><div class="msg-meta">Ты • Сейчас</div>`;
  c.appendChild(el); c.scrollTop = c.scrollHeight;
}

function showTyping() {
  const c = document.getElementById('chatMessages');
  const el = document.createElement('div'); el.className = 'msg ai'; el.id = 'typingInd';
  el.innerHTML = '<div class="msg-bubble"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>';
  c.appendChild(el); c.scrollTop = c.scrollHeight;
}

const aiDB = {
  Ada: { привет:'Привет! Рад тебя видеть! Начнём Python?', python:'Python — отличный выбор! Начнём с переменных и циклов.', переменн:'Переменная — контейнер данных:\n```\nname = "Алишер"\nage = 16\nprint(name, age)\n```', функц:'Функция — блок кода:\n```\ndef greet(name):\n    return f"Привет, {name}!"\nprint(greet("Алишер"))\n```', цикл:'Цикл:\n```\nfor i in range(5):\n    print(f"Шаг {i+1}")\n```', 'объясни снова':'Конечно! Повторю. В Python отступы обязательны — 4 пробела для каждого блока. Это основное правило!', 'покажи пример':'Вот пример:\n```\ndef calc(a, b):\n    return a + b\nprint(calc(10, 5))\n```', 'объясни проще':'Проще говоря: переменная — это коробка с именем. Ты кладёшь туда данные и берёшь когда нужно.' },
  Max: { привет:'Хэй! Готов стать JS ниндзя? 🥷', javascript:'JS — язык веба! Сначала: let, const, var.', переменн:'В JS:\n```\nconst name = "Max";\nlet count = 0;\ncount++;\nconsole.log(name, count);\n```', функц:'Функции в JS:\n```\nconst add = (a,b) => a + b;\nconsole.log(add(2,3));\n```', 'объясни снова':'JS выполняется в браузере. Пишешь код → браузер читает → показывает результат. Просто!', 'объясни проще':'Просто: JS делает сайты живыми. Без JS — сайт как книга. С JS — как приложение.' },
  Sara: { привет:'Привет, будущий веб-дизайнер! 🌸', html:'HTML — скелет сайта:\n```\n<h1>Заголовок</h1>\n<p>Текст</p>\n<a href="#">Ссылка</a>\n```', css:'CSS украшает HTML:\n```\nh1 {\n  color: blue;\n  font-size: 32px;\n}\n```', 'объясни снова':'HTML — стены, CSS — дизайн, JS — электричество. Вот и весь сайт!', 'объясни проще':'HTML пишет что показать, CSS — как красиво показать.' },
  Alex: { привет:'Приветствую. Готов к C++?', 'c++':'C++ — мощный язык:\n```\n#include <iostream>\nusing namespace std;\nint main(){\n  cout << "Hello!" << endl;\n  return 0;\n}\n```', 'объясни снова':'В C++ каждая инструкция заканчивается ;. Компилятор строгий — одна ошибка и стоп.', 'объясни проще':'C++ = скорость + контроль. Сложно, но мощно.' },
};

async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addUserMsg(text); input.value = '';
  showTyping();
  await new Promise(r => setTimeout(r, 900 + Math.random()*700));
  document.getElementById('typingInd')?.remove();
  const db = aiDB[currentTeacher] || {};
  const lower = text.toLowerCase();
  let reply = 'Интересный вопрос! Попробуй запустить код в редакторе — лучший способ учиться! 💡';
  for (const [k,v] of Object.entries(db)) { if (lower.includes(k)) { reply = v; break; } }
  addAiMsg(reply);
}

function sendSuggestion(text) { document.getElementById('chatInput').value = text; sendMessage(); }

function toggleVoice() {
  voiceOn = !voiceOn;
  const btn = document.getElementById('voiceBtn');
  btn.classList.toggle('active', voiceOn);
  btn.innerHTML = voiceOn ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
  showToast(voiceOn ? 'Голос включён 🔊' : 'Голос выключен 🔇', 'success');
  if (!voiceOn && synth) synth.cancel();
}

function speakText(text) {
  if (!voiceOn || !synth) return;
  synth.cancel();
  const utt = new SpeechSynthesisUtterance(text.length > 150 ? text.slice(0,150)+'...' : text);
  utt.lang = 'ru-RU'; utt.rate = 0.95; utt.pitch = 1.1;
  const voices = synth.getVoices();
  const ru = voices.find(v => v.lang.includes('ru'));
  if (ru) utt.voice = ru;
  synth.speak(utt);
}

let micOn = false;
function toggleMicInput() {
  const btn = document.querySelector('.btn-mic');
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showToast('Голосовой ввод не поддерживается', 'error'); return; }
  if (micOn) { micOn = false; btn.classList.remove('active'); return; }
  micOn = true; btn.classList.add('active');
  const rec = new SR(); rec.lang = 'ru-RU';
  rec.onresult = e => { document.getElementById('chatInput').value = e.results[0][0].transcript; micOn = false; btn.classList.remove('active'); };
  rec.onerror = rec.onend = () => { micOn = false; btn.classList.remove('active'); };
  rec.start(); showToast('Говорите... 🎤', 'success');
}

function showAdminTab(tab) {
  document.querySelectorAll('#adminModal .dn-links a').forEach(a => a.classList.remove('active'));
  const tabs = ['overview','students','teachers','groups','payments'];
  const links = document.querySelectorAll('#adminModal .dn-links a');
  if (links[tabs.indexOf(tab)]) links[tabs.indexOf(tab)].classList.add('active');
  const c = document.getElementById('adminContent');

  if (tab === 'overview') {
    c.innerHTML = `
      <div class="dash-greeting">Панель администратора</div>
      <div class="admin-stats">
        <div class="admin-stat"><div class="admin-stat-num" style="color:var(--accent2)">${state.students.length}</div><div class="admin-stat-label">Учеников</div></div>
        <div class="admin-stat"><div class="admin-stat-num" style="color:var(--green)">${state.aiTeachers.length}</div><div class="admin-stat-label">AI-учителей</div></div>
        <div class="admin-stat"><div class="admin-stat-num" style="color:var(--gold)">${state.groups.length}</div><div class="admin-stat-label">Групп</div></div>
        <div class="admin-stat"><div class="admin-stat-num" style="color:var(--purple)">300 000</div><div class="admin-stat-label">Доход (сум)</div></div>
      </div>
      <div class="admin-table">
        <table><thead><tr><th>Ученик</th><th>Трофеи</th><th>Статус</th></tr></thead>
        <tbody>${state.students.slice(0,5).map(s=>`<tr><td>${s.name}</td><td>🏆 ${s.trophies}</td><td><span class="status-badge ${s.status}">${s.status==='active'?'Активен':'Ожидание'}</span></td></tr>`).join('')}</tbody></table>
      </div>`;
  } else if (tab === 'students') {
    c.innerHTML = `
      <div class="dash-greeting">Ученики (${state.students.length})</div>
      <div class="admin-table"><table>
        <thead><tr><th>Имя</th><th>Email</th><th>Трофеи</th><th>Дата</th><th>Статус</th></tr></thead>
        <tbody>${state.students.map(s=>`<tr><td>${s.name}</td><td>${s.email}</td><td>🏆 ${s.trophies}</td><td>${s.joined}</td><td><span class="status-badge ${s.status}">${s.status==='active'?'Активен':'Ожидание'}</span></td></tr>`).join('')}</tbody>
      </table></div>`;
  } else if (tab === 'teachers') {
    c.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
        <div class="dash-greeting" style="margin:0">AI-учителя</div>
        <button class="btn-ai-create" onclick="toggleCreateForm()"><i class="fas fa-plus"></i> Создать AI-учителя</button>
      </div>
      <div class="create-teacher-form" id="ctForm">
        <div style="font-weight:700;margin-bottom:14px">Новый AI-учитель</div>
        <div class="form-row">
          <div class="form-group"><label>Имя</label><input id="ntName" placeholder="Nova"></div>
          <div class="form-group"><label>Специализация</label><input id="ntSpec" placeholder="TypeScript & Next.js"></div>
        </div>
        <div class="form-group"><label>Темы</label><input id="ntTopics" placeholder="TS, Next.js, Vercel"></div>
        <button class="btn-create-teacher" onclick="createTeacher()"><i class="fas fa-robot"></i> Создать</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px">
        ${state.aiTeachers.map(t=>`
        <div class="teacher-card" style="padding:20px;text-align:center">
          <div style="width:52px;height:52px;border-radius:50%;background:linear-gradient(135deg,${t.color},${t.color}99);display:flex;align-items:center;justify-content:center;font-size:1.5rem;margin:0 auto 10px">🤖</div>
          <h3 style="font-size:1rem">${t.name}</h3>
          <p style="font-size:0.8rem;color:var(--accent2)">${t.spec}</p>
          <p style="font-size:0.75rem;color:var(--text3);margin-top:4px">${t.lessons} уроков</p>
        </div>`).join('')}
      </div>`;
  } else if (tab === 'groups') {
    c.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
        <div class="dash-greeting" style="margin:0">Группы</div>
        <button class="btn-add-group" onclick="adminAddGroup()">+</button>
      </div>
      <div class="groups-grid">
        ${state.groups.map(g=>`
        <div class="group-card"><div class="group-icon">${g.icon}</div><h4>${g.name}</h4><p>${g.members} участников</p>
        <button class="btn-join" style="color:var(--red);border-color:var(--red)" onclick="state.groups=state.groups.filter(x=>x.id!==${g.id});showAdminTab('groups');showToast('Группа удалена','success')">Удалить</button></div>`).join('')}
      </div>`;
  } else if (tab === 'payments') {
    c.innerHTML = `
      <div class="dash-greeting">Оплаты</div>
      <div class="admin-table"><table>
        <thead><tr><th>Имя</th><th>Сумма</th><th>Дата</th><th>Статус</th><th>Действие</th></tr></thead>
        <tbody>${state.payments.map((p,i)=>`
        <tr><td>${p.name}</td><td>${p.amount} сум</td><td>${p.date}</td>
        <td><span class="status-badge ${p.status}">${p.status==='paid'?'Оплачено':'Ожидание'}</span></td>
        <td>${p.status==='pending'?`<button style="padding:4px 10px;border-radius:6px;border:none;background:var(--green);color:#fff;font-size:0.78rem;cursor:pointer" onclick="approvePayment(${i})">Подтвердить</button>`:'✅'}</td></tr>`).join('')}
        </tbody>
      </table></div>`;
  }
}

function toggleCreateForm() { document.getElementById('ctForm')?.classList.toggle('visible'); }
function createTeacher() {
  const name = document.getElementById('ntName').value;
  const spec = document.getElementById('ntSpec').value;
  if (!name||!spec) { showToast('Заполните поля','error'); return; }
  const colors = ['#8b5cf6','#3b82f6','#06b6d4','#10b981','#f59e0b'];
  state.aiTeachers.push({ name, spec, color: colors[Math.floor(Math.random()*colors.length)], lessons:0 });
  showToast(`AI-учитель "${name}" создан! 🤖`,'success');
  showAdminTab('teachers');
}
function adminAddGroup() {
  const name = prompt('Название группы:');
  if (name) { state.groups.push({id:Date.now(),name,icon:'🌟',members:0}); showAdminTab('groups'); showToast(`Группа "${name}" создана!`,'success'); }
}
function approvePayment(i) { state.payments[i].status='paid'; showAdminTab('payments'); showToast('Оплата подтверждена! ✅','success'); }

function showToast(msg, type='success') {
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3500);
}

window.addEventListener('load', () => { if (synth) synth.getVoices(); });