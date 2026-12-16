import { Component, inject } from '@angular/core';
import { PortfolioService } from '../services/portfolio.service';

@Component({
  imports: [],
  selector: 'app-sobre',
  styleUrl: './sobre.css',
  templateUrl: './sobre.html',
})
export class Sobre {
  portfolioService = inject(PortfolioService);

  alternar(): void {
    this.portfolioService.sobreAberto.update((valor) => !valor);
  }
}
