import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';

import { HomePage } from './home.page';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomePage],
      imports: [RouterTestingModule],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    router = TestBed.inject(Router);
    spyOn(router, 'getCurrentNavigation').and.returnValue({
      extras: {
        state: {
          id: 1,
          nombre: 'Test',
          ap_paterno: 'User',
          ap_materno: 'One',
          correo: 'test@test.com'
        }
      }
    } as any);

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set ingeniero from router navigation state', () => {
    expect(component.ingeniero).toBeDefined();
    expect(component.ingeniero.id).toBe(1);
    expect(component.ingeniero.nombre).toBe('Test');
  });

  it('should have an ingeniero object with expected properties', () => {
    expect(component.ingeniero.correo).toBe('test@test.com');
    expect(component.ingeniero.ap_paterno).toBe('User');
  });

  describe('ngOnInit', () => {
    it('should be callable', () => {
      expect(() => component.ngOnInit()).not.toThrow();
    });
  });
});

describe('HomePage without navigation state', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomePage],
      imports: [RouterTestingModule],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    }).compileComponents();

    router = TestBed.inject(Router);
    spyOn(router, 'getCurrentNavigation').and.returnValue(null);

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should handle null navigation gracefully', () => {
    expect(component).toBeTruthy();
    expect(component.ingeniero).toBeUndefined();
  });
});
