const outline = "border-2 border-ink"

export function LoginIllustration() {
  return (
    <div
      aria-hidden
      className="relative hidden overflow-hidden border-r bg-seafoam lg:block"
    >
      <span className="absolute inset-0 bg-[radial-gradient(var(--color-ink)_1px,transparent_1.4px)] bg-size-[7px_7px] opacity-15" />
      <span
        className={`absolute top-[22%] left-[18%] h-[52%] w-[46%] -rotate-[14deg] bg-paper ${outline}`}
      />
      <span
        className={`absolute top-[40%] left-[30%] h-[13%] w-[22%] -rotate-6 bg-pencil ${outline}`}
      />
      <span
        className={`absolute top-[16%] right-[10%] h-[30%] w-[18%] rounded-b-[40%_18%] bg-teal ${outline}`}
      />
      <span
        className={`absolute bottom-[18%] left-[16%] h-3.5 w-[58%] rotate-[14deg] bg-pencil ${outline}`}
      />
      <span className="absolute bottom-0 left-[6%] h-[30%] w-[40%] border-t-2 border-r-2 border-ink bg-slate" />
      <span className="absolute top-6 left-6 border border-ink bg-paper px-2 py-1 font-mono text-xs tracking-widest text-ink uppercase">
        Fig.01 · Estudo
      </span>
    </div>
  )
}
