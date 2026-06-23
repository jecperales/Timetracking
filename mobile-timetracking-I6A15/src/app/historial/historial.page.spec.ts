import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { AlertController, IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { HistorialPage } from './historial.page';
import { HistorialService } from '../services/historial.service';

describe('HistorialPage', () => {
  let component: HistorialPage;
  let fixture: ComponentFixture<HistorialPage>;
  let historialSpy: jasmine.SpyObj<HistorialService>;
  let alertCtrlSpy: jasmine.SpyObj<AlertController>;

  const mockIngeniero = {
    id: 5,
    nombre: 'Test',
    ap_paterno: 'User',
    ap_materno: 'One',
    correo: 'test@test.com',
    contrasena: 'pass',
    fecha_registro: new Date(),
    fecha_modificacion: new Date(),
    id_proyecto: 1,
    id_perfil: 1,
    estatus: 1,
    telefono: '555',
    id_pais: 1
  };

  beforeEach(async () => {
    historialSpy = jasmine.createSpyObj('HistorialService', ['getUserHistory', 'deleteAcividad']);
    alertCtrlSpy = jasmine.createSpyObj('AlertController', ['create']);

    const alertElSpy = jasmine.createSpyObj('HTMLIonAlertElement', ['present']);
    alertCtrlSpy.create.and.returnValue(Promise.resolve(alertElSpy));

    await TestBed.configureTestingModule({
      declarations: [HistorialPage],
      imports: [HttpClientTestingModule, FormsModule, IonicModule.forRoot(), RouterTestingModule],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        { provide: HistorialService, useValue: historialSpy },
        { provide: AlertController, useValue: alertCtrlSpy }
      ]
    }).compileComponents();

    const router = TestBed.inject(Router);
    spyOn(router, 'getCurrentNavigation').and.returnValue({
      extras: { state: mockIngeniero }
    } as any);

    fixture = TestBed.createComponent(HistorialPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set ingeniero from router state', () => {
    expect(component.ingeniero).toEqual(mockIngeniero);
  });

  it('should initialize items as empty array', () => {
    expect(component.items).toEqual([]);
  });

  describe('presentAlert', () => {
    it('should create and present an alert', async () => {
      await component.presentAlert('H', 'S', 'M');
      expect(alertCtrlSpy.create).toHaveBeenCalledWith({
        backdropDismiss: false,
        header: 'H',
        subHeader: 'S',
        message: 'M',
        buttons: ['OK']
      });
    });
  });

  describe('getHistorial', () => {
    it('should show alert when f1 is empty', () => {
      component.f1 = '';
      component.getHistorial();
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when f1 is undefined', () => {
      component.f1 = undefined;
      component.getHistorial();
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when f2 is empty', () => {
      component.f1 = '2024-01-01T00:00:00';
      component.f2 = '';
      component.getHistorial();
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when f2 is undefined', () => {
      component.f1 = '2024-01-01T00:00:00';
      component.f2 = undefined;
      component.getHistorial();
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when f1 > f2', () => {
      component.f1 = '2024-12-31T00:00:00';
      component.f2 = '2024-01-01T00:00:00';
      component.getHistorial();
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should call getUserHistory with correct params and set items', () => {
      const mockItems = [{ id: 1, actividad: 'TEST' }];
      historialSpy.getUserHistory.and.returnValue(of(mockItems));

      component.f1 = '2024-01-01T00:00:00';
      component.f2 = '2024-01-31T00:00:00';
      component.getHistorial();

      expect(historialSpy.getUserHistory).toHaveBeenCalledWith(5, '2024-01-01', '2024-01-31');
      expect(component.items).toEqual(mockItems);
    });

    it('should show alert when getUserHistory returns falsy', () => {
      historialSpy.getUserHistory.and.returnValue(of(null as any));

      component.f1 = '2024-01-01T00:00:00';
      component.f2 = '2024-01-31T00:00:00';
      component.getHistorial();

      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert on getUserHistory error', () => {
      historialSpy.getUserHistory.and.returnValue(throwError(() => new Error('err')));

      component.f1 = '2024-01-01T00:00:00';
      component.f2 = '2024-01-31T00:00:00';
      component.getHistorial();

      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });
  });

  describe('Eliminar', () => {
    it('should call deleteAcividad and refresh historial on success', () => {
      historialSpy.deleteAcividad.and.returnValue(of(true));
      historialSpy.getUserHistory.and.returnValue(of([]));

      component.f1 = '2024-01-01T00:00:00';
      component.f2 = '2024-01-31T00:00:00';
      component.Eliminar({ id: 10 });

      expect(historialSpy.deleteAcividad).toHaveBeenCalledWith(10);
    });

    it('should show alert when delete returns falsy', () => {
      historialSpy.deleteAcividad.and.returnValue(of(null as any));

      component.Eliminar({ id: 10 });

      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert on delete error', () => {
      historialSpy.deleteAcividad.and.returnValue(throwError(() => new Error('Error')));

      component.Eliminar({ id: 10 });

      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });
  });

  describe('onIonInfinite', () => {
    it('should call complete on the event target', (done) => {
      const mockEvent = { target: { complete: jasmine.createSpy('complete') } };
      component.onIonInfinite(mockEvent);
      setTimeout(() => {
        expect(mockEvent.target.complete).toHaveBeenCalled();
        done();
      }, 600);
    });
  });

  describe('ngOnInit', () => {
    it('should be callable', () => {
      expect(() => component.ngOnInit()).not.toThrow();
    });
  });
});
