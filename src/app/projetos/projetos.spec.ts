import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjetosComponent } from './projetos';

describe('ProjetosComponent', () => {
  let component: ProjetosComponent;
  let fixture: ComponentFixture<ProjetosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ProjetosComponent] }).compileComponents();
    fixture = TestBed.createComponent(ProjetosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all configured project cards', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('.projeto-card').length).toBe(component.listaProjetos.length);
  });

  it('should render only configured project links with valid external URLs', () => {
    const element = fixture.nativeElement as HTMLElement;
    const expectedHrefs = component.listaProjetos.flatMap((projeto) =>
      [projeto.github, projeto.demo].filter((url) => url.trim().length > 0),
    );
    const actualHrefs = Array.from(
      element.querySelectorAll<HTMLAnchorElement>('.links a'),
    ).map((anchor) => anchor.getAttribute('href') ?? '');

    expect(actualHrefs).toEqual(expectedHrefs);

    for (const href of actualHrefs) {
      const url = new URL(href);
      expect(['http:', 'https:']).toContain(url.protocol);
    }
  });
});
