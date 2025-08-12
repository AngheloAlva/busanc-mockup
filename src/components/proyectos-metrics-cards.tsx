import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Clock, AlertCircle, CheckCircle } from "lucide-react"
import { Progress } from "./ui/progress"

interface MetricsData {
	totalProyectos: number
	enDesarrollo: number
	completados: number
	enPlanificacion: number
	avancePromedio: number
	proyectosUrgentes: number
	proyectosRetrasados: number
}

interface ProyectosMetricsCardsProps {
	metricsData: MetricsData
}

export function ProyectosMetricsCards({ metricsData }: ProyectosMetricsCardsProps) {
	return (
		<div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
			<Card>
				<CardHeader>
					<CardDescription>Proyectos Activos</CardDescription>
					<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
						{metricsData.enDesarrollo}
					</CardTitle>
					<CardAction>
						<Badge variant="outline">
							<Clock className="h-3 w-3" />
							En curso
						</Badge>
					</CardAction>
				</CardHeader>
				<CardFooter className="flex-col items-start gap-1.5 text-sm">
					<div className="line-clamp-1 flex gap-2 font-medium">
						De {metricsData.totalProyectos} totales
					</div>
				</CardFooter>
			</Card>

			<Card>
				<CardHeader>
					<CardDescription>Avance Promedio</CardDescription>
					<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
						{metricsData.avancePromedio}%
					</CardTitle>
					<CardAction>
						<Badge variant="default">
							<TrendingUp className="h-3 w-3" />
							+5%
						</Badge>
					</CardAction>
				</CardHeader>
				<CardFooter className="flex-col items-start gap-1.5 text-sm">
					<div className="bg-secondary h-2 flex-1 rounded-full">
						<Progress value={metricsData.avancePromedio} className="h-2 w-52" />
					</div>
				</CardFooter>
			</Card>

			<Card>
				<CardHeader>
					<CardDescription>Proyectos Retrasados</CardDescription>
					<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
						{metricsData.proyectosRetrasados}
					</CardTitle>
					<CardAction>
						<Badge variant="secondary">
							<CheckCircle className="h-3 w-3" />
							Retrasados
						</Badge>
					</CardAction>
				</CardHeader>
				<CardFooter className="flex-col items-start gap-1.5 text-sm">
					<div className="line-clamp-1 flex gap-2 font-medium">Requieren inicio</div>
				</CardFooter>
			</Card>

			<Card>
				<CardHeader>
					<CardDescription>Proyectos Urgentes</CardDescription>
					<CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
						{metricsData.proyectosUrgentes}
						{metricsData.proyectosRetrasados > 0 && (
							<span className="text-sm text-red-500">
								{" "}
								({metricsData.proyectosRetrasados} retrasado)
							</span>
						)}
					</CardTitle>

					<CardAction>
						<Badge variant="destructive">
							<AlertCircle className="h-3 w-3" />
							Prioritario
						</Badge>
					</CardAction>
				</CardHeader>
				<CardFooter className="flex-col items-start gap-1.5 text-sm">
					<div className="line-clamp-1 flex gap-2 font-medium">Requieren atención</div>
				</CardFooter>
			</Card>
		</div>
	)
}
