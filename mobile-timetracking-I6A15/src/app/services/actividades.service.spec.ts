import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ActividadesService } from './actividades.service';

describe('ActividadesService', () => {
  let service: ActividadesService;
  let httpMock: HttpTestingController;
  const baseUrl = 'https://monitor.grupopissa.com.mx/api-timetracking-revp/api/';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ActividadesService]
    });
    service = TestBed.inject(ActividadesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have the correct API URL', () => {
    expect(service.urlApi).toBe(baseUrl);
  });

  describe('getActividadesTodayByUId', () => {
    it('should send a GET request with the user id', () => {
      const mockActividades = [
        { id: 1, actividad: 'PROVEEDOR', id_usuario: 5 },
        { id: 2, actividad: 'REDES', id_usuario: 5 }
      ];

      service.getActividadesTodayByUId(5).subscribe((res) => {
        expect(res).toEqual(mockActividades);
      });

      const req = httpMock.expectOne(baseUrl + 'Movimientos/Get/5');
      expect(req.request.method).toBe('GET');
      req.flush(mockActividades);
    });

    it('should handle empty response', () => {
      service.getActividadesTodayByUId(999).subscribe((res) => {
        expect(res).toEqual([]);
      });

      const req = httpMock.expectOne(baseUrl + 'Movimientos/Get/999');
      req.flush([]);
    });
  });

  describe('postActividad', () => {
    it('should send a POST request with the actividad data', () => {
      const newActividad = {
        id: 0,
        id_usuario: 5,
        actividad: 'REUNION',
        fecha_registro: '2024-01-15',
        hora_inicio: '09:00',
        hora_fin: '10:00',
        id_cat_estatus: 1,
        comentarios: 'Test comment'
      };

      service.postActividad(newActividad).subscribe((res) => {
        expect(res).toBeTruthy();
      });

      const req = httpMock.expectOne(baseUrl + 'Movimientos');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newActividad);
      req.flush({ success: true });
    });
  });

  describe('updateActividad', () => {
    it('should send a PUT request with the actividad data', () => {
      const updatedActividad = {
        id: 1,
        id_usuario: 5,
        actividad: 'REDES',
        fecha_registro: '2024-01-15',
        hora_inicio: '11:00',
        hora_fin: '12:00'
      };

      service.updateActividad(updatedActividad).subscribe((res) => {
        expect(res).toBeTruthy();
      });

      const req = httpMock.expectOne(baseUrl + 'Movimientos');
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(updatedActividad);
      req.flush({ success: true });
    });
  });

  describe('deleteAcividad', () => {
    it('should send a DELETE request with the actividad id', () => {
      service.deleteAcividad(42).subscribe((res) => {
        expect(res).toBeTruthy();
      });

      const req = httpMock.expectOne(baseUrl + 'Movimientos?id=42');
      expect(req.request.method).toBe('DELETE');
      req.flush({ success: true });
    });

    it('should handle error on delete', () => {
      service.deleteAcividad(999).subscribe({
        error: (err) => {
          expect(err.status).toBe(404);
        }
      });

      const req = httpMock.expectOne(baseUrl + 'Movimientos?id=999');
      req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    });
  });
});
