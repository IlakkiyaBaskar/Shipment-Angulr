import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ShipmentService } from '../shipment';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shipment',
  imports: [TableModule,CommonModule],
  providers:[Router,
    
  ],
  templateUrl: './shipment.html',
  styleUrl: './shipment.css'
})
export class Shipment {
  products: any;
  loading: boolean=true;
  selectedRow: any;
  tableData: any;
    constructor(private sh:ShipmentService, private routerService:Router) { 
      
    }
  
    ngOnInit(): void {
      this.getShipments();
    }
    ngAfterViewInit() {
      setTimeout(()=>{
      this.loading = false;
      this.tableData = this.products;
      },1000);
      
    }


    getShipments(){
     // setTimeout(()=>{
      this.sh.getShipments("unknown",1).subscribe(data=>{
        
        this.products=data;
        console.log(data);
      });
   // },0);
    }
  
    onRowSelect($event: any) {
      this.sh.setSharedValue($event.data);
      this.routerService.navigate(['/shipment-details', $event.data.id]);
      console.log('Row selected:', $event);

    }
  
    onPageChange(event:any) {
      console.log('Page changed:', event);
      this.sh.getShipments("unknown",(event.first/event.rows)+1).subscribe(data=>{
        this.products=data;
        console.log(data);
      })
    }
}
