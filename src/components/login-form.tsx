"use client"

import { useRouter } from "next/navigation"
import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

export function LoginForm() {
	const router = useRouter()

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()

		router.push("/dashboard")
	}

	return (
		<div className="flex flex-col gap-6">
			<Card className="overflow-hidden p-0">
				<CardContent className="grid p-0 md:grid-cols-2">
					<form className="p-6 md:p-8" onSubmit={handleSubmit}>
						<div className="flex flex-col gap-6">
							<div className="flex flex-col items-center text-center">
								<h1 className="text-2xl font-bold">Bienvenido de nuevo</h1>
								<p className="text-muted-foreground text-balance">Inicia sesión para continuar</p>
							</div>
							<div className="grid gap-3">
								<Label htmlFor="email">Email</Label>
								<Input id="email" type="email" placeholder="usuario@busanc.com" required />
							</div>
							<div className="grid gap-3">
								<div className="flex items-center">
									<Label htmlFor="password">Contraseña</Label>
									<a href="#" className="ml-auto text-sm underline-offset-2 hover:underline">
										¿Olvidaste tu contraseña?
									</a>
								</div>
								<Input id="password" type="password" required placeholder="Contraseña" />
							</div>

							<Button type="submit" className="w-full">
								Iniciar sesión
							</Button>

							<div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
								<span className="bg-card text-muted-foreground relative z-10 px-2">
									O continuar con
								</span>
							</div>

							<div className="grid grid-cols-2 gap-2">
								<Button variant="outline" type="button" className="w-full">
									<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
										<path
											d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
											fill="currentColor"
										/>
									</svg>
									<span className="sr-only">Login with Google</span>
								</Button>

								<Button variant="outline" type="button" className="w-full">
									<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
										<g transform="translate(-220.000000, -7519.000000)" fill="currentColor">
											<g id="icons" transform="translate(56.000000, 160.000000)">
												<path
													d="M174,7379 L184,7379 L184,7370 L174,7370 L174,7379 Z M164,7379 L173,7379 L173,7370 L164,7370 L164,7379 Z M174,7369 L184,7369 L184,7359 L174,7359 L174,7369 Z M164,7369 L173,7369 L173,7359 L164,7359 L164,7369 Z"
													id="microsoft-[#150]"
												></path>
											</g>
										</g>
									</svg>
									<span className="sr-only">Login with Microsoft</span>
								</Button>
							</div>

							<div className="text-center text-sm">
								¿No tienes una cuenta?{" "}
								<a href="#" className="underline underline-offset-4">
									Regístrate
								</a>
							</div>
						</div>
					</form>
					<div className="bg-muted relative hidden md:block">
						<Image
							fill
							alt="Image"
							src="/login.avif"
							className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
						/>
					</div>
				</CardContent>
			</Card>
			<div className="text-muted-foreground *:[a]:hover:text-primary text-center text-xs text-balance *:[a]:underline *:[a]:underline-offset-4">
				Busanc © {new Date().getFullYear()}
			</div>
		</div>
	)
}
