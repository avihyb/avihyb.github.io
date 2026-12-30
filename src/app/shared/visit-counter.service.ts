import { Injectable, InjectionToken, OnDestroy, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { PERSONAL_PROJECTS } from '../projects/project-data';

interface VisitCounterConfig {
  /** GoatCounter's address for this site: https://CODE.goatcounter.com/count. Empty means counting is off. */
  endpoint: string;
  /** The only host whose visits are counted, so local builds never reach the numbers. */
  host: string;
}

export const VISIT_COUNTER_CONFIG = new InjectionToken<VisitCounterConfig>('visit counter', {
  providedIn: 'root',
  factory: () => ({ endpoint: 'https://avihyb.goatcounter.com/count', host: 'avihyb.github.io' })
});

interface Page {
  path: string;
  title: string;
}

interface Hit extends Page {
  referrer: string;
  event?: true;
}

interface GoatCounter {
  no_onload: boolean;
  endpoint: string;
  /** Added by count.js once it has loaded. */
  count?: (hit: Hit) => void;
}

/** The name a URL is counted under. Products live in the query string, so each one gets a path of its own. */
export function pageFor(url: string): Page {
  const { pathname, searchParams } = new URL(url, 'https://avihyb.github.io');
  switch (pathname) {
    case '/projects': {
      if (searchParams.get('tab') === 'academic') {
        return { path: '/projects/coursework', title: 'Academic coursework' };
      }
      const product = PERSONAL_PROJECTS.find(p => p.id === searchParams.get('project'));
      return product
        ? { path: `/projects/${product.id}`, title: product.title }
        : { path: '/projects', title: 'Projects' };
    }
    case '/contact': return { path: '/contact', title: 'Contact' };
    case '/privacy': return { path: '/privacy', title: 'Privacy' };
    default: return { path: '/', title: 'Home' };
  }
}

/** Where the visit came from: the ?ref= of a tagged link, or else the page that linked here. */
export function sourceFrom(search: string, referrer: string): string {
  const ref = new URLSearchParams(search).get('ref') ?? '';
  return /^[\w-]{1,40}$/.test(ref) ? ref : referrer;
}

/** Counts page views, and clicks on anything marked data-count="name", with GoatCounter. */
@Injectable({ providedIn: 'root' })
export class VisitCounterService implements OnDestroy {
  private readonly config = inject(VISIT_COUNTER_CONFIG);
  private readonly router = inject(Router);

  private source = '';
  private lastPath = '';
  /** Hits made before count.js has loaded. */
  private waiting: Hit[] = [];
  private blocked = false;
  private routerSub?: Subscription;

  /** Call before the first navigation, while the address still carries the ref. */
  start(search = location.search, referrer = document.referrer): void {
    if (!this.config.endpoint || location.hostname !== this.config.host) {
      return;
    }
    this.source = sourceFrom(search, referrer);
    this.goat = { no_onload: true, endpoint: this.config.endpoint };

    this.routerSub = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.countPage(event.urlAfterRedirects);
      }
    });
    document.addEventListener('click', this.onClick);
    document.addEventListener('auxclick', this.onClick);

    this.loadScript().then(
      () => this.waiting.splice(0).forEach(hit => this.send(hit)),
      () => { this.blocked = true; this.waiting = []; }
    );
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
    document.removeEventListener('click', this.onClick);
    document.removeEventListener('auxclick', this.onClick);
  }

  /** count.js is GoatCounter's own script, kept in public/ so no outside code runs on the site. */
  loadScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'count.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject();
      document.head.appendChild(script);
    });
  }

  private countPage(url: string): void {
    const page = pageFor(url);
    if (page.path === this.lastPath) {
      return;
    }
    this.lastPath = page.path;
    this.send({ ...page, referrer: this.source });
    this.source = '';
  }

  private readonly onClick = (event: MouseEvent): void => {
    if (event.button > 1) {
      return; // a right click opens a menu, not the link
    }
    const name = (event.target as Element | null)?.closest?.<HTMLElement>('[data-count]')?.dataset['count'];
    if (name) {
      this.send({ path: name, title: name, referrer: '', event: true });
    }
  };

  private send(hit: Hit): void {
    const count = this.goat?.count;
    if (!count) {
      if (!this.blocked) {
        this.waiting.push(hit);
      }
      return;
    }
    try {
      count(hit);
    } catch {
      // count.js reads localStorage, which some browsers refuse. The visitor's click matters more.
    }
  }

  private get goat(): GoatCounter | undefined {
    return (window as { goatcounter?: GoatCounter }).goatcounter;
  }

  private set goat(value: GoatCounter) {
    (window as { goatcounter?: GoatCounter }).goatcounter = value;
  }
}
