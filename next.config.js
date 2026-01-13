/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	output: 'export',
	trailingSlash: true,
	eslint: {
		ignoreDuringBuilds: true,
	},
	images: {
		unoptimized: true,
		remotePatterns: [
			{
				protocol: "http",
				hostname: "192.168.18.51",
				port: "8000",
				pathname: "/**",
			},
			// Allow localhost for local development
			{
				protocol: "http",
				hostname: "localhost",
				port: "8000",
				pathname: "/**",
			},
			{
				protocol: "http",
				hostname: "127.0.0.1",
				port: "8000",
				pathname: "/**",
			},
		],
	},
	generateBuildId: () => 'build',
	skipTrailingSlashRedirect: true,
};

module.exports = nextConfig;
