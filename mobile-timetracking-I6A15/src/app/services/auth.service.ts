import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from './base.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
  }

  auth(uid: string, pwd: string)
  {
    return this.http.get(this.apiUrl + "Usuario/Auth?user=" + uid + "&password="+ pwd);
  }

}
