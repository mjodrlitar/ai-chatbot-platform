// GraphQL запросы и мутации для всех API сервисов

// === Auth ===

export const FILE_FIELDS = `
	id
	link
`;
export const AUTH_USER_FIELDS = `
	id
	username
	email
	description
	avatarURL {
		${FILE_FIELDS}
	}
	createdAt
	updatedAt
`;

export const REGISTER_USER_MUTATION = `
	mutation RegisterUser($username: String!, $email: String!, $password: String!) {
		registerUser(username: $username, email: $email, password: $password) {
			${AUTH_USER_FIELDS}
		}
	}
`;

export const LOGIN_USER_MUTATION = `
	mutation LoginUser($email: String!, $password: String!) {
		loginUser(email: $email, password: $password) {
			token
			user {
				${AUTH_USER_FIELDS}
			}
		}
	}
`;

export const EDIT_USER_MUTATION = `
	mutation EditUser($fields: UserFields) {
		editUser(fields: $fields) {
			${AUTH_USER_FIELDS}
		}
	}
`;

export const DELETE_USER_MUTATION = `
	mutation DeleteUser($id: ID!) {
		deleteUser(id: $id)
	}
`;

export const UPLOAD_USER_AVATAR_MUTATION = `
	mutation UploadUserAvatar($image: Upload!) {
		uploadUserAvatar(image: $image)
	}

`;

// === Chatbot ===
export const CHATBOT_FIELDS = `
	id
	name
	publicDescription
	avatarURL {
		${FILE_FIELDS}
	}
	isPublic
	isHiddenInfo
	localname
	description
	firstMessage
	scenario
	messageFormat
	sessionCount
	createdAt
	updatedAt
`;

export const SEARCH_BOTS_QUERY = `
	query SearchBots($filter: String, $pagination: PaginationInput) {
		searchBots(filter: $filter, pagination: $pagination) {
			items {
				${CHATBOT_FIELDS}
			}
			totalCount
			hasNextPage
		}
	}
`;

export const GET_CHATBOT_QUERY = `
	query GetChatBot($id: ID!) {
		getChatBot(id: $id) {
			${CHATBOT_FIELDS}
		}
	}
`;

export const GET_BOTS_LIST_QUERY = `
	query GetBotsList($id: ID!) {
		getBotsList(id: $id) {
			${CHATBOT_FIELDS}
		}
	}
`;

export const CREATE_CHATBOT_MUTATION = `
	mutation CreateChatbot($fields: ChatbotFields) {
		createChatbot(fields: $fields) {
			${CHATBOT_FIELDS}
		}
	}
`;

export const EDIT_CHATBOT_MUTATION = `
	mutation EditChatbot($fields: ChatbotFields) {
		editChatbot(fields: $fields) {
			${CHATBOT_FIELDS}
		}
	}
`;

export const DELETE_CHATBOT_MUTATION = `
	mutation DeleteChatbot($id: ID!) {
		deleteChatbot(id: $id)
	}
`;

export const UPLOAD_CHATBOT_AVATAR_MUTATION = `
  mutation UploadChatBotAvatar($id: ID!, $image: Upload!) {
    uploadChatBotAvatar(id: $id, image: $image)
  }
`;

// === Persona ===
export const PERSONA_FIELDS = `
	id
	name
	description
	avatarURL {
		${FILE_FIELDS}
	}
	createdAt
	updatedAt
`;

export const GET_PERSONA_LIST_QUERY = `
	query GetPersonaList($userId: ID!) {
		getPersonaList(user_id: $userId) {
			${PERSONA_FIELDS}
		}
	}
`;

export const GET_PERSONA_QUERY = `
	query GetPersona($id: ID!) {
		getPersona(id: $id) {
			${PERSONA_FIELDS}
		}
	}
`;

export const CREATE_PERSONA_MUTATION = `
	mutation CreatePersona($fields: PersonaFields) {
		createPersona(fields: $fields) {
			${PERSONA_FIELDS}
		}
	}
`;

export const EDIT_PERSONA_MUTATION = `
	mutation EditPersona($fields: PersonaFields) {
		editPersona(fields: $fields) {
			${PERSONA_FIELDS}
		}
	}
`;

export const DELETE_PERSONA_MUTATION = `
	mutation DeletePersona($id: ID!) {
		deletePersona(id: $id)
	}
`;

export const UPLOAD_PERSONA_AVATAR_MUTATION = `
  	mutation UploadPersonaAvatar($id: ID!, $image: Upload!) {
    	uploadPersonaAvatar(id: $id, image: $image)
  	}
`;

// === Chat ===
export const MESSAGE_FIELDS = `
	id
	role
	content
	tokenSize
	createdAt
	updatedAt
`;

