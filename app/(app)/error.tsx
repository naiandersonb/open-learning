"use client"

import { Button } from "@/components/ui/button"

export default function AppError({
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <main className="grid flex-1 place-items-center px-4 py-16">
      <div className="grid max-w-sm gap-4 text-center">
        <h1 className="font-heading text-3xl font-medium tracking-[-0.03em]">
          Não foi possível carregar
        </h1>
        <p className="text-sm text-muted-foreground">
          Algo falhou ao buscar seus dados. Verifique a conexão e tente de novo.
        </p>
        <Button onClick={reset} className="justify-self-center">
          Tentar de novo
        </Button>
      </div>
    </main>
  )
}
