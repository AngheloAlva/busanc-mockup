"use client"

import * as React from "react"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Eye, Calendar, User, FileText, Building2, AlertTriangle } from "lucide-react"

interface Proyecto {
	id: number
	nombre: string
	estado: string
	fechaInicio: string
	fechaFin: string
	prioridad: string
	avance: number
	cliente: string
	maestra: string
	numeroOC: string | null
	numeroOCExterna: string | null
	numeroSC: string
	fechaOC: string | null
	fechaDespacho: string | null
	responsable: string
	descripcion: string
}

interface ProyectoDetalleDialogProps {
	proyecto: Proyecto
}

const formatDate = (dateString: string | null) => {
	if (!dateString) return "-"
	return new Date(dateString).toLocaleDateString("es-CL")
}

export function ProyectoDetalleDialog({ proyecto }: ProyectoDetalleDialogProps) {
	const getPriorityIcon = () => {
		if (proyecto.prioridad.toLowerCase() === "urgente") {
			return <AlertTriangle className="mr-1 h-3 w-3" />
		}
		return null
	}

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button variant="ghost" size="icon">
					<Eye className="text-muted-foreground h-4 w-4" />
					<span className="sr-only">Ver detalles</span>
				</Button>
			</DialogTrigger>

			<DialogContent className="h-full max-h-[90vh] w-full max-w-[90vw] p-4 sm:max-w-[90vw]">
				<ScrollArea className="h-full">
					<div>
						<DialogHeader>
							<DialogTitle className="text-2xl font-bold">{proyecto.nombre}</DialogTitle>
							<DialogDescription>Detalles completos del proyecto</DialogDescription>
						</DialogHeader>

						<div className="mt-6 space-y-6">
							{/* Estado y Prioridad */}
							<div className="flex items-center gap-4">
								<Badge>{proyecto.estado}</Badge>
								<Badge
									variant={
										proyecto.prioridad.toLowerCase() === "urgente" ? "destructive" : "secondary"
									}
								>
									{getPriorityIcon()}
									Prioridad {proyecto.prioridad}
								</Badge>
								<div className="ml-auto flex items-center gap-2">
									<span className="text-muted-foreground text-sm">Avance:</span>
									<Progress value={proyecto.avance} className="h-2 w-32" />
									<span className="text-sm font-medium">{proyecto.avance}%</span>
								</div>
							</div>

							<Separator />

							{/* Grid de información */}
							<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
								<div className="space-y-2">
									<h3 className="text-muted-foreground text-sm font-semibold">
										INFORMACIÓN GENERAL
									</h3>
									<div className="space-y-2">
										<div className="flex gap-2">
											<FileText className="text-muted-foreground h-4 w-4" />
											<span className="text-sm">SC: {proyecto.numeroSC}</span>
										</div>
										<div className="flex gap-2">
											<User className="text-muted-foreground h-4 w-4" />
											<span className="text-sm">Responsable: {proyecto.responsable}</span>
										</div>
										<div className="flex gap-2">
											<Building2 className="text-muted-foreground h-4 w-4" />
											<span className="text-sm">Cliente: {proyecto.cliente}</span>
										</div>
									</div>
								</div>

								<div className="space-y-2">
									<h3 className="text-muted-foreground text-sm font-semibold">FECHAS</h3>
									<div className="space-y-2">
										<div className="flex gap-2">
											<Calendar className="text-muted-foreground h-4 w-4" />
											<span className="text-sm">Inicio: {formatDate(proyecto.fechaInicio)}</span>
										</div>
										<div className="flex gap-2">
											<Calendar className="text-muted-foreground h-4 w-4" />
											<span className="text-sm">Fin: {formatDate(proyecto.fechaFin)}</span>
										</div>
										<div className="flex gap-2">
											<Calendar className="text-muted-foreground h-4 w-4" />
											<span className="text-sm">
												Despacho: {formatDate(proyecto.fechaDespacho)}
											</span>
										</div>
									</div>
								</div>

								<div className="space-y-2">
									<h3 className="text-muted-foreground text-sm font-semibold">
										ÓRDENES Y PRESUPUESTO
									</h3>
									<div className="space-y-2">
										<div className="flex gap-2">
											<FileText className="text-muted-foreground h-4 w-4" />
											<span className="text-sm">Maestra: {proyecto.maestra}</span>
										</div>
										<div className="flex gap-2">
											<FileText className="text-muted-foreground h-4 w-4" />
											<span className="text-sm">OC: {proyecto.numeroOC || "-"}</span>
										</div>
										<div className="flex gap-2">
											<FileText className="text-muted-foreground h-4 w-4" />
											<span className="text-sm">OC Externa: {proyecto.numeroOCExterna || "-"}</span>
										</div>
									</div>
								</div>
							</div>

							<Separator />

							{/* Descripción */}
							<div className="space-y-2">
								<h3 className="text-muted-foreground text-sm font-semibold">DESCRIPCIÓN</h3>
								<p className="text-muted-foreground text-sm">{proyecto.descripcion}</p>
							</div>
						</div>
					</div>
				</ScrollArea>
			</DialogContent>
		</Dialog>
	)
}
