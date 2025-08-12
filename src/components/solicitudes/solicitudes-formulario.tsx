"use client"

import { useState } from "react"
import { useSolicitudesStore, EstadoSolicitud, AreaProyecto } from "@/store/solicitudes-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"

import { Check } from "lucide-react"
import { toast } from "sonner"

export function SolicitudesFormulario() {
	const { agregarSolicitud } = useSolicitudesStore()

	const [formData, setFormData] = useState({
		nombreProyectoIngenieria: "",
		nombreIngreso: "",
		vendedor: "",
		fechaIngreso: new Date().toISOString().split("T")[0],
		fechaEntregaOC: null as string | null,
		cliente: "",
		estado: "En Cotización" as EstadoSolicitud,
		areaProyecto: "Ingeniería" as AreaProyecto,
		monto: 0,
		descripcion: "",
	})

	const clientes = [
		"Minera Los Pelambres",
		"Codelco El Teniente",
		"Anglo American",
		"Antofagasta Minerals",
		"BHP Escondida",
		"Minera Candelaria",
		"Sierra Gorda SCM",
		"Compañía Minera Doña Inés de Collahuasi",
	]

	const vendedores = [
		"Carlos Rodríguez",
		"María González",
		"Juan Pérez",
		"Ana Martínez",
		"Pedro Silva",
	]

	const areas: AreaProyecto[] = [
		"Ingeniería",
		"Fabricación Metálica",
		"Fabricación Goma",
		"Pintura",
		"Calidad",
		"Despacho",
	]

	const estados: EstadoSolicitud[] = [
		"En Cotización",
		"Esperando Aprobación",
		"Aprobado",
		"Rechazado",
		"En Desarrollo",
		"Completado",
	]

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()

		// Validaciones básicas
		if (!formData.nombreProyectoIngenieria || !formData.cliente || !formData.vendedor) {
			toast.error("Error", {
				description: "Por favor complete todos los campos requeridos",
			})
			return
		}

		// Agregar la solicitud
		agregarSolicitud({
			...formData,
			progreso: 0,
		})

		toast.success("Solicitud creada", {
			description: "La solicitud comercial ha sido creada exitosamente",
		})

		// Limpiar el formulario
		setFormData({
			nombreProyectoIngenieria: "",
			nombreIngreso: "",
			vendedor: "",
			fechaIngreso: new Date().toISOString().split("T")[0],
			fechaEntregaOC: null,
			cliente: "",
			estado: "En Cotización",
			areaProyecto: "Ingeniería",
			monto: 0,
			descripcion: "",
		})
	}

	return (
		<form onSubmit={handleSubmit} className="space-y-6">
			<div className="grid gap-4 md:grid-cols-2">
				{/* Información básica */}
				<div className="space-y-2">
					<Label htmlFor="sc">S.C. (Autogenerado)</Label>
					<Input id="sc" value="SC-2024-XXXX" disabled className="bg-muted" />
				</div>

				<div className="space-y-2">
					<Label htmlFor="codigo">Código Proyecto (Autogenerado)</Label>
					<Input id="codigo" value="PRY-XXXX" disabled className="bg-muted" />
				</div>

				{/* Estado y Área */}
				<div className="space-y-2">
					<Label htmlFor="estado">Estado *</Label>
					<Select
						value={formData.estado}
						onValueChange={(value) =>
							setFormData({ ...formData, estado: value as EstadoSolicitud })
						}
					>
						<SelectTrigger id="estado">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							{estados.map((estado) => (
								<SelectItem key={estado} value={estado}>
									{estado}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				<div className="space-y-2">
					<Label htmlFor="area">Área del Proyecto *</Label>
					<Select
						value={formData.areaProyecto}
						onValueChange={(value) =>
							setFormData({ ...formData, areaProyecto: value as AreaProyecto })
						}
					>
						<SelectTrigger id="area">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							{areas.map((area) => (
								<SelectItem key={area} value={area}>
									{area}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				{/* Nombres del proyecto */}
				<div className="space-y-2">
					<Label htmlFor="nombreProyecto">Nombre Proyecto Ingeniería *</Label>
					<Input
						id="nombreProyecto"
						value={formData.nombreProyectoIngenieria}
						onChange={(e) => setFormData({ ...formData, nombreProyectoIngenieria: e.target.value })}
						placeholder="Ej: Sistema de Correas Transportadoras - Fase 1"
						required
					/>
				</div>

				<div className="space-y-2">
					<Label htmlFor="nombreIngreso">Nombre de Ingreso</Label>
					<Input
						id="nombreIngreso"
						value={formData.nombreIngreso}
						onChange={(e) => setFormData({ ...formData, nombreIngreso: e.target.value })}
						placeholder="Ej: Correas Transportadoras - Pelambres"
					/>
				</div>

				{/* Cliente y Vendedor */}
				<div className="space-y-2">
					<Label htmlFor="cliente">Cliente *</Label>
					<Select
						value={formData.cliente}
						onValueChange={(value) => setFormData({ ...formData, cliente: value })}
					>
						<SelectTrigger id="cliente">
							<SelectValue placeholder="Seleccione un cliente" />
						</SelectTrigger>
						<SelectContent>
							{clientes.map((cliente) => (
								<SelectItem key={cliente} value={cliente}>
									{cliente}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				<div className="space-y-2">
					<Label htmlFor="vendedor">Vendedor *</Label>
					<Select
						value={formData.vendedor}
						onValueChange={(value) => setFormData({ ...formData, vendedor: value })}
					>
						<SelectTrigger id="vendedor">
							<SelectValue placeholder="Seleccione un vendedor" />
						</SelectTrigger>
						<SelectContent>
							{vendedores.map((vendedor) => (
								<SelectItem key={vendedor} value={vendedor}>
									{vendedor}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>

				{/* Fechas */}
				<div className="space-y-2">
					<Label htmlFor="fechaIngreso">Fecha de Ingreso *</Label>
					<Input
						id="fechaIngreso"
						type="date"
						value={formData.fechaIngreso}
						onChange={(e) => setFormData({ ...formData, fechaIngreso: e.target.value })}
						required
					/>
				</div>

				<div className="space-y-2">
					<Label htmlFor="fechaOC">Fecha Entrega OC</Label>
					<Input
						id="fechaOC"
						type="date"
						value={formData.fechaEntregaOC || ""}
						onChange={(e) => setFormData({ ...formData, fechaEntregaOC: e.target.value || null })}
					/>
				</div>

				{/* Monto */}
				<div className="space-y-2">
					<Label htmlFor="monto">Monto Estimado (CLP)</Label>
					<Input
						id="monto"
						type="number"
						value={formData.monto || ""}
						onChange={(e) => setFormData({ ...formData, monto: parseInt(e.target.value) || 0 })}
						placeholder="0"
					/>
				</div>
			</div>

			{/* Descripción */}
			<div className="space-y-2">
				<Label htmlFor="descripcion">Descripción / Observaciones</Label>
				<Textarea
					id="descripcion"
					value={formData.descripcion}
					onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
					placeholder="Ingrese detalles adicionales sobre la solicitud..."
					rows={4}
				/>
			</div>

			{/* Botones de acción */}
			<div className="flex justify-end gap-4">
				<Button
					type="button"
					variant="outline"
					onClick={() => {
						setFormData({
							nombreProyectoIngenieria: "",
							nombreIngreso: "",
							vendedor: "",
							fechaIngreso: new Date().toISOString().split("T")[0],
							fechaEntregaOC: null,
							cliente: "",
							estado: "En Cotización",
							areaProyecto: "Ingeniería",
							monto: 0,
							descripcion: "",
						})
					}}
				>
					Limpiar
				</Button>
				<Button type="submit">
					<Check className="mr-2 h-4 w-4" />
					Crear Solicitud
				</Button>
			</div>
		</form>
	)
}
