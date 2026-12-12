import { beforeEach, describe, expect, it, vi } from "vitest"

import { initialFormState } from "@/lib/form-state"

const USER_ID = "0b6c1c55-7f0e-4c3a-9d55-1d2a3b4c5d6e"
const TRAIL_ID = "a3c1f7f2-5b7d-4f0e-8c3a-2b1d4e5f6a7b"
const MODULE_ID = "c2d3e4f5-a6b7-4c8d-9e0f-1a2b3c4d5e6f"
const LESSON_ID = "d4e5f6a7-b8c9-4d0e-8f1a-2b3c4d5e6f7a"

const navigation = vi.hoisted(() => ({
  redirect: vi.fn((url: string) => {
    throw new Error(`REDIRECT:${url}`)
  }),
  notFound: vi.fn(() => {
    throw new Error("NOT_FOUND")
  }),
}))

vi.mock("next/navigation", () => navigation)
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }))
vi.mock("@/lib/auth/session", () => ({
  requireUser: vi.fn(async () => ({
    id: USER_ID,
    name: "Ana",
    email: "ana@exemplo.com",
  })),
}))
vi.mock("./repository", () => ({
  createTrail: vi.fn(),
  updateTrail: vi.fn(),
  deleteTrail: vi.fn(),
  createModule: vi.fn(),
  renameModule: vi.fn(),
  deleteModule: vi.fn(),
  createLesson: vi.fn(),
  updateLesson: vi.fn(),
  deleteLesson: vi.fn(),
  setLessonCompleted: vi.fn(),
}))

const repository = await import("./repository")
const actions = await import("./actions")

function form(fields: Record<string, string>) {
  const data = new FormData()
  for (const [key, value] of Object.entries(fields)) data.set(key, value)
  return data
}

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {})
})

describe("createTrailAction", () => {
  it("devolve erros de campo sem gravar e preserva o que foi digitado", async () => {
    const state = await actions.createTrailAction(
      initialFormState,
      form({ title: " ", description: "rascunho", color: "teal" })
    )

    expect(state).toMatchObject({
      status: "error",
      fieldErrors: { title: "Informe o título da trilha." },
      values: { title: " ", description: "rascunho", color: "teal" },
    })
    expect(repository.createTrail).not.toHaveBeenCalled()
  })

  it("grava para o usuário logado e abre a trilha criada", async () => {
    vi.mocked(repository.createTrail).mockResolvedValue(TRAIL_ID)

    await expect(
      actions.createTrailAction(
        initialFormState,
        form({ title: "Go", description: "", color: "sky" })
      )
    ).rejects.toThrow(`REDIRECT:/trilhas/${TRAIL_ID}`)
    expect(repository.createTrail).toHaveBeenCalledWith(USER_ID, {
      title: "Go",
      description: null,
      color: "sky",
    })
  })

  it("informa falha do banco sem perder os campos", async () => {
    vi.mocked(repository.createTrail).mockRejectedValue(
      new Error("connection reset")
    )

    const state = await actions.createTrailAction(
      initialFormState,
      form({ title: "Go", description: "x", color: "sky" })
    )

    expect(state).toEqual({
      status: "error",
      message: "Não foi possível salvar. Tente de novo.",
      values: { title: "Go", description: "x", color: "sky" },
    })
  })
})

describe("updateTrailAction", () => {
  it("responde 404 para trilha de outra pessoa", async () => {
    vi.mocked(repository.updateTrail).mockResolvedValue(false)

    await expect(
      actions.updateTrailAction(
        TRAIL_ID,
        initialFormState,
        form({ title: "Novo", description: "", color: "neutral" })
      )
    ).rejects.toThrow("NOT_FOUND")
  })

  it("rejeita id malformado antes de consultar o banco", async () => {
    await expect(
      actions.updateTrailAction(
        "1 or 1=1",
        initialFormState,
        form({ title: "x", description: "", color: "neutral" })
      )
    ).rejects.toThrow("NOT_FOUND")
    expect(repository.updateTrail).not.toHaveBeenCalled()
  })
})

describe("createModuleAction", () => {
  it("cria o módulo na trilha indicada", async () => {
    vi.mocked(repository.createModule).mockResolvedValue(MODULE_ID)

    const state = await actions.createModuleAction(
      TRAIL_ID,
      initialFormState,
      form({ title: "Fundamentos" })
    )

    expect(state).toEqual({ status: "success" })
    expect(repository.createModule).toHaveBeenCalledWith(
      USER_ID,
      TRAIL_ID,
      "Fundamentos"
    )
  })
})

