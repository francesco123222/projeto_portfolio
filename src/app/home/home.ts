import { Component, inject } from '@angular/core';
import { PortfolioService } from '../services/portfolio.service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class HomeComponent {
  private portfolioService = inject(PortfolioService);

  irParaSecao(secaoId: string): void {
    this.portfolioService.navegarPara(secaoId);
  }

}
