import { Component, OnInit, ViewChild } from '@angular/core';
import { InputRequest, Storagecharges } from 'src/app/Interfaces/employee';

import { CommonServices } from 'src/app/Services/common.services';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { HttpClient } from '@angular/common/http';

import { ModalDirective } from 'ngx-bootstrap/modal';
 
@Component({
  selector: 'app-storagecharges',
  templateUrl: './storagecharges.component.html',
  styleUrls: ['./storagecharges.component.css']
})
export class StoragechargesComponent implements OnInit {

  GodownsList: any[];
  RiceList: any[];
  FoodGrainsList: any[];
  FertilisersList: any[];
  FoodProductsList: any[];
  PulsesList: any[];
  SpicesList: any[];
  FoodStuffsList: any[];
  OilSeedsList: any[];
  OilsList: any[];
  FibersList: any[];
  SeedsList: any[];
  FeedList: any[];
  CommoditiesList: any[];
  TeaCoffeList: any[];
  MiscellaneousList: any[];
  MonthList:any[];
  Storagelist: Storagecharges[] = [];
  st: Storagecharges;
  modalname: string;
  modaltitle: string;
  modalimage: string;
  showloader: boolean;
  //req:InputRequest;
  constructor(private router:Router,private service: CommonServices,private http: HttpClient) { }

  ngOnInit(): void {
    
  
  const req = new InputRequest(); 
   req.INPUT_02="ID_NAMES";
    this.service.postDataHome(req,"StorageCharges").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {


        data.Details.forEach(item => {


          this.st = {
            name: item.storagE_TYPE.toString(),
            imagePath: item.storagE_TYPE_CODE.replaceAll(' ', '_') + ".svg",
            tagName: item.storagE_TYPE_CODE.replaceAll(' ', '_').replaceAll('(','_').replaceAll(')','_'),
            id:item.id,

          }

          this.Storagelist.push(this.st);
        });
      }

    },
      error => console.log(error));

    

  }

  // GetGowdowns(stval: Storagecharges) {
  //   this.modalname = stval.tagName;
  //   const req = new InputRequest();  
  //   this.modaltitle = stval.name;
  //   this.modalimage = stval.imagePath;
  //   req.DIRECTION_ID = "1";
  //   req.TYPEID = "";
  //   req.INPUT_01 = stval.name; 

  //   this.service.postData(req, "GetChargeDetails").subscribe(data => {
  //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

         
  //     }

  //   },
  //     error => console.log(error));

  // }
  //StorageCharges:any[];

  GetFoodGrainsList(val) {
    debugger
    this.ViewModel.hide();
    this.showloader = true;
    const req = new InputRequest();   
    req.INPUT_01 = val;
   // req.INPUT_02="ID_NAMES";
    this.service.postDataHome(req, "StorageCharges").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        //this.StorageCharges=data.Deatils;
        if(val =="1001")
        {
        this.FoodGrainsList = data.Details;
        }
       else if(val =="1002")
        {
        this.PulsesList = data.Details;
        }
      else  if(val =="1003")
        {
        this.OilSeedsList = data.Details;
        }
      else  if(val =="1004")
        {
        this.SpicesList = data.Details;
        }
      else  if(val =="1005")
        {
        this.SeedsList = data.Details;
        }
      else  if(val =="1006")
        {
        this.FeedList = data.Details;
        }
       else if(val =="1007")
        {
        this.FibersList = data.Details;
        }
      else  if(val =="1008")
        {
        this.FertilisersList = data.Details;
        }
      else  if(val =="1009")
        {
        this.CommoditiesList = data.Details;
        }
      else  if(val =="1010")
        {
        this.FoodProductsList = data.Details;
        }
       else  if(val =="1011")
        {
        this.FoodStuffsList = data.Details;
        }
       else if(val =="1012")
        {
        this.MiscellaneousList = data.Details;
        }
       else  if(val =="1013")
        {
        this.MonthList = data.Details;
        }
       else if(val =="1014")
        {
        this.OilsList = data.Details;
        }
        else if(val =="1015")
        {
        this.TeaCoffeList = data.Details;
        }
       
      }
      else {
        this.showloader = true;
        Swal.fire("info", data.StatusMessage, "info");
      }
         
      

    },
      error => console.log(error));

  }
  
  @ViewChild('ViewModel') public ViewModel: ModalDirective;
  ViewMore()
  {
    this.ViewModel.show();
  }
  



  DownloadPdf() {
    const pdfUrl = 'assets/web-styles/images/All Commodity Wise Storage Charges Details.pdf';
    const pdfName = 'storagecharges-file.pdf';

    this.http.get(pdfUrl, { responseType: 'blob' }).subscribe((fileBlob) => {
      // Create a URL for the blob
      const fileURL = window.URL.createObjectURL(fileBlob);

      // Create an anchor element and set the download attribute
      const anchor = document.createElement('a');
      anchor.href = fileURL;
      anchor.download = pdfName;

      // Append the anchor to the body, trigger the click, and remove it
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);

      // Release the object URL
      //window.URL.revokeObjectURL(fileURL);
      window.open(fileURL, '_blank');
    });
  }

}
