"use client";
import { useEffect, useState } from "react";
import {
    Logo,
    collapseIcon,
    ExitIcon,
    QuestionIcon,
    ThemesIcon,
    BotIcon,
    PersonaIcon,
    ChatIcon,
} from "../assets/images/images";
import { motion } from "motion/react";
import ThemesList from "./ThemesList";
import Image from "next/image";
import { useWindow } from "@/hooks/window";
import Auth from "@/components/sidebar/Auth";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { auth, logout, showAuth } from "@/store/slices/userSlice";
import { useRouter } from "next/navigation";
import { setTheme } from "@/store/slices/themeSlice";
import { RootState } from "@/store/store";
import { openMessage } from "@/store/slices/messageSlice";
import { clearCookie } from "@/api/graphql_client";

const Sidebar = () => {
    const windowWidth = useWindow();
    const { selectedTheme, user } = useSelector((state: RootState) => state);
    const [userDevice, setUserDevice] = useState(windowWidth);
    const [isCollapsed, setCollapse] = useState(true);
    const [openThemes, setOpenThemes] = useState(false);

    useEffect(() => {
        const userID = localStorage.getItem("userID");
        const username = localStorage.getItem("username");
        const avatarUrl = localStorage.getItem("avatarUrl");
        const theme = localStorage.getItem("theme");

        const data = {
            name: username,
            id: userID,
            avatarUrl: avatarUrl,
        };

        if (userID && username && avatarUrl) {
            dispatch(auth(data), setTheme(JSON.parse(theme)));
        }
    }, []);

    useEffect(() => {
        console.log(user.user)
    }, [user.user])

    function collapse() {
        setCollapse((isCollapsed) => !isCollapsed);
    }

    useEffect(() => {
        setUserDevice(windowWidth);
        setCollapse(windowWidth === "mobile");
    }, [windowWidth]);

    const dispatch = useDispatch();

    async function logOut(event: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
        event.preventDefault();

        await clearCookie()
        localStorage.clear()
        
        dispatch(logout());
        router.replace("/");
        dispatch(openMessage("Вы вышли из аккаунта"));
    }

    const router = useRouter();
    function redirect(
        e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
        href: string,
    ) {
        e.preventDefault();
        if (!user.user) {
            dispatch(showAuth(true));
            return;
        }

        checkDevice(e, href);
    }

    function checkDevice(
        e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
        href: string,
    ) {
        e.preventDefault();
        if (userDevice === "mobile") {
            setCollapse(true);
        }
        router.push(href);
    }

    return (
        <>
            <motion.div
                className={`flex justify-between flex-col h-screen ${
                    userDevice === "mobile" ? "fixed w-screen" : "relative w-[18rem]"
                } ${
                    selectedTheme.options.middleground
                } border-r-[3px] border-white p-[10px] z-999 duration-100 sidebar-transition overflow-x-hidden`}
                animate={
                    userDevice === "mobile"
                        ? isCollapsed
                            ? {
                                  width: 0,
                                  padding: 0,
                              }
                            : {
                                  width: "100%",
                              }
                        : isCollapsed
                          ? {
                                width: 0,
                                padding: 0,
                            }
                          : {
                                width: "18rem",
                            }
                }
            >
                <div>
                    <button
                        onClick={(e) => checkDevice(e, "/")}
                        className={`overflow-x-hidden w-full relative group text-white rounded-[10px] p-[10px] flex items-center space-x-1`}
                    >
                        <Image
                            src={Logo}
                            alt="ari-logo"
                            width={30}
                            height={30}
                            className="group-hover:scale-110 z-10 group-hover:rotate-180 transition-all duration-350 ease-in-out"
                        />

                        <h1
                            className={`text-3xl z-10 font-extrabold mt-0.5 whitespace-nowrap transition-all group-hover:text-black duration-350 ease-in-out`}
                            id="logo"
                        >
                            ARI-ai
                        </h1>
                        <div className="absolute z-0 inset-0 bg-white rounded-b-xl transition-all duration-350 ease-in-out h-0 w-full group-hover:h-full"></div>
                    </button>

                    <div className={`flex flex-col p-1 pt-5 space-y-1`}>
                        <button
                            onClick={(e) => redirect(e, "/chats")}
                            className={`w-full group relative hover:text-black duration-350 ease-in-out flex items-center text-white transition p-3 space-x-2 rounded-xs`}
                        >
                            <ChatIcon />
                            <p className={`whitespace-nowrap z-1`}>Чаты</p>
                            <div className="absolute z-0 rounded-r-[10px] inset-0 w-0 bg-white transition-all duration-350 ease-in-out group-hover:w-full" />
                        </button>
                        <button
                            onClick={(e) => redirect(e, "/mybots")}
                            className={`w-full group relative hover:text-black duration-350 ease-in-out flex items-center text-white transition p-3 space-x-2 rounded-xs`}
                        >
                            <BotIcon />
                            <p className={`whitespace-nowrap z-1`}>
                                Редактор ботов
                            </p>
                            <div className="absolute z-0 rounded-r-[10px] inset-0 w-0 bg-white transition-all duration-350 ease-in-out group-hover:w-full" />
                        </button>
                        <button
                            onClick={(e) => redirect(e, "/mypersonas")}
                            className={`w-full group relative hover:text-black duration-350 ease-in-out flex items-center text-white transition p-3 space-x-2 rounded-xs`}
                        >
                            <PersonaIcon />
                            <p className={`whitespace-nowrap z-1`}>
                                Редактор персон
                            </p>
                            <div className="absolute z-0 rounded-r-[10px] inset-0 w-0 bg-white transition-all duration-350 ease-in-out group-hover:w-full" />
                        </button>
                    </div>
                </div>

                <button
                    className={` collaps-btn cursor-pointer z-999 bg-white rounded-full flex justify-center items-center fixed ${
                        userDevice === "mobile"
                            ? `opacity-50 w-12 h-12 top-4 right-4`
                            : "w-8 h-12 top-[45%] left-4"
                    }`}
                    onClick={() => {
                        collapse();
                    }}
                >
                    <motion.div
                        animate={
                            isCollapsed
                                ? {
                                      rotate: 180,
                                  }
                                : {
                                      rotate: 0,
                                  }
                        }
                    >
                        <Image
                            className={`${
                                userDevice === "mobile" && "w-20 h-20"
                            }`}
                            src={collapseIcon}
                            alt="collapse-icon"
                            width={30}
                            height={30}
                            style={{ minWidth: 30 + "px" }}
                        />
                    </motion.div>
                </button>

                <div className={`flex flex-col space-y-1 relative`}>
                    <button
                        onClick={() =>
                            setOpenThemes((openThemes) => !openThemes)
                        }
                        className={`w-full group relative hover:text-black duration-350 ease-in-out flex items-center text-white transition p-3 space-x-2 rounded-xs`}
                    >
                        <ThemesIcon />
                        <p className={`whitespace-nowrap z-1`}>Темы</p>
                        <div className="absolute z-0 rounded-r-[10px] inset-0 w-0 bg-white transition-all duration-350 ease-in-out group-hover:w-full" />
                    </button>
                    <ThemesList isOpen={openThemes} setOpen={setOpenThemes} />
                    <button
                        onClick={(e) => redirect(e, "/help")}
                        className={`w-full group relative hover:text-black duration-350 ease-in-out flex items-center text-white transition p-3 space-x-2 rounded-xs`}
                    >
                        <QuestionIcon />
                        <p className={`whitespace-nowrap z-1`}>Нужна помощь?</p>
                        <div className="absolute z-0 rounded-r-[10px] inset-0 w-0 bg-white transition-all duration-350 ease-in-out group-hover:w-full" />
                    </button>

                    <div
                        className={`text-white rounded-[10px] p-[10px] flex items-center justify-between space-x-1 overflow-x-hidden`}
                    >
                        {user.user ? (
                            <>
                                <div className="max-w-[85%] hover:bg-amber-50 rounded-[5px]">
                                    <button
                                        onClick={(e) => redirect(e, "/profile")}
                                        className="max-w-full hover:bg-white hover:text-black flex grow items-center space-x-2 pr-2 rounded-xs"
                                    >
                                        {user.user.avatarURL?.link && (
                                            <Image
                                                src={user.user.avatarURL.link}
                                                alt="avatar"
                                                width={40}
                                                height={40}
                                                className="rounded-full object-cover"
                                            />
                                        )}
                                        <p
                                            className={`whitespace-nowrap overflow-x-hidden`}
                                        >
                                            {user.user.username}
                                        </p>
                                    </button>
                                </div>
                                <button
                                    className="hover:bg-white hover:scale-150 transition duration-200 ease-in-out group hover:text-black rounded-xs min-w-[20px] min-h-[20px]"
                                    onClick={(e) => logOut(e)}
                                >
                                    <ExitIcon />
                                </button>
                            </>
                        ) : (
                            <>
                                <p className="whitespace-nowrap">Гость</p>
                                <button
                                    className="hover:bg-white transition duration-200 ease-in-out hover:scale-200 group hover:text-black rounded-xs min-w-[20px] min-h-[20px]"
                                    onClick={() => dispatch(showAuth(true))}
                                >
                                    <ExitIcon />
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </motion.div>
            {!user.user && user.isAuth && <Auth />}
        </>
    );
};

export default Sidebar;
