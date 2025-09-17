import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShipmentDet } from './shipment-det';

describe('ShipmentDet', () => {
  let component: ShipmentDet;
  let fixture: ComponentFixture<ShipmentDet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShipmentDet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShipmentDet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
