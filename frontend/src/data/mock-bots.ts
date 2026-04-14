import { IBot, IUser } from "@/interfaces/entries";

export const mockUser: IUser = {
	id: 1,
	name: "demo_user",
	email: "demo@ari-ai.com",
	description: "Это демонстрационный пользователь платформы ARI-ai. Люблю экспериментировать с ИИ-ботами и создавать интересные сценарии взаимодействия.",
	image: "https://via.placeholder.com/120/7c3aed/ffffff?text=DU",
	bots: [],
	personas: [],
	createDate: new Date("2024-01-15T10:30:00+03:00")
};

export const mockBots: IBot[] = [
	{
		id: "bot-1",
		name: "Cyber Assistant",
		chatname: "Cyber Assistant",
		description: "Кибер-помощник для решения технических задач",
		public_description: "Продвинутый ИИ-ассистент, помогающий с программированием и техническими вопросами",
		first_message: "Привет! Я Cyber Assistant. Чем могу помочь?",
		scenario: "Пользователь обращается с технической проблемой, ассистент помогает решить её пошагово",
		avatar: "https://via.placeholder.com/200/7c3aed/ffffff?text=CA",
		is_public: true,
		hide_info: false,
		tags: ["технологии", "помощь", "программирование"],
		user: {
			id: "user-1",
			username: "tech_master",
			date_joined: "2024-01-15T10:30:00+03:00",
			avatar: "https://via.placeholder.com/50/3b82f6/ffffff?text=TM",
			description: "Разработчик ПО"
		},
		session_count: 156,
		rate: 4.8,
		created_at: "2024-06-10T14:20:00+03:00",
		updated_at: "2024-12-01T09:15:00+03:00"
	},
	{
		id: "bot-2",
		name: "Fantasy Storyteller",
		chatname: "Fantasy Storyteller",
		description: "Мастер фэнтезийных историй",
		public_description: "Создаёт захватывающие фэнтезийные истории с неожиданными поворотами сюжета",
		first_message: "Добро пожаловать в мир магии и приключений! Готовы начать свою историю?",
		scenario: "Бот создаёт интерактивную фэнтезийную историю, где пользователь делает выборы, влияющие на сюжет",
		avatar: "https://via.placeholder.com/200/ec4899/ffffff?text=FS",
		is_public: true,
		hide_info: false,
		tags: ["фэнтези", "истории", "творчество"],
		user: {
			id: "user-2",
			username: "story_weaver",
			date_joined: "2024-03-22T16:45:00+03:00",
			avatar: "https://via.placeholder.com/50/ec4899/ffffff?text=SW",
			description: "Писатель и геймдизайнер"
		},
		session_count: 89,
		rate: 4.5,
		created_at: "2024-08-05T11:00:00+03:00",
		updated_at: "2024-11-28T18:30:00+03:00"
	},
	{
		id: "bot-3",
		name: "Fitness Coach",
		chatname: "Fitness Coach",
		description: "Персональный фитнес-тренер",
		public_description: "Составляет программы тренировок и питания, мотивирует на достижения целей",
		first_message: "Привет! Я твой фитнес-тренер. Расскажи о своих целях!",
		scenario: "Пользователь описывает свои цели, бот составляет персональную программу тренировок",
		avatar: "https://via.placeholder.com/200/10b981/ffffff?text=FC",
		is_public: true,
		hide_info: false,
		tags: ["фитнес", "здоровье", "спорт"],
		user: {
			id: "user-3",
			username: "fit_pro",
			date_joined: "2024-02-10T08:00:00+03:00",
			avatar: "https://via.placeholder.com/50/10b981/ffffff?text=FP",
			description: "Сертифицированный тренер"
		},
		session_count: 234,
		rate: 4.9,
		created_at: "2024-04-20T07:30:00+03:00",
		updated_at: "2024-12-02T06:00:00+03:00"
	},
	{
		id: "bot-4",
		name: "Language Tutor",
		chatname: "Language Tutor",
		description: "Преподаватель иностранных языков",
		public_description: "Помогает изучать английский, немецкий и французский через практику",
		first_message: "Hello! Let's practice languages together. Which language would you like to learn?",
		scenario: "Интерактивное обучение языку через диалоги, упражнения и исправление ошибок",
		avatar: "https://via.placeholder.com/200/f59e0b/ffffff?text=LT",
		is_public: true,
		hide_info: false,
		tags: ["образование", "языки", "английский"],
		user: {
			id: "user-4",
			username: "polyglot_ai",
			date_joined: "2024-05-01T12:00:00+03:00",
			avatar: "https://via.placeholder.com/50/f59e0b/ffffff?text=PA",
			description: "Лингвист-преподаватель"
		},
		session_count: 312,
		rate: 4.7,
		created_at: "2024-03-15T09:45:00+03:00",
		updated_at: "2024-11-30T14:20:00+03:00"
	},
	{
		id: "bot-5",
		name: "Music Composer",
		chatname: "Music Composer",
		description: "ИИ-композитор",
		public_description: "Помогает создавать музыку, объясняет теорию и сочиняет мелодии",
		first_message: "Привет! Давай создадим что-то музыкальное. Какой жанр тебя интересует?",
		scenario: "Совместное создание музыки: от идей до готовых композиций с объяснением теории",
		avatar: "https://via.placeholder.com/200/8b5cf6/ffffff?text=MC",
		is_public: true,
		hide_info: true,
		tags: ["музыка", "творчество", "композиция"],
		user: {
			id: "user-5",
			username: "melody_maker",
			date_joined: "2024-07-19T15:30:00+03:00",
			avatar: "https://via.placeholder.com/50/8b5cf6/ffffff?text=MM",
			description: "Композитор и звукорежиссёр"
		},
		session_count: 67,
		rate: 4.3,
		created_at: "2024-09-01T16:00:00+03:00",
		updated_at: "2024-11-25T20:10:00+03:00"
	},
	{
		id: "bot-6",
		name: "Travel Guide",
		chatname: "Travel Guide",
		description: "Виртуальный гид по миру",
		public_description: "Планирует путешествения, рекомендует места и составляет маршруты",
		first_message: "Куда хочешь отправиться? Я помогу спланировать идеальное путешествие!",
		scenario: "Пользователь выбирает направление, бот предлагает маршрут, достопримечательности и советы",
		avatar: "https://via.placeholder.com/200/06b6d4/ffffff?text=TG",
		is_public: true,
		hide_info: false,
		tags: ["путешествия", "гайды", "маршруты"],
		user: {
			id: "user-6",
			username: "wanderlust",
			date_joined: "2024-04-11T10:15:00+03:00",
			avatar: "https://via.placeholder.com/50/06b6d4/ffffff?text=WL",
			description: "Путешественник и блогер"
		},
		session_count: 145,
		rate: 4.6,
		created_at: "2024-07-22T13:40:00+03:00",
		updated_at: "2024-12-01T17:55:00+03:00"
	}
];

export function getMockBotById(id: string): IBot | undefined {
	return mockBots.find(bot => bot.id === id);
}
