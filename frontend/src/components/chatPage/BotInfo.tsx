import { cancelIcon } from "@/assets/images/images";
import { useWindow } from "@/hooks/window";
import { showAuth } from "@/store/slices/userSlice";
import { RootState } from "@/store/store";
import Image from "next/image";
import { useRouter} from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import DeleteConfirm from "./DeleteConfirm";
import useSessionService from "@/api/session_service";
import { openMessage } from "@/store/slices/messageSlice";
import { removeChat } from "@/store/slices/chatsSlice";

const BotInfo = ({ setShowBotInfo, chatInfo }) => {
    const windowWidth = useWindow();
    const [userDevice, setUserDevice] = useState(windowWidth);
    const { selectedTheme, user } = useSelector((state: RootState) => state);
    const dispatch = useDispatch();
    const router = useRouter();
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
    const {deleteSession} = useSessionService()

    console.log(chatInfo)

    useEffect(() => {
        setUserDevice(windowWidth);
    }, [windowWidth]);

    function redirectToAuthor() {
        if (!user.user) {
            dispatch(showAuth(true));
            return;
        }

        const userID = localStorage.getItem("userID");
        if (userID === chatInfo.chatbot.user.id) {
            router.push("/profile");
        } else {
            router.push(`/user/${chatInfo.chatbot.user.id}`);
        }
    }

    async function handleDelete() {
        try {
            const response = await deleteSession(chatInfo.id)

            console.log(response)

            dispatch(removeChat(chatInfo.id))
            dispatch(openMessage("Чат удалён"))
            router.replace("/chats")
        } catch (error) {
            console.error(error)
            dispatch(openMessage("Не удалось удалить чат"))
        }
    }

    return (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 w-full">
            <div
                className={`w-[60vw] h-[80vh] text-white overflow-y-auto flex justify-center items-center gap-5`}
            >
                <div
                    className={`space-y-6 overflow-hidden h-full ${
                        userDevice === "mobile" ? "w-full" : "w-[50%]"
                    }`}
                >
                    <div
                        className={`flex h-full flex-col justify-between items-center ${selectedTheme.options.middleground}  rounded-2xl p-10 border border-white/10`}
                    >
                        <div className="flex gap-5 items-center">
                            <div className="w-24 h-24 flex justify-center items-center rounded-full mb-4 overflow-hidden ring-4 ring-white">
                                <Image
                                    src={chatInfo.chatbot.avatarURL}
                                    alt={chatInfo.chatbot.name}
                                    className="w-full h-full rounded-full object-cover"
                                    width={40}
                                    height={40}
                                />
                            </div>
                            <div className="text-end">
                                <h3 className="text-2xl font-bold mb-1">
                                    {chatInfo.chatbot.name}
                                </h3>
                                <button
                                    onClick={redirectToAuthor}
                                    className="hover:underline cursor-pointer flex items-center justify-center gap-1 mx-auto"
                                >
                                    <span>от {chatInfo.chatbot.user?.username}</span>
                                </button>
                            </div>
                        </div>
                        <div className="w-full flex justify-between items-center">
                            <button onClick={() => setShowBotInfo(false)} className={`px-4 py-2 ${selectedTheme.options.hoverBackground} border rounded-sm cursor-pointer flex justify-center items-center`}>Закрыть</button>
                            <button onClick={() => setShowDeleteConfirm(true)} className={`px-4 py-2 ${selectedTheme.options.hoverBackground} border rounded-sm cursor-pointer flex justify-center items-center`}>Удалить чат</button>
                        </div>
                    </div>
                </div>
                <div
                    className={`${selectedTheme.options.middleground} h-full ${
                        userDevice === "mobile" ? "w-full" : "w-[50%]"
                    } rounded-2xl p-10 border border-white/10`}
                >
                    <h4 className="text-sm font-semibold mb-2 uppercase tracking-wide">
                        Описание
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                        {chatInfo.chatbot.publicDescription}
                    </p>
                </div>
            </div>
            {showDeleteConfirm && <section className="fixed left-0 right-0 w-screen h-screen z-990 backdrop-blur-2xl flex justify-center items-center">
                <div className={`w-[320px] h-[150px] ${selectedTheme.options.middleground} ${selectedTheme.options.border} ${selectedTheme.options.text} p-5 rounded-xl flex flex-col items-center justify-between`}>
                    <p className="text-2xl">Уверен?</p>
                    <div className="flex items-center justify-between w-full">
                        <button onClick={() => setShowDeleteConfirm(false)} className={`px-4 py-2 ${selectedTheme.options.hoverBackground} border rounded-sm cursor-pointer flex justify-center items-center`}>Отмена</button>
                        <button onClick={handleDelete} className={`px-4 py-2 ${selectedTheme.options.hoverBackground} border rounded-sm cursor-pointer flex justify-center items-center`}>Да</button>
                    </div>
                </div>
                </section>}
        </div>
    );
};

export default BotInfo;
