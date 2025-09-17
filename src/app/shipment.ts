import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ShipmentService {
  shipmentApiUrl:string =  '/api/Shipments';
  public detail = new BehaviorSubject<any>({});
  
  public sharedValue$: Observable<any> = this.detail.asObservable(); // Expose as Observable

  constructor(private http:HttpClient){

  }

  setSharedValue(value: any) {
    this.detail.next(value); // Update the value
  }

  getSharedValue(): any {
    return this.detail.getValue(); // Get the current value
  }
  
  getShipments(mainModality:string='', paginationIndex:number=0, paginationSize:number=10){

    let options = {
      params: {
        mainModality: mainModality,
        pagination: paginationIndex,
      }
    };
    return this.http.get(this.shipmentApiUrl,options);
  }

  getShipmentDetails(id:any){
    return this.http.get(this.shipmentApiUrl+"/"+id);
  } 
  
  postLogin(data:any){
    const headers = new HttpHeaders();
    headers.append('Content-Type','application/json');
    headers.append('Access-Control-Allow-Headers', '*');
    headers.append('Access-Control-Allow-Methods', '*');
    headers.append('Access-Control-Allow-Origin', '*');
    headers.append('Access-Control-nyAllow-Credentials', '*');
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        
      })
    };
    return this.http.post(this.shipmentApiUrl,{data:2}, {headers});
  }
}