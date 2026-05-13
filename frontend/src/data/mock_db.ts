import { IMessage } from "@/interfaces/chat";
import { IBot, IPersona, IUser } from "@/interfaces/entries";
import { ITag } from "@/interfaces/interfaces";

// ==================== USER ====================

export const mockUser: IUser = {
    id: "user-1",
    name: "demo_user",
    email: "demo@ari-ai.com",
    description:
        "Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете.Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете.Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете.Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете.Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете.Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете.Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете.Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете.Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете.Это демонстрационный пользователь платформы ARI-ai. Любопытный путешественник, задающий вопросы обо всём на свете",
    image: "",
    bots: [],
    personas: [],
    createDate: new Date("2024-01-15T10:30:00+03:00"),
};

// ==================== USER CRUD ====================

export function getMockUserById(id: string): IUser | undefined {
    return mockUser.id.toString() === id ? mockUser : undefined;
}

export function updateMockUser(fields: Partial<IUser>): IUser {
    if (fields.name !== undefined) mockUser.name = fields.name;
    if (fields.email !== undefined) mockUser.email = fields.email;
    if (fields.description !== undefined)
        mockUser.description = fields.description;
    if (fields.image !== undefined) mockUser.image = fields.image;
    return mockUser;
}

export function deleteMockUser(): boolean {
    // In a real scenario, you'd remove from a list, but here we just reset
    mockUser.name = "";
    mockUser.email = "";
    mockUser.description = "";
    mockUser.image = "";
    return true;
}

// ==================== BOTS ====================

