# Feynly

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

### Login com o Google

O provedor fica em **Auth** no console do Neon, por branch. As credenciais compartilhadas do Neon servem só para desenvolvimento; em produção, cadastre ali o Client ID e o Client Secret de um app seu no Google Cloud. O domínio publicado também precisa estar nos domínios confiáveis da branch.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm test` | Testes unitários (Vitest) |
| `npm run lint` / `npm run typecheck` | ESLint e TypeScript |
| `npm run db:generate` | Gera migração a partir de `lib/db/schema.ts` |
| `npm run db:migrate` | Aplica as migrações em `drizzle/` |

## Estrutura

- `app/login`: login e criação de conta, por e-mail e senha ou com o Google.
- `app/(app)/page.tsx`: Minhas trilhas.
- `app/(app)/trilhas/[trailId]`: página da trilha, com barra lateral de módulos e aulas.
- `app/(app)/trilhas/[trailId]/aulas/[lessonId]`: leitura da aula e, em `/editar`, o editor.
- `lib/trails`: validação, consultas ao banco e server actions de trilhas, módulos e aulas. Toda consulta filtra pelo dono da trilha.
- `lib/lessons`: regras do documento da aula (índice de títulos, validação de URLs).
- `components/lessons`: configuração do Tiptap, editor, barra de ferramentas e visualizador.

## Design system

- **Cores:** os tokens ficam em `app/globals.css`, no padrão do shadcn, com a paleta do [laravel.com](https://laravel.com): a escala `sand` clara no tema claro e a escura no tema escuro.
- **Cor da trilha:** escolhida ao criar ou editar a trilha, entre as 12 de `lib/trails/colors.ts`. O atributo `data-trail-color` troca `--primary` dentro do elemento, então use `bg-primary` e `text-primary-foreground` para o que deve seguir a trilha. Em texto colorido, use `text-primary-text`, que mantém o contraste. Vermelho, turquesa e azul são as cores do Laravel, do Forge e do Cloud. Para incluir uma cor, adicione em `lib/trails/colors.ts` e em `app/globals.css`.
- **Formas:** botões, campos, cards, diálogos e menus têm raio de 4px (`--radius`); avatares são redondos.
- **Anéis de progresso:** `components/trails/progress-rings.tsx` desenha um anel por módulo e um trecho por aula, no cabeçalho da trilha. Módulos com muitas aulas agrupam aulas no mesmo trecho; a conta fica em `lib/trails/ring-geometry.ts`.
- **Fonte:** Plus Jakarta Sans em tudo; IBM Plex Mono no código.
- **Badge:** `components/ui/badge.tsx` segue o `docs-badge` do laravel.com.
- **Fundo da capa:** `components/kokonutui/background-paths.tsx`, o [Background Paths](https://kokonutui.com/docs/backgrounds/background-paths) da Kokonut UI (MIT), com as linhas na cor da trilha. A prop `mask`, acrescentada aqui, suaviza as linhas atrás do texto.
- **Botão com texto deslizante:** `components/kokonutui/slide-text-button.tsx`, o [Slide Text Button](https://kokonutui.com/docs/buttons/slide-text-button) da Kokonut UI (MIT) com as cores do tema, na capa da home.
- **Home:** o layout é o mesmo nos dois temas; use `dark:` só para cor.
- **Conteúdo da trilha:** em tela grande é a barra lateral de `components/course/course-shell.tsx`; em tela pequena, o drawer de `components/course/course-drawer.tsx`, que abre pela esquerda e fecha arrastando. Os dois usam a curva `ease-drawer`, do [Smooth Drawer](https://kokonutui.com/docs/navigation/smooth-drawer) da Kokonut UI (MIT).
- **Anéis decorativos:** `components/rings.tsx` pinta `public/rings.svg` com o `--primary` do contexto, no login e na lista vazia.
- **Última trilha vista:** a capa da home lê o cookie `ultima-trilha`, gravado ao abrir uma trilha. Vale por navegador; sem ele, aparece a trilha atualizada por último.

O tema claro/escuro segue o sistema; o botão no cabeçalho ou a tecla `d` alterna.
