import { Component } from '@angular/core';

interface Projeto {
  titulo: string;
  descricao: string;
  tecnologias: string[];
  github: string;
  demo: string;
}

@Component({
  selector: 'app-projetos',
  standalone: true,
  templateUrl: './projetos.html',
  styleUrl: './projetos.css',
})
export class ProjetosComponent {
  // Preencha github e demo com os endereços reais antes de publicar.
  readonly listaProjetos: Projeto[] = [
    {
      titulo: 'Sistema de Gestão Financeira',
      descricao: 'Dashboard completo para controle de gastos e receitas com gráficos interativos.',
      tecnologias: ['Angular', 'TypeScript', 'CSS'],
      github: 'https://github.com',
      demo: 'https://vercel.com',
    },
    {
      titulo: 'E-commerce Moderno',
      descricao: 'Catálogo de produtos com carrinho de compras dinâmico e filtros em tempo real.',
      tecnologias: ['Angular', 'RxJS', 'API REST'],
      github: 'https://github.com',
      demo: 'https://vercel.com',
    },
    {
      titulo: 'App de Tarefas (To-Do)',
      descricao: 'Gerenciador de produtividade com organização por status e salvamento local.',
      tecnologias: ['Angular', 'LocalStorage'],
      github: 'https://github.com',
      demo: 'https://vercel.com',
    },
  ];
}
