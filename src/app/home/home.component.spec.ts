import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('gives every tool its own place, one cell apart from its neighbours', () => {
    expect(component.cells.length).toBe(18);
    component.cells.forEach((a, i) =>
      component.cells.slice(i + 1).forEach(b =>
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThan(0.999)));
  });

  it('says where each tool was used', () => {
    const notes = fixture.nativeElement.querySelectorAll('.cell-used');
    expect(notes.length).toBe(18);
    notes.forEach((note: HTMLElement) => expect(note.textContent?.trim()).toBeTruthy());
  });
});
