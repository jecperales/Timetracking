import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class ActividadesService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
  }

  getActividadesTodayByUId(uid: number)
  {
    return this.http.get(this.apiUrl + "Movimientos/Get/" + uid);
  }

  postActividad(actividad: any)
  {
    return this.http.post(this.apiUrl + "Movimientos", actividad);
  }

  updateActividad(actividad: any)
  {
    return this.http.put(this.apiUrl + "Movimientos", actividad);
  }

  deleteActividad(id: number)
  {
    return this.http.delete(this.apiUrl + "Movimientos?id=" + id);
  }
}
