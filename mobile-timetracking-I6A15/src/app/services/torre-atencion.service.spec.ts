import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TorreAtencionService } from './torre-atencion.service';

describe('TorreAtencionService', () => {
  let service: TorreAtencionService;
  let httpMock: HttpTestingController;
  const baseUrl = 'https://monitor.grupopissa.com.mx/api-timetracking-revp/api/';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TorreAtencionService]
    });
    service = TestBed.inject(TorreAtencionService);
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

  describe('getTorreAtencion', () => {
    it('should send a GET request to Torres endpoint', () => {
      const mockTorres = [
        { id: 1, descripcion: 'Torre 1' },
        { id: 2, descripcion: 'Torre 2' }
      ];

      service.getTorreAtencion().subscribe((res) => {
        expect(res).toEqual(mockTorres);
      });

      const req = httpMock.expectOne(baseUrl + 'Torres');
      expect(req.request.method).toBe('GET');
      req.flush(mockTorres);
    });

    it('should handle empty response', () => {
      service.getTorreAtencion().subscribe((res) => {
        expect(res).toEqual([]);
      });

      const req = httpMock.expectOne(baseUrl + 'Torres');
      req.flush([]);
    });

    it('should handle server error', () => {
      service.getTorreAtencion().subscribe({
        error: (err) => {
          expect(err.status).toBe(500);
        }
      });

      const req = httpMock.expectOne(baseUrl + 'Torres');
      req.flush('Server Error', { status: 500, statusText: 'Internal Server Error' });
    });
  });
});
