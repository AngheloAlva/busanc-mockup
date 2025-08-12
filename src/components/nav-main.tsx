"use client"

import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

import {
	SidebarMenu,
	SidebarGroup,
	SidebarMenuItem,
	SidebarMenuButton,
	SidebarGroupContent,
} from "@/components/ui/sidebar"

import type { Icon } from "@tabler/icons-react"
import Link from "next/link"

export function NavMain({
	items,
}: {
	items: {
		icon?: Icon
		url: string
		title: string
		disabled?: boolean
	}[]
}) {
	const pathname = usePathname()

	return (
		<SidebarGroup>
			<SidebarGroupContent className="flex flex-col gap-2">
				<SidebarMenu>
					{items.map((item) => (
						<SidebarMenuItem
							key={item.title}
							className={cn({
								"bg-primary rounded-lg font-bold text-white": pathname === item.url,
							})}
						>
							<Link href={item.url}>
								<SidebarMenuButton tooltip={item.title} disabled={item.disabled}>
									{item.icon && <item.icon />}
									<span>{item.title}</span>
								</SidebarMenuButton>
							</Link>
						</SidebarMenuItem>
					))}
				</SidebarMenu>
			</SidebarGroupContent>
		</SidebarGroup>
	)
}
