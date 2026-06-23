import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { AlertController, IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { ActividadesPage } from './actividades.page';
import { ActividadesService } from '../services/actividades.service';
import { TipoAtencionService } from '../services/tipo-atencion.service';
import { TorreAtencionService } from '../services/torre-atencion.service';

describe('ActividadesPage', () => {
  let component: ActividadesPage;
  let fixture: ComponentFixture<ActividadesPage>;
  let actServiceSpy: jasmine.SpyObj<ActividadesService>;
  let tipoAtencionSpy: jasmine.SpyObj<TipoAtencionService>;
  let torresSpy: jasmine.SpyObj<TorreAtencionService>;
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
    actServiceSpy = jasmine.createSpyObj('ActividadesService', [
      'getActividadesTodayByUId', 'postActividad', 'updateActividad', 'deleteAcividad'
    ]);
    tipoAtencionSpy = jasmine.createSpyObj('TipoAtencionService', ['getTipoAtencion']);
    torresSpy = jasmine.createSpyObj('TorreAtencionService', ['getTorreAtencion']);
    alertCtrlSpy = jasmine.createSpyObj('AlertController', ['create']);

    const alertSpy = jasmine.createSpyObj('HTMLIonAlertElement', ['present']);
    alertCtrlSpy.create.and.returnValue(Promise.resolve(alertSpy));

    actServiceSpy.getActividadesTodayByUId.and.returnValue(of([]));
    tipoAtencionSpy.getTipoAtencion.and.returnValue(of([
      { id: 1, descripcion: 'Presencial' },
      { id: 2, descripcion: 'Remota' }
    ]));
    torresSpy.getTorreAtencion.and.returnValue(of([
      { id: 1, descripcion: 'Torre 1' },
      { id: 2, descripcion: 'Torre 2' }
    ]));

    await TestBed.configureTestingModule({
      declarations: [ActividadesPage],
      imports: [HttpClientTestingModule, FormsModule, IonicModule.forRoot(), RouterTestingModule],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        { provide: ActividadesService, useValue: actServiceSpy },
        { provide: TipoAtencionService, useValue: tipoAtencionSpy },
        { provide: TorreAtencionService, useValue: torresSpy },
        { provide: AlertController, useValue: alertCtrlSpy }
      ]
    }).compileComponents();

    const router = TestBed.inject(Router);
    spyOn(router, 'getCurrentNavigation').and.returnValue({
      extras: { state: mockIngeniero }
    } as any);

    fixture = TestBed.createComponent(ActividadesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize default values on ngOnInit', () => {
    expect(component.hora_inicio).toBe('00:00');
    expect(component.hora_fin).toBe('23:59');
    expect(component.saveUpdateValue).toBe('Guardar');
  });

  it('should set ingeniero from router state', () => {
    expect(component.ingeniero).toEqual(mockIngeniero);
  });

  it('should load tipo atencion on init', () => {
    expect(tipoAtencionSpy.getTipoAtencion).toHaveBeenCalled();
    expect(component.tipo_atencion_Arr.length).toBe(2);
  });

  it('should load torres on init', () => {
    expect(torresSpy.getTorreAtencion).toHaveBeenCalled();
    expect(component.torre_atencion_Arr.length).toBe(2);
  });

  it('should fetch activities for user on init', () => {
    expect(actServiceSpy.getActividadesTodayByUId).toHaveBeenCalledWith(5);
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

  describe('ValidaDatos', () => {
    it('should return false when activity is empty', () => {
      component.activity = '';
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return false when activity is undefined', () => {
      component.activity = undefined;
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return false when fecha_r is empty', () => {
      component.activity = 'PROVEEDOR';
      component.fecha_r = '';
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return false when hora_inicio is 00:00', () => {
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '00:00';
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return false when hora_inicio > hora_fin', () => {
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '15:00';
      component.hora_fin = '10:00';
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return false when hora_fin is 00:00', () => {
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '09:00';
      component.hora_fin = '00:00';
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return false when torre_atencion is empty', () => {
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '09:00';
      component.hora_fin = '10:00';
      component.torre_atencion = '';
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return false when tipo_atencion is empty', () => {
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '09:00';
      component.hora_fin = '10:00';
      component.torre_atencion = { id: 1 };
      component.tipo_atencion = '';
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return false when localidad is empty', () => {
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '09:00';
      component.hora_fin = '10:00';
      component.torre_atencion = { id: 1 };
      component.tipo_atencion = { id: 1 };
      component.localidad = '';
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return false when comentarios is empty', () => {
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '09:00';
      component.hora_fin = '10:00';
      component.torre_atencion = { id: 1 };
      component.tipo_atencion = { id: 1 };
      component.localidad = 'Office';
      component.comentarios = '';
      expect(component.ValidaDatos()).toBeFalse();
    });

    it('should return true when all fields are valid', () => {
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '09:00';
      component.hora_fin = '10:00';
      component.torre_atencion = { id: 1 };
      component.tipo_atencion = { id: 1 };
      component.localidad = 'Office';
      component.comentarios = 'Test comment';
      expect(component.ValidaDatos()).toBeTrue();
    });
  });

  describe('Limpiar', () => {
    it('should reset form fields to defaults', () => {
      component.activity = 'PROVEEDOR';
      component.torre_atencion = { id: 1 };
      component.saveUpdateValue = 'Actualizar';

      component.Limpiar();

      expect(component.activity).toBe('');
      expect(component.torre_atencion).toBe('');
      expect(component.tipo_atencion).toBe('');
      expect(component.localidad).toBe('');
      expect(component.comentarios).toBe('');
      expect(component.hora_inicio).toBe('00:00');
      expect(component.hora_fin).toBe('23:59');
      expect(component.saveUpdateValue).toBe('Guardar');
    });

    it('should reset actividadInsert to defaults', () => {
      component.Limpiar();

      expect(component.actividadInsert.id).toBe(0);
      expect(component.actividadInsert.id_usuario).toBe(0);
      expect(component.actividadInsert.actividad).toBe('');
      expect(component.actividadInsert.id_cat_estatus).toBe(0);
    });
  });

  describe('blockControls / unblockControls', () => {
    it('should set isBlocked to true', () => {
      component.blockControls();
      expect(component.isBlocked).toBeTrue();
    });

    it('should set isBlocked to false', () => {
      component.isBlocked = true;
      component.unblockControls();
      expect(component.isBlocked).toBeFalse();
    });
  });

  describe('Editar', () => {
    it('should set form fields from the activity and switch to Actualizar mode', () => {
      component.torre_atencion_Arr = [{ id: 1, descripcion: 'Torre 1' }, { id: 2, descripcion: 'Torre 2' }];
      component.tipo_atencion_Arr = [{ id: 1, descripcion: 'Presencial' }, { id: 2, descripcion: 'Remota' }];

      const act = {
        id: 10,
        actividad: 'REDES',
        fecha_registro: '2024-01-15T00:00:00',
        hora_inicio: '09:00',
        hora_fin: '11:00',
        id_cat_torres: 1,
        id_tipo_atencion: 2,
        localidad: 'Office',
        comentarios: 'A comment'
      };

      component.Editar(act);

      expect(component.saveUpdateValue).toBe('Actualizar');
      expect(component.activity).toBe('REDES');
      expect(component.fecha_r).toBe('2024-01-15');
      expect(component.hora_inicio).toBe('09:00');
      expect(component.hora_fin).toBe('11:00');
      expect(component.torre_atencion).toEqual({ id: 1, descripcion: 'Torre 1' });
      expect(component.tipo_atencion).toEqual({ id: 2, descripcion: 'Remota' });
      expect(component.localidad).toBe('Office');
      expect(component.comentarios).toBe('A comment');
      expect(component.actividadInsert).toBe(act);
    });
  });

  describe('Eliminar', () => {
    it('should call deleteAcividad and refresh activities on success', () => {
      actServiceSpy.deleteAcividad.and.returnValue(of(true));
      actServiceSpy.getActividadesTodayByUId.and.returnValue(of([]));

      component.Eliminar({ id: 10 });

      expect(actServiceSpy.deleteAcividad).toHaveBeenCalledWith(10);
    });

    it('should show alert when delete returns falsy', () => {
      actServiceSpy.deleteAcividad.and.returnValue(of(null as any));

      component.Eliminar({ id: 10 });

      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert on delete error', () => {
      actServiceSpy.deleteAcividad.and.returnValue(throwError(() => new Error('Error')));

      component.Eliminar({ id: 10 });

      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });
  });

  describe('getActividadTodayByUId', () => {
    it('should show alert when uid is null', () => {
      component.getActividadTodayByUId(null as any);
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should show alert when uid is undefined', () => {
      component.getActividadTodayByUId(undefined as any);
      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });

    it('should set actividad on success', () => {
      const mockData = [{ id: 1, actividad: 'TEST' }];
      actServiceSpy.getActividadesTodayByUId.and.returnValue(of(mockData));

      component.getActividadTodayByUId(5);

      expect(component.actividad).toEqual(mockData);
    });

    it('should show alert on error', () => {
      actServiceSpy.getActividadesTodayByUId.and.returnValue(throwError(() => new Error('err')));

      component.getActividadTodayByUId(5);

      expect(alertCtrlSpy.create).toHaveBeenCalled();
    });
  });

  describe('SaveUpdate - Guardar mode', () => {
    beforeEach(() => {
      component.saveUpdateValue = 'Guardar';
      component.actividadInsert.id = 0;
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '09:00';
      component.hora_fin = '10:00';
      component.torre_atencion = { id: 1 };
      component.tipo_atencion = { id: 1 };
      component.localidad = 'Office';
      component.comentarios = 'Test';
    });

    it('should post actividad on valid data', () => {
      actServiceSpy.postActividad.and.returnValue(of(true));
      actServiceSpy.getActividadesTodayByUId.and.returnValue(of([]));

      component.SaveUpdate();

      expect(actServiceSpy.postActividad).toHaveBeenCalled();
    });

    it('should not post when data is invalid', () => {
      component.activity = '';

      component.SaveUpdate();

      expect(actServiceSpy.postActividad).not.toHaveBeenCalled();
    });
  });

  describe('HayCambios', () => {
    it('should return true when activity changed', () => {
      component.actividadInsert = {
        actividad: 'REDES',
        fecha_registro: '2024-01-15T00:00:00',
        hora_inicio: '09:00',
        hora_fin: '10:00',
        id_cat_torres: 1,
        id_tipo_atencion: 1,
        localidad: 'Office',
        comentarios: 'Test'
      };
      component.activity = 'PROVEEDOR';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '09:00';
      component.hora_fin = '10:00';
      component.torre_atencion = { id: 1 };
      component.tipo_atencion = { id: 1 };
      component.localidad = 'Office';
      component.comentarios = 'Test';

      expect(component.HayCambios()).toBeTrue();
    });

    it('should return false when nothing changed', () => {
      component.actividadInsert = {
        actividad: 'REDES',
        fecha_registro: '2024-01-15T00:00:00',
        hora_inicio: '09:00',
        hora_fin: '10:00',
        id_cat_torres: 1,
        id_tipo_atencion: 1,
        localidad: 'Office',
        comentarios: 'Test'
      };
      component.activity = 'REDES';
      component.fecha_r = '2024-01-15';
      component.hora_inicio = '09:00';
      component.hora_fin = '10:00';
      component.torre_atencion = { id: 1 };
      component.tipo_atencion = { id: 1 };
      component.localidad = 'Office';
      component.comentarios = 'Test';

      expect(component.HayCambios()).toBeFalse();
    });
  });

  describe('isWithNoActivity', () => {
    it('should set defaults when activity id is 12', () => {
      component.torre_atencion_Arr = [{ id: 1, descripcion: 'T1' }, { id: 2, descripcion: 'T2' }];
      component.tipo_atencion_Arr = [{ id: 1, descripcion: 'Presencial' }, { id: 2, descripcion: 'Remota' }];
      component.actDpDwValue = { id: 12 };

      component.isWithNoActivity();

      expect(component.hora_inicio).toBe('00:00');
      expect(component.hora_fin).toBe('00:05');
      expect(component.localidad).toBe('En sitio');
      expect(component.isBlocked).toBeTrue();
    });

    it('should unblock and clean when activity id is not 12', () => {
      component.actDpDwValue = { id: 5 };

      component.isWithNoActivity();

      expect(component.isBlocked).toBeFalse();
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
});
