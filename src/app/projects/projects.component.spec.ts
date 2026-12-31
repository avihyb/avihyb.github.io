import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, RouterModule, provideRouter } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

import { ProductArtComponent } from './product-art/product-art.component';
import { ProjectsComponent } from './projects.component';

describe('ProjectsComponent', () => {
  let fixture: ComponentFixture<ProjectsComponent>;
  let page: HTMLElement;
  let params: BehaviorSubject<Record<string, string>>;

  beforeEach(async () => {
    params = new BehaviorSubject<Record<string, string>>({});
    await TestBed.configureTestingModule({
      declarations: [ProjectsComponent],
      imports: [RouterModule, ProductArtComponent],
      providers: [provideRouter([]), { provide: ActivatedRoute, useValue: { queryParams: params } }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectsComponent);
    page = fixture.nativeElement;
    fixture.detectChanges();
  });

  const go = (to: Record<string, string>) => { params.next(to); fixture.detectChanges(); };

  it('lists every product with its stack', () => {
    expect(page.querySelectorAll('.work').length).toBe(4);
    page.querySelectorAll('.work-stack').forEach(stack => expect(stack.textContent?.trim()).toBeTruthy());
  });

  it('lists the coursework on its own tab', () => {
    go({ tab: 'academic' });
    expect(page.querySelectorAll('.study').length).toBe(8);
    page.querySelectorAll('.study-title, .study-kind').forEach(text => expect(text.textContent?.trim()).toBeTruthy());
    expect(page.querySelector('.work')).toBeNull();
  });

  it('links every product from an open one', () => {
    go({ tab: 'personal', project: 'filmingitall' });
    expect(page.querySelectorAll('.switcher .tabs a').length).toBe(4);
    expect(page.querySelector('.switcher [aria-current]')?.textContent).toContain('Filming It All');
  });

  it('shows one chapter at a time, and starts over on the next product', () => {
    go({ tab: 'personal', project: 'bamitz' });
    page.querySelectorAll<HTMLElement>('[role="tab"]')[1].click();
    fixture.detectChanges();
    expect(page.querySelectorAll('.chapter.open').length).toBe(1);
    expect(page.querySelector('.chapter.open')?.id).toBe('chapter-build');

    go({ tab: 'personal', project: 'climate-support' });
    expect(page.querySelector('.chapter.open')?.id).toBe('chapter-idea');
  });

  it('links each product to its live site', () => {
    go({ tab: 'personal', project: 'quadnty' });
    expect(page.querySelector('.btn-visit.locked')).toBeNull();
    expect(page.querySelector('a.btn-visit')?.getAttribute('href')).toBe('https://quadnty.com');
    expect(page.querySelector('a.btn-visit')?.textContent).toContain('Visit quadnty.com');
    expect(page.querySelector('.follow a')?.getAttribute('href')).toBe('https://www.instagram.com/quadnty/');

    go({ tab: 'personal', project: 'filmingitall' });
    expect(page.querySelector('a.btn-visit')?.getAttribute('href')).toContain('filmingitall.com');
  });

  it('opens Bamitz from links shared under its old name', () => {
    go({ tab: 'personal', project: 'bambi-marketplace' });
    expect(page.querySelector('.product-name')?.textContent).toBe('Bamitz');
    expect(page.querySelector('a.btn-visit')?.getAttribute('href')).toBe('https://bamitz.com');
  });

  it('walks the chapters with the arrow keys', () => {
    go({ tab: 'personal', project: 'bamitz' });
    page.querySelector('[role="tablist"]')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
    fixture.detectChanges();
    expect(page.querySelector('.chapter.open')?.id).toBe('chapter-next');
  });
});
