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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Plus } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"

interface SolicitudFormDialogProps {
	trigger?: React.ReactNode
}

export function SolicitudFormDialog({ trigger }: SolicitudFormDialogProps) {
	const [open, setOpen] = React.useState(false)
	const [fechaIngreso, setFechaIngreso] = React.useState<Date>()
	const [fechaEntregaOC, setFechaEntregaOC] = React.useState<Date>()
	const [formData, setFormData] = React.useState({
		nombreProyecto: "",
		cliente: "",
		vendedor: "",
		area: "",
		nombreIngreso: "",
		estado: "Pendiente",
		descripcion: "",
	})

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		// Aquí iría la lógica para guardar la solicitud
		const solicitudCompleta = {
			...formData,
			fechaIngreso: fechaIngreso ? format(fechaIngreso, "yyyy-MM-dd") : null,
			fechaEntregaOC: fechaEntregaOC ? format(fechaEntregaOC, "yyyy-MM-dd") : null,
		}
		console.log("Nueva solicitud:", solicitudCompleta)

		// Generar números automáticamente
		const numeroSC = `SC-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 10000)).padStart(4, "0")}`
		const codigoProyecto = `CP-${String(Math.floor(Math.random() * 100000)).padStart(5, "0")}`

		console.log("Número SC generado:", numeroSC)
		console.log("Código Proyecto generado:", codigoProyecto)

		// Cerrar el dialog
		setOpen(false)
		// Resetear el formulario
		setFormData({
			nombreProyecto: "",
			cliente: "",
			vendedor: "",
			area: "",
			nombreIngreso: "",
			estado: "Pendiente",
			descripcion: "",
		})
		setFechaIngreso(undefined)
		setFechaEntregaOC(undefined)
	}

	const handleCancel = () => {
		setOpen(false)
		// Resetear el formulario
		setFormData({
			nombreProyecto: "",
			cliente: "",
			vendedor: "",
			area: "",
			nombreIngreso: "",
			estado: "Pendiente",
			descripcion: "",
		})
		setFechaIngreso(undefined)
		setFechaEntregaOC(undefined)
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogTrigger asChild>
				{trigger || (
					<Button>
						<Plus className="mr-2 h-4 w-4" />
						Nueva Solicitud
					</Button>
				)}
			</DialogTrigger>
			<DialogContent className="sm:max-w-[600px]">
				<DialogHeader>
					<DialogTitle>Nueva Solicitud Comercial</DialogTitle>
					<DialogDescription>
						Complete los datos para crear una nueva solicitud comercial. Los campos S.C. y Código de
						Proyecto se generarán automáticamente.
					</DialogDescription>
				</DialogHeader>
				<form onSubmit={handleSubmit} className="space-y-4">
					<div className="grid grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="nombreProyecto">Nombre Proyecto *</Label>
							<Input
								id="nombreProyecto"
								placeholder="Ingrese el nombre del proyecto"
								value={formData.nombreProyecto}
								onChange={(e) => setFormData({ ...formData, nombreProyecto: e.target.value })}
								required
							/>
						</div>
						<div className="space-y-2">
							<Label htmlFor="cliente">Cliente *</Label>
							<Select
								value={formData.cliente}
								onValueChange={(value) => setFormData({ ...formData, cliente: value })}
								required
							>
								<SelectTrigger id="cliente" className="w-full">
									<SelectValue placeholder="Seleccione un cliente" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="Codelco El Teniente">Codelco El Teniente</SelectItem>
									<SelectItem value="Antofagasta Minerals">Antofagasta Minerals</SelectItem>
									<SelectItem value="BHP Escondida">BHP Escondida</SelectItem>
									<SelectItem value="Anglo American Sur">Anglo American Sur</SelectItem>
									<SelectItem value="Codelco Andina">Codelco Andina</SelectItem>
									<SelectItem value="Minera Candelaria">Minera Candelaria</SelectItem>
									<SelectItem value="Compañía Minera Zaldivar">Compañía Minera Zaldivar</SelectItem>
									<SelectItem value="Mantos Copper">Mantos Copper</SelectItem>
									<SelectItem value="Teck Carmen de Andacollo">Teck Carmen de Andacollo</SelectItem>
									<SelectItem value="Codelco Chuquicamata">Codelco Chuquicamata</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="vendedor">Vendedor *</Label>
							<Select
								value={formData.vendedor}
								onValueChange={(value) => setFormData({ ...formData, vendedor: value })}
								required
							>
								<SelectTrigger id="vendedor" className="w-full">
									<SelectValue placeholder="Seleccione un vendedor" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="Carlos Rodríguez">Carlos Rodríguez</SelectItem>
									<SelectItem value="Ana María Torres">Ana María Torres</SelectItem>
									<SelectItem value="Luis González">Luis González</SelectItem>
									<SelectItem value="Patricia Muñoz">Patricia Muñoz</SelectItem>
									<SelectItem value="Roberto Silva">Roberto Silva</SelectItem>
									<SelectItem value="María Fernández">María Fernández</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div className="space-y-2">
							<Label htmlFor="area">Área Proyecto *</Label>
							<Select
								value={formData.area}
								onValueChange={(value) => setFormData({ ...formData, area: value })}
								required
							>
								<SelectTrigger id="area" className="w-full">
									<SelectValue placeholder="Seleccione el área" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="Minería">Minería</SelectItem>
									<SelectItem value="Metalurgia">Metalurgia</SelectItem>
									<SelectItem value="Procesos">Procesos</SelectItem>
									<SelectItem value="Infraestructura">Infraestructura</SelectItem>
									<SelectItem value="Energía">Energía</SelectItem>
									<SelectItem value="Mantención">Mantención</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label htmlFor="nombreIngreso">Nombre de Ingreso</Label>
							<Input
								id="nombreIngreso"
								placeholder="Nombre de quien ingresa"
								value={formData.nombreIngreso}
								onChange={(e) => setFormData({ ...formData, nombreIngreso: e.target.value })}
							/>
						</div>
						<div className="space-y-2">
							<Label htmlFor="estado">Estado</Label>
							<Select
								value={formData.estado}
								onValueChange={(value) => setFormData({ ...formData, estado: value })}
							>
								<SelectTrigger id="estado" className="w-full">
									<SelectValue placeholder="Seleccione el estado" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="Pendiente">Pendiente</SelectItem>
									<SelectItem value="En Revisión">En Revisión</SelectItem>
									<SelectItem value="Aprobado">Aprobado</SelectItem>
									<SelectItem value="Rechazado">Rechazado</SelectItem>
									<SelectItem value="En Proceso">En Proceso</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<div className="space-y-2">
							<Label>Fecha Ingreso *</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className={cn(
											"w-full justify-start text-left font-normal",
											!fechaIngreso && "text-muted-foreground"
										)}
									>
										<CalendarIcon className="mr-2 h-4 w-4" />
										{fechaIngreso ? (
											format(fechaIngreso, "PPP", { locale: es })
										) : (
											<span>Seleccione una fecha</span>
										)}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0" align="start">
									<Calendar
										mode="single"
										selected={fechaIngreso}
										onSelect={setFechaIngreso}
										initialFocus
										locale={es}
									/>
								</PopoverContent>
							</Popover>
						</div>
						<div className="space-y-2">
							<Label>Fecha Entrega OC</Label>
							<Popover>
								<PopoverTrigger asChild>
									<Button
										variant="outline"
										className={cn(
											"w-full justify-start text-left font-normal",
											!fechaEntregaOC && "text-muted-foreground"
										)}
									>
										<CalendarIcon className="mr-2 h-4 w-4" />
										{fechaEntregaOC ? (
											format(fechaEntregaOC, "PPP", { locale: es })
										) : (
											<span>Seleccione una fecha</span>
										)}
									</Button>
								</PopoverTrigger>
								<PopoverContent className="w-auto p-0" align="start">
									<Calendar
										mode="single"
										selected={fechaEntregaOC}
										onSelect={setFechaEntregaOC}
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
							placeholder="Descripción adicional de la solicitud"
							className="h-28"
							value={formData.descripcion}
							onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
							rows={3}
						/>
					</div>

					<div className="flex justify-end gap-3 pt-4">
						<Button type="button" variant="outline" onClick={handleCancel}>
							Cancelar
						</Button>
						<Button type="submit">Crear Solicitud</Button>
					</div>
				</form>
			</DialogContent>
		</Dialog>
	)
}
