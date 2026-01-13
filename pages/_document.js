import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
	return (
		<Html className="h-full bg-km-bg antialiased" lang="en">
			{/* <Head /> */}
			<Head />
			<body className="h-full">
				{/* <body className="h-full overflow-hidden"> */}
				<Main />
				<NextScript />
			</body>
		</Html>
	);
}
