import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MaestraProduccionForm } from "@/components/maestra-produccion-form"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { ActivityTable } from "@/components/activity-table"
import { SectionCards } from "@/components/section-cards"
import { Button } from "@/components/ui/button"

import {
	Dialog,
	DialogTitle,
	DialogHeader,
	DialogContent,
	DialogTrigger,
	DialogDescription,
} from "@/components/ui/dialog"
import { IconFileText } from "@tabler/icons-react"

export default function Page() {
	return (
		<div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
			<SectionCards />

			<div className="px-4 lg:px-6">
				<ChartAreaInteractive />
			</div>

			<div className="px-4 lg:px-6">
				<Card>
					<CardHeader>
						<div className="flex items-center justify-between">
							<div>
								<CardTitle>Actividad Reciente</CardTitle>
								<CardDescription>
									Últimas actualizaciones de solicitudes, proyectos y usuarios
								</CardDescription>
							</div>

							<Dialog>
								<DialogTrigger asChild>
									<Button variant="outline" size="sm">
										<IconFileText className="h-4 w-4" />
										Maestra de Producción
									</Button>
								</DialogTrigger>
								<DialogContent className="max-h-[90vh] max-w-7xl overflow-y-auto sm:max-w-7xl">
									<DialogHeader>
										<DialogTitle>Formulario de Maestra de Producción</DialogTitle>
										<DialogDescription>
											Ejemplo de digitalización de formulario existente en Excel
										</DialogDescription>
									</DialogHeader>
									<MaestraProduccionForm />
								</DialogContent>
							</Dialog>
						</div>
					</CardHeader>
					<CardContent>
						<ActivityTable />
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
