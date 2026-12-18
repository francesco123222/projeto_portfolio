<div align="center">
  <img src="public/assets/person.webp" alt="Avatar ilustrativo do portfólio de Francesco Antony" width="148" />

  # Francesco.dev

  **Portfólio pessoal | Desenvolvimento Web**

  Apresentação profissional, tecnologias, projetos e canais de contato em uma aplicação construída com Angular.

  <p>
    <img src="https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white" alt="Angular 22" />
    <img src="https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript 6" />
    <img src="https://img.shields.io/badge/Node.js-22%20%7C%2024-339933?logo=nodedotjs&logoColor=white" alt="Node.js 22 ou 24" />
    <img src="https://img.shields.io/badge/SSR-Prerender-2563EB" alt="Angular SSR e prerender" />
  </p>
</div>

---

## Sobre o projeto

O **Francesco.dev** é um portfólio pessoal desenvolvido para apresentar o perfil profissional de Francesco Antony e reunir, em uma única página, suas informações, principais tecnologias, projetos e formas de contato.

A interface utiliza uma identidade visual minimalista em tons de azul e branco, com layout adaptável para diferentes tamanhos de tela. A aplicação utiliza Angular em modo standalone e conta com configuração de renderização no servidor e pré-renderização da rota atual.

## Visão geral

- **Início:** apresentação e destaques profissionais.
- **Sobre mim:** resumo profissional e tecnologias utilizadas.
- **Projetos:** cards com descrição, tecnologias e links para código-fonte e demonstração.
- **Contato:** e-mail, LinkedIn e GitHub.

A navegação entre as seções é feita por links de âncora, sem necessidade de um roteador para alternar páginas.

## Tecnologias

| Tecnologia | Utilização |
|---|---|
| **Angular 22** | Framework da aplicação e componentes standalone. |
| **TypeScript 6** | Tipagem e implementação dos componentes. |
| **HTML5** | Estrutura semântica do conteúdo. |
| **CSS3** | Estilização, layout responsivo e animações. |
| **RxJS** | Dependência disponível no projeto para programação reativa. |
| **Angular SSR** | Renderização no servidor e pré-renderização da rota configurada. |
| **Express 5** | Servidor Node.js utilizado na saída SSR. |
| **Vitest** | Execução dos testes unitários por meio do Angular CLI. |

## Requisitos

O projeto declara compatibilidade com as seguintes versões do Node.js:

- Node.js `22.22.3` ou superior dentro da linha 22;
- Node.js `24.15.0` ou superior dentro da linha 24;
- Node.js `26.0.0` ou superior.

A versão `22.22.3` também está registrada no arquivo `.nvmrc`. O `package.json` declara `npm@11.12.1` como gerenciador de pacotes do projeto.

Confira as versões instaladas:

```bash
node -v
npm -v
```

## Como executar localmente

### 1. Obter o projeto

Clone o repositório ou baixe os arquivos e acesse a pasta do projeto:

```bash
git clone <URL_DO_REPOSITORIO>
cd projeto_portfolio
```

> Substitua `<URL_DO_REPOSITORIO>` pela URL do seu repositório Git.

### 2. Instalar as dependências

```bash
npm ci
```

### 3. Iniciar o servidor de desenvolvimento

```bash
npm start
```

A aplicação estará disponível em:

[http://localhost:4200](http://localhost:4200)

O servidor de desenvolvimento atualiza a aplicação automaticamente quando os arquivos são alterados.

## Testes

Execute os testes unitários com:

```bash
npm test
```

Os testes cobrem a aplicação e seus componentes principais, incluindo apresentação, seção Sobre Mim, projetos e contato.

## Build de produção

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos gerados ficam em:

```text
dist/portfolio/
```

A compilação utiliza a configuração de produção definida em `angular.json`, incluindo otimização e limites de tamanho para os bundles.

### Executar a versão SSR localmente

Depois de gerar o build, inicie o servidor de produção com:

```bash
npm run serve:ssr:portfolio
```

Por padrão, o servidor Express utiliza a porta `4000`. É possível definir outra porta por meio da variável de ambiente `PORT`.

## Personalização antes da publicação

Antes de publicar o portfólio, revise os dados de exemplo e substitua-os pelas suas informações definitivas.

| Informação | Arquivo |
|---|---|
| E-mail, LinkedIn e GitHub | `src/app/contato/contato.ts` |
| Nome, descrição, tecnologias e links dos projetos | `src/app/projetos/projetos.ts` |
| Apresentação e destaques profissionais | `src/app/home/home.html` |
| Texto da apresentação pessoal e lista de tecnologias | `src/app/sobre/sobre.html` |
| Título, descrição e metadados para compartilhamento | `src/index.html` |
| Imagem de perfil | `public/assets/person.webp` e `public/assets/person.jpg` |

**Atenção:** o projeto contém valores de exemplo para contatos e links de projetos. Confirme e substitua todos os endereços antes de disponibilizar o site publicamente. Revise também as afirmações sobre tempo de experiência e quantidade de projetos para garantir que correspondam às suas informações atuais.

Depois de definir o domínio de publicação, atualize os metadados de compartilhamento em `src/index.html`, incluindo a URL canônica e uma imagem `og:image` com endereço público absoluto.

## Acessibilidade e responsividade

O projeto inclui cuidados de acessibilidade e experiência de uso:

- Estrutura semântica com elementos de navegação, conteúdo principal, seções e rodapé.
- Link para pular diretamente ao conteúdo principal.
- Indicação visual de foco para navegação por teclado.
- Rótulos acessíveis para navegação e links externos.
- Mensagens de retorno de contato anunciadas por tecnologias assistivas.
- Respeito à preferência do sistema por redução de movimento.
- Layout adaptável para celular, tablet e desktop.
- Imagem principal em WebP, com fallback JPEG, dimensões declaradas e prioridade de carregamento.

## Estrutura do projeto

```text
projeto_portfolio/
├── public/
│   ├── assets/
│   │   ├── person.jpg
│   │   └── person.webp
│   ├── favicon.ico
│   └── portfolio.ico
├── src/
│   ├── app/
│   │   ├── home/       # Apresentação inicial
│   │   ├── sobre/      # Perfil e tecnologias
│   │   ├── projetos/   # Lista de projetos
│   │   ├── contato/    # Contato e rodapé
│   │   ├── app.config.ts
│   │   ├── app.html
│   │   └── app.ts
│   ├── index.html
│   ├── main.ts
│   ├── main.server.ts
│   ├── server.ts
│   └── styles.css
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

Cada seção possui seus próprios arquivos de template, estilos, componente e testes (`.spec.ts`), facilitando a manutenção e a evolução da aplicação.

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento. |
| `npm test` | Executa os testes unitários. |
| `npm run build` | Gera o build de produção. |
| `npm run watch` | Executa o build de desenvolvimento em modo de observação. |
| `npm run serve:ssr:portfolio` | Inicia o servidor SSR após o build. |

---

<div align="center">
  Desenvolvido por **Francesco Antony** · Francesco.dev
</div>