export const mockBots: IBot[] = [
    {
        id: "bot-1",
        name: "Cyber Assistant",
        chatname: "Cyber Assistant",
        description:
            "Кибер-помощник для решения технических задач Кибер-помощник для решения технических задач Кибер-помощник для решения технических задач Кибер-помощник для решения технических задач Кибер-помощник для решения технических задач Продвинутый ИИ-ассистент, помогающий с программированием и техническими вопросами Продвинутый ИИ-ассистент, помогающий с программированием и техническими вопросами Продвинутый ИИ-ассистент, помогающий с программированием и техническими вопросами Продвинутый ИИ-ассистент, помогающий с программированием и техническими вопросами Продвинутый ИИ-ассистент, помогающий с программированием и техническими вопросами Продвинутый ИИ-ассистент, помогающий с программированием и техническими вопросами Продвинутый ИИ-ассистент, помогающий с программированием и техническими задачами",
        first_message:
            "Привет! Я Cyber Assistant. Чем могу помочь? Привет! Я Cyber Assistant. Чем могу помочь? Привет! Я Cyber Assistant. Чем могу помочь? Привет! Я Cyber Assistant. Чем могу помочь? Привет! Я Cyber Assistant. Чем могу помочь? Привет! Я Cyber Assistant. Чем могу помочь? Привет! Я Cyber Assistant. Чем могу помочь? Привет! Я Cyber Assistant. Чем могу помочь? Привет! Я Cyber Assistant. Чем могу помочь?",
        scenario:
            "Пользователь обращается с технической проблемой, ассистент помогает решить её пошагово, Пользователь обращается с технической проблемой, ассистент помогает решить её пошагово Пользователь обращается с технической проблемой, ассистент помогает решить её пошагово Пользователь обращается с технической проблемой, ассистент помогает решить её пошагово Пользователь обращается с технической проблемой, ассистент помогает решить её пошагово Пользователь обращается с технической проблемой, ассистент помогает решить её пошагово ",
        avatar: "https://via.placeholder.com/200/7c3aed/ffffff?text=CA",
        is_public: true,
        hide_info: false,
        tags: ["технологии", "помощь", "программирование"],
        user: {
            id: "user-1",
            username: "tech_master",
            date_joined: "2024-01-15T10:30:00+03:00",
            avatar: "https://via.placeholder.com/50/3b82f6/ffffff?text=TM",
            description: "Разработчик ПО",
        },
        session_count: 156,
        rate: 4.8,
        created_at: "2024-06-10T14:20:00+03:00",
        updated_at: "2024-12-01T09:15:00+03:00",
    },
    {
        id: "bot-2",
        name: "Fantasy Storyteller",
        chatname: "Fantasy Storyteller",
        description: "Мастер фэнтезийных историй",
        public_description:
            "Создаёт захватывающие фэнтезийные истории с неожиданными поворотами сюжета",
        first_message:
            "Добро пожаловать в мир магии и приключений! Готовы начать свою историю?",
        scenario:
            "Интерактивная фэнтезийная история, где пользователь делает выборы, влияющие на сюжет",
        avatar: "https://via.placeholder.com/200/ec4899/ffffff?text=FS",
        is_public: true,
        hide_info: false,
        tags: ["фэнтези", "истории", "творчество"],
        user: {
            id: "user-2",
            username: "story_weaver",
            date_joined: "2024-03-22T16:45:00+03:00",
            avatar: "https://via.placeholder.com/50/ec4899/ffffff?text=SW",
            description: "Писатель и геймдизайнер",
        },
        session_count: 89,
        rate: 4.5,
        created_at: "2024-08-05T11:00:00+03:00",
        updated_at: "2024-11-28T18:30:00+03:00",
    },
    {
        id: "bot-3",
        name: "Fitness Coach",
        chatname: "Fitness Coach",
        description: "Персональный фитнес-тренер",
        public_description:
            "Составляет программы тренировок и питания, мотивирует на достижения целей",
        first_message: "Привет! Я твой фитнес-тренер. Расскажи о своих целях!",
        scenario:
            "Пользователь описывает свои цели, бот составляет персональную программу тренировок",
        avatar: "https://via.placeholder.com/200/10b981/ffffff?text=FC",
        is_public: true,
        hide_info: false,
        tags: ["фитнес", "здоровье", "спорт"],
        user: {
            id: "user-3",
            username: "fit_pro",
            date_joined: "2024-02-10T08:00:00+03:00",
            avatar: "https://via.placeholder.com/50/10b981/ffffff?text=FP",
            description: "Сертифицированный тренер",
        },
        session_count: 234,
        rate: 4.9,
        created_at: "2024-04-20T07:30:00+03:00",
        updated_at: "2024-12-02T06:00:00+03:00",
    },
    {
        id: "bot-4",
        name: "Language Tutor",
        chatname: "Language Tutor",
        description: "Преподаватель иностранных языков",
        public_description:
            "Помогает изучать английский, немецкий и французский через практику",
        first_message:
            "Hello! Let's practice languages together. Which language would you like to learn?",
        scenario:
            "Интерактивное обучение языку через диалоги, упражнения и исправление ошибок",
        avatar: "https://via.placeholder.com/200/f59e0b/ffffff?text=LT",
        is_public: true,
        hide_info: false,
        tags: ["образование", "языки", "английский"],
        user: {
            id: "user-4",
            username: "polyglot_ai",
            date_joined: "2024-05-01T12:00:00+03:00",
            avatar: "https://via.placeholder.com/50/f59e0b/ffffff?text=PA",
            description: "Лингвист-преподаватель",
        },
        session_count: 312,
        rate: 4.7,
        created_at: "2024-03-15T09:45:00+03:00",
        updated_at: "2024-11-30T14:20:00+03:00",
    },
    {
        id: "bot-5",
        name: "Music Composer",
        chatname: "Music Composer",
        description: "ИИ-композитор",
        public_description:
            "Помогает создавать музыку, объясняет теорию и сочиняет мелодии",
        first_message:
            "Привет! Давай создадим что-то музыкальное. Какой жанр тебя интересует?",
        scenario:
            "Совместное создание музыки: от идей до готовых композиций с объяснением теории",
        avatar: "https://via.placeholder.com/200/8b5cf6/ffffff?text=MC",
        is_public: true,
        hide_info: true,
        tags: ["музыка", "творчество", "композиция"],
        user: {
            id: "user-5",
            username: "melody_maker",
            date_joined: "2024-07-19T15:30:00+03:00",
            avatar: "https://via.placeholder.com/50/8b5cf6/ffffff?text=MM",
            description: "Композитор и звукорежиссёр",
        },
        session_count: 67,
        rate: 4.3,
        created_at: "2024-09-01T16:00:00+03:00",
        updated_at: "2024-11-25T20:10:00+03:00",
    },
    {
        id: "bot-6",
        name: "Travel Guide",
        chatname: "Travel Guide",
        description: "Виртуальный гид по миру",
        public_description:
            "Планирует путешествования, рекомендует места и составляет маршруты",
        first_message:
            "Куда хочешь отправиться? Я помогу спланировать идеальное путешествие!",
        scenario:
            "Пользователь выбирает направление, бот предлагает маршрут, достопримечательности и советы",
        avatar: "https://via.placeholder.com/200/06b6d4/ffffff?text=TG",
        is_public: true,
        hide_info: false,
        tags: ["путешествия", "гайды", "маршруты"],
        user: {
            id: "user-6",
            username: "wanderlust",
            date_joined: "2024-04-11T10:15:00+03:00",
            avatar: "https://via.placeholder.com/50/06b6d4/ffffff?text=WL",
            description: "Путешественник и блогер",
        },
        session_count: 145,
        rate: 4.6,
        created_at: "2024-07-22T13:40:00+03:00",
        updated_at: "2024-12-01T17:55:00+03:00",
    },
];

