import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  const baseUrl = 'https://monitor.grupopissa.com.mx/api-timetracking-revp/api/';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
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

  it('should send a GET request with user and password on auth()', () => {
    const mockResponse = { id: 1, nombre: 'Test', correo: 'test@test.com' };

    service.auth('testuser', 'testpass').subscribe((res) => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(baseUrl + 'Usuario/Auth?user=testuser&password=testpass');
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle empty credentials in auth()', () => {
    service.auth('', '').subscribe((res) => {
      expect(res).toBeNull();
    });

    const req = httpMock.expectOne(baseUrl + 'Usuario/Auth?user=&password=');
    expect(req.request.method).toBe('GET');
    req.flush(null);
  });

  it('should handle auth() error response', () => {
    service.auth('baduser', 'badpass').subscribe({
      error: (err) => {
        expect(err.status).toBe(401);
      }
    });

    const req = httpMock.expectOne(baseUrl + 'Usuario/Auth?user=baduser&password=badpass');
    req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
  });
});
