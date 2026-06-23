import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class TorreAtencionService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
  }

  getTorreAtencion()
  {
    return this.http.get(this.apiUrl + "Torres");
  }
}