export function getMockBotById(id: string): IBot | undefined {
    return mockBots.find((bot) => bot.id === id);
}

// ==================== BOTS CRUD ====================

export function createMockBot(bot: IBot): IBot {
    const newBot = { ...bot, id: bot.id ?? `bot-${Date.now()}` };
    mockBots.push(newBot);
    return newBot;
}

export function updateMockBot(updatedBot: IBot): IBot | undefined {
    const index = mockBots.findIndex((b) => b.id === updatedBot.id);
    if (index !== -1) {
        mockBots[index] = { ...mockBots[index], ...updatedBot };
        return mockBots[index];
    }
    return undefined;
}

export function deleteMockBot(id: string): boolean {
    const index = mockBots.findIndex((b) => b.id === id);
    if (index !== -1) {
        mockBots.splice(index, 1);
        return true;
    }
    return false;
}

// ==================== SEARCH ====================

export function searchMockBots(options?: {
    query?: string;
    page?: number;
    pageSize?: number;
    sortBy?: number;
    method?: number;
    tags?: ITag[];
}): { items: IBot[]; totalCount: number; hasNextPage: boolean; next?: string } {
    let filtered = [...mockBots];

    // Filter by query
    if (options?.query) {
        const q = options.query.toLowerCase();
        filtered = filtered.filter(
            (bot) =>
                (bot.name && bot.name.toLowerCase().includes(q)) ||
                (bot.description && bot.description.toLowerCase().includes(q)),
        );
    }

    // Filter by tags
    if (options?.tags && options.tags.length > 0) {
        filtered = filtered.filter(
            (bot) =>
                bot.tags &&
                options.tags!.some((tag) => bot.tags!.includes(tag.name)),
        );
    }

    // Simple sort (by name if sortBy=1)
    if (options?.sortBy === 1) {
        filtered.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    }

    const totalCount = filtered.length;
    const page = options?.page || 0;
    const pageSize = options?.pageSize || 20;
    const start = page * pageSize;
    const items = filtered.slice(start, start + pageSize);
    const hasNextPage = start + pageSize < totalCount;

    return { items, totalCount, hasNextPage };
}

// ==================== PERSONAS ====================

export const mockPersonas: IPersona[] = [
    {
        id: 1,
        name: "Исследователь",
        description:
            "Любопытный путешественник, задающий вопросы обо всём на свете",
        avatar: "https://via.placeholder.com/200/3b82f6/ffffff?text=И",
    },
    {
        id: 2,
        name: "Критик",
        description: "Аналитический ум, который разбирает всё по косточкам",
        avatar: "https://via.placeholder.com/200/ef4444/ffffff?text=К",
    },
    {
        id: 3,
        name: "Творец",
        description: "Креативная личность, ищущая вдохновение и новые идеи",
        avatar: "https://via.placeholder.com/200/a855f7/ffffff?text=Т",
    },
];

export function getMockPersonaById(id: string): IPersona | undefined {
    return mockPersonas.find((p) => p.id.toString() === id);
}

// ==================== PERSONAS CRUD ====================

export function createMockPersona(persona: Omit<IPersona, "id">): IPersona {
    const newPersona = { ...persona, id: Date.now() };
    mockPersonas.push(newPersona);
    return newPersona;
}

export function updateMockPersona(
    updatedPersona: IPersona,
): IPersona | undefined {
    const index = mockPersonas.findIndex((p) => p.id === updatedPersona.id);
    if (index !== -1) {
        mockPersonas[index] = { ...mockPersonas[index], ...updatedPersona };
        return mockPersonas[index];
    }
    return undefined;
}

export function deleteMockPersona(id: string): boolean {
    const index = mockPersonas.findIndex((p) => p.id.toString() === id);
    if (index !== -1) {
        mockPersonas.splice(index, 1);
        return true;
    }
    return false;
}

// ==================== TAGS ====================

