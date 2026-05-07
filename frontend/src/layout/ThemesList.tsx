import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IsOpen } from "@/interfaces/interfaces";
import { useDispatch, useSelector } from "react-redux";
import { Theme } from "@/types/types";
import { themes } from "@/utils/themes";
import { RootState } from "@reduxjs/toolkit/query";
import { setTheme } from "@/store/slices/themeSlice";

const ThemesList = ({ isOpen, setOpen }: IsOpen) => {
    const [isThemesOpen, setThemesOpen] = useState(false);
    const { selectedTheme } = useSelector((state: RootState) => {
        return state;
    });

    const dispatch = useDispatch();
    const themesList = Object.values(themes.themes);

    function switchThemes(theme) {
        localStorage.setItem("theme", JSON.stringify(theme));
        dispatch(setTheme({ theme: theme.name, options: theme.options }));

        close();
    }

    useEffect(() => {
        setTimeout(() => {
            setThemesOpen(isOpen);
        }, 50);

        if (!isOpen) {
            setThemesOpen(false);
        } else {
            document.addEventListener("click", touch);
        }
    }, [isOpen]);

    function touch(event: MouseEvent) {
        event.preventDefault();

        if (
            !listRef.current?.contains(event.target as Node) &&
            listRef.current != event.target
        ) {
            close();
        }
    }

    function close() {
        document.removeEventListener("click", touch);

        setThemesOpen(!isThemesOpen);
        setOpen(false);
    }

    const listRef = useRef<HTMLDivElement>(null);

    return (
        <motion.div
            ref={listRef}
            id="themes-list"
            className={`${
                !isOpen && "hidden"
            } fixed bg-white rounded-[5px] p-3 flex flex-col space-y-2`}
            animate={
                isOpen
                    ? {
                          width: "fit-content",
                          height: "fit-content",
                          x: "120%",
                          y: "-50%",
                      }
                    : {
                          width: 0,
                          height: 0,
                          x: 0,
                          y: 0,
                      }
            }
        >
            {isThemesOpen && (
                <>
                    {themesList.map((theme: Theme) => {
                        console.log(theme, selectedTheme);
                        return (
                            <button
                                key={theme.name}
                                className={`flex gap-10 rounded-[10px] p-2 hover:border-2 min-w-fit ${
                                    theme.name === selectedTheme.name &&
                                    "border-2 border-black bg-violet-100"
                                }`}
                                onClick={() => switchThemes(theme)}
                            >
                                <Image
                                    src={theme.src}
                                    alt={`${theme.name}-theme-icon`}
                                    width={25}
                                    height={25}
                                />
                                <p>{theme.name}</p>
                            </button>
                        );
                    })}
                </>
            )}
        </motion.div>
    );
};

export default ThemesList;
