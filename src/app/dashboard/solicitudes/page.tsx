"use client"

import { SolicitudesMetricsCards } from "@/components/solicitudes-metrics-cards"
import { SolicitudesDataTable } from "@/components/solicitudes-data-table"
import { SolicitudesChart } from "@/components/solicitudes-chart"
import { SolicitudFormDialog } from "@/components/solicitud-form-dialog"
import data from "./data.json"

export default function SolicitudesPage() {
	return (
		<div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
			<div className="flex justify-between items-center px-4 lg:px-6">
				<h1 className="text-2xl font-bold">Solicitudes Comerciales</h1>
				<SolicitudFormDialog />
			</div>

			<SolicitudesMetricsCards metricsData={data.metricsData} />

			<div className="px-4 lg:px-6">
				<SolicitudesChart chartData={data.chartData} />
			</div>

			<SolicitudesDataTable solicitudes={data.solicitudes} />
		</div>
	)
}
