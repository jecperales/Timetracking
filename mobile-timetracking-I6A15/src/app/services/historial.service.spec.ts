import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HistorialService } from './historial.service';

describe('HistorialService', () => {
  let service: HistorialService;
  let httpMock: HttpTestingController;
  const baseUrl = 'https://monitor.grupopissa.com.mx/api-timetracking-revp/api/';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [HistorialService]
    });
    service = TestBed.inject(HistorialService);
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

  it('should initialize params object', () => {
    expect(service.params).toBeDefined();
  });

  describe('getUserHistory', () => {
    it('should send a GET request with uid, f1, and f2 params', () => {
      const mockHistory = [
        { id: 1, actividad: 'PROVEEDOR', fecha_registro: '2024-01-10' },
        { id: 2, actividad: 'REDES', fecha_registro: '2024-01-11' }
      ];

      service.getUserHistory(5, '2024-01-01', '2024-01-31').subscribe((res) => {
        expect(res).toEqual(mockHistory);
      });

      const req = httpMock.expectOne(
        baseUrl + 'Movimientos/Hist?id_usuario=5&f1=2024-01-01&f2=2024-01-31'
      );
      expect(req.request.method).toBe('GET');
      req.flush(mockHistory);
    });

    it('should handle empty history response', () => {
      service.getUserHistory(999, '2024-01-01', '2024-01-31').subscribe((res) => {
        expect(res).toEqual([]);
      });

      const req = httpMock.expectOne(
        baseUrl + 'Movimientos/Hist?id_usuario=999&f1=2024-01-01&f2=2024-01-31'
      );
      req.flush([]);
    });

    it('should handle server error', () => {
      service.getUserHistory(5, '2024-01-01', '2024-01-31').subscribe({
        error: (err) => {
          expect(err.status).toBe(500);
        }
      });

      const req = httpMock.expectOne(
        baseUrl + 'Movimientos/Hist?id_usuario=5&f1=2024-01-01&f2=2024-01-31'
      );
      req.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });
    });
  });

  describe('deleteAcividad', () => {
    it('should send a DELETE request with the actividad id', () => {
      service.deleteAcividad(10).subscribe((res) => {
        expect(res).toBeTruthy();
      });

      const req = httpMock.expectOne(baseUrl + 'Movimientos?id=10');
      expect(req.request.method).toBe('DELETE');
      req.flush({ success: true });
    });

    it('should handle delete error', () => {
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