export function getMockPopularTags(
    amount: number = 10,
): Array<{ name: string; count: number }> {
    // Collect all tags from mockBots
    const tagCounts: Record<string, number> = {};
    mockBots.forEach((bot) => {
        if (bot.tags) {
            bot.tags.forEach((tag) => {
                tagCounts[tag] = (tagCounts[tag] || 0) + 1;
            });
        }
    });

    // Convert to array and sort by count
    const sortedTags = Object.entries(tagCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);

    return sortedTags.slice(0, amount);
}

// ==================== CHATS / SESSIONS ====================

export interface IMockChat {
    id: string;
    user_id: string;
    last_message: string;
    chatbot: {
        id: string;
        name: string;
        chatname: string;
        avatar: string;
        public_description: string;
        description: string;
        scenario: string;
        first_message: string;
        created_at: string;
        updated_at: string;
        rate: number;
        hide_info: boolean;
        is_public: boolean;
        tags: string[];
        user: {
            id: string;
            username: string;
            date_joined: string;
            avatar: string;
            description: string;
        };
    };
    persona: {
        id: string;
        name: string;
        avatar: string;
        description: string;
    };
    tokens: number;
    temperature: number;
    created_at: string;
    updated_at: string;
}

export const mockChats: IMockChat[] = [
    {
        id: "chat-1",
        user_id: "user-1",
        last_message:
            "Отлично! Давай разберёмся с этим алгоритмом. Для начала определим входные данные...",
        chatbot: {
            id: "bot-1",
            name: "Cyber Assistant",
            chatname: "Cyber",
            avatar: "https://via.placeholder.com/50/7c3aed/ffffff?text=CA",
            public_description: "Продвинутый ИИ-ассистент",
            description: "Кибер-помощник для решения технических задач",
            scenario: "Помощь с программированием",
            first_message: "Привет! Я Cyber Assistant. Чем могу помочь?",
            created_at: "2024-06-10T14:20:00+03:00",
            updated_at: "2024-12-01T09:15:00+03:00",
            rate: 4.8,
            hide_info: false,
            is_public: true,
            tags: ["технологии", "помощь"],
            user: {
                id: "user-1",
                username: "tech_master",
                date_joined: "2024-01-15T10:30:00+03:00",
                avatar: "https://via.placeholder.com/50/3b82f6/ffffff?text=TM",
                description: "Разработчик ПО",
            },
        },
        persona: {
            id: "persona-1",
            name: "Исследователь",
            avatar: "https://via.placeholder.com/50/3b82f6/ffffff?text=И",
            description: "Любопытный путешественник",
        },
        tokens: 1000,
        temperature: 0.7,
        created_at: "2024-11-01T10:00:00+03:00",
        updated_at: "2024-12-03T15:30:00+03:00",
    },
    {
        id: "chat-2",
        user_id: "user-1",
        last_message:
            "И вот в этот момент дракон открыл глаза... Что ты сделаешь дальше?",
        chatbot: {
            id: "bot-2",
            name: "Fantasy Storyteller",
            chatname: "Storyteller",
            avatar: "https://via.placeholder.com/50/ec4899/ffffff?text=FS",
            public_description: "Мастер фэнтезийных историй",
            description: "Создаёт захватывающие фэнтезийные истории",
            scenario: "Интерактивная история",
            first_message:
                "Добро пожаловать в мир магии и приключений! Готовы начать свою историю?",
            created_at: "2024-08-05T11:00:00+03:00",
            updated_at: "2024-11-28T18:30:00+03:00",
            rate: 4.5,
            hide_info: false,
            is_public: true,
            tags: ["фэнтези", "истории"],
            user: {
                id: "user-2",
                username: "story_weaver",
                date_joined: "2024-03-22T16:45:00+03:00",
                avatar: "https://via.placeholder.com/50/ec4899/ffffff?text=SW",
                description: "Писатель и геймдизайнер",
            },
        },
        persona: {
            id: "persona-3",
            name: "Творец",
            avatar: "https://via.placeholder.com/50/a855f7/ffffff?text=Т",
            description: "Креативная личность",
        },
        tokens: 2500,
        temperature: 0.9,
        created_at: "2024-11-15T14:00:00+03:00",
        updated_at: "2024-12-02T20:45:00+03:00",
    },
    {
        id: "chat-3",
        user_id: "user-1",
        last_message:
            "Сегодня сделаем 3 подхода по 12 повторений. Разминка обязательна!",
        chatbot: {
            id: "bot-3",
            name: "Fitness Coach",
            chatname: "Coach",
            avatar: "https://via.placeholder.com/50/10b981/ffffff?text=FC",
            public_description: "Персональный фитнес-тренер",
            description: "Составляет программы тренировок и питания",
            scenario: "Персональная тренировка",
            first_message:
                "Привет! Я твой фитнес-тренер. Расскажи о своих целях!",
            created_at: "2024-04-20T07:30:00+03:00",
            updated_at: "2024-12-02T06:00:00+03:00",
            rate: 4.9,
            hide_info: false,
            is_public: true,
            tags: ["фитнес", "здоровье"],
            user: {
                id: "user-3",
                username: "fit_pro",
                date_joined: "2024-02-10T08:00:00+03:00",
                avatar: "https://via.placeholder.com/50/10b981/ffffff?text=FP",
                description: "Сертифицированный тренер",
            },
        },
        persona: {
            id: "persona-2",
            name: "Критик",
            avatar: "https://via.placeholder.com/50/ef4444/ffffff?text=К",
            description: "Аналитический ум",
        },
        tokens: 800,
        temperature: 0.5,
        created_at: "2024-11-20T08:00:00+03:00",
        updated_at: "2024-12-03T09:00:00+03:00",
    },
];

