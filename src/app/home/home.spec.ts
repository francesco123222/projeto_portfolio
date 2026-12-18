import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeComponent } from './home';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HomeComponent] }).compileComponents();
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should expose links to the projects and contact sections', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('a[href="#projetos"]')).toBeTruthy();
    expect(element.querySelector('a[href="#contatos"]')).toBeTruthy();
  });
});
