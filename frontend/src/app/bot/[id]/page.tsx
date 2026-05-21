"use client";
import { useWindow } from "@/hooks/window";
import { IBot } from "@/interfaces/entries";
import { RootState } from "@/store/store";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import useBotService from "@/api/bot_service";
import Loading from "@/components/Loading";
import { useParams, useRouter } from "next/navigation";
import CreateSession from "@/components/botPage/CreateSession";
import { showAuth } from "@/store/slices/userSlice";
import Image from "next/image";

const BotPage = () => {
    const windowWidth = useWindow();
    const [userDevice, setUserDevice] = useState(windowWidth);
    const [bot, setBot] = useState<IBot>();
    const [isLoading, setIsLoading] = useState(false);
    const { selectedTheme, user } = useSelector((state: RootState) => state);
    const { readBot } = useBotService();

    const [isCreatingSession, setIsCreatingSession] = useState(false);

    const router = useRouter();
    const params = useParams();
    const dispatch = useDispatch();

    function checkAuth() {
        if (!user.user) {
            dispatch(showAuth(true));
        } else {
            setIsCreatingSession(true);
        }
    }

    function redirectToAuthor() {
        if (!user.user || !bot?.user) {
            dispatch(showAuth(true));
            return;
        }

        const userID = localStorage.getItem("userID");
        if (userID === bot.user.id) {
            router.push("/profile");
        } else {
            router.push(`/user/${bot.user.id}`);
        }
    }

    useEffect(() => {
        (async function () {
            try {
                setIsLoading(true);
                const response = await readBot(params.id as string);

                console.log("BOT: ", response);

                if (!response) {
                    throw new Error("Failed to get bot");
                }

                setBot(response);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        })();
    }, [params.id]);

    useEffect(() => {
        setUserDevice(windowWidth);
    }, [windowWidth]);

    return (
        <>
            {isLoading ? (
                <Loading />
            ) : bot ? (
                <div
                    className={`p-10 ${selectedTheme.options.text} absolute left-0 top-0 w-full backdrop-blur-3xl ${userDevice === "desktop" ? "max-h-screen h-screen" : "min-h-full h-fit"}`}
                >
                    <div
                        className={`flex ${
                            userDevice === "mobile"
                                ? "justify-center gap-10"
                                : "justify-between"
                        }`}
                    >
                        <button
                            className={`hover:bg-white relative group cursor-pointer hover:text-black mb-10 rounded-[10px] border px-5 py-3 ${selectedTheme.options.border}`}
                            onClick={() => router.back()}
                        >
                            <p>Назад</p>
                        </button>

                        <button
                            className={`relative group cursor-pointer hover:bg-white hover:text-black mb-10 rounded-[10px] border px-5 py-3 ${selectedTheme.options.border}`}
                            onClick={() => checkAuth()}
                        >
                            <p>Чат</p>
                        </button>
                    </div>
                    <div
                        className={`w-full h-[88vh] flex ${
                            userDevice === "mobile"
                                ? "flex-col"
                                : "justify-between"
                        } gap-10 relative`}
                    >
                        <div
                            className={`flex gap-5 p-10 h-fit ${
                                userDevice === "mobile" ? "w-full" : "w-[50%]"
                            } flex-col rounded-[10px] ${
                                selectedTheme.options.middleground
                            } ${selectedTheme.options.border} border`}
                        >
                            
                                {bot.avatarURL?.link && (
                                    <Image
                                        src={bot.avatarURL.link}
                                        alt="bot"
                                        width={200}
                                        height={200}
                                        className="border w-full border-amber-50 rounded-[10px]"
                                        unoptimized
                                    />
                                )}
                            

                            <h1 className="text-5xl mb-3 text-wrap wrap-break-word">
                                {bot.name}
                            </h1>
                            {/* <p>
                                    @
                                    <button
                                        onClick={() => redirectToAuthor()}
                                        className="underline hover:text-amber-600"
                                    >
                                        {bot.user?.username}
                                    </button>
                                </p> */}

                            <div className="flex gap-3 flex-wrap">
                                {bot.tags &&
                                    bot.tags?.length > 0 &&
                                    bot.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className={`${selectedTheme.options.text} ${selectedTheme.options.elementBackground} rounded-[10px] p-2`}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                            </div>
                        </div>
                        <div
                            className={`${userDevice === "mobile" ? "w-full" : "w-[50%] h-full overflow-y-scroll"} flex flex-col gap-5`}
                        >
                            {bot.publicDescription && (
                                <div
                                    className={`flex justify-center flex-col border gap-y-5 rounded-[10px] p-5 ${
                                        selectedTheme.options.middleground
                                    } ${selectedTheme.options.border} border`}
                                >
                                    <p className="text-2xl">Описание</p>
                                    <p>{bot.publicDescription}</p>
                                </div>
                            )}
                            {bot.scenario && (
                                <div
                                    className={`flex justify-center flex-col border gap-y-5 rounded-[10px] p-5 ${
                                        selectedTheme.options.middleground
                                    } ${selectedTheme.options.border} border`}
                                >
                                    <p className="text-2xl">Сценарий</p>
                                    <p>{bot.scenario}</p>
                                </div>
                            )}
                            {bot.firstMessage && (
                                <div
                                    className={`flex justify-center flex-col border gap-y-5 rounded-[10px] p-5 ${
                                        selectedTheme.options.middleground
                                    } ${selectedTheme.options.border} border`}
                                >
                                    <p className="text-2xl">Первое сообщение</p>
                                    <p>{bot.firstMessage}</p>
                                </div>
                            )}
                        </div>
                    </div>
                    {isCreatingSession && (
                        <CreateSession
                            setIsCreatingSession={setIsCreatingSession}
                            botID={bot.id}
                        />
                    )}
                </div>
            ) : (
                <p className="text-center">Бот не найден</p>
            )}
        </>
    );
};

export default BotPage;
