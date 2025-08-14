"use client"

import { CalendarIcon } from "lucide-react"
import { es } from "date-fns/locale"
import { format } from "date-fns"
import * as React from "react"

import { cn } from "@/lib/utils"

import { Textarea } from "@/components/ui/textarea"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { FileUpload } from "@/components/ui/file-upload"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
	Dialog,
	DialogTitle,
	DialogFooter,
	DialogHeader,
	DialogContent,
	DialogDescription,
} from "@/components/ui/dialog"
import {
	Select,
	SelectItem,
	SelectValue,
	SelectTrigger,
	SelectContent,
} from "@/components/ui/select"

interface ProyectoFormDialogProps {
	open: boolean
	onOpenChange: (open: boolean) => void
}

export function ProyectoFormDialog({ open, onOpenChange }: ProyectoFormDialogProps) {
	const [fechaInicio, setFechaInicio] = React.useState<Date>()
	const [fechaFin, setFechaFin] = React.useState<Date>()
	const [fechaOC, setFechaOC] = React.useState<Date>()
	const [fechaDespacho, setFechaDespacho] = React.useState<Date>()
	const [uploadedFiles, setUploadedFiles] = React.useState<File[]>([])

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		const proyectoData = {
			fechaInicio: fechaInicio ? format(fechaInicio, "yyyy-MM-dd") : null,
			fechaFin: fechaFin ? format(fechaFin, "yyyy-MM-dd") : null,
			fechaOC: fechaOC ? format(fechaOC, "yyyy-MM-dd") : null,
			fechaDespacho: fechaDespacho ? format(fechaDespacho, "yyyy-MM-dd") : null,
			archivos: uploadedFiles.map((file) => ({
				nombre: file.name,
				tamaño: file.size,
				tipo: file.type,
			})),
		}
		console.log("Nuevo proyecto:", proyectoData)
		console.log("Archivos subidos:", uploadedFiles)

		// Resetear formulario
		setFechaInicio(undefined)
		setFechaFin(undefined)
		setFechaOC(undefined)
		setFechaDespacho(undefined)
		setUploadedFiles([])
		onOpenChange(false)
	}

	const handleFilesChange = (files: File[]) => {
		setUploadedFiles(files)
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto sm:max-w-3xl">
				<DialogHeader>
					<DialogTitle>Nuevo Proyecto</DialogTitle>
					<DialogDescription>Complete los campos para crear el proyecto</DialogDescription>
				</DialogHeader>

				<form onSubmit={handleSubmit} className="mt-2 space-y-4">
					<div className="grid grid-cols-2 gap-4 md:grid-cols-3">
						<div className="space-y-2">
							<Label htmlFor="nombre">Nombre del Proyecto</Label>
							<Input id="nombre" placeholder="Ingrese el nombre" required />
						</div>

						<div className="space-y-2">
							<Label htmlFor="cliente">Cliente</Label>
							<Select>
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Seleccione cliente" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="mlp">Minera Los Pelambres</SelectItem>
									<SelectItem value="codelco">Codelco División Andina</SelectItem>
									<SelectItem value="anglo">Anglo American</SelectItem>
									<SelectItem value="bhp">BHP Escondida</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="space-y-2">
							<Label htmlFor="responsable">Responsable</Label>
							<Select>
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Seleccione responsable" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="cr">Carlos Rodríguez</SelectItem>
									<SelectItem value="mg">María González</SelectItem>
									<SelectItem value="jp">Juan Pérez</SelectItem>
									<SelectItem value="as">Ana Silva</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="space-y-2">
							<Label htmlFor="maestra">Maestra</Label>
							<Input id="maestra" placeholder="Número de maestra" />
						</div>

						<div className="space-y-2">
							<Label htmlFor="estado">Estado</Label>
							<Select defaultValue="planificacion">
								<SelectTrigger className="w-full">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="planificacion">En Planificación</SelectItem>
									<SelectItem value="desarrollo">En Desarrollo</SelectItem>
									<SelectItem value="completado">Completado</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="space-y-2">
							<Label htmlFor="prioridad">Prioridad</Label>
							<Select defaultValue="normal">
								<SelectTrigger className="w-full">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="baja">Baja</SelectItem>
									<SelectItem value="normal">Normal</SelectItem>
									<SelectItem value="alta">Alta</SelectItem>
									<SelectItem value="urgente">Urgente</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="space-y-2">
							<Label>Fecha de Inicio</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className={cn(
											"w-full justify-start text-left font-normal",
											!fechaInicio && "text-muted-foreground"
										)}
									>
										<CalendarIcon className="mr-2 h-4 w-4" />
										{fechaInicio ? (
											format(fechaInicio, "PPP", { locale: es })
										) : (
											<span>Seleccione fecha</span>
										)}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0" align="start">
									<Calendar
										mode="single"
										selected={fechaInicio}
										onSelect={setFechaInicio}
										initialFocus
										locale={es}
									/>
								</PopoverContent>
							</Popover>
						</div>

						<div className="space-y-2">
							<Label>Fecha de Fin</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className={cn(
											"w-full justify-start text-left font-normal",
											!fechaFin && "text-muted-foreground"
										)}
									>
										<CalendarIcon className="mr-2 h-4 w-4" />
										{fechaFin ? (
											format(fechaFin, "PPP", { locale: es })
										) : (
											<span>Seleccione fecha</span>
										)}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0" align="start">
									<Calendar
										mode="single"
										selected={fechaFin}
										onSelect={setFechaFin}
										initialFocus
										locale={es}
									/>
								</PopoverContent>
							</Popover>
						</div>

						<div className="space-y-2">
							<Label htmlFor="numeroOC">N° OC Interna</Label>
							<Input id="numeroOC" placeholder="Número de OC interna" />
						</div>

						<div className="space-y-2">
							<Label htmlFor="numeroOCExterna">N° OC Externa</Label>
							<Input id="numeroOCExterna" placeholder="Número de OC externa" />
						</div>

						<div className="space-y-2">
							<Label htmlFor="numeroSC">N° SC</Label>
							<Input id="numeroSC" placeholder="Número de SC" />
						</div>

						<div className="space-y-2">
							<Label>Fecha OC</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className={cn(
											"w-full justify-start text-left font-normal",
											!fechaOC && "text-muted-foreground"
										)}
									>
										<CalendarIcon className="mr-2 h-4 w-4" />
										{fechaOC ? (
											format(fechaOC, "PPP", { locale: es })
										) : (
											<span>Seleccione fecha</span>
										)}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0" align="start">
									<Calendar
										mode="single"
										selected={fechaOC}
										onSelect={setFechaOC}
										initialFocus
										locale={es}
									/>
								</PopoverContent>
							</Popover>
						</div>

						<div className="space-y-2">
							<Label>Fecha Despacho</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className={cn(
											"w-full justify-start text-left font-normal",
											!fechaDespacho && "text-muted-foreground"
										)}
									>
										<CalendarIcon className="mr-2 h-4 w-4" />
										{fechaDespacho ? (
											format(fechaDespacho, "PPP", { locale: es })
										) : (
											<span>Seleccione fecha</span>
										)}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0" align="start">
									<Calendar
										mode="single"
										selected={fechaDespacho}
										onSelect={setFechaDespacho}
										initialFocus
										locale={es}
									/>
								</PopoverContent>
							</Popover>
						</div>
					</div>

					<div className="space-y-2">
						<Label htmlFor="descripcion">Descripción</Label>
						<Textarea
							id="descripcion"
							className="h-28"
							placeholder="Descripción del proyecto"
							rows={3}
						/>
					</div>

					<div className="space-y-2">
						<Label>Documentos del Proyecto</Label>
						<FileUpload
							onFilesChange={handleFilesChange}
							acceptedTypes={["pdf", "doc", "docx", "xls", "xlsx", "image", "zip", "rar"]}
							maxFiles={10}
							maxSize={25}
							className="border-0 p-0"
						/>
					</div>

					<DialogFooter>
						<Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
							Cancelar
						</Button>
						<Button type="submit">Guardar Proyecto</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
