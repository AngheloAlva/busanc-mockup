"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function MaestraProduccionForm() {
	const [fechaEmisionOC, setFechaEmisionOC] = React.useState<Date>()
	const [fechaRecepcionOC, setFechaRecepcionOC] = React.useState<Date>()
	const [fechaEntregaMaestra, setFechaEntregaMaestra] = React.useState<Date>()

	return (
		<Card className="w-full">
			<CardHeader>
				<div className="flex items-center justify-between">
					<div>
						<CardTitle className="text-2xl">Maestra de Producción BUSANC</CardTitle>
						<CardDescription>
							Formulario digital de control de producción y manufactura
						</CardDescription>
					</div>
					<Badge variant="secondary" className="px-3 py-1 text-lg">
						MG.436
					</Badge>
				</div>
			</CardHeader>
			<CardContent>
				<Tabs defaultValue="general" className="w-full gap-6">
					<TabsList className="grid w-full grid-cols-4">
						<TabsTrigger value="general">Información General</TabsTrigger>
						<TabsTrigger value="insumos">Insumos y Control</TabsTrigger>
						<TabsTrigger value="produccion">Tabla de Producción</TabsTrigger>
						<TabsTrigger value="coordinacion">Coordinación</TabsTrigger>
					</TabsList>

					<TabsContent value="general" className="space-y-6">
						<div className="grid gap-6">
							<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
								<div className="space-y-2">
									<Label htmlFor="maestraNo">Maestra Producción BUSANC N°</Label>
									<Input id="maestraNo" defaultValue="MG.436" />
								</div>
								<div className="space-y-2">
									<Label htmlFor="año">Año</Label>
									<Input id="año" defaultValue="2025" />
								</div>
								<div className="space-y-2">
									<Label htmlFor="tipoTrabajo">Tipo de Trabajo</Label>
									<Select defaultValue="goma">
										<SelectTrigger id="tipoTrabajo" className="w-full">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="goma">Goma</SelectItem>
											<SelectItem value="metalico">Metálico</SelectItem>
											<SelectItem value="mixto">Mixto</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</div>

							<Separator />

							<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
								<div className="space-y-2">
									<Label htmlFor="cliente">Cliente</Label>
									<Input id="cliente" defaultValue="CHUQUICAMATA" />
								</div>
								<div className="space-y-2">
									<Label htmlFor="producto">Producto</Label>
									<Input
										id="producto"
										defaultValue="MG.436 (SC. 7089) - Barras 165 (Ladr. Cer. 25), G. M. - CHUQUICAMATA"
									/>
								</div>
							</div>

							<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
								<div className="space-y-2">
									<Label>Fecha Emisión O.C.</Label>
									<Popover>
										<PopoverTrigger asChild>
											<Button
												variant={"outline"}
												className={cn(
													"w-full justify-start text-left font-normal",
													!fechaEmisionOC && "text-muted-foreground"
												)}
											>
												<CalendarIcon className="mr-2 h-4 w-4" />
												{fechaEmisionOC ? (
													format(fechaEmisionOC, "PPP")
												) : (
													<span>Seleccionar fecha</span>
												)}
											</Button>
										</PopoverTrigger>
										<PopoverContent className="w-auto p-0">
											<Calendar
												mode="single"
												selected={fechaEmisionOC}
												onSelect={setFechaEmisionOC}
												initialFocus
											/>
										</PopoverContent>
									</Popover>
								</div>
								<div className="space-y-2">
									<Label>Fecha Recepción O.C.</Label>
									<Popover>
										<PopoverTrigger asChild>
											<Button
												variant={"outline"}
												className={cn(
													"w-full justify-start text-left font-normal",
													!fechaRecepcionOC && "text-muted-foreground"
												)}
											>
												<CalendarIcon className="mr-2 h-4 w-4" />
												{fechaRecepcionOC ? (
													format(fechaRecepcionOC, "PPP")
												) : (
													<span>Seleccionar fecha</span>
												)}
											</Button>
										</PopoverTrigger>
										<PopoverContent className="w-auto p-0">
											<Calendar
												mode="single"
												selected={fechaRecepcionOC}
												onSelect={setFechaRecepcionOC}
												initialFocus
											/>
										</PopoverContent>
									</Popover>
								</div>
								<div className="space-y-2">
									<Label>N° S.C.</Label>
									<Input defaultValue="7089 - 25" className="w-full" />
								</div>
							</div>

							<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
								<div className="space-y-2">
									<Label>Vendedor</Label>
									<div className="flex gap-2">
										<Select defaultValue="4">
											<SelectTrigger className="w-20">
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="1">1</SelectItem>
												<SelectItem value="2">2</SelectItem>
												<SelectItem value="3">3</SelectItem>
												<SelectItem value="4">4</SelectItem>
												<SelectItem value="5">5</SelectItem>
											</SelectContent>
										</Select>
										<Select defaultValue="pablo">
											<SelectTrigger className="w-full">
												<SelectValue />
											</SelectTrigger>
											<SelectContent>
												<SelectItem value="pablo">Pablo Sandoval</SelectItem>
												<SelectItem value="maria">María González</SelectItem>
												<SelectItem value="carlos">Carlos Rodríguez</SelectItem>
												<SelectItem value="ana">Ana López</SelectItem>
												<SelectItem value="luis">Luis Martínez</SelectItem>
											</SelectContent>
										</Select>
									</div>
								</div>
								<div className="space-y-2">
									<Label>Orden de Compra N°</Label>
									<Input defaultValue="454321321" className="w-full" />
								</div>
								<div className="space-y-2">
									<Label>Fecha Entrega Maestra</Label>
									<Popover>
										<PopoverTrigger asChild>
											<Button
												variant={"outline"}
												className={cn(
													"w-full justify-start text-left font-normal",
													!fechaEntregaMaestra && "text-muted-foreground"
												)}
											>
												<CalendarIcon className="mr-2 h-4 w-4" />
												{fechaEntregaMaestra ? (
													format(fechaEntregaMaestra, "PPP")
												) : (
													<span>Seleccionar fecha</span>
												)}
											</Button>
										</PopoverTrigger>
										<PopoverContent className="w-auto p-0">
											<Calendar
												mode="single"
												selected={fechaEntregaMaestra}
												onSelect={setFechaEntregaMaestra}
												initialFocus
											/>
										</PopoverContent>
									</Popover>
								</div>
							</div>
						</div>
					</TabsContent>

					<TabsContent value="insumos" className="space-y-6">
						<Card>
							<CardHeader>
								<CardTitle className="text-lg">Matricería Hispana (FDO. SAINZ)</CardTitle>
							</CardHeader>
							<CardContent className="space-y-4">
								<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
									<div className="space-y-2">
										<Label>Moldes / Configuraciones Prensado</Label>
										<Textarea className="min-h-[80px]" />
									</div>
									<div className="space-y-2">
										<Label>Refuerzos Metálicos - Otros</Label>
										<Textarea className="min-h-[80px]" />
									</div>
								</div>

								<Table>
									<TableHeader>
										<TableRow>
											<TableHead>Items</TableHead>
											<TableHead>Fecha</TableHead>
											<TableHead>Firma Fdo. Sainz</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										<TableRow>
											<TableCell>Moldes</TableCell>
											<TableCell>00-00-00</TableCell>
											<TableCell>Mejor Armado</TableCell>
										</TableRow>
										<TableRow>
											<TableCell>Configuración de Prensado</TableCell>
											<TableCell>-</TableCell>
											<TableCell>-</TableCell>
										</TableRow>
									</TableBody>
								</Table>
							</CardContent>
						</Card>
					</TabsContent>

					<TabsContent value="produccion" className="space-y-6">
						<div className="overflow-x-auto rounded-md border">
							<Table>
								<TableHeader>
									<TableRow>
										<TableHead>Item</TableHead>
										<TableHead>Descripción</TableHead>
										<TableHead>Material</TableHead>
										<TableHead>Código</TableHead>
										<TableHead>Ancho</TableHead>
										<TableHead>Largo</TableHead>
										<TableHead>Altura</TableHead>
										<TableHead>SAP</TableHead>
										<TableHead>Cantidad</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									<TableRow>
										<TableCell>1</TableCell>
										<TableCell>EF. Lifter.Ladr.Cer-150x100x25.4</TableCell>
										<TableCell>C. Nat 65&quot; ShA</TableCell>
										<TableCell>BU30-1729-52</TableCell>
										<TableCell>143</TableCell>
										<TableCell>660</TableCell>
										<TableCell>165</TableCell>
										<TableCell>41711016</TableCell>
										<TableCell>197.578</TableCell>
									</TableRow>
								</TableBody>
							</Table>
						</div>

						<div>
							<h4 className="font-semibold">Instrucciones:</h4>
							<p className="text-muted-foreground text-sm">
								Todo producto a fabricar siempre deberá respaldarse con Plano vigente
								&ldquo;Aprobado por fabricación&rdquo; entregado por &ldquo;Dpto. Ingeniería y
								proyectos&rdquo;
							</p>
						</div>
					</TabsContent>

					<TabsContent value="coordinacion" className="space-y-6">
						<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
							<Card className="gap-0">
								<CardHeader>
									<CardTitle className="text-lg">Coordinación General</CardTitle>
								</CardHeader>
								<CardContent>
									<Select defaultValue="eduardo_yusta">
										<SelectTrigger className="w-full">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="eduardo_yusta">Eduardo Yusta</SelectItem>
											<SelectItem value="carlos_mendez">Carlos Méndez</SelectItem>
											<SelectItem value="ana_torres">Ana Torres</SelectItem>
											<SelectItem value="luis_silva">Luis Silva</SelectItem>
										</SelectContent>
									</Select>
								</CardContent>
							</Card>

							<Card className="gap-0">
								<CardHeader>
									<CardTitle className="text-lg">Control de Procesos</CardTitle>
								</CardHeader>
								<CardContent>
									<Select defaultValue="felipe_yohan">
										<SelectTrigger className="w-full">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="felipe_yohan">Felipe Chavez - Yohan Vivas</SelectItem>
											<SelectItem value="ricardo_paz">Ricardo Paz - María Castro</SelectItem>
											<SelectItem value="jorge_ruiz">Jorge Ruiz - Pedro Sánchez</SelectItem>
											<SelectItem value="sofia_diaz">Sofia Díaz - Carmen López</SelectItem>
										</SelectContent>
									</Select>
								</CardContent>
							</Card>

							<Card className="gap-0">
								<CardHeader>
									<CardTitle className="text-lg">Preparación de Insumos</CardTitle>
								</CardHeader>
								<CardContent>
									<Select defaultValue="matias_ortiz">
										<SelectTrigger className="w-full">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="matias_ortiz">Matias Ortiz</SelectItem>
											<SelectItem value="fernando_ramos">Fernando Ramos</SelectItem>
											<SelectItem value="gabriela_castro">Gabriela Castro</SelectItem>
											<SelectItem value="diego_morales">Diego Morales</SelectItem>
										</SelectContent>
									</Select>
								</CardContent>
							</Card>

							<Card className="gap-0">
								<CardHeader>
									<CardTitle className="text-lg">Control de Calidad</CardTitle>
								</CardHeader>
								<CardContent>
									<Select defaultValue="cristian_olguin">
										<SelectTrigger className="w-full">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="cristian_olguin">Cristian Olguin</SelectItem>
											<SelectItem value="patricia_jimenez">Patricia Jiménez</SelectItem>
											<SelectItem value="manuel_herrera">Manuel Herrera</SelectItem>
											<SelectItem value="valeria_rojas">Valeria Rojas</SelectItem>
										</SelectContent>
									</Select>
								</CardContent>
							</Card>

							<Card>
								<CardHeader>
									<CardTitle className="text-lg">Control de Despacho</CardTitle>
								</CardHeader>
								<CardContent>
									<Select defaultValue="maria_mathias">
										<SelectTrigger className="w-full">
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value="maria_mathias">Maria Luisa Mathias</SelectItem>
											<SelectItem value="raul_vargas">Raúl Vargas</SelectItem>
											<SelectItem value="claudia_espinoza">Claudia Espinoza</SelectItem>
											<SelectItem value="alejandro_peña">Alejandro Peña</SelectItem>
										</SelectContent>
									</Select>
								</CardContent>
							</Card>
						</div>

						<div className="flex justify-end gap-4">
							<Button variant="outline">Guardar Borrador</Button>
							<Button>Enviar Maestra</Button>
						</div>
					</TabsContent>
				</Tabs>
			</CardContent>
		</Card>
	)
}
