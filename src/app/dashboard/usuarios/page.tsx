"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { UserPlus, Users, UserCheck, UserX, Shield } from "lucide-react"
import { UsuariosDataTable } from "@/components/usuarios-data-table"
import { UsuarioFormDialog } from "@/components/usuario-form-dialog"
import data from "./data.json"

export default function UsuariosPage() {
	return (
		<div className="space-y-8">
			{/* Header */}
			<div className="mt-4 flex items-center justify-between px-4 lg:px-6">
				<div>
					<h1 className="text-3xl font-bold tracking-tight">Usuarios</h1>
					<p className="text-muted-foreground">Gestione los usuarios del sistema y sus permisos</p>
				</div>
				<UsuarioFormDialog
					trigger={
						<Button>
							<UserPlus className="mr-2 h-4 w-4" />
							Nuevo Usuario
						</Button>
					}
				/>
			</div>

			{/* Métricas */}
			<div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Total Usuarios</CardTitle>
						<Users className="text-muted-foreground h-4 w-4" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{data.estadisticas.totalUsuarios}</div>
						<p className="text-muted-foreground text-xs">
							{data.estadisticas.usuariosActivos} activos
						</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Usuarios Activos</CardTitle>
						<UserCheck className="h-4 w-4 text-green-600" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{data.estadisticas.usuariosActivos}</div>
						<p className="text-muted-foreground text-xs">
							{Math.round(
								(data.estadisticas.usuariosActivos / data.estadisticas.totalUsuarios) * 100
							)}
							% del total
						</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Usuarios Inactivos</CardTitle>
						<UserX className="h-4 w-4 text-red-600" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{data.estadisticas.usuariosInactivos}</div>
						<p className="text-muted-foreground text-xs">Requieren revisión</p>
					</CardContent>
				</Card>
				<Card>
					<CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
						<CardTitle className="text-sm font-medium">Roles Únicos</CardTitle>
						<Shield className="h-4 w-4 text-blue-600" />
					</CardHeader>
					<CardContent>
						<div className="text-2xl font-bold">{data.roles.length}</div>
						<p className="text-muted-foreground text-xs">{data.areas.length} áreas diferentes</p>
					</CardContent>
				</Card>
			</div>

			{/* Información de Roles y Áreas */}
			<div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle>Roles Disponibles</CardTitle>
						<CardDescription>Roles que pueden ser asignados a los usuarios</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="flex flex-wrap gap-2">
							{data.roles.map((rol) => (
								<div
									key={rol}
									className="focus:ring-ring inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-none"
								>
									{rol}
								</div>
							))}
						</div>
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle>Áreas del Sistema</CardTitle>
						<CardDescription>Departamentos o áreas donde trabajan los usuarios</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="flex flex-wrap gap-2">
							{data.areas.map((area) => (
								<div
									key={area}
									className="focus:ring-ring inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-none"
								>
									{area}
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Tabla de Usuarios */}
			<div className="px-4 lg:px-6">
				<Card>
					<CardContent>
						<UsuariosDataTable data={data.usuarios} />
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
