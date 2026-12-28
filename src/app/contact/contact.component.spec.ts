import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactComponent } from './contact.component';
import { SpotlightDirective } from '../shared/spotlight.directive';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ContactComponent],
      imports: [SpotlightDirective]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('copies the address it shows, and says so', async () => {
    const write = spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.address');
    button.click();
    // one tick: whenStable would also sit out the two seconds until the label resets
    await new Promise(resolve => setTimeout(resolve));
    fixture.detectChanges();

    expect(write).toHaveBeenCalledOnceWith(component.email);
    expect(button.textContent).toContain(component.email);
    expect(button.textContent).toContain('Copied');
  });
});
