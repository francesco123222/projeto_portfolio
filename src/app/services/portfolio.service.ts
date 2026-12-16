import { Injectable, signal } from "@angular/core";

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
sobreAberto = signal(false);
projetosAberto = signal(true);

navegarPara(secaoId: string): void {
  console.log('Clicou em:', secaoId)

  if (secaoId === 'sobre') {
    this.sobreAberto.set(true);
  } else if (secaoId === 'projetos') {
    this.projetosAberto.set(true);
  }

  const elemento = document.getElementById(secaoId);
  if (elemento) {
    elemento.scrollIntoView({ behavior: 'smooth', block: 'start'})
  }
}

}
