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
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react"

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
import {
	IconBuilding,
	IconCalendar,
	IconCircleCheckFilled,
	IconLoader,
	IconSearch,
	IconUser,
} from "@tabler/icons-react"

interface Solicitud {
	id: number
	numero: string
	codigoProyecto: string
	area: string
	nombreProyecto: string
	nombreIngreso: string
	vendedor: string
	fechaIngreso: string
	fechaEntregaOC: string | null
	cliente: string
	estado: string
	monto: number
	progreso: number
}

interface SolicitudesDataTableProps {
	solicitudes: Solicitud[]
}

const columns: ColumnDef<Solicitud>[] = [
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
		accessorKey: "numero",
		header: "Número",
		cell: ({ row }) => <div className="font-medium">{row.getValue("numero")}</div>,
	},
	{
		accessorKey: "area",
		header: "Área",
		cell: ({ row }) => {
			const area = row.getValue("area") as string
			return (
				<Badge variant="outline" className="px-1.5">
					{area}
				</Badge>
			)
		},
	},
	{
		accessorKey: "nombreProyecto",
		header: "Nombre Proyecto",
		cell: ({ row }) => (
			<div className="max-w-[200px] truncate" title={row.getValue("nombreProyecto")}>
				{row.getValue("nombreProyecto")}
			</div>
		),
	},
	{
		accessorKey: "estado",
		header: "Estado",
		cell: ({ row }) => {
			return (
				<Badge variant="outline" className="text-muted-foreground px-1.5">
					{row.original.estado === "Aprobado" ? (
						<IconCircleCheckFilled className="fill-green-500 dark:fill-green-400" />
					) : (
						<IconLoader />
					)}
					{row.original.estado}
				</Badge>
			)
		},
	},
	{
		accessorKey: "cliente",
		header: "Cliente",
		cell: ({ row }) => (
			<div className="flex items-center">
				<IconUser className="text-muted-foreground mr-1 h-3 w-3" />
				{row.getValue("cliente")}
			</div>
		),
	},
	{
		accessorKey: "vendedor",
		header: "Vendedor",
		cell: ({ row }) => (
			<div className="flex items-center">
				<IconBuilding className="text-muted-foreground mr-1 h-3 w-3" />
				{row.getValue("vendedor")}
			</div>
		),
	},
	{
		accessorKey: "fechaIngreso",
		header: ({ column }) => {
			return (
				<Button
					variant="link"
					className="text-foreground px-0 has-[>svg]:px-0"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
				>
					Fecha Ingreso
					<ArrowUpDown className="text-primary h-3 w-3" />
				</Button>
			)
		},
		cell: ({ row }) => {
			const fecha = new Date(row.getValue("fechaIngreso"))
			return (
				<div className="flex items-center">
					<IconCalendar className="text-muted-foreground mr-1 h-3 w-3" />
					{fecha.toLocaleDateString("es-CL")}
				</div>
			)
		},
	},
	{
		accessorKey: "codigoProyecto",
		header: ({ column }) => {
			return (
				<Button
					variant="link"
					className="text-foreground px-0 has-[>svg]:px-0"
					onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
				>
					Código Proyecto
					<ArrowUpDown className="text-primary ml-2 h-3 w-3" />
				</Button>
			)
		},
		cell: ({ row }) => <div>{row.getValue("codigoProyecto")}</div>,
	},
	{
		id: "actions",
		enableHiding: false,
		cell: ({ row }) => {
			const solicitud = row.original

			return (
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="ghost" className="h-8 w-8 p-0">
							<span className="sr-only">Open menu</span>
							<MoreHorizontal className="h-3 w-3" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuLabel>Acciones</DropdownMenuLabel>
						<DropdownMenuItem onClick={() => navigator.clipboard.writeText(solicitud.numero)}>
							Copiar número
						</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem>Ver detalles</DropdownMenuItem>
						<DropdownMenuItem>Editar solicitud</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			)
		},
	},
]

export function SolicitudesDataTable({ solicitudes }: SolicitudesDataTableProps) {
	const [sorting, setSorting] = React.useState<SortingState>([])
	const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
	const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
	const [rowSelection, setRowSelection] = React.useState({})

	const table = useReactTable({
		data: solicitudes,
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
						placeholder="Filtrar por proyecto..."
						value={(table.getColumn("nombreProyecto")?.getFilterValue() as string) ?? ""}
						onChange={(event) =>
							table.getColumn("nombreProyecto")?.setFilterValue(event.target.value)
						}
						className="w-sm max-w-sm pl-10"
					/>
				</div>

				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="outline" className="ml-auto">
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
												No se encontraron resultados.
											</TableCell>
										</TableRow>
									)}
								</TableBody>
							</Table>
						</div>
						<div className="flex items-center justify-end space-x-2 py-4">
							<div className="text-muted-foreground flex-1 text-sm">
								{table.getFilteredSelectedRowModel().rows.length} de{" "}
								{table.getFilteredRowModel().rows.length} fila(s) seleccionada(s).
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
		</div>
	)
}
