import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TipoAtencionService } from './tipo-atencion.service';

describe('TipoAtencionService', () => {
  let service: TipoAtencionService;
  let httpMock: HttpTestingController;
  const baseUrl = 'https://monitor.grupopissa.com.mx/api-timetracking-revp/api/';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TipoAtencionService]
    });
    service = TestBed.inject(TipoAtencionService);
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

  describe('getTipoAtencion', () => {
    it('should send a GET request to TipoAtencion endpoint', () => {
      const mockTipos = [
        { id: 1, descripcion: 'Presencial' },
        { id: 2, descripcion: 'Remota' }
      ];

      service.getTipoAtencion().subscribe((res) => {
        expect(res).toEqual(mockTipos);
      });

      const req = httpMock.expectOne(baseUrl + 'TipoAtencion');
      expect(req.request.method).toBe('GET');
      req.flush(mockTipos);
    });

    it('should handle empty response', () => {
      service.getTipoAtencion().subscribe((res) => {
        expect(res).toEqual([]);
      });

      const req = httpMock.expectOne(baseUrl + 'TipoAtencion');
      req.flush([]);
    });

    it('should handle server error', () => {
      service.getTipoAtencion().subscribe({
        error: (err) => {
          expect(err.status).toBe(500);
        }
      });

      const req = httpMock.expectOne(baseUrl + 'TipoAtencion');
      req.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });
    });
  });
});
