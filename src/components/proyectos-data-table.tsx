"use client"

import * as React from "react"
import {
	ColumnDef,
	ColumnFiltersState,
	SortingState,
	VisibilityState,
	flexRender,
	getCoreRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	getSortedRowModel,
	useReactTable,
} from "@tanstack/react-table"
import {
	ArrowUpDown,
	ChevronDown,
	MoreHorizontal,
	Plus,
	Calendar,
	Building2,
	FileText,
	AlertTriangle,
} from "lucide-react"
import { IconCircleCheckFilled, IconLoader, IconSearch } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
	DropdownMenu,
	DropdownMenuCheckboxItem,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ProyectoDetalleDialog } from "@/components/proyecto-detalle-dialog"
import { ProyectoFormDialog } from "@/components/proyecto-form-dialog"

interface Proyecto {
	id: number
	nombre: string
	estado: string
	fechaInicio: string
	fechaFin: string
	prioridad: string
	avance: number
	cliente: string
	maestra: string
	numeroOC: string | null
	numeroOCExterna: string | null
	numeroSC: string
	fechaOC: string | null
	fechaDespacho: string | null
	responsable: string
	descripcion: string
}

interface ProyectosDataTableProps {
	proyectos: Proyecto[]
}

const getPriorityVariant = (prioridad: string) => {
	switch (prioridad.toLowerCase()) {
		case "urgente":
			return "destructive"
		case "alta":
			return "default"
		case "normal":
			return "secondary"
		case "baja":
			return "outline"
		default:
			return "outline"
	}
}

const getPriorityIcon = (prioridad: string) => {
	if (prioridad.toLowerCase() === "urgente") {
		return <AlertTriangle className="mr-1 h-3 w-3" />
	}
	return null
}

const columns: ColumnDef<Proyecto>[] = [
	{
		id: "select",
		header: ({ table }) => (
			<Checkbox
				checked={
					table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")
				}
				onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
				aria-label="Select all"
			/>
		),
		cell: ({ row }) => (
			<Checkbox
				checked={row.getIsSelected()}
				onCheckedChange={(value) => row.toggleSelected(!!value)}
				aria-label="Select row"
			/>
		),
		enableSorting: false,
		enableHiding: false,
	},
	{
		accessorKey: "nombre",
		header: "Proyecto",
		cell: ({ row }) => (
			<div className="flex items-center">
				<ProyectoDetalleDialog proyecto={row.original} />

				<div>
					<div className="truncate font-medium" title={row.getValue("nombre")}>
						{row.getValue("nombre")}
					</div>
					<div className="text-muted-foreground text-xs">{row.original.numeroSC}</div>
				</div>
			</div>
		),
	},
	{
		accessorKey: "estado",
		header: "Estado",
		cell: ({ row }) => {
			const estado = row.getValue("estado") as string

			return (
				<Badge variant="outline" className="text-muted-foreground px-1.5">
					{row.original.estado === "Completado" ? (
						<IconCircleCheckFilled className="fill-green-500 dark:fill-green-400" />
					) : (
						<IconLoader />
					)}
					{estado}
				</Badge>
			)
		},
	},
	{
		accessorKey: "prioridad",
		header: "Prioridad",
		cell: ({ row }) => {
			const prioridad = row.getValue("prioridad") as string

			return (
				<Badge variant={getPriorityVariant(prioridad)} className="flex w-fit items-center">
					{getPriorityIcon(prioridad)}
					{prioridad}
				</Badge>
			)
		},
	},
	{
		accessorKey: "cliente",
		header: "Cliente",
		cell: ({ row }) => (
			<div className="flex items-center gap-1">
				<Building2 className="text-muted-foreground h-3 w-3" />
				<span className="truncate" title={row.getValue("cliente")}>
					{row.getValue("cliente")}
				</span>
			</div>
		),
	},
	{
		accessorKey: "fechaInicio",
		header: "Fecha Inicio",
		cell: ({ row }) => {
			const fecha = new Date(row.getValue("fechaInicio"))
			return (
				<div className="flex items-center gap-1">
					<Calendar className="text-muted-foreground h-3 w-3" />
					<span className="text-sm">{fecha.toLocaleDateString("es-CL")}</span>
				</div>
			)
		},
	},
	{
		accessorKey: "fechaFin",
		header: ({ column }) => {
			return (
				<Button
					variant="link"
					className="text-foreground px-0 has-[>svg]:px-0"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
				>
					Fecha Fin
					<ArrowUpDown className="text-primary h-4 w-4" />
				</Button>
			)
		},
		cell: ({ row }) => {
			const fecha = new Date(row.getValue("fechaFin"))
			return fecha.toLocaleDateString("es-CL")
		},
	},
	{
		accessorKey: "numeroOC",
		header: "N° OC",
		cell: ({ row }) => {
			const numeroOC = row.getValue("numeroOC") as string | null
			if (!numeroOC) return <span className="text-muted-foreground">-</span>
			return (
				<div className="flex items-center gap-2">
					<FileText className="text-muted-foreground h-3 w-3" />
					<span className="text-sm">{numeroOC}</span>
				</div>
			)
		},
	},
	{
		accessorKey: "numeroOCExterna",
		header: "N° OC Externa",
		cell: ({ row }) => {
			const numeroOCExterna = row.getValue("numeroOCExterna") as string | null
			if (!numeroOCExterna) return <span className="text-muted-foreground">-</span>
			return (
				<div className="flex items-center gap-2">
					<FileText className="text-muted-foreground h-3 w-3" />
					<span className="text-sm">{numeroOCExterna}</span>
				</div>
			)
		},
	},
	{
		accessorKey: "avance",
		header: ({ column }) => {
			return (
				<Button
					variant="link"
					className="text-foreground px-0 has-[>svg]:px-0"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
				>
					Avance
					<ArrowUpDown className="text-primary ml-2 h-4 w-4" />
				</Button>
			)
		},
		cell: ({ row }) => {
			const avance = row.getValue("avance") as number
			return (
				<div className="flex min-w-[100px] items-center gap-2">
					<Progress value={avance} className="h-2 w-20" />
					<span className="text-xs font-medium">{avance}%</span>
				</div>
			)
		},
	},
	{
		id: "actions",
		enableHiding: false,
		cell: ({ row }) => {
			const proyecto = row.original

			return (
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="ghost" className="h-8 w-8 p-0">
							<span className="sr-only">Open menu</span>
							<MoreHorizontal className="h-4 w-4" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuLabel>Acciones</DropdownMenuLabel>
						<DropdownMenuItem onClick={() => navigator.clipboard.writeText(proyecto.numeroSC)}>
							Copiar N° SC
						</DropdownMenuItem>
						{proyecto.numeroOC && (
							<DropdownMenuItem onClick={() => navigator.clipboard.writeText(proyecto.numeroOC!)}>
								Copiar N° OC
							</DropdownMenuItem>
						)}
						<DropdownMenuSeparator />
						<DropdownMenuItem>Editar proyecto</DropdownMenuItem>
						<DropdownMenuItem className="text-destructive">Eliminar proyecto</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			)
		},
	},
]

