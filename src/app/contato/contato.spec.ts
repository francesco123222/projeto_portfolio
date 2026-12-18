import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Contato } from './contato';

describe('Contato', () => {
  let component: Contato;
  let fixture: ComponentFixture<Contato>;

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

  it('should render only the contact channels that are configured', () => {
    const element = fixture.nativeElement as HTMLElement;
    const expectedHrefs = [
      component.emailContato ? `mailto:${component.emailContato}` : null,
      component.linkedinUrl || null,
      component.githubUrl || null,
    ].filter((href): href is string => href !== null);

    const actualHrefs = Array.from(
      element.querySelectorAll<HTMLAnchorElement>('.contato-botoes a'),
    ).map((anchor) => anchor.getAttribute('href') ?? '');

    expect(actualHrefs).toEqual(expectedHrefs);
    expect(element.querySelectorAll('.contato-botoes button').length).toBe(
      component.emailContato ? 1 : 0,
    );

    const notice = element.querySelector('.contato-pendente');
    if (expectedHrefs.length === 0) {
      expect(notice?.textContent).toContain(
        'Os canais de contato serão disponibilizados aqui em breve.',
      );
    } else {
      expect(notice).toBeNull();
    }
  });

  it('should expose an accessible status region for copy feedback', () => {
    const status = (fixture.nativeElement as HTMLElement).querySelector('[role="status"]');
    expect(status).toBeTruthy();
    expect(status?.getAttribute('aria-live')).toBe('polite');
  });

  it('should handle the copy action according to the e-mail configuration', async () => {
    if (!component.emailContato) {
      await component.copiarEmail();
      expect(component.mensagemEmail()).toContain('Adicione seu e-mail');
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
