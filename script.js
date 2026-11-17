// Конфигурация Tailwind CSS
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                tg: {
                    blue: '#2AABEE',
                    darkBlue: '#229ED9',
                    bgDark: '#0e1621',
                    cardDark: '#17212b',
                    chatBgDark: '#0e1621',
                    msgInDark: '#182533',
                    msgOutDark: '#2b5278',
                    hoverDark: '#202b36',
                    textMuted: '#7f91a4'
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        }
    }
};

// Данные категорий ботов для симулятора
const botCategories = [
    {
        id: 'shop',
        name: '🛒 Покупки и закупки',
        botName: 'MarketExpress Bot',
        avatar: '🛒',
        initialMsg: 'Привет! Я помогу быстро купить продукты или электронику без перехода на внешние сайты. Что вас интересует?',
        buttons: [
            { label: '🍕 Заказать еду', action: 'food' },
            { label: '📱 Гаджеты', action: 'gadgets' },
            { label: '📦 Статус заказа #8492', action: 'status' }
        ],
        responses: {
            'food': {
                text: 'Вот популярные позиции поблизости:',
                cards: [
                    { title: 'Пипперони XL 40см', price: '790 ₽', desc: 'Острая пепперони, моцарелла, соус' },
                    { title: 'Сет "Суши Бум"', price: '1290 ₽', desc: '32 шт: Филадельфия, Калифорния, запеченные' }
                ],
                buttons: [
                    { label: '💳 Оплатить в 1 клик', action: 'pay' },
                    { label: '🔙 Назад', action: 'reset' }
                ]
            },
            'gadgets': {
                text: 'Каталог техники с быстрой доставкой:',
                cards: [
                    { title: 'Беспроводные наушники Pro', price: '11 990 ₽', desc: 'Активное шумоподавление, до 30 ч' }
                ],
                buttons: [
                    { label: '🛒 В корзину', action: 'pay' },
                    { label: '🔙 Назад', action: 'reset' }
                ]
            },
            'status': {
                text: '🚚 **Заказ #8492**\nСтатус: *Курьер в пути*\nОриентировочное время доставки: **18 минут**.',
                buttons: [
                    { label: '📞 Связаться с курьером', action: 'courier' },
                    { label: '🔙 Назад', action: 'reset' }
                ]
            },
            'pay': {
                text: '✅ **Оплата прошла успешно!**\nЧек отправлен вам на почту. Курьер уже формирует заказ.',
                buttons: [{ label: '🔄 Главное меню', action: 'reset' }]
            },
            'courier': {
                text: '📲 Звонок курьеру перенаправлен через защищенный номер...',
                buttons: [{ label: '🔄 Главное меню', action: 'reset' }]
            }
        }
    },
    {
        id: 'ai',
        name: '🤖 ИИ-Помощник',
        botName: 'NeuroAssistant AI',
        avatar: '🤖',
        initialMsg: 'Я подключен к языковой модели нового поколения. Выберите задачу или отправьте запрос:',
        buttons: [
            { label: '✍️ Написать пост', action: 'post' },
            { label: '🎨 Сгенерировать идею', action: 'idea' },
            { label: '📊 Суммаризация текста', action: 'summary' }
        ],
        responses: {
            'post': {
                text: '💡 **Готовый пост для соцсетей:**\n\n«5 причин, почему Telegram-боты заменяют мобильные приложения в 2026 году. Экономия памяти, скорость и всё в одном месте!»',
                buttons: [
                    { label: '🔄 Перегенерировать', action: 'post' },
                    { label: '🔙 Назад', action: 'reset' }
                ]
            },
            'idea': {
                text: '🧠 **Идея для стартапа:**\nБот-ассистент для контроля комнатных растений с напоминаниями на основе прогноза погоды и влажности в комнате.',
                buttons: [{ label: '🔙 Назад', action: 'reset' }]
            },
            'summary': {
                text: '📝 Отправьте мне статью или файл, и я выделю 3 главных тезиса за 2 секунды.',
                buttons: [{ label: '🔙 Назад', action: 'reset' }]
            }
        }
    },
    {
        id: 'finance',
        name: '🔔 Напоминания и Финансы',
        botName: 'FinanceTracker Bot',
        avatar: '📊',
        initialMsg: 'Баланс за Октябрь: **142 500 ₽**\nРасходы: **48 200 ₽**\nЧем могу помочь?',
        buttons: [
            { label: '➕ Добавить расход', action: 'add_expense' },
            { label: '📈 Аналитика расходов', action: 'chart' },
            { label: '⏰ Напоминания', action: 'remind' }
        ],
        responses: {
            'add_expense': {
                text: 'Введите сумму и категорию. Например: `450 Продукты`',
                buttons: [
                    { label: '☕ 250 ₽ Кофе', action: 'expense_done' },
                    { label: '🚕 600 ₽ Такси', action: 'expense_done' },
                    { label: '🔙 Назад', action: 'reset' }
                ]
            },
            'expense_done': {
                text: '✅ Расход записан! Категория обновлена.',
                buttons: [{ label: '📈 Посмотреть график', action: 'chart' }]
            },
            'chart': {
                text: '📊 **Статистика за месяц:**\n• 🍔 Еда и продукты: 45%\n• 🏠 ЖКХ и аренда: 30%\n• 🚗 Транспорт: 15%\n• 🎬 Развлечения: 10%',
                buttons: [{ label: '🔙 Назад', action: 'reset' }]
            },
            'remind': {
                text: '🔔 Активные напоминания:\n1. Заплатить за интернет — Завтра в 10:00\n2. Тренировка — Четверг 19:00',
                buttons: [{ label: '🔙 Назад', action: 'reset' }]
            }
        }
    },
    {
        id: 'time',
        name: '📅 Тайм-менеджмент',
        botName: 'FocusTime Bot',
        avatar: '📅',
        initialMsg: 'Добрый день! Ваши задачи на сегодня:',
        buttons: [
            { label: '📋 Мой список дел (3)', action: 'tasks' },
            { label: '⏱️ Помодоро-таймер', action: 'pomodoro' }
        ],
        responses: {
            'tasks': {
                text: '📌 **Задачи на сегодня:**\n1. ⏹️ Подготовить презентацию\n2. ✅ Созвон с командой в 14:00\n3. ⏹️ Зайти в спортзал',
                buttons: [
                    { label: '✅ Выполнить задачу 1', action: 'tasks' },
                    { label: '🔙 Назад', action: 'reset' }
                ]
            },
            'pomodoro': {
                text: '⏱️ **Таймер Помодоро запущен!**\n25 минут фокусной работы. Уведомлю, когда пора отдохнуть.',
                buttons: [{ label: '⏹️ Стоп', action: 'reset' }]
            }
        }
    }
];

