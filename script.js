/* ============================================
   Клан DART — Чилзона
   Ігровий лаунчер: теми, мова, час, календар,
   модальні розділи, учасники, правила
   ============================================ */

/* ---------- Переклади ---------- */
const i18n = {
    uk: {
        'header.title': 'Клан DART',
        'header.subtitle': 'Вітаємо у клані Dart',
        'launcher.theme': 'Тема: ЖОВТА',
        'launcher.settings': '⚙️ Налаштування',
        'card.players': 'ігроки',
        'card.rules': 'правила',
        'card.chill': 'chill зона',
        'card.clanrules': 'правила клана',
        'modal.players': 'Ігроки клану',
        'modal.rules': 'Правила сервера Чилзона',
        'modal.chill': 'Chill зона — про сервер',
        'modal.clanrules': 'Правила клану Dart',
        'col.nick': 'Нік', 'col.role': 'Роль', 'col.status': 'Статус', 'col.notes': 'Нотатки', 'col.action': 'Дії',
        'btn.add': 'Додати рядок', 'btn.export': 'Експорт JSON', 'btn.import': 'Імпорт JSON',
        'note.backend': 'Примітка: для миттєвої синхронізації правок у всіх учасників потрібен підключений бекенд або база даних.',
        'note.report': 'Помітили порушення правил? Надішліть /report у грі або створіть тікет.',
        'link.terms': 'Правила та умови (офіційно)',
        'tab.game': 'Правила гри на сервері',
        'tab.global': 'Глобальні правила',
        'chill.desc': 'Ламповий український Minecraft-сервер з дружвою спільноти, власним голосовим чатом та багатьма режимами гри.',
        'chill.f1': 'Суперсили та данжі', 'chill.f1d': 'Унікальні здібності і подземелля.',
        'chill.f2': 'Анархія та PvP', 'chill.f2d': 'Режими без правил та арени для битви.',
        'chill.f3': 'Голосовий чат', 'chill.f3d': 'Спілкуйтеся з тимнадомами без сторонніх програм.',
        'chill.f4': 'Івенти', 'chill.f4d': 'Регулярні змагання та розіграші.',
        'chill.links': 'Корисні посилання',
        'link.site': 'Сайт сервера', 'link.discord': 'Discord', 'link.telegram': 'Telegram', 'link.shop': 'Магазин',
        'settings.title': 'Налаштування', 'settings.close': 'Закрити', 'settings.theme': 'Тема оформлення',
        'preset.yellow': 'Жовта', 'preset.basalt': 'Темна-базальтова', 'preset.purple': 'Фіолетово-чорна', 'preset.orange': 'Оранжево-базальтова',
        'settings.accent': 'Основний колір акценту', 'settings.bg': 'Контрастний фон', 'settings.bgImage': 'Фон сторінки',
        'bg.sakura': 'Сакура (Minecraft)', 'bg.sunset': 'Теплий закат', 'settings.lang': 'Мова інтерфейсу',
        'status.settings': 'Налаштування', 'status.langUA': 'Мова: UA', 'status.help': 'Допомога',
        'status.online': 'Онлайн: —', 'status.server': 'Сервер: —', 'status.version': 'Версія: —'
    },
    en: {
        'header.title': 'Clan DART',
        'header.subtitle': 'Welcome to Dart clan',
        'launcher.theme': 'Theme: YELLOW',
        'launcher.settings': '⚙️ Settings',
        'card.players': 'players',
        'card.rules': 'rules',
        'card.chill': 'chill zone',
        'card.clanrules': 'clan rules',
        'modal.players': 'Clan Members',
        'modal.rules': 'Chillzone Server Rules',
        'modal.chill': 'Chill Zone — About Server',
        'modal.clanrules': 'Dart Clan Rules',
        'col.nick': 'Nick', 'col.role': 'Role', 'col.status': 'Status', 'col.notes': 'Notes', 'col.action': 'Action',
        'btn.add': 'Add row', 'btn.export': 'Export JSON', 'btn.import': 'Import JSON',
        'note.backend': 'Note: instant sync of edits among all members requires a connected backend or database.',
        'note.report': 'Noticed a rule violation? Send /report in-game or create a ticket.',
        'link.terms': 'Rules and terms (official)',
        'tab.game': 'Game rules on the server',
        'tab.global': 'Global rules',
        'chill.desc': 'A cozy Ukrainian Minecraft server with a friendly community, built-in voice chat, and many game modes.',
        'chill.f1': 'Superpowers & Dungeons', 'chill.f1d': 'Unique abilities and dungeons for shared play.',
        'chill.f2': 'Anarchy & PvP', 'chill.f2d': 'Rule-free modes and arenas for real battle.',
        'chill.f3': 'Voice chat', 'chill.f3d': 'Talk with teammates without third-party programs.',
        'chill.f4': 'Events', 'chill.f4d': 'Regular competitions and giveaways for the clan.',
        'chill.links': 'Useful links',
        'link.site': 'Server website', 'link.discord': 'Discord', 'link.telegram': 'Telegram', 'link.shop': 'Shop',
        'settings.title': 'Settings', 'settings.close': 'Close', 'settings.theme': 'Theme appearance',
        'preset.yellow': 'Yellow', 'preset.basalt': 'Dark-basalt', 'preset.purple': 'Purple-black', 'preset.orange': 'Orange-basalt',
        'settings.accent': 'Main accent color', 'settings.bg': 'Contrast background', 'settings.bgImage': 'Page background',
        'bg.sakura': 'Sakura (Minecraft)', 'bg.sunset': 'Warm sunset', 'settings.lang': 'Interface language',
        'status.settings': 'Settings', 'status.langUA': 'Lang: EN', 'status.help': 'Help',
        'status.online': 'Online: —', 'status.server': 'Server: —', 'status.version': 'Version: —'
    }
};

