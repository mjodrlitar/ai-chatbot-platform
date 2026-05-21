"use client";
import { addIcon } from "@/assets/images/images";
import { useWindow } from "@/hooks/window";
import { IPersona } from "@/interfaces/entries";
import { RootState } from "@/store/store";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Image from "next/image";
import { motion } from "motion/react";
import PersonaSettings from "@/components/myPersonasPage/PersonaSettings";
import NewPersonaSettings from "@/components/myPersonasPage/NewPersonaSettings";
import usePersonaService from "@/api/persona_service";
import Loading from "@/components/Loading";
import Card from "@/components/Card";

const MyPersonasPage = () => {
    const { selectedTheme } = useSelector(
        (state: RootState) => state,
    );
    const { listPersonas } = usePersonaService();
    const windowWidth = useWindow();
    const [isLoading, setIsLoading] = useState(true);

    const [, setUserDevice] = useState(windowWidth);
    const [MyPersonas, setMyPersonas] = useState<IPersona[] | null>(null);
    const [selectedPersona, setSelectedPersona] = useState<IPersona | null>(
        null,
    );

    async function getData() {
        setIsLoading(true);
        try {
            const userId = localStorage.getItem("userID")
            const data = await listPersonas(userId);
            console.log(data)
            setMyPersonas(data);
        } catch (error) {
            setMyPersonas(null);
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        getData()
    }, []);

    useEffect(() => {
        setUserDevice(windowWidth);
    }, [windowWidth]);

    return (
        <div className="text-white/80 p-10 min-h-screen font-sans">
            <div className="max-w-7xl flex flex-col gap-10">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-white/60 bg-linear-to-r from-white to-white/70 bg-clip-text">
                        Мои персоны
                    </h1>
                </div>

                {isLoading ? (
                    <Loading />
                ) : (
                    <div className="grid grid-cols-1 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-6">
                        <motion.button
                            className={`${selectedTheme.options.middleground} backdrop-blur-sm rounded-3xl p-6 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-500 border-2 border-white/30 hover:border-4 hover:border-white group custom-border-card min-h-[300px] flex flex-col items-center justify-center gap-4`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => {
                                setSelectedPersona({
                                    id: 0,
                                });
                            }}
                        >
                            <div className="relative group">
                                <div className="bg-linear-to-br from-[#7F6AAD]/60 to-[#5F4B8B]/60 rounded-2xl p-3 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                                    <Image
                                        src={addIcon}
                                        alt="add-icon"
                                        width={80}
                                        height={80}
                                        className="transition-all duration-500 group-hover:rotate-90"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-white/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                            <span className="text-xl font-semibold text-white bg-linear-to-r from-white to-white/70 bg-clip-text">
                                Добавить персону
                            </span>
                        </motion.button>

                        {MyPersonas &&
                            MyPersonas.length > 0 ?
                            MyPersonas.map((persona) => (
                                <Card
                                    entity={persona}
                                    fun={setSelectedPersona}
                                    arg={persona}
                                    key={String(persona.id)}
                                />
                            )) : <div className="flex flex-col justify-center items-center mt-10">
                                <p>Похоже у вас нет персон :/</p>
                                <p>Создайте персону для общения</p>
                            </div>}
                    </div>
                )}
            </div>

            {selectedPersona !== null ? (
                selectedPersona.id !== 0 ? (
                    <PersonaSettings
                        initialPersona={selectedPersona}
                        setSelectedPersona={setSelectedPersona}
                        updatePersonasList={getData}
                    />
                ) : (
                    <NewPersonaSettings
                        setSelectedPersona={setSelectedPersona}
                        myPersonas={MyPersonas}
                        updatePersonasList={getData}
                    />
                )
            ) : null}            
        </div>
    );
};

export default MyPersonasPage;
