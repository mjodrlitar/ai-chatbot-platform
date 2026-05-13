"use client";
import Message from "@/components/Message";
import { initTheme } from "@/store/slices/themeSlice";
import { RootState } from "@/store/store";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const Wrapper = ({ children }) => {
    const { selectedTheme, message } = useSelector((state: RootState) => state);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(initTheme());
    }, [dispatch]);

    return (
        <div className={`${selectedTheme.options.background} flex w-full`}>
            {children}
            {message.isOpen && <Message />}
        </div>
    );
};

export default Wrapper;
