import Link from "next/link"

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-4">
      <div className="grid gap-3 text-center">
        <h1 className="font-heading text-3xl font-medium tracking-[-0.03em]">
          Página não encontrada
        </h1>
        <p className="text-sm text-muted-foreground">
          A trilha ou aula pode ter sido excluída.
        </p>
        <Link
          href="/"
          className="text-sm font-medium underline decoration-(--link-underline) underline-offset-4 hover:text-muted-foreground"
        >
          Voltar para Minhas trilhas
        </Link>
      </div>
    </main>
  )
}
