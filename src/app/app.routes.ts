import { Routes } from '@angular/router';
import { Shipment } from './shipment/shipment';
import { ShipmentDet } from './shipment-det/shipment-det';
import { LoginComponent } from './login/login';

export const routes: Routes = [
    {path:"login", component:LoginComponent},  
  {path:"shipment", component:Shipment},
  {path:"shipment-details/:id", component:ShipmentDet},
  //{path:'', redirectTo:'login', pathMatch:'full'},
];
