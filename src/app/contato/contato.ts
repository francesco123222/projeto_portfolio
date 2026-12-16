import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-contato',
  styleUrl: './contato.css',
  templateUrl: './contato.html',
})
export class Contato {
  emailCopiado = false;

  copiarEmail(): void {
    navigator.clipboard.writeText('seuemail@examplo.com')
    this.emailCopiado = true;
    setTimeout(() => (this.emailCopiado = false), 2500);
  }

}
