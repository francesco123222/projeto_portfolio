import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sobre } from './sobre';

describe('Sobre', () => {
  let component: Sobre;
  let fixture: ComponentFixture<Sobre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Sobre] }).compileComponents();
    fixture = TestBed.createComponent(Sobre);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the about text and technology list by default', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.sobre-texto')).toBeTruthy();
    expect(element.querySelectorAll('.skill-badge').length).toBeGreaterThan(0);
  });
});
