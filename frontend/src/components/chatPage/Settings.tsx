import useProvidersService from "@/api/provider_service";
import { openMessage } from "@/store/slices/messageSlice";
import { RootState } from "@/store/store";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";

interface IProvider {
    id: string;
    providerName: string;
    apiKey: string;
    modelName: string;
    apiURL: string;
    customPrompt: string;
}

interface IGeneration {
    id: string;
    tokenMaximum: string;
    temperature: string;
    contextSize: string;
}

interface ISettingsProps {
    setOpenSettings: Dispatch<SetStateAction<boolean>>;
}

type SettingsType = "provider" | "generation";

export default function Settings({ setOpenSettings }: ISettingsProps) {
    const { selectedTheme } = useSelector((state: RootState) => state);
    const [selectedSettingsType, setSelectedSettingsType] =
        useState<SettingsType>("provider");
    const { getProvidersList: GET } = useProvidersService();
    const [isLoading, setLoading] = useState(true);
    const dispatch = useDispatch();

    async function getProvidersList() {
        setLoading(true);
        try {
            const userId = localStorage.getItem("userID");
            const response = await GET(userId);

            console.log(response);
        } catch (error) {
            console.error(error);
            dispatch(openMessage("Не удалось загрузить список провайдеров"));
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getProvidersList();
    }, []);

    function handleSave() {}

    if (isLoading) return;

    return (
        <div className="w-full h-full flex items-center justify-center backdrop-blur-2xl fixed top-0 left-0">
            <div
                className={`relative flex flex-col gap-10 p-10 items-center w-[90vw] md:w-[60vw] max-w-[600px] min-h-[400px] h-fit ${selectedTheme.options.middleground} ${selectedTheme.options.border} ${selectedTheme.options.text} rounded-xl`}
            >
                <h1>Настройки чата</h1>
                <div className="flex gap-3 w-full justify-evenly items-center">
                    <button
                        disabled={selectedSettingsType === "provider"}
                        onClick={() => setSelectedSettingsType("provider")}
                        className={`${selectedTheme.options.border} enabled:hover:bg-white enabled:hover:text-black disabled:opacity-50 disabled:cursor-none px-4 py-2 border rounded-sm flex justify-center items-center`}
                    >
                        Провайдер
                    </button>
                    <button
                        disabled={selectedSettingsType === "generation"}
                        onClick={() => setSelectedSettingsType("generation")}
                        className={`${selectedTheme.options.border} enabled:hover:bg-white enabled:hover:text-black disabled:opacity-50 disabled:cursor-none px-4 py-2 border rounded-sm flex justify-center items-center`}
                    >
                        Генерация
                    </button>
                </div>
                <form className="flex flex-col grow w-full justify-center items-center gap-5">
                    {selectedSettingsType === "provider" && (
                        <>
                            <label
                                htmlFor="provider"
                                className="space-y-3 w-full"
                            >
                                <p className="text-sm w-full">Провайдер</p>
                                <select
                                    name="provider"
                                    id="provider"
                                    className="border rounded-sm p-3 cursor-pointer w-full"
                                >
                                    <option
                                        value="chack"
                                        className="cursor-pointer"
                                    >
                                        тестовый провайдер
                                    </option>
                                </select>
                            </label>
                            <label
                                htmlFor="provider-name"
                                className="space-y-3 w-full"
                            >
                                <p className="text-sm w-full">Имя провайдера</p>
                                <select
                                    name="provider-name"
                                    id="provider-name"
                                    className="border rounded-sm p-3 cursor-pointer w-full"
                                >
                                    <option
                                        value="chack"
                                        className="cursor-pointer"
                                    >
                                        chutes
                                    </option>
                                </select>
                            </label>
                            <label
                                htmlFor="api-key"
                                className="space-y-3 w-full"
                            >
                                <p className="text-sm w-full">Ключ API</p>
                                <input
                                    type="password"
                                    className="w-full p-3 border rounded-sm"
                                    placeholder="API провайдера"
                                    value={
                                        "REDACTED"
                                    }
                                />
                            </label>
                            <label htmlFor="model" className="space-y-3 w-full">
                                <p className="text-sm w-full">Модель</p>
                                <select
                                    name="model"
                                    id="model"
                                    className="border rounded-sm p-3 cursor-pointer w-full"
                                >
                                    <option
                                        value="chack"
                                        className="cursor-pointer"
                                    >
                                        deepseek-ai/DeepSeek-V3.1-TEE
                                    </option>
                                </select>
                            </label>
                        </>
                    )}
                    {selectedSettingsType === "generation" && (
                        <>
                            <label
                                htmlFor="answer-tokens"
                                className="space-y-3 w-full mt-11"
                            >
                                <p className="text-sm w-full">
                                    Максимум токенов ответа
                                </p>
                                <input
                                    id="answer-tokens"
                                    type="number"
                                    className="w-full p-3 border rounded-sm"
                                    placeholder="Целое число"
                                    min={0}
                                    max={1000000000}
                                    value={512}
                                />
                            </label>
                            <label
                                htmlFor="temperature"
                                className="space-y-3 w-full"
                            >
                                <p className="text-sm w-full">Температура</p>
                                <input
                                    id="temperature"
                                    type="number"
                                    min={0.0}
                                    max={2.0}
                                    value={0.7}
                                    className="w-full p-3 border rounded-sm"
                                    placeholder="Целое число"
                                />
                            </label>
                            <label
                                htmlFor="context-tokens"
                                className="space-y-3 w-full mb-11"
                            >
                                <p className="text-sm w-full">
                                    Размер контекста
                                </p>
                                <input
                                    id="context-tokens"
                                    type="number"
                                    className="w-full p-3 border rounded-sm"
                                    placeholder="Количество токенов"
                                    min={0}
                                    max={1000000000}
                                    value={27000000}
                                />
                            </label>
                        </>
                    )}
                </form>
                <div className="flex justify-evenly items-center justify-self-end gap-5">
                    <button
                        onClick={() => setOpenSettings(false)}
                        className={`${selectedTheme.options.hoverBackground} px-4 py-2 border rounded-sm cursor-pointer flex justify-center items-center`}
                    >
                        Закрыть
                    </button>
                    <button
                        onClick={handleSave}
                        className={`${selectedTheme.options.hoverBackground} px-4 py-2 border rounded-sm cursor-pointer flex justify-center items-center`}
                    >
                        Сохранить
                    </button>
                </div>
            </div>
        </div>
    );
}