let currentLang = localStorage.getItem('dart-lang') || 'uk';
let currentTheme = localStorage.getItem('dart-theme') || 'yellow';

document.documentElement.lang = currentLang;
document.documentElement.setAttribute('data-lang', currentLang);
document.documentElement.setAttribute('data-theme', currentTheme);

/* ---------- Мова ---------- */
function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    localStorage.setItem('dart-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang] && i18n[lang][key]) el.textContent = i18n[lang][key];
    });
    document.querySelectorAll('.lang-btn, .lang-switch').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
}
document.querySelectorAll('.lang-btn, .lang-switch').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
});
applyLanguage(currentLang);

/* ---------- Теми ---------- */
const presets = {
    yellow: { p: '#ffd700', pd: '#3d2b00', name: 'yellow' },
    basalt: { p: '#2f2f2f', pd: '#1a1a1a', name: 'basalt' },
    purple: { p: '#8b5cf6', pd: '#5b21b6', name: 'purple' },
    orange: { p: '#ff7a00', pd: '#c25a00', name: 'orange' }
};

function applyPreset(name) {
    const pr = presets[name];
    if (!pr) return;
    document.documentElement.setAttribute('data-theme', name);
    document.getElementById('colorAccent').value = pr.p;
    document.getElementById('colorBg').value = pr.pd === '#3d2b00' ? '#0f0f0f' : (pr.pd === '#1a1a1a' ? '#0a0a0a' : '#121212');
    document.getElementById('colorText').value = '#ffffff';
    updateCSSVars();
    localStorage.setItem('dart-theme', name);
    currentTheme = name;
    document.querySelectorAll('.preset').forEach(b => b.classList.toggle('active', b.getAttribute('data-preset') === name));
    document.getElementById('themeChip').textContent = i18n[currentLang]['launcher.theme'].replace('ЖОВТА', name === 'yellow' ? 'ЖОВТА' : name === 'basalt' ? 'ТЕМНА-БАЗАЛЬТОВА' : name === 'purple' ? 'ФІОЛЕТОВО-ЧОРНА' : 'ОРАНЖЕВО-БАЗАЛЬТОВА');
}

function updateCSSVars() {
    const accent = document.getElementById('colorAccent').value;
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--accent-dark', shadeColor(accent, -25));
    document.documentElement.style.setProperty('--border', hexWithAlpha(accent, 0.35));
}

function shadeColor(hex, percent) {
    const num = parseInt(hex.replace('#',''),16);
    let r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
    r = clamp(Math.round(r * (100 + percent) / 100),0,255);
    g = clamp(Math.round(g * (100 + percent) / 100),0,255);
    b = clamp(Math.round(b * (100 + percent) / 100),0,255);
    return `#${((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}`;
}
function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
function hexWithAlpha(hex, a){
    const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
    return `rgba(${r},${g},${b},${a})`;
}

