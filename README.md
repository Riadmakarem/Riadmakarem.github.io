# riadcode — Portfólio

Portfólio pessoal de **Riad Makarem** — Full Stack Developer & UX Designer.
Site em [riadcode.com.br](https://riadcode.com.br).

Feito com **Next.js 16** (App Router + export estático), **TypeScript**, **Tailwind CSS v4**,
tema claro/escuro, bilíngue (pt-BR / en) e hospedado no **GitHub Pages**. Gerenciado com **Bun**.

## Requisitos

- [Bun](https://bun.sh) (gerenciador de pacotes e runtime)

## Rodando localmente

```bash
bun install
bun run dev
```

Abra **http://localhost:3000/pt** (ou `/en`).

> Em desenvolvimento a URL raiz `/` retorna 404 — isso é normal. O redirecionamento
> automático da raiz para o idioma só acontece no site publicado (build estático).

## Build

```bash
bun run build     # gera a pasta out/ (HTML estático)
bun run preview   # (opcional) serve a pasta out/ localmente
```

## Como atualizar o conteúdo

Todo o conteúdo fica em arquivos de dados tipados, sem precisar mexer em componentes:

| O que editar | Arquivo |
| --- | --- |
| Projetos (adicionar / remover) | `src/data/projects.ts` |
| Experiências profissionais | `src/data/experiences.ts` |
| Serviços | `src/data/services.ts` |
| Skills / tecnologias | `src/data/skills.ts` |
| Redes sociais e contato | `src/data/socials.ts` |
| Nome, cargo, WhatsApp, domínio, etc. | `src/data/site.ts` |
| Textos da interface (pt / en) | `src/i18n/dictionaries/pt.ts` e `en.ts` |

### Adicionar um projeto

Abra `src/data/projects.ts` e copie o modelo (documentado no topo do arquivo)
dentro do array `projects`. Exemplo:

```ts
{
  slug: "meu-projeto",
  title: "Meu Projeto",
  category: "web",              // "web" | "design" | "app" | "branding"
  tags: ["Next.js", "TypeScript"],
  year: 2026,
  featured: true,
  href: "https://link-do-projeto.com",       // opcional
  repo: "https://github.com/user/repo",        // opcional
  image: "/images/projects/meu-projeto.webp",  // opcional (coloque a capa em public/images/projects/)
  description: {
    pt: "Descrição em português.",
    en: "Description in English.",
  },
},
```

As descrições sempre têm as duas versões (`pt` e `en`). Para remover um projeto,
apague o bloco correspondente.

## Deploy (GitHub Pages)

O deploy é automático via GitHub Actions (`.github/workflows/deploy.yml`) a cada
push na branch **`main`**.

### Configuração única (uma vez só)

No GitHub, vá em **Settings → Pages → Build and deployment → Source** e selecione
**GitHub Actions**. Sem isso o deploy automático não é aplicado.

O domínio `riadcode.com.br` é mantido pelo arquivo `public/CNAME`, que é copiado
para o build a cada publicação.

## Estrutura

```
public/            # imagens, CNAME, favicon, og.png, redirect da raiz (index.html)
src/
  app/             # rotas (App Router) + sitemap.ts + robots.ts
    [locale]/      # páginas por idioma (/pt, /en)
  components/      # UI, seções, layout, ícones, providers
  data/            # conteúdo tipado (projetos, experiências, skills, etc.)
  i18n/            # configuração e dicionários de idiomas
```

## Otimização de imagens

As capas de projeto ficam melhores em `.webp`. Uma imagem grande pode ser
convertida com uma ferramenta de sua preferência antes de colocar em
`public/images/projects/`.
```

---

© Riad Makarem — riadcode.com.br
