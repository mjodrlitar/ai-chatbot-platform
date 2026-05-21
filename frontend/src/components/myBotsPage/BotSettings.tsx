import { IBot } from "@/interfaces/entries";
import { useEffect, useState } from "react";
import Image from "next/image";
import { addIcon, closeIcon } from "@/assets/images/images";
import { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { useWindow } from "@/hooks/window";
import useBotService from "@/api/bot_service";
import { openMessage } from "@/store/slices/messageSlice";
import DeleteConfirm from "../DeleteConfirm";
import AvatarChange from "../AvatarChange";
import { useRouter } from "next/navigation";
import CreateSession from "../botPage/CreateSession";

interface BotSettingsProps {
    initialBot: IBot;
    setSelectedBot: React.Dispatch<React.SetStateAction<IBot | null>>;
    updateBotsList: () => Promise<void>;
}

const BotSettings = ({
    initialBot,
    setSelectedBot,
    updateBotsList,
}: BotSettingsProps) => {
    const windowWidth = useWindow();
    const [userDevice, setUserDevice] = useState(windowWidth);
    const { updateBot, deleteBot } = useBotService();
    const router = useRouter()
    const [botInfo, setBotInfo] = useState(initialBot);
    const { selectedTheme } = useSelector((state: RootState) => state);
    const [isShowDelete, setShowDelete] = useState(false);
    const [showRedirect, setShowRedirect] = useState(false)

    useEffect(() => {
        setBotInfo(initialBot);
    }, [initialBot]);

    function changeBot(updatedBot: IBot) {
        setBotInfo(updatedBot);
    }

    function removeTag(tag: string) {
        setBotInfo({
            ...botInfo,
            tags: botInfo.tags.filter((t: string) => t !== tag),
        });
    }

    useEffect(() => {
        setUserDevice(windowWidth);
    }, [windowWidth]);

    const [adding, setAdding] = useState(false);
    const [newTag, setNewTag] = useState("");

    const handleAdd = () => {
        if (newTag.trim()) {
            setBotInfo({
                ...botInfo,
                tags: [...botInfo.tags, newTag.trim()],
            });
            setNewTag("");
            setAdding(false);
        }
    };

    const dispatch = useDispatch();
    async function updateBotFunc(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
        e.preventDefault();
        try {
            const response = await updateBot(botInfo, String(botInfo.id));

            if (!response) {
                throw new Error("Failed to create bot");
            }
            setBotInfo(response);
            await updateBotsList();

            dispatch(openMessage("Информация о боте была обновлена"));
        } catch (error) {
            dispatch(openMessage("Произошла ошибка"));
            console.error(error);
        } finally {
            setSelectedBot(null);
        }
    }

    async function deleteBotFunc() {
        try {
            const response = await deleteBot(String(botInfo.id));

            if (!response) {
                throw new Error("Failed to delete bot");
            }
            await updateBotsList();

            dispatch(openMessage("Бот удалён"));
        } catch (error) {
            dispatch(openMessage("Произошла ошибка"));
            console.error(error);
        } finally {
            setSelectedBot(null);
        }
    }

    function changeAvatar(uploadFile: File) {
        setBotInfo({
            ...botInfo,
            avatar: uploadFile,
        });
    }

    return (
        <div
            className={`absolute inset-0 min-h-screen h-fit ${
                userDevice === "mobile" ? "p-3" : "p-10"
            } backdrop-blur-3xl flex items-center justify-center`}
        >
            <div className="w-[90%] h-[90%] relative">
                <div
                    className={`w-full h-fit relative ${selectedTheme.options.middleground} backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl`}
                >
                    <div className="flex items-center justify-between p-6 border-b border-white/10">
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-white">
                                {botInfo.name}
                            </h1>
                        </div>
                        <button
                            onClick={() => setSelectedBot(null)}
                            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
                        >
                            <Image
                                src={closeIcon}
                                alt="cancel-icon"
                                width={20}
                                height={20}
                            />
                        </button>
                    </div>

                    <div className="p-6 h-[90%] w-full">
                        <div className="grid lg:grid-cols-3 gap-6 h-full">
                            <div className="lg:col-span-1 space-y-6">
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                    <h3 className="text-sm font-semibold text-purple-300 uppercase tracking-wide mb-4 flex items-center gap-2">
                                        Аватар
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="relative group mx-auto w-40 h-40">
                                            {botInfo.avatarURL?.link && (
                                                <Image
                                                    src={
                                                        botInfo.avatarURL
                                                            .link
                                                    }
                                                    alt="bot"
                                                    width={270}
                                                    height={270}
                                                    className="absolute rounded-xl"
                                                    unoptimized
                                                />
                                            )}
                                            <AvatarChange
                                                file={botInfo.avatar}
                                                onFileSelect={changeAvatar}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-white font-medium mb-1">
                                                Публичный бот
                                            </h3>
                                            <p className="text-sm text-purple-300">
                                                {botInfo.is_public
                                                    ? "Бот виден всем пользователям"
                                                    : "Ваш личный чат бот"}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setBotInfo({
                                                    ...botInfo,
                                                    is_public:
                                                        !botInfo.is_public,
                                                });
                                            }}
                                            className={`relative w-14 h-8 rounded-full transition-colors ${
                                                botInfo.is_public
                                                    ? "bg-linear-to-r from-purple-600 to-pink-600"
                                                    : "bg-white/20"
                                            }`}
                                        >
                                            <div
                                                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg transition-transform ${
                                                    botInfo.is_public
                                                        ? "translate-x-7"
                                                        : "translate-x-1"
                                                }`}
                                            ></div>
                                        </button>
                                    </div>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-white font-medium mb-1">
                                                Скрыть информацию о боте
                                            </h3>
                                            <p className="text-sm text-purple-300">
                                                {botInfo.hide_info
                                                    ? "Некоторые данные скрыты"
                                                    : "Все данные отображаются"}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setBotInfo({
                                                    ...botInfo,
                                                    hide_info:
                                                        !botInfo.hide_info,
                                                });
                                            }}
                                            className={`relative w-14 h-8 rounded-full transition-colors ${
                                                botInfo.hide_info
                                                    ? "bg-linear-to-r from-purple-600 to-pink-600"
                                                    : "bg-white/20"
                                            }`}
                                        >
                                            <div
                                                className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg transition-transform ${
                                                    botInfo.hide_info
                                                        ? "translate-x-7"
                                                        : "translate-x-1"
                                                }`}
                                            ></div>
                                        </button>
                                    </div>
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all flex gap-3 flex-wrap">
                                    {botInfo.tags &&
                                        botInfo.tags.map((tag) => (
                                            <div
                                                key={tag}
                                                className={`${selectedTheme.options.background} w-fit px-2 border p-1 rounded-[10px] flex items-center gap-3`}
                                            >
                                                <p>{tag}</p>
                                                <button
                                                    onClick={() =>
                                                        removeTag(tag)
                                                    }
                                                    className="hover:scale-103"
                                                >
                                                    <Image
                                                        src={closeIcon}
                                                        alt="close-icon"
                                                    />
                                                </button>
                                            </div>
                                        ))}

                                    {adding ? (
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                value={newTag}
                                                onChange={(e) =>
                                                    setNewTag(e.target.value)
                                                }
                                                className="p-2 border rounded-md"
                                                placeholder="Новый тег"
                                                autoFocus
                                                onKeyDown={(e) =>
                                                    e.key === "Enter" &&
                                                    handleAdd()
                                                }
                                            />
                                            <button
                                                onClick={handleAdd}
                                                className="px-3 py-1 bg-green-500 rounded text-white"
                                            >
                                                OK
                                            </button>
                                            <button
                                                onClick={() => setAdding(false)}
                                                className="px-3 py-[6px] bg-gray-400 rounded text-white"
                                            >
                                                <Image
                                                    src={closeIcon}
                                                    alt="close-icon"
                                                    width={20}
                                                    height={20}
                                                />
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => setAdding(true)}
                                            className={`${selectedTheme.options.background} p-3 rounded-[10px] hover:scale-103 border`}
                                        >
                                            <Image
                                                src={addIcon}
                                                alt="add-icon"
                                            />
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-3">
                                   <button
                                        onClick={() => setShowRedirect(true)}
                                        className={`w-full py-3 ${selectedTheme.options.hoverBackground} ${selectedTheme.options.text} ${selectedTheme.options.elementBackground} rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2`}
                                    >
                                        Чат
                                    </button>
                                    <button
                                        onClick={(e) => updateBotFunc(e)}
                                        className={`w-full py-3 ${selectedTheme.options.hoverBackground} ${selectedTheme.options.text} ${selectedTheme.options.elementBackground} rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2`}
                                    >
                                        Сохранить
                                    </button>

                                    <button
                                        onClick={() => setShowDelete(true)}
                                        className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 border border-red-500/30"
                                    >
                                        Удалить
                                    </button>
                                </div>
                            </div>

                            <div className="lg:col-span-2 space-y-6 h-full">
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="block text-sm font-semibold text-purple-300 uppercase tracking-wide mb-3">
                                        Имя
                                    </label>
                                    <input
                                        type="text"
                                        value={botInfo.name}
                                        onChange={(e) => {
                                            changeBot({
                                                ...botInfo,
                                                name: e.target.value,
                                            });
                                        }}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Введите имя бота"
                                    />
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="text-sm font-semibold text-purple-300 uppercase tracking-wide mb-3 flex items-center gap-2">
                                        Описание
                                    </label>
                                    <textarea
                                        value={botInfo.description}
                                        onChange={(e) => {
                                            changeBot({
                                                ...botInfo,
                                                description: e.target.value,
                                            });
                                        }}
                                        rows={4}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Опишите вашего бота"
                                    />
                                </div>

                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="text-sm font-semibold text-purple-300 uppercase tracking-wide mb-3 flex items-center gap-2">
                                        Публичное описание
                                    </label>
                                    <textarea
                                        value={botInfo.publicDescription}
                                        onChange={(e) => {
                                            changeBot({
                                                ...botInfo,
                                                publicDescription:
                                                    e.target.value,
                                            });
                                        }}
                                        rows={4}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Публичное описание для других пользователей"
                                    />
                                </div>

                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="text-sm font-semibold text-purple-300 uppercase tracking-wide mb-3 flex items-center gap-2">
                                        Сценарий
                                    </label>
                                    <textarea
                                        value={botInfo.scenario}
                                        onChange={(e) => {
                                            changeBot({
                                                ...botInfo,
                                                scenario: e.target.value,
                                            });
                                        }}
                                        rows={4}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Сценарий для общения"
                                    />
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="text-sm font-semibold text-purple-300 uppercase tracking-wide mb-3 flex items-center gap-2">
                                        Первое сообщение
                                    </label>
                                    <textarea
                                        value={botInfo.firstMessage}
                                        onChange={(e) => {
                                            changeBot({
                                                ...botInfo,
                                                firstMessage: e.target.value,
                                            });
                                        }}
                                        rows={4}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Что бот напишет пользователю?"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {isShowDelete && (
                <DeleteConfirm
                    setShowDeleteConfirm={setShowDelete}
                    entity={botInfo.name}
                    del={deleteBotFunc}
                />
            )}
            {showRedirect && (
                <CreateSession botID={botInfo.id} setIsCreatingSession={setShowRedirect} />
            )}
        </div>
    );
};

export default BotSettings;
