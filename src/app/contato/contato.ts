import { Component, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato implements OnDestroy {
  readonly anoAtual = new Date().getFullYear();

  // Preencha com seus dados reais antes de publicar o portfólio.
  readonly emailContato = 'seuemail@examplo.com';
  readonly linkedinUrl = 'https://linkedin.co';
  readonly githubUrl = 'https://github.com';

  readonly mensagemEmail = signal('');
  readonly emailCopiado = signal(false);

  private feedbackTimer?: ReturnType<typeof setTimeout>;

  async copiarEmail(): Promise<void> {
    if (!this.emailContato) {
      this.emailCopiado.set(false);
      this.mensagemEmail.set('Adicione seu e-mail em src/app/contato/contato.ts antes de publicar.');
      return;
    }

    if (!navigator.clipboard?.writeText) {
      this.exibirMensagem('A cópia automática não está disponível neste navegador.');
      return;
    }

    try {
      await navigator.clipboard.writeText(this.emailContato);
      this.emailCopiado.set(true);
      this.exibirMensagem('E-mail copiado para a área de transferência.');
    } catch {
      this.emailCopiado.set(false);
      this.exibirMensagem('Não foi possível copiar o e-mail. Tente novamente.');
    }
  }

  ngOnDestroy(): void {
    this.limparTemporizador();
  }

  private exibirMensagem(mensagem: string): void {
    this.mensagemEmail.set(mensagem);
    this.limparTemporizador();
    this.feedbackTimer = setTimeout(() => {
      this.emailCopiado.set(false);
      this.mensagemEmail.set('');
      this.feedbackTimer = undefined;
    }, 3000);
  }

  private limparTemporizador(): void {
    if (this.feedbackTimer !== undefined) {
      clearTimeout(this.feedbackTimer);
      this.feedbackTimer = undefined;
    }
  }
}