export function ProyectosDataTable({ proyectos }: ProyectosDataTableProps) {
	const [sorting, setSorting] = React.useState<SortingState>([])
	const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
	const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
	const [rowSelection, setRowSelection] = React.useState({})
	const [openFormDialog, setOpenFormDialog] = React.useState(false)

	const table = useReactTable({
		data: proyectos,
		columns,
		onSortingChange: setSorting,
		onColumnFiltersChange: setColumnFilters,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		onColumnVisibilityChange: setColumnVisibility,
		onRowSelectionChange: setRowSelection,
		state: {
			sorting,
			columnFilters,
			columnVisibility,
			rowSelection,
		},
	})

	return (
		<div className="relative flex flex-col gap-4 overflow-auto px-4 lg:px-6">
			<div className="flex items-center justify-between">
				<div className="relative max-w-sm">
					<IconSearch className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
					<Input
						placeholder="Buscar proyecto..."
						value={(table.getColumn("nombre")?.getFilterValue() as string) ?? ""}
						onChange={(event) => table.getColumn("nombre")?.setFilterValue(event.target.value)}
						className="w-sm max-w-sm pl-10"
					/>
				</div>

				<div className="flex items-center gap-2">
					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant="outline">
								Columnas <ChevronDown className="ml-2 h-4 w-4" />
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align="end">
							{table
								.getAllColumns()
								.filter((column) => column.getCanHide())
								.map((column) => {
									return (
										<DropdownMenuCheckboxItem
											key={column.id}
											className="capitalize"
											checked={column.getIsVisible()}
											onCheckedChange={(value) => column.toggleVisibility(!!value)}
										>
											{column.id}
										</DropdownMenuCheckboxItem>
									)
								})}
						</DropdownMenuContent>
					</DropdownMenu>

					<Button onClick={() => setOpenFormDialog(true)}>
						<Plus className="mr-2 h-4 w-4" />
						Nuevo Proyecto
					</Button>
				</div>
			</div>

			<Card>
				<CardContent>
					<div className="w-full">
						<div className="rounded-md border">
							<Table>
								<TableHeader>
									{table.getHeaderGroups().map((headerGroup) => (
										<TableRow key={headerGroup.id}>
											{headerGroup.headers.map((header) => {
												return (
													<TableHead key={header.id}>
														{header.isPlaceholder
															? null
															: flexRender(header.column.columnDef.header, header.getContext())}
													</TableHead>
												)
											})}
										</TableRow>
									))}
								</TableHeader>
								<TableBody>
									{table.getRowModel().rows?.length ? (
										table.getRowModel().rows.map((row) => (
											<TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
												{row.getVisibleCells().map((cell) => (
													<TableCell key={cell.id}>
														{flexRender(cell.column.columnDef.cell, cell.getContext())}
													</TableCell>
												))}
											</TableRow>
										))
									) : (
										<TableRow>
											<TableCell colSpan={columns.length} className="h-24 text-center">
												No se encontraron proyectos.
											</TableCell>
										</TableRow>
									)}
								</TableBody>
							</Table>
						</div>
						<div className="flex items-center justify-end space-x-2 py-4">
							<div className="text-muted-foreground flex-1 text-sm">
								{table.getFilteredSelectedRowModel().rows.length} de{" "}
								{table.getFilteredRowModel().rows.length} proyecto(s) seleccionado(s).
							</div>
							<div className="space-x-2">
								<Button
									variant="outline"
									size="sm"
									onClick={() => table.previousPage()}
									disabled={!table.getCanPreviousPage()}
								>
									Anterior
								</Button>
								<Button
									variant="outline"
									size="sm"
									onClick={() => table.nextPage()}
									disabled={!table.getCanNextPage()}
								>
									Siguiente
								</Button>
							</div>
						</div>
					</div>
				</CardContent>
			</Card>

			<ProyectoFormDialog open={openFormDialog} onOpenChange={setOpenFormDialog} />
		</div>
	)
}
