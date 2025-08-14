"use client"

import Image from "next/image"
import Link from "next/link"

import * as React from "react"
import {
	IconBox,
	IconHelp,
	IconUsers,
	IconTruck,
	IconReport,
	IconSearch,
	IconBuilding,
	IconDatabase,
	IconSettings,
	IconFileWord,
	IconDashboard,
	IconListDetails,
	IconLayoutKanban,
} from "@tabler/icons-react"

import { NavSecondary } from "@/components/nav-secondary"
import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
	Sidebar,
	SidebarMenu,
	SidebarHeader,
	SidebarFooter,
	SidebarContent,
	SidebarMenuItem,
	SidebarMenuButton,
} from "@/components/ui/sidebar"

const data = {
	user: {
		name: "admin",
		email: "admin@busanc.com",
		avatar: "/avatars/shadcn.jpg",
	},
	navMain: [
		{
			title: "Dashboard",
			url: "/dashboard",
			icon: IconDashboard,
		},
		{
			title: "Solicitudes",
			url: "/dashboard/solicitudes",
			icon: IconListDetails,
		},
		{
			title: "Proyectos",
			url: "/dashboard/proyectos",
			icon: IconLayoutKanban,
		},
		{
			title: "Despacho",
			disabled: true,
			url: "#",
			icon: IconTruck,
		},
		{
			title: "Usuarios",
			url: "/dashboard/usuarios",
			icon: IconUsers,
		},
		{
			title: "Clientes",
			disabled: true,
			url: "#",
			icon: IconBuilding,
		},
		{
			title: "Inventario",
			disabled: true,
			url: "#",
			icon: IconBox,
		},
	],
	navSecondary: [
		{
			title: "Configuración",
			url: "#",
			icon: IconSettings,
		},
		{
			title: "Ayuda",
			url: "#",
			icon: IconHelp,
		},
		{
			title: "Buscar",
			url: "#",
			icon: IconSearch,
		},
	],
	documents: [
		{
			name: "Data Library",
			url: "#",
			icon: IconDatabase,
		},
		{
			name: "Reports",
			url: "#",
			icon: IconReport,
		},
		{
			name: "Word Assistant",
			url: "#",
			icon: IconFileWord,
		},
	],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	return (
		<Sidebar collapsible="icon" {...props}>
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton asChild className="data-[slot=sidebar-menu-button]:!-ml-5">
							<Link href="/dashboard">
								<Image src="/logo.avif" alt="Busanc" width={173} height={42} />
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>

			<SidebarContent>
				<NavMain items={data.navMain} />
				{/* <NavDocuments items={data.documents} /> */}
				<NavSecondary items={data.navSecondary} className="mt-auto" />
			</SidebarContent>
			<SidebarFooter>
				<NavUser user={data.user} />
			</SidebarFooter>
		</Sidebar>
	)
}
