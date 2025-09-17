import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { Shipment } from '../shipment/shipment';
import { ShipmentService } from '../shipment';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-shipment-det',
  imports: [TableModule,CommonModule,CardModule,TagModule,RouterLink ],
  providers:[],
  templateUrl: './shipment-det.html',
  styleUrl: './shipment-det.css'
})
export class ShipmentDet {
  shipment:any;
  constructor(private sh:ShipmentService){
    
  }

  ngOnInit(){
    this.sh.sharedValue$.subscribe(data=>{
      this.shipment = data;
    })
  }

  onc(e: any) {
    console.log(e);
  }
}