export const CHAT_FIELDS = `
	id
	chatname
	persona {
		${PERSONA_FIELDS}
	}
	chatbot {
		id
		name
		publicDescription
		avatarURL {
			${FILE_FIELDS}
		}
		isPublic
		createdAt
		updatedAt
	}
	messages {
		${MESSAGE_FIELDS}
	}
	createdAt
	updatedAt
`;

export const GET_CHAT_LIST_QUERY = `
	query GetChatList($userId: ID!) {
		getChatList(user_id: $userId) {
			${CHAT_FIELDS}
		}
	}
`;

export const GET_CHAT_MESSAGES_QUERY = `
	query GetChatMessages($id: ID!) {
		getChatMessages(id: $id) {
			${MESSAGE_FIELDS}
		}
	}
`;

export const CREATE_NEW_CHAT_MUTATION = `
	mutation CreateNewChat($fields: NewChat) {
		createNewChat(fields: $fields) {
			${CHAT_FIELDS}
		}
	}
`;

export const DELETE_CHAT_MUTATION = `
	mutation DeleteChat($id: ID!) {
		deleteChat(id: $id)
	}
`;

export const EDIT_CHAT_MUTATION = `
	mutation EditChat($id: ID!, $fields: NewChat) {
		editChat(id: $id, fields: $fields) {
			${CHAT_FIELDS}
		}
	}
`;

export const SEND_MESSAGE_MUTATION = `
	mutation SendMessage($chatId: ID!, $messageContent: MessageInput!) {
		sendMessage(chat_id: $chatId, messageContent: $messageContent) {
			${MESSAGE_FIELDS}
		}
	}
`;

export const DELETE_MESSAGE_MUTATION = `
	mutation DeleteMessage($messageId: ID!) {
		deleteMessage(messageID: $messageId)
	}
`;

export const EDIT_MESSAGE_MUTATION = `
	mutation EditMessage($messageId: ID!, $messageContent: MessageInput!) {
		editMessage(messageID: $messageId, messageContent: $messageContent) {
			${MESSAGE_FIELDS}
		}
	}
`;

// === Settings ===
export const GENERATION_SETTINGS_FIELDS = `
	id
	tokenMaximum
	temperature
	contextSize
`;

export const GET_GENERATION_SETTINGS_QUERY = `
	query GetGenerationSettings($id: ID!) {
		getGenerationSettings(id: $id) {
			${GENERATION_SETTINGS_FIELDS}
		}
	}
`;

export const ADD_GENERATION_SETTINGS_MUTATION = `
	mutation AddGenerationSettings($settings: GenerationSettingsInput!) {
		addGenerationSettings(settings: $settings) {
			${GENERATION_SETTINGS_FIELDS}
		}
	}
`;

export const EDIT_GENERATION_SETTINGS_MUTATION = `
	mutation EditGenerationSettings($id: ID!, $settings: GenerationSettingsInput) {
		editGenerationSettings(id: $id, settings: $settings) {
			${GENERATION_SETTINGS_FIELDS}
		}
	}
`;

export const PROVIDER_FIELDS = `
	id
	providerName
	apiKey
	modelName
	apiURL
	customPrompt
	setThink
	reasoningEffort
`;

export const GET_PROVIDER_LIST_QUERY = `
	query GetProviderList($userId: ID!) {
		getProviderList(user_id: $userId) {
			${PROVIDER_FIELDS}
		}
	}
`;

export const GET_PROVIDER_QUERY = `
	query GetProvider($id: ID!) {
		getProvider(id: $id) {
			${PROVIDER_FIELDS}
		}
	}
`;

export const ADD_PROVIDER_MUTATION = `
	mutation AddProvider($provider: ProviderInput!) {
		addProvider(provider: $provider) {
			${PROVIDER_FIELDS}
		}
	}
`;

export const EDIT_PROVIDER_MUTATION = `
	mutation EditProvider($id: ID!, $provider: ProviderInput) {
		editProvider(id: $id, provider: $provider) {
			${PROVIDER_FIELDS}
		}
	}
`;

export const DELETE_PROVIDER_MUTATION = `
	mutation DeleteProvider($id: ID!) {
		deleteProvider(id: $id)
	}
`;

// === User ===
export const GET_USER_QUERY = `
	query GetUser($id: ID!) {
		getUser(id: $id) {
			${AUTH_USER_FIELDS}
		}
	}
`;

// === Tags ===
export const GET_POPULAR_TAGS_QUERY = `
	query GetPopularTags($amount: Int!) {
		getTagList(limit: $amount) {
			name
			count
		}
	}
`;
