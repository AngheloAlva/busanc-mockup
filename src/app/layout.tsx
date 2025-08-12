import "@fontsource-variable/manrope"
import "./globals.css"

import type { Metadata } from "next"

export const metadata: Metadata = {
	title: "Busanc - Login",
	description: "Busanc - Login",
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="en">
			<body className={`font-general antialiased`}>{children}</body>
		</html>
	)
}