export function getMockChatById(id: string): IMockChat | undefined {
    return mockChats.find((c) => c.id === id);
}

export function getMockChatsByBotId(botId: string): IMockChat[] {
    return mockChats.filter((c) => c.chatbot.id === botId);
}

// ==================== MESSAGES ====================

export const mockMessages: Record<string, IMessage[]> = {
    "chat-1": [
        {
            id: "1",
            session: "chat-1",
            role: "assistant",
            name: "Cyber Assistant",
            avatar: "https://via.placeholder.com/50/7c3aed/ffffff?text=CA",
            content: "Привет! Я Cyber Assistant. Чем могу помочь?",
            timestamp: new Date("2024-11-01T10:00:00+03:00"),
            eval_count: 0,
        },
        {
            id: "2",
            session: "chat-1",
            role: "user",
            name: "Исследователь",
            avatar: "https://via.placeholder.com/50/3b82f6/ffffff?text=И",
            content: "Можешь объяснить, как работает бинарный поиск?",
            timestamp: new Date("2024-11-01T10:01:00+03:00"),
            eval_count: 15,
        },
        {
            id: "3",
            session: "chat-1",
            role: "assistant",
            name: "Cyber Assistant",
            avatar: "https://via.placeholder.com/50/7c3aed/ffffff?text=CA",
            content:
                "Отлично! Давай разберёмся с этим алгоритмом. Для начала определим входные данные...\n\nБинарный поиск работает на отсортированном массиве. Алгоритм:\n1. Берём средний элемент\n2. Сравниваем с искомым\n3. Если равен — нашли!\n4. Если искомый меньше — ищем в левой половине\n5. Если больше — в правой\n\nИ так повторяем, пока не найдём или массив не станет пустым. Сложность: O(log n).",
            timestamp: new Date("2024-11-01T10:01:05+03:00"),
            eval_count: 120,
        },
    ],
    "chat-2": [
        {
            id: "4",
            session: "chat-2",
            role: "assistant",
            name: "Fantasy Storyteller",
            avatar: "https://via.placeholder.com/50/ec4899/ffffff?text=FS",
            content:
                "Добро пожаловать в мир магии и приключений! Готовы начать свою историю?",
            timestamp: new Date("2024-11-15T14:00:00+03:00"),
            eval_count: 0,
        },
        {
            id: "5",
            session: "chat-2",
            role: "user",
            name: "Творец",
            avatar: "https://via.placeholder.com/50/a855f7/ffffff?text=Т",
            content: "Да! Хочу приключение в тёмном лесу с драконом!",
            timestamp: new Date("2024-11-15T14:01:00+03:00"),
            eval_count: 10,
        },
        {
            id: "6",
            session: "chat-2",
            role: "assistant",
            name: "Fantasy Storyteller",
            avatar: "https://via.placeholder.com/50/ec4899/ffffff?text=FS",
            content:
                "Ты входишь в тёмный лес. Деревья смыкаются над тобой, как гигантские стражи. Свет едва пробивается сквозь листву...\n\nВнезапно ты слышишь низкий рокот из глубины пещеры перед тобой. Золотые глаза блестят во тьме. Древний дракон пробуждается.\n\nИ вот в этот момент дракон открыл глаза... Что ты сделаешь дальше?",
            timestamp: new Date("2024-11-15T14:01:05+03:00"),
            eval_count: 200,
        },
    ],
    "chat-3": [
        {
            id: "7",
            session: "chat-3",
            role: "assistant",
            name: "Fitness Coach",
            avatar: "https://via.placeholder.com/50/10b981/ffffff?text=FC",
            content: "Привет! Я твой фитнес-тренер. Расскажи о своих целях!",
            timestamp: new Date("2024-11-20T08:00:00+03:00"),
            eval_count: 0,
        },
        {
            id: "8",
            session: "chat-3",
            role: "user",
            name: "Критик",
            avatar: "https://via.placeholder.com/50/ef4444/ffffff?text=К",
            content: "Хочу набрать мышечную массу. Что посоветуешь?",
            timestamp: new Date("2024-11-20T08:02:00+03:00"),
            eval_count: 8,
        },
        {
            id: "9",
            session: "chat-3",
            role: "assistant",
            name: "Fitness Coach",
            avatar: "https://via.placeholder.com/50/10b981/ffffff?text=FC",
            content:
                "Сегодня сделаем 3 подхода по 12 повторений. Разминка обязательна!\n\nПрограмма на массу:\n- Жим лёжа: 3x12\n- Приседания: 3x12\n- Тяга штанги: 3x12\n- Жим плечами: 3x10\n\nНе забудь про белок: минимум 1.6г на кг веса тела. Удачи! 💪",
            timestamp: new Date("2024-11-20T08:02:10+03:00"),
            eval_count: 150,
        },
    ],
};

