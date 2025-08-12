"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
	ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart"

interface ChartData {
	month: string
	solicitudes: number
	aprobadas: number
}

interface SolicitudesChartProps {
	chartData: ChartData[]
}

const chartConfig = {
	solicitudes: {
		label: "Total Solicitudes",
		color: "var(--primary)",
	},
	aprobadas: {
		label: "Aprobadas",
		color: "var(--primary-foreground)",
	},
} satisfies ChartConfig

export function SolicitudesChart({ chartData }: SolicitudesChartProps) {
	return (
		<Card className="@container/card">
			<CardHeader>
				<CardTitle>Solicitudes por Mes</CardTitle>
				<CardDescription>Comparación mensual de solicitudes totales vs aprobadas</CardDescription>
			</CardHeader>

			<CardContent className="px-2 pt-4 sm:pt-6 sm:pr-6">
				<ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
					<BarChart data={chartData}>
						<CartesianGrid vertical={false} />
						<YAxis dataKey="solicitudes" tickLine={false} tickMargin={10} axisLine={false} />
						<XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
						<ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dashed" />} />
						<Bar dataKey="solicitudes" fill="var(--color-primary)" radius={4} />
						<Bar dataKey="aprobadas" fill="var(--color-primary-foreground)" radius={4} />
					</BarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
