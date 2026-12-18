import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Contato } from './contato';

function criarEventoSubmit(formulario: HTMLFormElement): Event {
  const evento = new Event('submit', { bubbles: true, cancelable: true });
  Object.defineProperty(evento, 'target', { configurable: true, value: formulario });
  return evento;
}

describe('Contato', () => {
  let component: Contato;
  let fixture: ComponentFixture<Contato>;

  const criarFixtureSemFormspree = (): ComponentFixture<Contato> => {
    fixture.destroy();

    fixture = TestBed.createComponent(Contato);
    component = fixture.componentInstance;

    Object.defineProperty(component, 'formspreeEndpoint', {
      value: '',
      configurable: true,
      writable: true,
    });

    fixture.detectChanges();

    return fixture;
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Contato] }).compileComponents();
    fixture = TestBed.createComponent(Contato);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not use mailto because messages are sent through the contact form', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('a[href^="mailto:"]')).toBeNull();
    expect(element.querySelector('form')).toBeTruthy();
  });

  it('should render only the alternative contact channels that are configured', () => {
    const element = fixture.nativeElement as HTMLElement;
    const expectedHrefs = [
      component.linkedinConfigurado ? component.linkedinUrl : null,
      component.githubConfigurado ? component.githubUrl : null,
    ].filter((href): href is string => href !== null);

    const actualHrefs = Array.from(
      element.querySelectorAll<HTMLAnchorElement>('.contato-botoes a'),
    ).map((anchor) => anchor.getAttribute('href') ?? '');

    expect(actualHrefs).toEqual(expectedHrefs);
    expect(element.querySelectorAll('.contato-botoes button').length).toBe(
      component.emailConfigurado ? 1 : 0,
    );
  });

  it('should show a clear setup notice and disable sending until Formspree is configured', async () => {
    const fixtureTeste = criarFixtureSemFormspree();

    const element = fixtureTeste.nativeElement as HTMLElement;
    const notice = element.querySelector('.aviso-configuracao');
    const submit = element.querySelector<HTMLButtonElement>('button[type="submit"]');

    expect(component.formularioConfigurado).toBe(false);
    expect(notice).not.toBeNull();
    expect(notice?.textContent ?? '').toContain('ainda está em configuração');
    expect(submit?.disabled).toBe(true);
  });

  it('should expose accessible status regions for form and copy feedback', () => {
    const element = fixture.nativeElement as HTMLElement;
    const statuses = element.querySelectorAll('[role="status"][aria-live="polite"]');
    expect(statuses.length).toBeGreaterThanOrEqual(2);
  });

  it('should not send a request while the Formspree endpoint is missing', async () => {
    const fixtureTeste = criarFixtureSemFormspree();

    const form = fixtureTeste.nativeElement.querySelector('form') as HTMLFormElement;

    const fetchSpy = vi.spyOn(globalThis, 'fetch');

    try {
      await component.enviarMensagem(criarEventoSubmit(form));
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(component.statusFormulario()).toBe('info');
      expect(component.mensagemFormulario()).toContain('não está conectado');
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('should submit the form to Formspree and clear the fields after success', async () => {
    Object.defineProperty(component, 'formspreeEndpoint', {
      configurable: true,
      value: 'https://formspree.io/f/demo123',
    });
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    (form.elements.namedItem('name') as HTMLInputElement).value = 'Pessoa Visitante';
    (form.elements.namedItem('email') as HTMLInputElement).value = 'visitante@example.com';
    (form.elements.namedItem('subject') as HTMLInputElement).value = 'Oportunidade profissional';
    (form.elements.namedItem('message') as HTMLTextAreaElement).value = 'Gostaria de conversar sobre uma oportunidade.';

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    try {
      await component.enviarMensagem(criarEventoSubmit(form));

      expect(fetchSpy).toHaveBeenCalledWith(
        'https://formspree.io/f/demo123',
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({ Accept: 'application/json' }),
        }),
      );
      expect(JSON.parse(String(fetchSpy.mock.calls[0][1]?.body))).toEqual({
        name: 'Pessoa Visitante',
        email: 'visitante@example.com',
        subject: 'Oportunidade profissional',
        message: 'Gostaria de conversar sobre uma oportunidade.',
      });
      expect(component.statusFormulario()).toBe('success');
      expect(form.elements.namedItem('name')).toHaveProperty('value', '');
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('should handle the copy action according to the e-mail configuration', async () => {
    if (!component.emailConfigurado) {
      await component.copiarEmail();
      expect(component.mensagemEmail()).toContain('Configure seu endereço de e-mail');
      return;
    }

    const writeText = vi.fn().mockResolvedValue(undefined);
    const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    try {
      await component.copiarEmail();
      expect(writeText).toHaveBeenCalledWith(component.emailContato);
      expect(component.mensagemEmail()).toContain('E-mail copiado');
    } finally {
      if (originalClipboardDescriptor) {
        Object.defineProperty(navigator, 'clipboard', originalClipboardDescriptor);
      } else {
        Reflect.deleteProperty(navigator, 'clipboard');
      }
    }
  });
});
