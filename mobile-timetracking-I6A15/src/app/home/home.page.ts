import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Ingeniero } from '../shared/models';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {

  ingeniero: Ingeniero | undefined;

  constructor(private router:Router) {

    this.ingeniero = this.router.getCurrentNavigation()?.extras.state as Ingeniero;

    console.log("Home Values");
    console.log(this.ingeniero);

  }

  ngOnInit() {
  }

}
