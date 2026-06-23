import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class HistorialService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
  }

  getUserHistory(uid: Number, f1: String, f2: String)
  {
    return this.http.get(this.apiUrl + "Movimientos/Hist?id_usuario=" + uid + "&f1=" + f1 + "&f2=" + f2);
  }

  deleteActividad(id: number)
  {
    return this.http.delete(this.apiUrl + "Movimientos?id=" + id);
  }

}