describe("createLessonAction", () => {
  it("abre o editor da aula criada", async () => {
    vi.mocked(repository.createLesson).mockResolvedValue({
      lessonId: LESSON_ID,
      trailId: TRAIL_ID,
    })

    await expect(
      actions.createLessonAction(
        MODULE_ID,
        initialFormState,
        form({ title: "Closures" })
      )
    ).rejects.toThrow(`REDIRECT:/trilhas/${TRAIL_ID}/aulas/${LESSON_ID}/editar`)
  })
})

describe("saveLessonAction", () => {
  const content = {
    type: "doc" as const,
    content: [
      { type: "youtube", attrs: { src: "https://youtu.be/dQw4w9WgXcQ" } },
    ],
  }

  it("salva título e conteúdo", async () => {
    vi.mocked(repository.updateLesson).mockResolvedValue(TRAIL_ID)

    const state = await actions.saveLessonAction(LESSON_ID, {
      title: "Closures",
      content,
    })

    expect(state).toMatchObject({ status: "success", message: "Aula salva." })
    expect(repository.updateLesson).toHaveBeenCalledWith(USER_ID, LESSON_ID, {
      title: "Closures",
      content,
    })
  })

  it("recusa conteúdo com URL insegura", async () => {
    const unsafe = {
      type: "doc" as const,
      content: [
        { type: "youtube", attrs: { src: "https://evil.example.com" } },
      ],
    }

    const state = await actions.saveLessonAction(LESSON_ID, {
      title: "Closures",
      content: unsafe,
    })

    expect(state.status).toBe("error")
    expect(state.message).toMatch(/endereço inválido/)
    expect(repository.updateLesson).not.toHaveBeenCalled()
  })
})

describe("exclusões", () => {
  it("excluir aula volta para a trilha", async () => {
    vi.mocked(repository.deleteLesson).mockResolvedValue(TRAIL_ID)

    await expect(actions.deleteLessonAction(LESSON_ID)).rejects.toThrow(
      `REDIRECT:/trilhas/${TRAIL_ID}`
    )
    expect(repository.deleteLesson).toHaveBeenCalledWith(USER_ID, LESSON_ID)
  })

  it("excluir trilha volta para Minhas trilhas", async () => {
    vi.mocked(repository.deleteTrail).mockResolvedValue(true)

    await expect(actions.deleteTrailAction(TRAIL_ID)).rejects.toThrow(
      "REDIRECT:/"
    )
  })

  it("falha ao excluir módulo vira mensagem de erro", async () => {
    vi.mocked(repository.deleteModule).mockRejectedValue(new Error("timeout"))

    expect(await actions.deleteModuleAction(MODULE_ID)).toMatchObject({
      status: "error",
    })
  })
})

describe("setLessonCompletedAction", () => {
  it("marca e desmarca a aula do usuário", async () => {
    vi.mocked(repository.setLessonCompleted).mockResolvedValue(TRAIL_ID)

    expect(await actions.setLessonCompletedAction(LESSON_ID, true)).toEqual({
      status: "success",
    })
    expect(repository.setLessonCompleted).toHaveBeenCalledWith(
      USER_ID,
      LESSON_ID,
      true
    )

    await actions.setLessonCompletedAction(LESSON_ID, false)
    expect(repository.setLessonCompleted).toHaveBeenLastCalledWith(
      USER_ID,
      LESSON_ID,
      false
    )
  })

  it("trata valor que não é booleano como não concluída", async () => {
    vi.mocked(repository.setLessonCompleted).mockResolvedValue(TRAIL_ID)

    await actions.setLessonCompletedAction(
      LESSON_ID,
      "true" as unknown as boolean
    )

    expect(repository.setLessonCompleted).toHaveBeenCalledWith(
      USER_ID,
      LESSON_ID,
      false
    )
  })

  it("responde 404 para aula de outra pessoa", async () => {
    vi.mocked(repository.setLessonCompleted).mockResolvedValue(null)

    await expect(
      actions.setLessonCompletedAction(LESSON_ID, true)
    ).rejects.toThrow("NOT_FOUND")
  })
})
