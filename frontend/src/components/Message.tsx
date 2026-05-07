import { closeIcon } from "@/assets/images/images";
import { closeMessage } from "@/store/slices/messageSlice";
import { RootState } from "@reduxjs/toolkit/query";
import { motion } from "motion/react";
import Image from "next/image";
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

const Message = () => {
    const { message, selectedTheme } = useSelector((state: RootState) => state);
    const dispatch = useDispatch();

    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(closeMessage());
        }, 5000);
        return () => clearTimeout(timer);
    }, [dispatch]);

    function close() {
        dispatch(closeMessage());
    }

    return (
        <motion.div
            className={`flex justify-between gap-3 fixed right-5 bottom-5 rounded-xl border p-3 ${selectedTheme.options.border} ${selectedTheme.options.background}`}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.4, type: "spring" }}
        >
            <p className={selectedTheme.options.text}>{message.text}</p>
            <button onClick={() => close()}>
                <Image
                    src={closeIcon}
                    alt="close-icon"
                    width={20}
                    height={20}
                />
            </button>
        </motion.div>
    );
};

export default Message;