document.querySelectorAll('.preset').forEach(btn => {
    btn.addEventListener('click', () => applyPreset(btn.getAttribute('data-preset')));
});
document.getElementById('colorAccent').addEventListener('input', updateCSSVars);

// Фон
document.querySelectorAll('.bg-opt').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.bg-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const layer = document.getElementById('bgLayer');
        layer.className = 'bg ' + btn.getAttribute('data-bg');
        localStorage.setItem('dart-bg', btn.getAttribute('data-bg'));
    });
});
const savedBg = localStorage.getItem('dart-bg');
if (savedBg) {
    const opt = document.querySelector(`.bg-opt[data-bg="${savedBg}"]`);
    if (opt) opt.click();
}

// Відновлення теми
const savedTheme = localStorage.getItem('dart-theme');
if (savedTheme && presets[savedTheme]) applyPreset(savedTheme);
else updateCSSVars();

// ---------- Панель налаштувань ----------
const settingsPanel = document.getElementById('settingsPanel');
document.getElementById('openSettings').addEventListener('click', () => settingsPanel.classList.add('open'));
document.getElementById('closeSettings').addEventListener('click', () => settingsPanel.classList.remove('open'));
document.getElementById('footerSettings').addEventListener('click', () => settingsPanel.classList.add('open'));
settingsPanel.addEventListener('click', e => { if (e.target === settingsPanel) settingsPanel.classList.remove('open'); });

// ---------- Годинник ----------
function updateClock() {
    const now = new Date();
    const opts = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
    document.getElementById('clockDate').textContent = now.toLocaleDateString(currentLang === 'uk' ? 'uk-UA' : 'en-US', opts) + '  ' + now.toLocaleTimeString([], { hour12: false });
}
setInterval(updateClock, 1000);
updateClock();

