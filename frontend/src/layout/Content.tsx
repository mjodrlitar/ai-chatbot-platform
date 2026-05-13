"use client";
import React from "react";

const Content = ({ children }: { children: React.ReactNode }) => {
	return (
		<div
			className={`max-h-[100vh] relative overflow-y-scroll w-full grow flex flex-col space-y-10`}
		>
			{children}
		</div>
	);
};

export default Content;
