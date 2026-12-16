import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './home/home';
import { Sobre } from './sobre/sobre';
import { ProjetosComponent } from './projetos/projetos';
import { Contato } from './contato/contato';
import { PortfolioService } from './services/portfolio.service';

@Component({
  imports: [HomeComponent, Sobre, ProjetosComponent, Contato],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('portfolio');

  portfolioService = inject(PortfolioService);

  irPara(secaoId: string): void {
    this.portfolioService.navegarPara(secaoId);
  }
}
