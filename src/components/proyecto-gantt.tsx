"use client"

import { EyeIcon, LinkIcon, TrashIcon } from "lucide-react"
import { faker } from "@faker-js/faker"
import groupBy from "lodash.groupby"
import { useState } from "react"
import {
	GanttToday,
	GanttHeader,
	GanttMarker,
	GanttSidebar,
	GanttProvider,
	GanttTimeline,
	GanttSidebarItem,
	GanttFeatureItem,
	GanttFeatureList,
	GanttSidebarGroup,
	GanttFeatureListGroup,
	GanttCreateMarkerTrigger,
} from "@/components/ui/gantt"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
	ContextMenu,
	ContextMenuItem,
	ContextMenuTrigger,
	ContextMenuContent,
} from "@/components/ui/context-menu"

const statuses = [
	{ id: faker.string.uuid(), name: "Planificado", color: "#6B7280" },
	{ id: faker.string.uuid(), name: "En Proceso", color: "#F59E0B" },
	{ id: faker.string.uuid(), name: "Completado", color: "#10B981" },
	{ id: faker.string.uuid(), name: "En Revisión", color: "#8B5CF6" },
	{ id: faker.string.uuid(), name: "En Espera", color: "#EF4444" },
]

const users = [
	{
		id: "USR-005",
		name: "Carlos Rodríguez",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=carlos",
	},
	{
		id: "USR-002",
		name: "María González",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
	},
	{
		id: "USR-003",
		name: "Juan Pérez",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=juan",
	},
	{
		id: "USR-004",
		name: "Ana Silva",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ana",
	},
	{
		id: "USR-005",
		name: "Pedro Martínez",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=pedro",
	},
	{
		id: "USR-006",
		name: "Lucía Fernández",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=lucia",
	},
	{
		id: "USR-007",
		name: "Roberto López",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=roberto",
	},
	{
		id: "USR-008",
		name: "Carmen Díaz",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=carmen",
	},
	{
		id: "USR-009",
		name: "Diego Morales",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=diego",
	},
	{
		id: "USR-050",
		name: "Isabel Torres",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=isabel",
	},
	{
		id: "USR-051",
		name: "Andrés Castro",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=andres",
	},
	{
		id: "USR-052",
		name: "Patricia Rojas",
		image: "https://api.dicebear.com/7.x/avataaars/svg?seed=patricia",
	},
]

const exampleGroups = [
	{ id: "1", name: "Diseño e Ingeniería" },
	{ id: "2", name: "Preparación del Sitio" },
	{ id: "3", name: "Construcción Civil" },
	{ id: "4", name: "Instalación Mecánica" },
	{ id: "5", name: "Instalación Eléctrica" },
	{ id: "6", name: "Pruebas y Puesta en Marcha" },
]
const exampleFeatures = [
	{
		id: "1",
		name: "Análisis de requerimientos técnicos",
		startAt: new Date("2025-05-15"),
		endAt: new Date("2025-05-25"),
		status: statuses[2],
		owner: users[0],
		group: exampleGroups[0],
	},
	{
		id: "2",
		name: "Diseño de planos estructurales",
		startAt: new Date("2025-05-26"),
		endAt: new Date("2025-06-15"),
		status: statuses[2],
		owner: users[1],
		group: exampleGroups[0],
	},
	{
		id: "3",
		name: "Cálculos de resistencia de materiales",
		startAt: new Date("2025-06-10"),
		endAt: new Date("2025-06-28"),
		status: statuses[2],
		owner: users[2],
		group: exampleGroups[0],
	},
	{
		id: "4",
		name: "Excavación y nivelación",
		startAt: new Date("2025-07-05"),
		endAt: new Date("2025-10-20"),
		status: statuses[2],
		owner: users[3],
		group: exampleGroups[1],
	},
	{
		id: "5",
		name: "Instalación de servicios básicos",
		startAt: new Date("2025-07-15"),
		endAt: new Date("2025-09-15"),
		status: statuses[2],
		owner: users[4],
		group: exampleGroups[1],
	},
	{
		id: "6",
		name: "Fundaciones y cimentaciones",
		startAt: new Date("2025-08-05"),
		endAt: new Date("2025-10-25"),
		status: statuses[2],
		owner: users[0],
		group: exampleGroups[2],
	},
	{
		id: "7",
		name: "Estructura de hormigón armado",
		startAt: new Date("2025-08-20"),
		endAt: new Date("2025-10-15"),
		status: statuses[1],
		owner: users[1],
		group: exampleGroups[2],
	},
	{
		id: "8",
		name: "Montaje de estructuras metálicas",
		startAt: new Date("2025-08-10"),
		endAt: new Date("2025-10-05"),
		status: statuses[0],
		owner: users[2],
		group: exampleGroups[3],
	},
	{
		id: "9",
		name: "Instalación de equipos principales",
		startAt: new Date("2025-08-25"),
		endAt: new Date("2025-10-20"),
		status: statuses[0],
		owner: users[3],
		group: exampleGroups[3],
	},
	{
		id: "10",
		name: "Cableado y conexiones eléctricas",
		startAt: new Date("2025-09-05"),
		endAt: new Date("2025-11-25"),
		status: statuses[0],
		owner: users[4],
		group: exampleGroups[4],
	},
	{
		id: "11",
		name: "Pruebas de funcionamiento",
		startAt: new Date("2025-09-20"),
		endAt: new Date("2025-11-28"),
		status: statuses[0],
		owner: users[0],
		group: exampleGroups[5],
	},
	{
		id: "12",
		name: "Documentación y entrega",
		startAt: new Date("2025-09-25"),
		endAt: new Date("2025-12-30"),
		status: statuses[0],
		owner: users[1],
		group: exampleGroups[5],
	},
]

