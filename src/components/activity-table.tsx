"use client"

import * as React from "react"
import { FileText, Briefcase, Users, Clock, AlertCircle, CheckCircle } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import data from "@/app/dashboard/data.json"
import { IconUser } from "@tabler/icons-react"

const getIconForType = (tipo: string) => {
	switch (tipo) {
		case "Solicitud":
			return <FileText className="h-4 w-4" />
		case "Proyecto":
			return <Briefcase className="h-4 w-4" />
		case "Usuario":
			return <Users className="h-4 w-4" />
		default:
			return <FileText className="h-4 w-4" />
	}
}

const getStatusIcon = (estado: string) => {
	switch (estado) {
		case "Completado":
		case "Finalizado":
			return <CheckCircle className="h-4 w-4 text-green-600" />
		case "En Proceso":
		case "En Desarrollo":
		case "En Revisión":
			return <Clock className="h-4 w-4 text-blue-600" />
		case "Pendiente":
		case "En Planificación":
			return <AlertCircle className="h-4 w-4 text-yellow-600" />
		case "Aprobado":
			return <CheckCircle className="h-4 w-4 text-green-600" />
		default:
			return <Clock className="h-4 w-4 text-gray-600" />
	}
}

const getPriorityVariant = (
	prioridad: string
): "default" | "secondary" | "destructive" | "outline" => {
	switch (prioridad) {
		case "Urgente":
			return "destructive"
		case "Alta":
			return "default"
		case "Normal":
			return "secondary"
		case "Baja":
			return "outline"
		default:
			return "outline"
	}
}

export function ActivityTable() {
	const actividadReciente = data.actividadReciente

	return (
		<div className="rounded-md border">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className="w-[50px]">Tipo</TableHead>
						<TableHead>Descripción</TableHead>
						<TableHead>Estado</TableHead>
						<TableHead>Prioridad</TableHead>
						<TableHead>Responsable</TableHead>
						<TableHead className="text-right">Fecha</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{actividadReciente.map((item) => (
						<TableRow key={item.id}>
							<TableCell>
								<div className="text-muted-foreground flex items-center justify-center">
									{getIconForType(item.tipo)}
								</div>
							</TableCell>
							<TableCell className="font-medium">
								<div className="flex flex-col">
									<span className="text-sm">{item.titulo}</span>
									<span className="text-muted-foreground text-xs">{item.tipo}</span>
								</div>
							</TableCell>
							<TableCell>
								<Badge variant="outline" className="text-muted-foreground px-1.5">
									{getStatusIcon(item.estado)}
									{item.estado}
								</Badge>
							</TableCell>
							<TableCell>
								<Badge variant={getPriorityVariant(item.prioridad)}>{item.prioridad}</Badge>
							</TableCell>
							<TableCell className="text-muted-foreground flex items-center gap-1 text-sm">
								<IconUser className="size-3" />
								{item.responsable}
							</TableCell>
							<TableCell className="text-muted-foreground text-right text-sm">
								{new Date(item.fecha).toLocaleDateString("es-ES", {
									day: "numeric",
									month: "short",
									year: "numeric",
								})}
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	)
}
