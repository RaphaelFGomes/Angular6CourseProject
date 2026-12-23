import { TestBed } from '@angular/core/testing';

import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should show the recipes feature by default', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled: HTMLElement = fixture.debugElement.nativeElement;
    expect(compiled.querySelector('app-recipes')).not.toBeNull();
    expect(compiled.querySelector('app-shopping-list')).toBeNull();
  });

  it('should show the shopping list after navigating to it', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.componentInstance.onNavigate('shopping-list');
    fixture.detectChanges();
    const compiled: HTMLElement = fixture.debugElement.nativeElement;
    expect(compiled.querySelector('app-shopping-list')).not.toBeNull();
    expect(compiled.querySelector('app-recipes')).toBeNull();
  });
});
