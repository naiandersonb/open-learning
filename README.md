# Open Learning

Organizador pessoal de estudos: trilhas divididas em módulos, módulos divididos em aulas. O conteúdo da aula é escrito no editor [Tiptap](https://tiptap.dev/docs) e aceita texto formatado, vídeos do YouTube, exemplos de código com realce e links.

Stack: Next.js 16 (App Router), Neon Postgres com Drizzle ORM, Neon Auth (Managed Better Auth), Tailwind 4 e componentes shadcn/Base UI.

## Configuração

1. Copie `.env.example` para `.env.local` e preencha:
   - `DATABASE_URL`: connection string do projeto Neon.
   - `NEON_AUTH_BASE_URL`: Auth URL em **Settings > Better Auth > Project Info** no console do Neon.
   - `NEON_AUTH_COOKIE_SECRET`: gere com `openssl rand -base64 32`.
2. Instale as dependências e aplique as migrações:

```bash
npm install
```

```bash
npm run db:migrate
```

3. Rode o app em http://localhost:3000 e crie sua conta pelo link **Criar conta** na tela de login:

```bash
npm run dev
```

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm test` | Testes unitários (Vitest) |
| `npm run lint` / `npm run typecheck` | ESLint e TypeScript |
| `npm run db:generate` | Gera migração a partir de `lib/db/schema.ts` |
| `npm run db:migrate` | Aplica as migrações em `drizzle/` |

## Estrutura

- `app/login`: login e criação de conta.
- `app/(app)/page.tsx`: Minhas trilhas.
- `app/(app)/trilhas/[trailId]`: página da trilha, com barra lateral de módulos e aulas.
- `app/(app)/trilhas/[trailId]/aulas/[lessonId]`: leitura da aula e, em `/editar`, o editor.
- `lib/trails`: validação, consultas ao banco e server actions de trilhas, módulos e aulas. Toda consulta filtra pelo dono da trilha.
- `lib/lessons`: regras do documento da aula (índice de títulos, validação de URLs).
- `components/lessons`: configuração do Tiptap, editor, barra de ferramentas e visualizador.

## Design system

- **Cores:** os tokens ficam em `app/globals.css`, em escala de cinza, no padrão do shadcn. Vermelho só aparece em erro e exclusão.
- **Cor da trilha:** escolhida ao criar ou editar a trilha, entre as 12 de `lib/trails/colors.ts`. O atributo `data-trail-color` troca `--primary` dentro do elemento, então use `bg-primary` e `text-primary-foreground` para o que deve seguir a trilha. Em texto colorido, use `text-primary-text`, que mantém o contraste. Para incluir uma cor, adicione em `lib/trails/colors.ts` e em `app/globals.css`.
- **Formas:** botões, campos e avatares são arredondados; cards, diálogos e menus têm canto reto.
- **Anéis de progresso:** `components/trails/progress-rings.tsx` desenha um anel por módulo e um trecho por aula, no cabeçalho da trilha. Módulos com muitas aulas agrupam aulas no mesmo trecho; a conta fica em `lib/trails/ring-geometry.ts`.
- **Card com líquido:** `components/trails/liquid-fill.tsx` enche o card da home até o percentual concluído e ondula sob o mouse. A simulação fica em `components/trails/liquid-surface.ts`, adaptada do [Liquid Gauge](https://kokonutui.com/docs/cards/liquid-gauge) da Kokonut UI (MIT). Os riscos na lateral marcam o fim de cada módulo.
- **Conteúdo da trilha:** em tela grande é a barra lateral de `components/course/course-shell.tsx`; em tela pequena, o drawer de `components/course/course-drawer.tsx`, que abre pela esquerda e fecha arrastando. Os dois usam a curva `ease-drawer`, do [Smooth Drawer](https://kokonutui.com/docs/navigation/smooth-drawer) da Kokonut UI (MIT).
- **Anéis decorativos:** `components/rings.tsx` pinta `public/rings.svg` com o `--primary` do contexto, no login e na lista vazia.
- **Última trilha vista:** a capa da home lê o cookie `ultima-trilha`, gravado ao abrir uma trilha. Vale por navegador; sem ele, aparece a trilha atualizada por último.

O tema claro/escuro segue o sistema; o botão no cabeçalho ou a tecla `d` alterna.
