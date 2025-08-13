"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import {
	ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
} from "@/components/ui/chart"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import data from "@/app/dashboard/data.json"
import { useEffect, useMemo, useState } from "react"

export const description = "An interactive area chart"

const baseData = data.chartData.map((item) => ({
	date: item.fecha,
	solicitudes: item.solicitudes,
	proyectos: item.proyectos,
}))

const generateHistoricalData = () => {
	const extended = []
	for (let i = 89; i >= 30; i--) {
		const date = new Date("2024-10-30")
		date.setDate(date.getDate() - i)
		extended.push({
			date: date.toISOString().split("T")[0],
			solicitudes: Math.floor(Math.random() * 20) + 10,
			proyectos: Math.floor(Math.random() * 15) + 5,
		})
	}
	return [...extended, ...baseData]
}

const chartData = generateHistoricalData()

const chartConfig = {
	actividad: {
		label: "Actividad",
	},
	solicitudes: {
		label: "Solicitudes",
		color: "var(--primary)",
	},
	proyectos: {
		label: "Proyectos",
		color: "var(--color-blue-700)",
	},
} satisfies ChartConfig

export function ChartAreaInteractive() {
	const isMobile = useIsMobile()
	const [timeRange, setTimeRange] = useState("90d")

	useEffect(() => {
		if (isMobile) {
			setTimeRange("7d")
		}
	}, [isMobile])

	const filteredData = useMemo(() => {
		const referenceDate = new Date("2024-10-30")
		let daysToSubtract = 90
		if (timeRange === "30d") {
			daysToSubtract = 30
		} else if (timeRange === "7d") {
			daysToSubtract = 7
		}
		const startDate = new Date(referenceDate)
		startDate.setDate(startDate.getDate() - daysToSubtract)

		return chartData.filter((item) => {
			const date = new Date(item.date)
			return date >= startDate && date <= referenceDate
		})
	}, [timeRange])

	return (
		<Card className="@container/card">
			<CardHeader>
				<CardTitle>Actividad del Sistema</CardTitle>
				<CardDescription>
					<span className="hidden @[540px]/card:block">
						Solicitudes y Proyectos - Últimos 3 meses
					</span>
					<span className="@[540px]/card:hidden">Últimos 3 meses</span>
				</CardDescription>

				<CardAction>
					<ToggleGroup
						type="single"
						value={timeRange}
						onValueChange={setTimeRange}
						variant="outline"
						className="hidden *:data-[slot=toggle-group-item]:!px-4 @[767px]/card:flex"
					>
						<ToggleGroupItem value="90d">Últimos 3 meses</ToggleGroupItem>
						<ToggleGroupItem value="30d">Últimos 30 días</ToggleGroupItem>
						<ToggleGroupItem value="7d">Últimos 7 días</ToggleGroupItem>
					</ToggleGroup>
					<Select value={timeRange} onValueChange={setTimeRange}>
						<SelectTrigger
							className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
							size="sm"
							aria-label="Select a value"
						>
							<SelectValue placeholder="Últimos 3 meses" />
						</SelectTrigger>
						<SelectContent className="rounded-xl">
							<SelectItem value="90d" className="rounded-lg">
								Últimos 3 meses
							</SelectItem>
							<SelectItem value="30d" className="rounded-lg">
								Últimos 30 días
							</SelectItem>
							<SelectItem value="7d" className="rounded-lg">
								Últimos 7 días
							</SelectItem>
						</SelectContent>
					</Select>
				</CardAction>
			</CardHeader>

			<CardContent className="px-2 pt-4 sm:pt-6 sm:pr-6">
				<ChartContainer config={chartConfig} className="aspect-auto h-[250px] w-full">
					<AreaChart data={filteredData}>
						<defs>
							<linearGradient id="fillSolicitudes" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="var(--color-solicitudes)" stopOpacity={0.8} />
								<stop offset="95%" stopColor="var(--color-solicitudes)" stopOpacity={0.1} />
							</linearGradient>
							<linearGradient id="fillProyectos" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="var(--primary)" stopOpacity={0.8} />
								<stop offset="95%" stopColor="var(--color-blue-700)" stopOpacity={0.1} />
							</linearGradient>
						</defs>
						<CartesianGrid vertical={false} />
						<YAxis tickLine={false} axisLine={false} tickMargin={8} minTickGap={32} />
						<XAxis
							dataKey="date"
							tickLine={false}
							axisLine={false}
							tickMargin={8}
							minTickGap={32}
							tickFormatter={(value) => {
								const date = new Date(value)
								return date.toLocaleDateString("es-ES", {
									month: "short",
									day: "numeric",
								})
							}}
						/>
						<ChartTooltip
							cursor={false}
							content={
								<ChartTooltipContent
									labelFormatter={(value) => {
										return new Date(value).toLocaleDateString("es-ES", {
											month: "short",
											day: "numeric",
										})
									}}
									indicator="dot"
								/>
							}
						/>
						<Area
							dataKey="solicitudes"
							type="natural"
							fill="url(#fillSolicitudes)"
							stroke="var(--color-solicitudes)"
							stackId="a"
						/>
						<Area
							dataKey="proyectos"
							type="natural"
							fill="url(#fillProyectos)"
							stroke="var(--color-proyectos)"
							stackId="a"
						/>
					</AreaChart>
				</ChartContainer>
			</CardContent>
		</Card>
	)
}
