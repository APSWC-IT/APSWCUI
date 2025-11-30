import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-warehouseact',
  templateUrl: './warehouseact.component.html',
  styleUrls: ['./warehouseact.component.css']
})
export class WarehouseactComponent implements OnInit {
  service: any;
  hrefdata: any;

  constructor() { }

  ngOnInit(): void {
  }

  CircularView(filepath)
{
  debugger
 // this.decryptFile1(filepath);
//  if(this.service.baseUrl.includes('uat'))
//  {
//   this.hrefdata= filepath.replace('.','https://uatapswc.ap.gov.in/myapswc')
//   window.open(this.hrefdata, '_blank');
//  }
//  else{
  this.hrefdata= filepath.replace('.','https://apswc.ap.gov.in/myapswc')
  window.open(this.hrefdata, '_blank');
 //}
}

}
