import { IPersona } from "@/interfaces/entries";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { closeIcon } from "@/assets/images/images";
import { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import { useWindow } from "@/hooks/window";
import usePersonaService from "@/api/persona_service";
import { openMessage } from "@/store/slices/messageSlice";
import DeleteConfirm from "../DeleteConfirm";
import AvatarChange from "../AvatarChange";

interface PersonaSettingsProps {
    initialPersona: IPersona;
    setSelectedPersona: React.Dispatch<React.SetStateAction<IPersona | null>>;
    updatePersonasList: () => Promise<void>;
}

const PersonaSettings = ({
    initialPersona,
    setSelectedPersona,
    updatePersonasList,
}: PersonaSettingsProps) => {
    const windowWidth = useWindow();
    const [userDevice, setUserDevice] = useState(windowWidth);
    const [, setIsChange] = useState(false);
    const { updatePersona, deletePersona } = usePersonaService();

    const [personaInfo, setPersonaInfo] = useState(initialPersona);
    const { selectedTheme } = useSelector((state: RootState) => state);
    const [isShowDelete, setShowDelete] = useState(false);

    useEffect(() => {
        setPersonaInfo(initialPersona);
    }, [initialPersona]);

    function changePersona(updatedPersona: IPersona) {
        setPersonaInfo(updatedPersona);
    }

    useEffect(() => {
        setUserDevice(windowWidth);
    }, [windowWidth]);

    const dispatch = useDispatch();
    async function updatePersonaFunc(
        e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    ) {
        e.preventDefault();
        try {
            setPersonaInfo({
                ...personaInfo,
            });

            const userId = localStorage.getItem("userID");

            const response = await updatePersona(
                personaInfo,
                personaInfo.id,
                userId,
            );

            if (!response) {
                throw new Error("Failed to update persona");
            }

            updatePersonasList();
            setSelectedPersona(null);
            dispatch(openMessage("Информация о персоне обновлена!"));
        } catch (error) {
            dispatch(openMessage("Произошла ошибка"));
            console.error(error);
        } finally {
            setSelectedPersona(personaInfo);
            setIsChange(false);
        }
    }

    function changeAvatar(uploadFile: File) {
        setPersonaInfo({
            ...personaInfo,
            avatar: uploadFile,
        });
    }

    async function deletePersonaFunc() {
        try {
            const response = await deletePersona(personaInfo.id.toString());

            if (!response) {
                throw new Error("Failed to delete bot");
            }
            await updatePersonasList();

            dispatch(openMessage("Бот удалён"));
        } catch (error) {
            dispatch(openMessage("Произошла ошибка"));
            console.error(error);
        } finally {
            setSelectedPersona(null);
        }
    }

    return (
        <div
            className={`absolute inset-0 ${
                userDevice === "mobile" ? "p-3" : "p-10"
            } backdrop-blur-3xl flex items-center justify-center`}
        >
            <div className={`relative h-full flex justify-center items-center`}>
                <div
                    className={`w-full h-fit relative ${selectedTheme.options.middleground} backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl`}
                >
                    <div className="flex items-center justify-between p-6 border-b border-white/10">
                        <div className="flex items-center gap-3">
                            <h1 className="text-xl font-bold text-white">
                                Изменить персону
                            </h1>
                        </div>
                        <button
                            onClick={() => setSelectedPersona(null)}
                            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
                        >
                            <Image
                                src={closeIcon}
                                alt="close-icon"
                                width={20}
                                height={20}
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
                                            {personaInfo.avatarURL?.link && (
                                                <Image
                                                    src={
                                                        personaInfo.avatarURL
                                                            .link
                                                    }
                                                    alt="persona"
                                                    width={270}
                                                    height={270}
                                                    className="absolute rounded-xl"
                                                />
                                            )}
                                            <AvatarChange
                                                file={personaInfo.avatar}
                                                onFileSelect={changeAvatar}
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <button
                                        onClick={(e) => updatePersonaFunc(e)}
                                        className="w-full bg-white hover:bg-black text-black hover:text-white py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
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
                            <div
                                className={`lg:col-span-2 space-y-6 ${
                                    userDevice === "mobile"
                                        ? "h-fit"
                                        : "h-full overflow-y-auto"
                                }`}
                            >
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="block text-sm font-semibold text-purple-300 uppercase tracking-wide mb-3">
                                        Имя
                                    </label>
                                    <input
                                        type="text"
                                        value={personaInfo.name}
                                        onChange={(e) => {
                                            changePersona({
                                                ...personaInfo,
                                                name: e.target.value,
                                            });
                                        }}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Введите имя персоны"
                                    />
                                </div>
                                <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all">
                                    <label className="text-sm font-semibold text-purple-300 uppercase tracking-wide mb-3 flex items-center gap-2">
                                        Описание
                                    </label>
                                    <textarea
                                        value={personaInfo.description}
                                        onChange={(e) => {
                                            changePersona({
                                                ...personaInfo,
                                                description: e.target.value,
                                            });
                                        }}
                                        rows={4}
                                        className={`w-full ${selectedTheme.options.background} text-white px-4 py-3 rounded-xl border border-white/10 ${selectedTheme.options.focusBorder} focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all resize-none`}
                                        placeholder="Опишите вашу персону"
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
                    entity={personaInfo.name}
                    del={deletePersonaFunc}
                />
            )}
        </div>
    );
};

export default PersonaSettings;
