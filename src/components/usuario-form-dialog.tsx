"use client"

import * as React from "react"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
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
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import { cn } from "@/lib/utils"
import data from "@/app/dashboard/usuarios/data.json"

interface UsuarioFormDialogProps {
	trigger?: React.ReactNode
}

export function UsuarioFormDialog({ trigger }: UsuarioFormDialogProps) {
	const [open, setOpen] = React.useState(false)
	const [fechaIngreso, setFechaIngreso] = React.useState<Date>()
	const [formData, setFormData] = React.useState({
		nombre: "",
		email: "",
		telefono: "",
		rol: "",
		area: "",
		estado: "Activo",
		observaciones: "",
	})

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		// Aquí iría la lógica para guardar el usuario
		const usuarioCompleto = {
			...formData,
			fechaIngreso: fechaIngreso ? format(fechaIngreso, "yyyy-MM-dd") : null,
			id: `USR-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
		}
		console.log("Nuevo usuario:", usuarioCompleto)

		// Cerrar el dialog
		setOpen(false)
		// Resetear el formulario
		setFormData({
			nombre: "",
			email: "",
			telefono: "",
			rol: "",
			area: "",
			estado: "Activo",
			observaciones: "",
		})
		setFechaIngreso(undefined)
	}

	const handleCancel = () => {
		setOpen(false)
		// Resetear el formulario
		setFormData({
			nombre: "",
			email: "",
			telefono: "",
			rol: "",
			area: "",
			estado: "Activo",
			observaciones: "",
		})
		setFechaIngreso(undefined)
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			{trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
			<DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px]">
				<DialogHeader>
					<DialogTitle>Nuevo Usuario</DialogTitle>
					<DialogDescription>
						Complete los datos del nuevo usuario para agregarlo al sistema.
					</DialogDescription>
				</DialogHeader>
				<form onSubmit={handleSubmit}>
					<div className="grid gap-4 py-4">
						<div className="grid grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="nombre">Nombre Completo *</Label>
								<Input
									id="nombre"
									value={formData.nombre}
									onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
									placeholder="Ej: Juan Pérez"
									required
								/>
							</div>
							<div className="space-y-2">
								<Label htmlFor="email">Email *</Label>
								<Input
									id="email"
									type="email"
									value={formData.email}
									onChange={(e) => setFormData({ ...formData, email: e.target.value })}
									placeholder="usuario@busanc.cl"
									required
								/>
							</div>
						</div>

						<div className="grid grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="telefono">Teléfono</Label>
								<Input
									id="telefono"
									value={formData.telefono}
									onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
									placeholder="+56 9 XXXX XXXX"
								/>
							</div>
							<div className="space-y-2">
								<Label>Fecha de Ingreso *</Label>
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
												<span>Seleccione fecha</span>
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
						</div>

						<div className="grid grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label htmlFor="rol">Rol *</Label>
								<Select value={formData.rol} onValueChange={(value) => setFormData({ ...formData, rol: value })}>
									<SelectTrigger className="w-full">
										<SelectValue placeholder="Seleccione un rol" />
									</SelectTrigger>
									<SelectContent>
										{data.roles.map((rol) => (
											<SelectItem key={rol} value={rol}>
												{rol}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
							<div className="space-y-2">
								<Label htmlFor="area">Área *</Label>
								<Select value={formData.area} onValueChange={(value) => setFormData({ ...formData, area: value })}>
									<SelectTrigger className="w-full">
										<SelectValue placeholder="Seleccione un área" />
									</SelectTrigger>
									<SelectContent>
										{data.areas.map((area) => (
											<SelectItem key={area} value={area}>
												{area}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</div>

						<div className="space-y-2">
							<Label htmlFor="estado">Estado</Label>
							<Select 
								value={formData.estado} 
								onValueChange={(value) => setFormData({ ...formData, estado: value })}
							>
								<SelectTrigger className="w-full">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="Activo">Activo</SelectItem>
									<SelectItem value="Inactivo">Inactivo</SelectItem>
									<SelectItem value="Suspendido">Suspendido</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className="space-y-2">
							<Label htmlFor="observaciones">Observaciones</Label>
							<Textarea
								id="observaciones"
								value={formData.observaciones}
								onChange={(e) => setFormData({ ...formData, observaciones: e.target.value })}
								placeholder="Información adicional sobre el usuario..."
								className="h-20"
							/>
						</div>
					</div>
					<DialogFooter>
						<Button type="button" variant="outline" onClick={handleCancel}>
							Cancelar
						</Button>
						<Button type="submit">Crear Usuario</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
