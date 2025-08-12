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
	proyectos: number
	completados: number
}

interface ProyectosChartProps {
	chartData: ChartData[]
}

const chartConfig = {
	proyectos: {
		label: "Total Proyectos",
		color: "var(--color-primary)",
	},
	completados: {
		label: "Completados",
		color: "var(--color-primary-foreground)",
	},
} satisfies ChartConfig

export function ProyectosChart({ chartData }: ProyectosChartProps) {
	return (
		<Card className="@container/card">
			<CardHeader>
				<CardTitle>Proyectos por Mes</CardTitle>
				<CardDescription>Evolución mensual de proyectos activos y completados</CardDescription>
			</CardHeader>

			<CardContent className="px-2 pt-4 sm:pt-6 sm:pr-6">
				<ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
					<BarChart data={chartData}>
						<CartesianGrid vertical={false} />
						<YAxis dataKey="proyectos" tickLine={false} tickMargin={10} axisLine={false} />
						<XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
						<ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dashed" />} />
						<Bar dataKey="proyectos" fill="var(--color-primary)" radius={4} />
						<Bar dataKey="completados" fill="var(--color-primary-foreground)" radius={4} />
					</BarChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
