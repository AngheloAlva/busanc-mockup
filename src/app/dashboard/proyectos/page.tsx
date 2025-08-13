"use client"

import { ProyectosMetricsCards } from "@/components/proyectos-metrics-cards"
import { ProyectosDataTable } from "@/components/proyectos-data-table"
import { ProyectosChart } from "@/components/proyectos-chart"

import data from "./data.json"

export default function ProyectosPage() {
	return (
		<div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
			<ProyectosMetricsCards metricsData={data.metricsData} />

			<div className="px-4 lg:px-6">
				<ProyectosChart chartData={data.chartData} />
			</div>

			<ProyectosDataTable proyectos={data.proyectos} />
		</div>
	)
}
