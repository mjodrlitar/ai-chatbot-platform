import { IBot } from "@/interfaces/entries";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { addIcon, closeIcon } from "@/assets/images/images";
import { useDispatch } from "react-redux";
import { useWindow } from "@/hooks/window";
import useBotService from "@/api/bot_service";
import { openMessage } from "@/store/slices/messageSlice";
import AvatarChange from "../AvatarChange";
import { useSelector } from "react-redux";
import { RootState } from "@reduxjs/toolkit/query";

interface NewBotSettingsProps {
    setSelectedBot: React.Dispatch<React.SetStateAction<IBot | null>>;
    myBots: IBot[] | null;
    setMyBots: React.Dispatch<React.SetStateAction<IBot[] | null>>;
    updateBotsList: () => Promise<void>;
}

const newBot: IBot = {
    name: "",
    chatname: "",
    description: "",
    public_description: "",
    scenario: "",
    first_message: "",
    avatar: "",
    tags: [],
};

const NewBotSettings = ({
    setSelectedBot,
    updateBotsList,
}: NewBotSettingsProps) => {
    const windowWidth = useWindow();
    const [userDevice, setUserDevice] = useState(windowWidth);
    const { createBot } = useBotService();
    const { selectedTheme } = useSelector((state: RootState) => state);
    const [botInfo, setBotInfo] = useState(newBot);
    const dispatch = useDispatch();

    useEffect(() => {
        setBotInfo(newBot);
    }, [newBot]);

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

    async function saveBot(e: MouseEvent) {
        e.preventDefault();
        try {
            setBotInfo({
                ...botInfo,
                id: new Date(),
            });

            const response = await createBot(botInfo);

            if (!response) {
                throw new Error("Failed to create bot");
            }

            await updateBotsList();
            dispatch(openMessage("Бот успешно создан"));
        } catch (error) {
            dispatch(openMessage("Произошла ошибка"));
            console.log(error);
        } finally {
            setSelectedBot(null);
        }
    }

    function changeAvatar(e) {
        setBotInfo({
            ...botInfo,
            avatar: e.target.value,
        });
    }

    return (
        <div
            className={`absolute inset-0 min-h-screen ${
                userDevice === "mobile" ? "p-3" : "p-10"
            } backdrop-blur-3xl flex items-center justify-center`}
        >
            <div className="w-[90%] h-[90%] relative">
                <div
                    className={`w-full h-fit relative ${selectedTheme.options.middleground} backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl`}
                >
                    <div className="flex items-center justify-between p-6 border-b border-white/10">
                        <div className="flex items-center gap-3">
                            {/* <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
								<Edit3 className="w-6 h-6 text-white" />
							</div> */}
                            <h1 className="text-2xl font-bold text-white">
                                Создать нового бота
                            </h1>
                        </div>
                        <button
                            onClick={() => setSelectedBot(null)}
                            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
                        >
                            <AvatarChange
                                Info={botInfo.avatar}
                                setInfo={changeAvatar}
                            />
                        </button>
                    </div>
                    <div className="p-6 h-[90%] w-full">
                        <div className="grid lg:grid-cols-3 gap-6 h-full">
                            <div className="lg:col-span-1 space-y-6">
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                    <h3 className="text-sm font-semibold text-white uppercase tracking-wide mb-4 flex items-center gap-2">
                                        Аватар
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="relative group mx-auto w-40 h-40">
                                            <AvatarChange
                                                Info={botInfo}
                                                setInfo={changeBot}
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
                                            <p className="text-sm text-white">
                                                Доступен всем пользователям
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
                                            <p className="text-sm text-white">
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
                                                    ? selectedTheme.options
                                                          .elementBackground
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
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all flex flex-wrap gap-3">
                                    {botInfo.tags &&
                                        botInfo.tags.map((tag) => (
                                            <div
                                                key={tag}
                                                className={`${selectedTheme.options.background} px-2 border p-1 rounded-[10px] flex items-center gap-3`}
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
                                    {/* <button onClick={() => router.push(`/user/${bot.user.id}`)} className="w-full bg-white/10 hover:bg-white/15 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 border border-white/10"}>
										Чат
									</button> */}
                                    <button
                                        onClick={(e) => saveBot(e)}
                                        className="w-full bg-white hover:bg-black text-black hover:text-white py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                                    >
                                        {/* <Save className="w-5 h-5" /> */}
                                        Сохранить
                                    </button>
                                </div>
                            </div>
                            <div className="lg:col-span-2 space-y-6 h-fit">
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="block text-sm font-semibold text-white uppercase tracking-wide mb-3">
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
                                    <label className="block text-sm font-semibold text-white uppercase tracking-wide mb-3">
                                        Имя в чате
                                    </label>
                                    <input
                                        type="text"
                                        value={botInfo.chatname}
                                        onChange={(e) => {
                                            changeBot({
                                                ...botInfo,
                                                chatname: e.target.value,
                                            });
                                        }}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Введите имя бота в чате"
                                    />
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="text-sm font-semibold text-white uppercase tracking-wide mb-3 flex items-center gap-2">
                                        {/* <Globe className="w-4 h-4" /> */}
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
                                        placeholder="Опишите вашего бота. Вы можете использовать поля {{char}} (персонаж) и {{user}} (пользователь) для уточнения роли каждого в чате."
                                    />
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="text-sm font-semibold text-white uppercase tracking-wide mb-3 flex items-center gap-2">
                                        {/* <Globe className="w-4 h-4" /> */}
                                        Публичное описание
                                    </label>
                                    <textarea
                                        value={botInfo.public_description}
                                        onChange={(e) => {
                                            changeBot({
                                                ...botInfo,
                                                public_description:
                                                    e.target.value,
                                            });
                                        }}
                                        rows={4}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Публичное описание для других пользователей"
                                    />
                                </div>

                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="text-sm font-semibold text-white uppercase tracking-wide mb-3 flex items-center gap-2">
                                        {/* <Globe className="w-4 h-4" /> */}
                                        Первое сообщение
                                    </label>
                                    <textarea
                                        value={botInfo.first_message}
                                        onChange={(e) => {
                                            changeBot({
                                                ...botInfo,
                                                first_message: e.target.value,
                                            });
                                        }}
                                        rows={4}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Первое сообщение от бота. Вы можете использовать поля {{char}} (персонаж) и {{user}} (пользователь) для уточнения роли каждого в чате."
                                    />
                                </div>

                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="text-sm font-semibold text-white uppercase tracking-wide mb-3 flex items-center gap-2">
                                        {/* <Globe className="w-4 h-4" /> */}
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
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewBotSettings;
