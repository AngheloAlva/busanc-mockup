"use client"

import { Upload, File, X, FileText, Image, Archive, Video } from "lucide-react"
import React, { useCallback, useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface FileUploadProps {
	onFilesChange?: (files: File[]) => void
	acceptedTypes?: string[]
	maxFiles?: number
	maxSize?: number // in MB
	className?: string
	disabled?: boolean
}

interface UploadedFile {
	file: File
	progress: number
	id: string
}

const getFileIcon = (fileType: string) => {
	if (fileType.startsWith("image/")) return Image
	if (fileType.startsWith("video/")) return Video
	if (fileType.includes("pdf") || fileType.includes("document")) return FileText
	if (fileType.includes("zip") || fileType.includes("rar")) return Archive
	return File
}

const formatFileSize = (bytes: number) => {
	if (bytes === 0) return "0 Bytes"
	const k = 1024
	const sizes = ["Bytes", "KB", "MB", "GB"]
	const i = Math.floor(Math.log(bytes) / Math.log(k))
	return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

export function FileUpload({
	onFilesChange,
	acceptedTypes = [],
	maxFiles = 5,
	maxSize = 10,
	className,
	disabled = false,
}: FileUploadProps) {
	const [isDragOver, setIsDragOver] = useState(false)
	const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
	const [, setIsUploading] = useState(false)

	const processFiles = useCallback(
		(files: FileList | File[]) => {
			const fileArray = Array.from(files)
			const validFiles: File[] = []

			fileArray.forEach((file) => {
				// Validar tipo de archivo
				if (acceptedTypes.length > 0 && !acceptedTypes.some((type) => file.type.includes(type))) {
					console.warn(`Tipo de archivo no permitido: ${file.type}`)
					return
				}

				// Validar tamaño
				if (file.size > maxSize * 1024 * 1024) {
					console.warn(`Archivo muy grande: ${file.name}`)
					return
				}

				// Validar límite de archivos
				if (uploadedFiles.length + validFiles.length >= maxFiles) {
					console.warn(`Límite de archivos alcanzado: ${maxFiles}`)
					return
				}

				validFiles.push(file)
			})

			if (validFiles.length > 0) {
				// Simular upload con progress
				setIsUploading(true)
				const newFiles: UploadedFile[] = validFiles.map((file) => ({
					file,
					progress: 0,
					id: Math.random().toString(36).substr(2, 9),
				}))

				setUploadedFiles((prev) => [...prev, ...newFiles])

				// Simular progreso de subida
				newFiles.forEach((uploadFile) => {
					let progress = 0
					const interval = setInterval(
						() => {
							progress += Math.random() * 30
							if (progress >= 100) {
								progress = 100
								clearInterval(interval)
							}

							setUploadedFiles((prev) =>
								prev.map((f) => (f.id === uploadFile.id ? { ...f, progress } : f))
							)
						},
						200 + Math.random() * 300
					)
				})

				onFilesChange?.(validFiles)
			}
		},
		[acceptedTypes, maxFiles, maxSize, uploadedFiles.length, onFilesChange]
	)

	const handleDragOver = useCallback(
		(e: React.DragEvent) => {
			e.preventDefault()
			if (!disabled) {
				setIsDragOver(true)
			}
		},
		[disabled]
	)

	const handleDragLeave = useCallback((e: React.DragEvent) => {
		e.preventDefault()
		setIsDragOver(false)
	}, [])

	const handleDrop = useCallback(
		(e: React.DragEvent) => {
			e.preventDefault()
			setIsDragOver(false)

			if (disabled) return

			const files = e.dataTransfer.files
			if (files.length > 0) {
				processFiles(files)
			}
		},
		[disabled, processFiles]
	)

	const handleFileInput = useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			const files = e.target.files
			if (files && files.length > 0) {
				processFiles(files)
			}
			// Limpiar input para permitir re-seleccionar el mismo archivo
			e.target.value = ""
		},
		[processFiles]
	)

	const removeFile = useCallback((id: string) => {
		setUploadedFiles((prev) => prev.filter((f) => f.id !== id))
	}, [])

	return (
		<div className={cn("space-y-4", className)}>
			<div
				className={cn(
					"relative rounded-lg border-2 border-dashed p-6 transition-all duration-200 ease-in-out",
					isDragOver && !disabled
						? "border-primary bg-primary/5 scale-[1.02]"
						: "border-muted-foreground/25 hover:border-muted-foreground/50",
					disabled && "cursor-not-allowed opacity-50",
					!disabled && "hover:bg-muted/50 cursor-pointer"
				)}
				onDragOver={handleDragOver}
				onDragLeave={handleDragLeave}
				onDrop={handleDrop}
				onClick={() => !disabled && document.getElementById("file-upload")?.click()}
			>
				<input
					id="file-upload"
					type="file"
					multiple={maxFiles > 1}
					accept={acceptedTypes.join(",")}
					onChange={handleFileInput}
					className="hidden"
					disabled={disabled}
				/>

				<div className="flex flex-col items-center justify-center text-center">
					<div
						className={cn(
							"mb-4 rounded-full p-3 transition-all duration-200",
							isDragOver && !disabled ? "bg-primary/20 scale-110" : "bg-muted"
						)}
					>
						<Upload
							className={cn(
								"h-6 w-6 transition-colors duration-200",
								isDragOver && !disabled ? "text-primary" : "text-muted-foreground"
							)}
						/>
					</div>

					<div className="space-y-2">
						<p className="text-sm font-medium">
							{isDragOver
								? "Suelta los archivos aquí"
								: "Arrastra archivos aquí o haz clic para seleccionar"}
						</p>
						<p className="text-muted-foreground text-xs">
							Máximo {maxFiles} archivo{maxFiles > 1 ? "s" : ""} de {maxSize}MB cada uno
						</p>
						{acceptedTypes.length > 0 && (
							<p className="text-muted-foreground text-xs">
								Tipos permitidos: {acceptedTypes.join(", ")}
							</p>
						)}
					</div>
				</div>

				{isDragOver && (
					<div className="bg-primary/10 pointer-events-none absolute inset-0 animate-pulse rounded-lg" />
				)}
			</div>

			{/* Lista de archivos subidos */}
			{uploadedFiles.length > 0 && (
				<div className="space-y-2">
					<h4 className="text-muted-foreground text-sm font-medium">Archivos seleccionados</h4>
					<div className="space-y-2">
						{uploadedFiles.map((uploadFile) => {
							const IconComponent = getFileIcon(uploadFile.file.type)
							const isCompleted = uploadFile.progress >= 100

							return (
								<div
									key={uploadFile.id}
									className={cn(
										"flex items-center gap-3 rounded-lg border p-3 transition-all duration-200",
										isCompleted ? "bg-muted/50" : "bg-background"
									)}
								>
									<div
										className={cn(
											"rounded-full p-2 transition-colors duration-200",
											isCompleted ? "bg-green-100 text-green-600" : "bg-muted text-muted-foreground"
										)}
									>
										<IconComponent className="h-4 w-4" />
									</div>

									<div className="min-w-0 flex-1 space-y-1">
										<div className="flex items-center justify-between">
											<p className="truncate text-sm font-medium">{uploadFile.file.name}</p>
											<div className="flex items-center gap-2">
												<Badge variant="secondary" className="text-xs">
													{formatFileSize(uploadFile.file.size)}
												</Badge>
												<Button
													variant="ghost"
													size="sm"
													onClick={(e) => {
														e.stopPropagation()
														removeFile(uploadFile.id)
													}}
													className="hover:bg-destructive/10 hover:text-destructive h-6 w-6 p-0"
												>
													<X className="h-3 w-3" />
												</Button>
											</div>
										</div>

										{uploadFile.progress < 100 && (
											<div className="space-y-1">
												<Progress value={uploadFile.progress} className="h-1" />
												<p className="text-muted-foreground text-xs">
													Subiendo... {Math.round(uploadFile.progress)}%
												</p>
											</div>
										)}

										{isCompleted && (
											<p className="text-xs text-green-600">✓ Archivo subido correctamente</p>
										)}
									</div>
								</div>
							)
						})}
					</div>
				</div>
			)}
		</div>
	)
}
