import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShipmentService } from '../shipment';
import { App } from '../app';
//import { NgIf } from "../../../node_modules/@angular/comon/common_module.d";
import { CommonModule } from '@angular/common';
import { BreadcrumbModule } from 'primeng/breadcrumb';

@Component({
  selector: 'app-login',
  imports: [RouterOutlet, CommonModule, BreadcrumbModule ],
  
  providers:[ShipmentService],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  public subscription: any;
flag: boolean = true;
  items: ({ label: string; url?: undefined; routerLink?: undefined; } | { label: string; url: string; routerLink: string; })[];

  constructor(private shipmentService: ShipmentService) { 
    this.items = [
      // { label: '<<!nav>>Angular<<!/nav>>' },
      // { label: '<<!nav>>PrimeNG<<!/nav>>' },
      { label: '<<!nav>>Shipment<<!/nav>>', url: '#', routerLink: '/shipment' } // Add a link to the current page
    ];
  }

  ngOnInit(): void {

  }
  login(event: any) {
    this.subscription = this.shipmentService.postLogin({ username: 'test', password: 'test' }).subscribe(response  => {
      localStorage.setItem("token",(response as any).access_token);
      this.flag = false;
    }, error => {
      console.error("Login error:", error);
    });

    
  }

  ngOnDestroy(): void {
    // Unsubscribe to prevent memory leaks
     this.subscription.unsubscribe();
  }
}