# Francesco.dev — Portfólio

Portfólio pessoal de Francesco Antony, desenvolvido com Angular e renderização no servidor (Angular SSR).

## Requisitos

- Node.js `22.22.3` ou superior dentro da linha 22, ou `24.15.0` ou superior.
- npm compatível com a versão do Node instalada.

A versão mínima do Node também está registrada em `.nvmrc` e em `package.json`.

## Instalação e execução

```bash
npm ci
npm start
```

A aplicação de desenvolvimento fica disponível em `http://localhost:4200`.

## Build e testes

```bash
npm run build
npm test
```

## Configuração antes de publicar

1. Em `src/app/contato/contato.ts`, preencha `emailContato`, `linkedinUrl` e `githubUrl` com seus endereços reais. Os botões só aparecem quando há um destino válido configurado.
2. Em `src/app/projetos/projetos.ts`, informe os links reais de GitHub e demonstração. Links vazios permanecem ocultos para evitar destinos fictícios.
3. Revise as informações de experiência, quantidade de projetos e especialidade exibidas na apresentação inicial.
4. Revise título e descrição para mecanismos de busca em `src/index.html`.
5. Depois de definir o domínio de publicação, adicione uma URL canônica e uma imagem Open Graph absoluta (`og:image`) para melhorar a prévia ao compartilhar o site.

## Acessibilidade e experiência

- Navegação por âncoras com link para pular diretamente ao conteúdo.
- Foco visível para navegação por teclado.
- Suporte à preferência do sistema por movimento reduzido.
- Imagem principal em WebP com fallback JPEG e dimensões definidas.
- Layout adaptável para desktop, tablet e celular.
- Links externos abertos com `rel="noopener noreferrer"`.

## Estrutura principal

```text
src/
├── app/
│   ├── home/
│   ├── sobre/
│   ├── projetos/
│   └── contato/
├── index.html
└── styles.css
public/
├── assets/
│   ├── person.jpg
│   └── person.webp
├── favicon.ico
└── portfolio.ico
```
