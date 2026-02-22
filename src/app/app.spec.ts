import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { mapGenderToActionLabel, mapStatusToIcon } from './features/characters/domain';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();
  });

  it('should render router outlet shell', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('router-outlet')).toBeTruthy();
  });

  it('should map status to icon', () => {
    expect(mapStatusToIcon('Alive')).toBe('🟢');
    expect(mapStatusToIcon('Dead')).toBe('☠️');
    expect(mapStatusToIcon('unknown')).toBe('❓');
  });

  it('should map gender to action label', () => {
    expect(mapGenderToActionLabel('Male')).toBe('Pedir comida');
    expect(mapGenderToActionLabel('Female')).toBe('Vamos al spa');
    expect(mapGenderToActionLabel('Genderless')).toBeNull();
    expect(mapGenderToActionLabel('unknown')).toBeNull();
  });
});
