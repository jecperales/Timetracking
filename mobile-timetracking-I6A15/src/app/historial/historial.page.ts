import { Component, OnInit } from '@angular/core';
import { InfiniteScrollCustomEvent } from '@ionic/angular';

import { HistorialService } from '../services/historial.service';
import { Router } from '@angular/router';
import { AlertService } from '../shared/services';
import { Ingeniero } from '../shared/models';

@Component({
  selector: 'app-historial',
  templateUrl: './historial.page.html',
  styleUrls: ['./historial.page.scss'],
})
export class HistorialPage implements OnInit {

  items: any = [];

  now: Date = new Date();

  ingeniero: Ingeniero | undefined;

  f1: any;
  f2: any;


  constructor(
    private apiHistorial: HistorialService,
    private alertService: AlertService,
    private router: Router
  ) { 
    this.ingeniero = this.router.getCurrentNavigation()?.extras.state as Ingeniero;
  }

  ngOnInit() {
  }

  onIonInfinite(ev: any) {
    setTimeout(() => {
      (ev as InfiniteScrollCustomEvent).target.complete();
    }, 500);
  }

  getHistorial()
  {
    if(this.f1 == "" || this.f1 == undefined)
    {
      this.alertService.presentAlert("Fechas incorrectas","","La fecha de inicio no puee ir vacia");
      return;
    }

    if(this.f2 == "" || this.f2 == undefined)
    {
      this.alertService.presentAlert("Fechas incorrectas","","La fecha de fin no puee ir vacia");
      return;
    }

    if(this.f1>this.f2){
      this.alertService.presentAlert("Fechas incorrectas","","La fecha de inicio no puede ser mayor a la de fin");
      return;
    }

    this.apiHistorial.getUserHistory(this.ingeniero!.id, this.f1.substring(0,10), this.f2.substring(0,10)).subscribe({
      next: (res) => {
        if(res)
        {
          console.log("GetHistorial...");
          console.log(this.items);
          this.items = res;
        }
        else
        {
          this.alertService.presentAlert("No records","","No se encontraron registros para el rango de fecha especificdado.");
        }

      },
      error: (err) => {
        this.alertService.presentAlert("Error Exception","","Ocurrio un problema inesperado. Si persisten los problemas contacte a su administrador");
        console.log(err);
      },
      complete: () => {

      }
    });
  }


  Eliminar(act: any){
    this.apiHistorial.deleteActividad(act.id).subscribe({
      next: (res) => {
        if(res){
          this.alertService.presentAlert("Eliminar","","La ctividad ha sido eliminada con éxito");
        }
        else
        {
          this.alertService.presentAlert("Eliminar","","Hubo un problema al eliminar la actividad");
        }
      },
      error: (err) => {
        this.alertService.presentAlert("Error Exception","Error desconocido","Hubo un error. Si persisten los problemas contacte a su administrador");
      },
      complete: () => {
        this.getHistorial();
      }
    });
  }
}
