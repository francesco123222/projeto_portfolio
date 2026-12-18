import { Component, OnDestroy, signal } from '@angular/core';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { faE, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-contato',
  imports: [FontAwesomeModule],
  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato implements OnDestroy {
  readonly anoAtual = new Date().getFullYear();

  readonly faEnvelope = faEnvelope;
  readonly faLinkedin = faLinkedin;
  readonly faGithub = faGithub;

  // Preserve seus dados reais de contato ao aplicar esta atualização.
  readonly emailContato = 'francesco123222@gmail.com';
  readonly linkedinUrl = 'https://linkedin.com';
  readonly githubUrl = 'https://github.com/francesco123222';

  // Crie um formulário em https://formspree.io/ e cole aqui o endpoint recebido.
  // Exemplo: https://formspree.io/f/abcdefgh
  readonly formspreeEndpoint = 'https://formspree.io/f/mbgyakad';

  readonly mensagemEmail = signal('');
  readonly emailCopiado = signal(false);
  readonly enviando = signal(false);
  readonly mensagemFormulario = signal('');
  readonly statusFormulario = signal<'idle' | 'success' | 'error' | 'info'>('idle');

  private feedbackTimer?: ReturnType<typeof setTimeout>;

  get formularioConfigurado(): boolean {
    return /^https:\/\/formspree\.io\/f\/[a-z0-9_-]+$/i.test(this.formspreeEndpoint);
  }

  get emailConfigurado(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.emailContato.trim());
  }

  get linkedinConfigurado(): boolean {
    try {
      const url = new URL(this.linkedinUrl);

      return (
        ['linkedin.com', 'www.linkedin.com'].includes(url.hostname) &&
        /^\/in\/[^/]+\/?$/.test(url.pathname)
      );
    } catch {
      return false;
    }
}

  get githubConfigurado(): boolean {
    try {
      const url = new URL(this.githubUrl);

      return (
        ['github.com', 'www.github.com'].includes(url.hostname) &&
        /^\/[a-zA-Z0-9-]+\/?$/.test(url.pathname)
      );
    } catch {
      return false;
    }
}

  async enviarMensagem(event: Event): Promise<void> {
    event.preventDefault();

    const formulario = event.target;
    if (!(formulario instanceof HTMLFormElement) || this.enviando()) {
      return;
    }

    if (!this.formularioConfigurado) {
      this.definirStatusFormulario(
        'O formulário ainda não está conectado. A configuração de envio precisa ser concluída antes da publicação.',
        'info',
      );
      return;
    }

    if (!formulario.checkValidity()) {
      formulario.reportValidity();
      return;
    }

    const dados = new FormData(formulario);
    const campoArmadilha = String(dados.get('_gotcha') ?? '').trim();

    // Campo invisível usado como honeypot para reduzir envios automatizados.
    if (campoArmadilha) {
      return;
    }

    const payload = {
      name: String(dados.get('name') ?? '').trim(),
      email: String(dados.get('email') ?? '').trim(),
      subject: String(dados.get('subject') ?? '').trim(),
      message: String(dados.get('message') ?? '').trim(),
    };

    this.enviando.set(true);
    this.definirStatusFormulario('Enviando sua mensagem…', 'info');

    try {
      const resposta = await fetch(this.formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!resposta.ok) {
        const mensagem = resposta.status === 429
          ? 'Muitas tentativas em sequência. Aguarde um pouco e tente novamente.'
          : 'Não foi possível enviar sua mensagem. Confira os dados e tente novamente.';
        throw new Error(mensagem);
      }

      formulario.reset();
      this.definirStatusFormulario(
        'Mensagem enviada com sucesso! Obrigado pelo contato. Responderei assim que possível.',
        'success',
      );
    } catch (erro) {
      const mensagem = erro instanceof Error && erro.message
        ? erro.message
        : 'Ocorreu um erro de conexão. Tente novamente em instantes.';
      this.definirStatusFormulario(mensagem, 'error');
    } finally {
      this.enviando.set(false);
    }
  }

  async copiarEmail(): Promise<void> {
    if (!this.emailConfigurado) {
      this.emailCopiado.set(false);
      this.exibirMensagemEmail('Configure seu endereço de e-mail antes de publicar o portfólio.');
      return;
    }

    if (!navigator.clipboard?.writeText) {
      this.exibirMensagemEmail('A cópia automática não está disponível neste navegador.');
      return;
    }

    try {
      await navigator.clipboard.writeText(this.emailContato);
      this.emailCopiado.set(true);
      this.exibirMensagemEmail('E-mail copiado para a área de transferência.');
    } catch {
      this.emailCopiado.set(false);
      this.exibirMensagemEmail('Não foi possível copiar o e-mail. Tente novamente.');
    }
  }

  ngOnDestroy(): void {
    this.limparTemporizador();
  }

  private definirStatusFormulario(
    mensagem: string,
    status: 'idle' | 'success' | 'error' | 'info',
  ): void {
    this.statusFormulario.set(status);
    this.mensagemFormulario.set(mensagem);
  }

  private exibirMensagemEmail(mensagem: string): void {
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
