import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivationEnd, NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ReloadRouteReuseStrategy } from './shared/reload-route-reuse.strategy';
import { VisitCounterService } from './shared/visit-counter.service';
import { PERSONAL_PROJECTS } from './projects/project-data';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  scrolled = false;

  /** Footer copyright year, taken from the visitor's clock so it never goes stale. */
  readonly year = new Date().getFullYear();

  /** Projects menu: a click closes it until the pointer leaves the item, so it never hangs over the page just opened. */
  menuDismissed = false;

  /** The Projects menu previews the personal work, built from the same data as the pages,
      so a new project appears in the header without touching it. */
  readonly projectMenu = PERSONAL_PROJECTS.map(p => ({
    title: p.title,
    tagline: p.tagline,
    logo: p.logo,
    params: { tab: 'personal', project: p.id }
  }));

  /** True while the visitor is still on the home page they arrived at: the pencil note shows then,
      and never again on this visit. */
  firstLanding = false;
  private arrived = false;

  private routerSub?: Subscription;

  constructor(private router: Router, private reuse: ReloadRouteReuseStrategy, private counter: VisitCounterService) {}

  ngOnInit(): void {
    this.counter.start();

    // Each new view starts at the top. This runs while the page transition is swapping views, so
    // the incoming page is already in place when it is drawn and nothing jumps halfway through.
    this.routerSub = this.router.events.subscribe(event => {
      if (event instanceof ActivationEnd) {
        window.scrollTo(0, 0);
      }
      if (event instanceof NavigationEnd) {
        this.firstLanding = !this.arrived && event.urlAfterRedirects.split(/[?#]/)[0] === '/home';
        this.arrived = true;
      }
    });
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  /** The wordmark: from another page it goes home; on the home page it reloads it, intro included. */
  onBrandClick(event: MouseEvent): void {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
      return; // let the browser open it in a new tab or window
    }
    event.preventDefault();
    const onHome = this.router.url.split(/[?#]/)[0] === '/home';
    if (!onHome) {
      this.router.navigateByUrl('/home');
      return;
    }
    this.reuse.forceReload = true;
    this.router.navigateByUrl('/home').finally(() => {
      this.reuse.forceReload = false;
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 24;
  }
}
