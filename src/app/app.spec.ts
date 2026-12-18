import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('should create the application shell', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the main portfolio sections and skip link', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.skip-link')?.getAttribute('href')).toBe('#conteudo');
    expect(element.querySelector('#home-title')?.textContent).toContain('Francesco');
    expect(element.querySelector('#sobre-title')).toBeTruthy();
    expect(element.querySelector('#projetos-title')).toBeTruthy();
    expect(element.querySelector('#contato-title')).toBeTruthy();
  });
});
