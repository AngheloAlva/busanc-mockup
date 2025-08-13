import { IconBriefcase, IconFileText, IconTrendingUp, IconUsers } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import data from "@/app/dashboard/data.json"

export function SectionCards() {
	return (
		<div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
			<Card className="@container/card">
				<CardHeader>
					<CardDescription>Solicitudes Comerciales</CardDescription>
					<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
						{data.metricas.solicitudesActivas}
					</CardTitle>
					<CardAction>
						<Badge variant="outline">
							<IconFileText className="h-4 w-4" />
							S.C.
						</Badge>
					</CardAction>
				</CardHeader>
				<CardFooter className="flex-col items-start text-sm">
					<div className="line-clamp-1 flex gap-2 font-medium">Solicitudes activas</div>
					<div className="text-muted-foreground">En proceso de evaluación</div>
				</CardFooter>
			</Card>

			<Card className="@container/card">
				<CardHeader>
					<CardDescription>Proyectos en Curso</CardDescription>
					<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
						{data.metricas.proyectosEnCurso}
					</CardTitle>
					<CardAction>
						<Badge variant="outline">
							<IconBriefcase className="h-4 w-4" />
							Proyectos
						</Badge>
					</CardAction>
				</CardHeader>
				<CardFooter className="flex-col items-start text-sm">
					<div className="line-clamp-1 flex gap-2 font-medium">Proyectos activos</div>
					<div className="text-muted-foreground">En desarrollo y ejecución</div>
				</CardFooter>
			</Card>

			<Card className="@container/card">
				<CardHeader>
					<CardDescription>Usuarios Activos</CardDescription>
					<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
						{data.metricas.usuariosActivos}
					</CardTitle>
					<CardAction>
						<Badge variant="outline">
							<IconUsers className="h-4 w-4" />
							Personal
						</Badge>
					</CardAction>
				</CardHeader>
				<CardFooter className="flex-col items-start text-sm">
					<div className="line-clamp-1 flex gap-2 font-medium">Personal activo</div>
					<div className="text-muted-foreground">Ingenieros y técnicos</div>
				</CardFooter>
			</Card>
			<Card className="@container/card">
				<CardHeader>
					<CardDescription>Tasa de Finalización</CardDescription>
					<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
						{data.metricas.tasaFinalizacion}%
					</CardTitle>
					<CardAction>
						<Badge variant="outline" className="text-green-600">
							<IconTrendingUp className="h-4 w-4" />
							+5%
						</Badge>
					</CardAction>
				</CardHeader>
				<CardFooter className="flex-col items-start text-sm">
					<div className="line-clamp-1 flex gap-2 font-medium">Proyectos completados</div>
					<div className="text-muted-foreground">Último trimestre</div>
				</CardFooter>
			</Card>
		</div>
	)
}
