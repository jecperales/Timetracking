import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { AlertController, IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { LoginPage } from './login.page';
import { AuthService } from '../services/auth.service';

describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let alertCtrlSpy: jasmine.SpyObj<AlertController>;
  let router: Router;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['auth']);
    alertCtrlSpy = jasmine.createSpyObj('AlertController', ['create']);

    const alertSpy = jasmine.createSpyObj('HTMLIonAlertElement', ['present']);
    alertCtrlSpy.create.and.returnValue(Promise.resolve(alertSpy));

    await TestBed.configureTestingModule({
      declarations: [LoginPage],
      imports: [HttpClientTestingModule, FormsModule, IonicModule.forRoot(), RouterTestingModule],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: AlertController, useValue: alertCtrlSpy }
      ]
    }).compileComponents();

    router = TestBed.inject(Router);
    spyOn(router, 'navigate');

    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize uid and password as undefined', () => {
    expect(component.uid).toBeUndefined();
    expect(component.password).toBeUndefined();
  });

  it('should have an ingeniero object', () => {
    expect(component.ingeniero).toBeDefined();
  });

  describe('presentAlert', () => {
    it('should create and present an alert', async () => {
      await component.presentAlert('Header', 'Sub', 'Message');
      expect(alertCtrlSpy.create).toHaveBeenCalledWith({
        backdropDismiss: false,
        header: 'Header',
        subHeader: 'Sub',
        message: 'Message',
        buttons: ['OK']
      });
    });
  });

  describe('login', () => {
    it('should show alert when uid is undefined', () => {
      component.login(undefined as any, 'pass');
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when uid is empty string', () => {
      component.login('', 'pass');
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when uid is only whitespace', () => {
      component.login('   ', 'pass');
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when password is undefined', () => {
      component.login('user', undefined as any);
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when password is empty string', () => {
      component.login('user', '');
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when password is only whitespace', () => {
      component.login('user', '   ');
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should call auth service and navigate on successful login', () => {
      const mockUser = { id: 1, nombre: 'Test', correo: 'test@test.com' };
      authServiceSpy.auth.and.returnValue(of(mockUser));

      component.uid = 'testuser';
      component.password = 'testpass';
      component.login('testuser', 'testpass');

      expect(authServiceSpy.auth).toHaveBeenCalledWith('testuser', 'testpass');
      expect(router.navigate).toHaveBeenCalledWith(['home'], { state: mockUser });
    });

    it('should show alert when auth returns falsy response', () => {
      authServiceSpy.auth.and.returnValue(of(null as any));

      component.uid = 'baduser';
      component.password = 'badpass';
      component.login('baduser', 'badpass');

      expect(authServiceSpy.auth).toHaveBeenCalled();
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should handle auth error', () => {
      authServiceSpy.auth.and.returnValue(throwError(() => new Error('Network error')));
      spyOn(console, 'error');
      spyOn(console, 'log');

      component.uid = 'user';
      component.password = 'pass';
      component.login('user', 'pass');

      expect(authServiceSpy.auth).toHaveBeenCalled();
      expect(console.error).toHaveBeenCalled();
    });
  });

  describe('ngOnInit', () => {
    it('should be callable', () => {
      expect(() => component.ngOnInit()).not.toThrow();
    });
  });
});
