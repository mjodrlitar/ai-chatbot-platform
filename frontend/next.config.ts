import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

module.exports = {
	images: {
		remotePatterns: [
			{
				protocol: "http",
				hostname: "127.0.0.1",
				port: "8000",
				pathname: "/**",
			},
			{
				protocol: "https",
				hostname: "via.placeholder.com",
			},
			{
				protocol: "http",
				hostname: "localhost",
				port: "8088",
				pathname: "/uploads/**"
			}
		],
	},
};

export default nextConfig;
