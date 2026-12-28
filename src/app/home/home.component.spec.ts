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

  it('lights only the cells near the pointer, and settles when it leaves', () => {
    spyOn(window, 'matchMedia').and.returnValue({ matches: true } as MediaQueryList);
    const comb: HTMLElement = fixture.nativeElement.querySelector('.comb');
    const box = comb.getBoundingClientRect();
    comb.dispatchEvent(new MouseEvent('mousemove', { clientX: box.left, clientY: box.top + box.height / 2 }));
    const near = (x: number) => component.lean[component.cells.findIndex(c => c.x === x)].near;
    expect(near(-2.5)).toBeGreaterThan(0);
    expect(near(2.5)).toBe(0);

    comb.dispatchEvent(new MouseEvent('mouseleave'));
    expect(component.lean.every(l => l.near === 0)).toBeTrue();
  });

  it('tracks the pointer over the name', () => {
    const name: HTMLElement = fixture.nativeElement.querySelector('.name');
    // past the opening swing, so the name is flat and holds still while it is measured
    document.getAnimations().forEach(animation => animation.finish());
    const box = name.getBoundingClientRect();
    const move = new MouseEvent('mousemove', { clientX: box.left + 40, clientY: box.top + 25 });
    name.dispatchEvent(move);
    expect(parseFloat(name.style.getPropertyValue('--mx'))).toBeCloseTo(move.clientX - box.left, 1);
    expect(parseFloat(name.style.getPropertyValue('--my'))).toBeCloseTo(move.clientY - box.top, 1);
  });

  it('names each tool without making it interactive', () => {
    const names = fixture.nativeElement.querySelectorAll('.cell-name');
    expect(names.length).toBe(18);
    names.forEach((name: HTMLElement) => expect(name.textContent?.trim()).toBeTruthy());
    expect(fixture.nativeElement.querySelectorAll('.cell[tabindex]').length).toBe(0);
  });
});