// ---------- Календар ----------
let calDate = new Date();
const monthsUK = ['Січ','Лют','Бер','Квт','Трав','Черв','Лип','Серп','Верс','Жов','Лис','Гру'];
const monthsEN = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const daysUK = ['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];
const daysEN = ['Su','Mo','Tu','We','Th','Fr','Sa'];

function renderCalendar() {
    const year = calDate.getFullYear(), month = calDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const isUk = currentLang === 'uk';
    document.getElementById('calMonth').textContent = (isUk ? monthsUK : monthsEN)[month] + ' ' + year;
    const cal = document.getElementById('calendar'); cal.innerHTML = '';
    (isUk ? daysUK : daysEN).forEach(d => { const div = document.createElement('div'); div.className = 'day header'; div.textContent = d; cal.appendChild(div); });
    const startOffset = (firstDay + 6) % 7;
    for (let i = 0; i < startOffset; i++) { const div = document.createElement('div'); div.className = 'day empty'; cal.appendChild(div); }
    const today = new Date();
    for (let d = 1; d <= daysInMonth; d++) {
        const div = document.createElement('div'); div.className = 'day'; div.textContent = d;
        if (d === today.getDate() && month === today.getMonth() && year === today.getFullYear()) div.classList.add('today');
        cal.appendChild(div);
    }
}
document.getElementById('calPrev').addEventListener('click', () => { calDate = new Date(calDate.getFullYear(), calDate.getMonth() - 1, 1); renderCalendar(); });
document.getElementById('calNext').addEventListener('click', () => { calDate = new Date(calDate.getFullYear(), calDate.getMonth() + 1, 1); renderCalendar(); });
renderCalendar();

// ---------- Учасники ----------
const defaultMembers = [
    { nick: 'zxckot285', role: 'Владелец', status: 'Активен', notes: '' },
    { nick: 'loxrose', role: 'Зам владельца', status: 'Активен', notes: '' },
    { nick: '.Shmidt2065', role: 'Инвайтер', status: 'Активен', notes: '' },
    { nick: 'Marloww4591', role: 'Игрок', status: 'Активен', notes: '' }
];
let members = JSON.parse(localStorage.getItem('dart-members')) || defaultMembers.map(m => ({...m}));
const tbody = document.getElementById('membersBody');

function renderMembers() {
    tbody.innerHTML = '';
    members.forEach((m, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="text" value="${escapeHtml(m.nick)}" class="cell-input" data-field="nick" data-idx="${idx}"></td>
            <td><input type="text" value="${escapeHtml(m.role)}" class="cell-input" data-field="role" data-idx="${idx}"></td>
            <td><input type="text" value="${escapeHtml(m.status)}" class="cell-input" data-field="status" data-idx="${idx}"></td>
            <td><input type="text" value="${escapeHtml(m.notes)}" class="cell-input" data-field="notes" data-idx="${idx}"></td>
            <td><button class="btn btn-sm" data-idx="${idx}" data-action="del" style="background:transparent;border:1px solid var(--border);color:var(--text-muted);padding:4px 8px;">Видалити</button></td>
        `;
        tbody.appendChild(tr);
    });
    tbody.querySelectorAll('.cell-input').forEach(inp => {
        inp.addEventListener('input', e => {
            const idx = +e.target.dataset.idx, field = e.target.dataset.field;
            members[idx][field] = e.target.value;
            localStorage.setItem('dart-members', JSON.stringify(members));
        });
    });
    tbody.querySelectorAll('[data-action="del"]').forEach(btn => {
        btn.addEventListener('click', e => {
            const idx = +e.target.dataset.idx;
            members.splice(idx, 1);
            localStorage.setItem('dart-members', JSON.stringify(members));
            renderMembers();
        });
    });
}
document.getElementById('btnAddRow').addEventListener('click', () => {
    members.push({ nick: 'Новий гравець', role: 'Гравець', status: 'Активен', notes: '' });
    localStorage.setItem('dart-members', JSON.stringify(members));
    renderMembers();
});
document.getElementById('btnExport').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(members, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'dart-clan-members.json'; a.click(); URL.revokeObjectURL(url);
});
document.getElementById('btnImport').addEventListener('click', () => document.getElementById('fileImport').click());
document.getElementById('fileImport').addEventListener('change', e => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
        try {
            const parsed = JSON.parse(ev.target.result);
            if (Array.isArray(parsed)) { members = parsed; localStorage.setItem('dart-members', JSON.stringify(members)); renderMembers(); alert('Імпорт успішний'); }
            else alert('Невірний формат JSON (потрібен масив)');
        } catch (err) { alert('Помилка JSON: ' + err.message); }
    };
    reader.readAsText(file);
});
function escapeHtml(text){const d=document.createElement('div');d.textContent=text;return d.innerHTML;}
renderMembers();

// ---------- Модальні вікна ----------
const modals = document.querySelectorAll('.modal');
const closes = document.querySelectorAll('.modal-close');
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// Картки навігації
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => openModal('modal' + card.dataset.target.charAt(0).toUpperCase() + card.dataset.target.slice(1)));
});
closes.forEach(btn => btn.addEventListener('click', () => {
    modals.forEach(m => m.classList.remove('open'));
}));
modals.forEach(m => m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); }));

// ---------- Правила сервера ----------
const rulesGame = [
    { t: '0. Основні положення', txt: 'Команда сервера може коригувати покарання в межах цих правил і застосовувати їх за аналогією; правила можуть змінюватися без попередження, актуальна версія — на офіційних ресурсах сервера. Незнання правил не звільняє від відповідальності; свідмі співучасники порушень караються так само, як і основні порушники.' },
    { t: '1.1 Образи', txt: 'Заборонені образливі висловлювання або поведінка щодо інших учасників. Покарання: мут 1–72 год залежно від тяжкості, при повторенні можливий довічний мут.' },
    { t: '1.2 Рашизм, нацизм, расизм або антисемітизм', txt: 'Поширення чи підтримка рашистських, нацистських, расистських або антисемітських ідеологій. Покарання: довічний бан.' },
    { t: '1.3 Російська символіка або виправдання дій РФ', txt: 'Будь-яке використання російської символіки чи спроби виправдати дії країни-агресора. Покарання: довічний бан.' },
    { t: '1.4 Булінг', txt: 'Систематичне приниження або цькування гравців. Покарання: бан 1 день; при повторенні — довічний.' },
    { t: '1.5 Жебрацтво', txt: 'Нав\'язливі, багаторазові прохання речей чи ресурсів. Покарання: мут від 1 год з підвищенням строку при повторенні.' },
    { t: '1.6 Неприпустимі скіни', txt: 'Скіни з провокативним, образливим або неприйнятним змістом. Покарання: бан 1–3 год з вимогою змінити скін. Якщо є нацистська символіка — правило 1.2.' },
    { t: '1.7 Масовий спам дізрепами', txt: 'Цілеспрямований масовий спам скаргами (disrep). Покарання: довічний бан після підтвердження.' },
    { t: '1.8 Неприпустимі нікнейми / кланові назви та теги', txt: 'За неприйнятний нікнейм — довічний бан. За неприйнятну назву або тег клану — спочатку видалення клану та варн; при повторенні — довічний бан.' },
    { t: '2.1 Перешкоджання геймплею інших гравців', txt: 'Дії, що навмисно заважають нормальній грі інших (блокування проходів, забудова, штовхання в прірву поза PVP тощо). Покарання: бан 1 день; при повторенні — довічний.' },
    { t: '2.2 Гріферство', txt: 'Навмисне знищення або крадіжка чужих блоків. Незначний обсяг — бан 2–3 дні, суттєвий — довічний бан. В обох випадках обов\'язковий відкат.' },
    { t: '2.3 Непристойні споруди або висловлювання', txt: 'За будівництво непристойного — відкат + бан 3 дні, за масове — довічний бан. За подібні висловлювання — мут 1 год із підвищенням строку при повторенні.' },
    { t: '2.4 Лаг-машини та подібне', txt: 'Навмисні конструкції або дії, що створюють лаги. Покарання: довічний бан.' },
    { t: '2.5 Глибокі ями або стовпи', txt: 'Без трапки/гріферства — бан 3 дні + відкат; при повторенні — довічний бан. Із трапкою — довічний бан + відкат.' },
    { t: '2.6 Обман гравців (окрім анархії)', txt: 'Будь-які шахрайські дії щодо інших користувачів, крім режимів анархії. Покарання: довічний бан.' },
    { t: '2.7 Торгівля за реальні гроші поза магазином', txt: 'Заборонено продавати або купувати статуси, речі, валюти та інші ігрові цінності за реальні гроші поза офіційним магазином сервера. Покарання: довічний бан усім учасникам угоди, можливе видалення отриманих предметів.' },
    { t: '2.8 Обман з донатом та платіжні маніпуляції', txt: 'Заборонені фейкові чеки/скріншоти оплати, вимагання донату та погрози чарджбеком. Покарання: бан 7 днів–довічний, можливе видалення бонусів.' },
    { t: '3.1 Чіти, експлоїти, автоклікери, стороннє ПЗ...', txt: 'Заборонені чіти, макроси, автоклікери, заборонена мінімапа на суперанархії та Terranova, експлоїти, свідоме використання багів і кастомні предмети на CREATIVE X, що дають перевагу. Покарання: автоклік — бан 3 дні, повторно довічний; решта — довічний бан, можливий відкат ресурсів.' },
    { t: '3.2 Аб\'юз рефералів', txt: 'Маніпулювання реферальною системою. Покарання: довічний бан.' },
    { t: '3.3 Мультиакаунтинг (понад 2 акаунти на одного гравця)', txt: 'Понад два акаунти на одного гравця або обхід бану через інші акаунти. Покарання: довічний бан усіх пов\'язаних акаунтів.' },
    { t: '3.4 Анти-АФК машини', txt: 'Механізми або конструкції для обходу системи AFK. Покарання: бан 3 дні + відкат REDCoin; повторне порушення — довічний бан.' },
    { t: '3.5 Накрутка рівня, статистики, KDR клану...', txt: 'Накрутка через AFK, автоклік, купівлю у гравців, додаткові акаунти тощо. Покарання: перший бан 3 дні, далі — довічний.' },
    { t: '3.6 Договірні матчі та нечесний геймплей у Duelix', txt: 'Будь-які договірні матчі або навмисно нечесний геймплей. Покарання: довічний бан усім учасникам.' }
];

const rulesGlobal = [
    { t: '1.10 Порушення правил Discord', txt: 'Дотримуйтесь правил спільноти Discord та TOS Discord.' },
    { t: '1.11 Реклама', txt: 'Реклама сторонніх ресурсів без дозволу команди сервера заборонена.' },
    { t: '1.12 Виправдання дій РФ', txt: 'Виправдання чи підтримка дій росії-агресора заборонені.' },
    { t: '1.13 Неприпустимі нікнейми', txt: 'Провокативні, образливі або неприйнятні нікнейми заборонені.' },
    { t: '1.14 Образи та провокації', txt: 'Заборонені образи, провокації та розпалювання конфліктів.' },
    { t: '1.15 Обман, скам та дезінформація', txt: 'Заборонені скам, навмисний обман і поширення фейкової інформації, у тому числі в особистих повідомленнях.' },
    { t: '1.16 Неповага до команди сервера', txt: 'Заборонена будь-яка неповага до команди сервера в будь-якій формі.' },
    { t: '1.17 Посилання в профілі', txt: 'Зовнішні посилання в профілі заборонені; за відмову прибрати посилання можливий бан.' },
    { t: '1.18 Прийняття правил', txt: 'Користуючись сервером, ви приймаєте ці правила та правила й умови: https://join.chillzone.space/terms' },
    { t: '1.19 Флуд, спам і КАПС', txt: 'Флуд, спам, дублювання повідомлень і надмірний КАПС заборонені.' },
    { t: '1.20 Беззмістовні згадки', txt: 'Заборонено безпідставно пінгувати користувачів або ролі.' },
    { t: '1.21 Перешкоджання спілкуванню', txt: 'Будь-які дії, що заважають нормальному спілкуванню в каналах, заборонені.' },
    { t: '1.22 Стороннє ПЗ у голосових каналах', txt: 'Сторонні програми у голосових каналах, що заважають спілкуванню (надто гучні ефекти, змінений до невпізнання голос), заборонені.' },
    { t: '1.23 Доксинг та персональні дані', txt: 'Доксинг і публічне розповсюдження чужої персональної інформації без згоди заборонені.' },
    { t: '1.24 Погрози та заклики до насильства', txt: 'Погрози, цькування та заклики до насильства щодо будь-кого заборонені.' },
    { t: '1.25 Публічний NSFW та 18+ контент', txt: 'Публічний NSFW/18+ контент (у каналах, ніках, аватарках, банерах, статусах) заборонений.' },
    { t: '1.26 Зловживання тікетами та скаргами', txt: 'Флуд, дублювання або тролінг через тікети чи скарги заборонені.' },
    { t: '1.27 Публічні «драми» навколо покарань', txt: 'Публічні «драми» та обговорення покарань у чатах заборонені; питання щодо покарань вирішуються через tíкети або особисті контакти з командою.' },
    { t: '1.28 Імперсонація адміністрації', txt: 'Будь-яка спроба видати себе за адміністрацію (нік, аватар, статус, опис) заборонена.' }
];

function renderRules() {
    const tg = document.getElementById('tabGame'), tl = document.getElementById('tabGlobal');
    tg.innerHTML = rulesGame.map(r => `<div class="rule-block"><h4>${escapeHtml(r.t)}</h4><p>${escapeHtml(r.txt)}</p></div>`).join('');
    tl.innerHTML = rulesGlobal.map(r => `<div class="rule-block"><h4>${escapeHtml(r.t)}</h4><p>${escapeHtml(r.txt)}</p></div>`).join('');
}
renderRules();

// Таби правил
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        document.getElementById('tab' + btn.dataset.tab.charAt(0).toUpperCase() + btn.dataset.tab.slice(1)).classList.add('active');
    });
});

// ---------- Правила клану ----------
const clanRules = [
    'Бути добрим та ввічливим, нікого не образжати.',
    'За питаннями звертайтеся до лідера або замів.',
    'Допомагайте новачкам у клані.',
    'Не провокуйте конфлікти.',
    'Поважайте рішення лідера та адміністрації сервера.',
    'Не зраджуйте союзників і не розголошуйте внутрішню інформацію.',
    'Підтримуйте порядок на території клану.',
    'Не використовуйте вплив клану для приниження інших гравців.',
    'Не починайте війни з іншими кланами без дозволу лідера.',
    'У разі конфлікту вирішуйте ситуацію мирним шляхом.',
    'Завжди підтримуйте одне одного.'
];
document.getElementById('clanRulesList').innerHTML = clanRules.map(r => `<li>${escapeHtml(r)}</li>`).join('');

// Підказка у консолі про логотип
console.log('%c Клан DART — Чилзона', 'color:#ffd700;font-size:18px;font-weight:bold;');
console.log('Щоб вставити логотип, замініть src у <img id="clanLogo"> у index.html на посилання своєї картинки.');