export function getMockMessagesBySessionId(sessionId: string): IMessage[] {
    return mockMessages[sessionId] || [];
}

// ==================== GENERATION SETTINGS ====================

export interface IGenerationSettings {
    temperature: number;
    top_p: number;
    max_tokens: number;
    presence_penalty: number;
    frequency_penalty: number;
}

export const mockGenerationSettings: IGenerationSettings = {
    temperature: 0.7,
    top_p: 1,
    max_tokens: 512,
    presence_penalty: 0,
    frequency_penalty: 0,
};

export function getGenerationSettings(): IGenerationSettings {
    return mockGenerationSettings;
}

export function updateGenerationSettings(
    settings: IGenerationSettings,
): IGenerationSettings {
    Object.assign(mockGenerationSettings, settings);
    return mockGenerationSettings;
}

// ==================== CHATS CRUD ====================

export function createMockChat(chat: IMockChat): IMockChat {
    const newChat: IMockChat = {
        ...chat,
        id: `chat-${Date.now()}`,
        created_at: new Date().toISOString(),
    };
    mockChats.push(newChat);
    return newChat;
}

export function updateMockChat(updatedChat: IMockChat): IMockChat {
    const index = mockChats.findIndex((c) => c.id === updatedChat.id);
    if (index !== -1) {
        mockChats[index] = { ...mockChats[index], ...updatedChat };
        mockChats[index].updated_at = new Date().toISOString();
    }
    return mockChats[index];
}

export function deleteMockChat(chatId: string): boolean {
    const index = mockChats.findIndex((c) => c.id === chatId);
    if (index !== -1) {
        mockChats.splice(index, 1);
        return true;
    }
    return false;
}

// ==================== MESSAGES CRUD ====================

export function createMockMessage(sessionId: string, message: IMessage): IMessage {
  // 🔹 Создаём ГЛУБОКУЮ копию с новым ID (если нужно)
  const newMessage: IMessage = {
    ...message,
    id: String(message.id), // Гарантируем строковый тип
    timestamp: new Date(message.timestamp), // Копируем Date объект
  };
  
  if (!mockMessages[sessionId]) {
    mockMessages[sessionId] = [];
  }
  
  mockMessages[sessionId].push(newMessage);
  return newMessage;
}

export function updateMockMessage(
    sessionId: string,
    messageId: string,
    content: string,
): boolean {
    const messages = mockMessages[sessionId];
    if (!messages) return false;
    const msg = messages.find((m) => m.id === messageId);
    if (!msg) return false;
    msg.content = content;
    msg.timestamp = new Date();
    return true;
}

export function deleteMockMessage(
    sessionId: string,
    messageId: string,
): boolean {
    const messages = mockMessages[sessionId];
    if (!messages) return false;
    const index = messages.findIndex((m) => m.id === messageId);
    if (index !== -1) {
        // Erase message thread starting from deleted message
        mockMessages[sessionId] = messages.slice(0, index);
        return true;
    }
    return false;
}