const exampleMarkers = [
	{
		id: "1",
		date: new Date("2025-05-05"),
		label: "Inicio de Construcción",
		className: "bg-blue-100 text-blue-900",
	},
	{
		id: "2",
		date: new Date("2025-07-15"),
		label: "Revisión de Avance 50%",
		className: "bg-green-100 text-green-900",
	},
	{
		id: "3",
		date: new Date("2025-08-15"),
		label: "Pre-entrega",
		className: "bg-orange-100 text-orange-900",
	},
	{
		id: "4",
		date: new Date("2025-09-30"),
		label: "Entrega Final",
		className: "bg-purple-100 text-purple-900",
	},
]

const ProyectoGantt = () => {
	const [features, setFeatures] = useState(exampleFeatures)
	const groupedFeatures = groupBy(features, "group.name")
	const sortedGroupedFeatures = Object.fromEntries(
		Object.entries(groupedFeatures).sort(([nameA], [nameB]) => nameA.localeCompare(nameB))
	)
	const handleViewFeature = (id: string) => console.log(`Feature selected: ${id}`)
	const handleCopyLink = (id: string) => console.log(`Copy link: ${id}`)
	const handleRemoveFeature = (id: string) =>
		setFeatures((prev) => prev.filter((feature) => feature.id !== id))
	const handleRemoveMarker = (id: string) => console.log(`Remove marker: ${id}`)
	const handleCreateMarker = (date: Date) => console.log(`Create marker: ${date.toISOString()}`)
	const handleMoveFeature = (id: string, startAt: Date, endAt: Date | null) => {
		if (!endAt) {
			return
		}
		setFeatures((prev) =>
			prev.map((feature) => (feature.id === id ? { ...feature, startAt, endAt } : feature))
		)
	}
	const handleAddFeature = (date: Date) => console.log(`Add feature: ${date.toISOString()}`)
	return (
		<GanttProvider
			className="max-h-[59dvh] max-w-[93dvw] border"
			onAddItem={handleAddFeature}
			range="monthly"
			zoom={100}
		>
			<GanttSidebar>
				{Object.entries(sortedGroupedFeatures).map(([group, features]) => (
					<GanttSidebarGroup key={group} name={group}>
						{features.map((feature) => (
							<GanttSidebarItem
								feature={feature}
								key={feature.id}
								onSelectItem={handleViewFeature}
							/>
						))}
					</GanttSidebarGroup>
				))}
			</GanttSidebar>

			<GanttTimeline>
				<GanttHeader />

				<GanttFeatureList>
					{Object.entries(sortedGroupedFeatures).map(([group, features]) => (
						<GanttFeatureListGroup key={group}>
							{features.map((feature) => (
								<div className="flex" key={feature.id}>
									<ContextMenu>
										<ContextMenuTrigger asChild>
											<button onClick={() => handleViewFeature(feature.id)} type="button">
												<GanttFeatureItem onMove={handleMoveFeature} {...feature}>
													<p className="flex-1 truncate text-xs">{feature.name}</p>
													{feature.owner && (
														<Avatar className="h-4 w-4">
															<AvatarImage src={feature.owner.image} />
															<AvatarFallback>{feature.owner.name?.slice(0, 2)}</AvatarFallback>
														</Avatar>
													)}
												</GanttFeatureItem>
											</button>
										</ContextMenuTrigger>
										<ContextMenuContent>
											<ContextMenuItem
												className="flex items-center gap-2"
												onClick={() => handleViewFeature(feature.id)}
											>
												<EyeIcon className="text-muted-foreground" size={16} />
												View feature
											</ContextMenuItem>
											<ContextMenuItem
												className="flex items-center gap-2"
												onClick={() => handleCopyLink(feature.id)}
											>
												<LinkIcon className="text-muted-foreground" size={16} />
												Copy link
											</ContextMenuItem>
											<ContextMenuItem
												className="text-destructive flex items-center gap-2"
												onClick={() => handleRemoveFeature(feature.id)}
											>
												<TrashIcon size={16} />
												Remove from roadmap
											</ContextMenuItem>
										</ContextMenuContent>
									</ContextMenu>
								</div>
							))}
						</GanttFeatureListGroup>
					))}
				</GanttFeatureList>
				{exampleMarkers.map((marker) => (
					<GanttMarker key={marker.id} {...marker} onRemove={handleRemoveMarker} />
				))}
				<GanttToday />
				<GanttCreateMarkerTrigger onCreateMarker={handleCreateMarker} />
			</GanttTimeline>
		</GanttProvider>
	)
}
export default ProyectoGantt
