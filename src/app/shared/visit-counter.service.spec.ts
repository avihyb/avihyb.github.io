import { TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { Router, provideRouter } from '@angular/router';
import { VISIT_COUNTER_CONFIG, VisitCounterService, pageFor, sourceFrom } from './visit-counter.service';

@Component({ standalone: true, template: '' })
class PageComponent {}

describe('pageFor', () => {
  it('names each page, whatever the query string', () => {
    expect(pageFor('/home?ref=cv').path).toBe('/');
    expect(pageFor('/projects').path).toBe('/projects');
    expect(pageFor('/projects?tab=personal').path).toBe('/projects');
    expect(pageFor('/projects?tab=academic').path).toBe('/projects/coursework');
    expect(pageFor('/contact#x').path).toBe('/contact');
  });

  it('gives every product its own page, and ignores ids that do not exist', () => {
    expect(pageFor('/projects?tab=personal&project=quadnty')).toEqual({ path: '/projects/quadnty', title: 'Quadnty' });
    expect(pageFor('/projects?project=nope').path).toBe('/projects');
    expect(pageFor('/projects?tab=academic&project=quadnty').path).toBe('/projects/coursework');
  });
});

describe('sourceFrom', () => {
  it('prefers the ref in a tagged link over the browser referrer', () => {
    expect(sourceFrom('?ref=cv', 'https://www.linkedin.com/')).toBe('cv');
    expect(sourceFrom('', 'https://www.linkedin.com/')).toBe('https://www.linkedin.com/');
  });

  it('ignores a ref that is not a short plain word', () => {
    expect(sourceFrom('?ref=%3Cscript%3E', '')).toBe('');
    expect(sourceFrom('?ref=' + 'a'.repeat(41), '')).toBe('');
  });
});

describe('VisitCounterService', () => {
  let service: VisitCounterService;
  let router: Router;
  let sent: any[];
  let link: HTMLElement;

  const setup = (config: { endpoint: string; host: string }) => {
    TestBed.configureTestingModule({
      providers: [
        { provide: VISIT_COUNTER_CONFIG, useValue: config },
        provideRouter([{ path: '**', component: PageComponent }])
      ]
    });
    service = TestBed.inject(VisitCounterService);
    router = TestBed.inject(Router);
    sent = [];
    spyOn(service, 'loadScript').and.callFake(async () => {
      (window as any).goatcounter.count = (hit: any) => sent.push(hit);
    });
  };

  beforeEach(() => {
    delete (window as any).goatcounter;
    link = document.createElement('button');
    link.dataset['count'] = 'copy-email';
    link.innerHTML = '<span>Copy</span>';
    document.body.appendChild(link);
  });

  afterEach(() => {
    service.ngOnDestroy();
    link.remove();
    delete (window as any).goatcounter;
  });

  it('counts each page once, and credits the source only to the first', async () => {
    setup({ endpoint: 'https://x.test/count', host: location.hostname });
    service.start('?ref=cv', '');
    await router.navigateByUrl('/home');
    await router.navigateByUrl('/home?again=1');
    await router.navigateByUrl('/projects?project=quadnty');
    expect(sent).toEqual([
      { path: '/', title: 'Home', referrer: 'cv' },
      { path: '/projects/quadnty', title: 'Quadnty', referrer: '' }
    ]);
  });

  it('counts a click on anything inside a marked element', async () => {
    setup({ endpoint: 'https://x.test/count', host: location.hostname });
    service.start('', '');
    await Promise.resolve();
    (link.firstElementChild as HTMLElement).click();
    document.body.click();
    expect(sent).toEqual([{ path: 'copy-email', title: 'copy-email', referrer: '', event: true }]);
  });

  it('does nothing off the live site or before an endpoint is set', async () => {
    for (const config of [{ endpoint: 'https://x.test/count', host: 'example.com' }, { endpoint: '', host: location.hostname }]) {
      TestBed.resetTestingModule();
      setup(config);
      service.start('', '');
      await router.navigateByUrl('/home');
      link.click();
      expect(service.loadScript).not.toHaveBeenCalled();
      expect(sent).toEqual([]);
    }
  });

  it('never breaks a click when counting throws', async () => {
    setup({ endpoint: 'https://x.test/count', host: location.hostname });
    service.start('', '');
    await Promise.resolve();
    (window as any).goatcounter.count = () => { throw new Error('storage blocked'); };
    expect(() => link.click()).not.toThrow();
  });
});
