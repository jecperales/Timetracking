import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { AlertService } from '../shared/services';
import { Ingeniero } from '../shared/models';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  uid: any;
  password: any;

  ingeniero: Ingeniero | undefined;

  constructor
  (
    public apiAuth:AuthService, 
    private alertService: AlertService,
    private route: Router
  ) 
  {  }

  ngOnInit() {
  }

  login(uid: string, password: string)
  {
    if(uid == undefined || uid.trim()=="")
    {
      this.alertService.presentAlert("Datos no válidos.", "", "Introduzca un nombre de usuario"); 
      return;           
    }

    if(password == undefined || password.trim()=="")
    {
      this.alertService.presentAlert("Datos no válidos.", "", "Introduzca una contraseña"); 
      return;           
    }

    this.apiAuth.auth(this.uid, this.password).subscribe(
      {
        next: (res) =>{
          if(res){
            this.ingeniero = res as Ingeniero;
            
            this.route.navigate(['home'],{state: this.ingeniero});
          }
          else{
            this.alertService.presentAlert("Autenticación.", "Credenciales incorrectas.", "Usuario y/o contraseña incorrectos.");            
          }    
        },
        error: (err) => {
          console.log("Error: ");
          console.error(err);
        },
        complete: () => {
          console.info("Complete");
          
        }
      }
    );
  }

}
