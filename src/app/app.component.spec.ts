import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { Router, RouterModule, provideRouter } from '@angular/router';

import { AppComponent } from './app.component';
import { WorkNoteComponent } from './shared/work-note/work-note.component';

@Component({ standalone: true, template: '' })
class PageComponent {}

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      imports: [RouterModule, WorkNoteComponent],
      providers: [provideRouter([
        { path: '', redirectTo: 'home', pathMatch: 'full' },
        { path: 'home', component: PageComponent },
        { path: 'projects', component: PageComponent }
      ])]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  const visit = async (url: string) => { await router.navigateByUrl(url); fixture.detectChanges(); };
  const note = () => fixture.nativeElement.querySelector('app-work-note');

  it('shows the note when the visit starts on the home page, and not on coming back', async () => {
    await visit('/');
    expect(note()).not.toBeNull();
    await visit('/projects');
    expect(note()).toBeNull();
    await visit('/home');
    expect(note()).toBeNull();
  });

  it('does not show the note when the visit starts elsewhere', async () => {
    await visit('/projects');
    expect(note()).toBeNull();
    await visit('/home');
    expect(note()).toBeNull();
  });
});
