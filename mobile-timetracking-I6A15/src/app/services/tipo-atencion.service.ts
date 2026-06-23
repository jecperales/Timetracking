import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class TipoAtencionService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
  }

  getTipoAtencion()
  {
    return this.http.get(this.apiUrl + "TipoAtencion");
  }

}