let currentCategoryIndex = 0;

// Инициализация симулятора
function initSimulator() {
    renderCategoryButtons();
    loadCategory(0);
}

// Отрисовка кнопок категорий
function renderCategoryButtons() {
    const container = document.getElementById('categoryButtons');
    container.innerHTML = botCategories.map((cat, idx) => `
        <button onclick="loadCategory(${idx})" 
            class="category-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border ${
                idx === currentCategoryIndex 
                ? 'bg-tg-blue text-white border-tg-blue shadow-md' 
                : 'bg-white dark:bg-tg-cardDark text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-tg-blue'
            }">
            ${cat.name}
        </button>
    `).join('');
}

// Загрузка выбранной категории
function loadCategory(index) {
    currentCategoryIndex = index;
    renderCategoryButtons();

    const bot = botCategories[index];
    document.getElementById('botName').innerText = bot.botName;
    document.getElementById('botAvatar').innerText = bot.avatar;

    const chatContainer = document.getElementById('chatMessages');
    chatContainer.innerHTML = '';

    // Добавляем приветственное сообщение
    appendBotMessage(bot.initialMsg);
    renderInlineButtons(bot.buttons);
}

// Добавить сообщение бота
function appendBotMessage(text, cards = null) {
    const chatContainer = document.getElementById('chatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-bubble-enter max-w-[85%] self-start bg-white dark:bg-tg-msgInDark p-3.5 rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-800 shadow-sm text-sm text-gray-800 dark:text-gray-100';

    let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
    let contentHtml = `<div>${formattedText}</div>`;

    if (cards && cards.length > 0) {
        contentHtml += `<div class="mt-3 space-y-2">`;
        cards.forEach(card => {
            contentHtml += `
                <div class="p-2.5 bg-gray-50 dark:bg-tg-cardDark/80 rounded-xl border border-gray-200 dark:border-gray-700">
                    <div class="flex justify-between items-center font-bold text-xs text-tg-blue">
                        <span>${card.title}</span>
                        <span>${card.price}</span>
                    </div>
                    <div class="text-xs text-gray-500 dark:text-gray-400 mt-1">${card.desc}</div>
                </div>
            `;
        });
        contentHtml += `</div>`;
    }

    msgDiv.innerHTML = contentHtml;
    chatContainer.appendChild(msgDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Добавить сообщение пользователя
function appendUserMessage(text) {
    const chatContainer = document.getElementById('chatMessages');
    const msgDiv = document.createElement('div');
    msgDiv.className = 'chat-bubble-enter max-w-[85%] self-end bg-tg-blue dark:bg-tg-msgOutDark text-white p-3.5 rounded-2xl rounded-tr-none shadow-sm text-sm';
    msgDiv.innerText = text;
    chatContainer.appendChild(msgDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Рендер инлайн кнопок
function renderInlineButtons(buttons) {
    const keyboardContainer = document.getElementById('inlineKeyboard');
    if (!buttons || buttons.length === 0) {
        keyboardContainer.innerHTML = '';
        return;
    }

    keyboardContainer.innerHTML = buttons.map(btn => `
        <button onclick="handleButtonClick('${btn.label}', '${btn.action}')" 
            class="w-full bg-white dark:bg-tg-cardDark hover:bg-blue-50 dark:hover:bg-tg-hoverDark border border-gray-200 dark:border-gray-700 text-tg-blue text-xs sm:text-sm font-medium py-2 px-3 rounded-xl transition-all duration-150 active:scale-95 shadow-sm">
            ${btn.label}
        </button>
    `).join('');
}

// Обработка клика по кнопке бота
function handleButtonClick(label, action) {
    appendUserMessage(label);

    const currentBot = botCategories[currentCategoryIndex];

    setTimeout(() => {
        if (action === 'reset') {
            loadCategory(currentCategoryIndex);
            return;
        }

        const resp = currentBot.responses[action];
        if (resp) {
            appendBotMessage(resp.text, resp.cards || null);
            renderInlineButtons(resp.buttons);
        } else {
            appendBotMessage("Команда обработана успешно!");
            renderInlineButtons([{ label: '🔄 Главное меню', action: 'reset' }]);
        }
    }, 300);
}

function resetSimulator() {
    loadCategory(currentCategoryIndex);
}

// Переключение темы Dark/Light
const themeToggleBtn = document.getElementById('themeToggle');
themeToggleBtn.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
});

// Запуск при загрузке
window.onload = function() {
    initSimulator();
};
