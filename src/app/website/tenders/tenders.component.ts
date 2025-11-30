import { Component, OnInit, ViewChild  } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';

import { Router } from '@angular/router';
 

@Component({
  selector: 'app-tenders',
  templateUrl: './tenders.component.html',
  styleUrls: ['./tenders.component.css']
})
export class TendersComponent implements OnInit {

  @ViewChild('ArchivedList') public ArchivedList: ModalDirective;
  ismodal: boolean = false;
  tenderlist: any = [];
  tendersarchivelist: any = [];
  constructor(private router:Router,private service: CommonServices) { }


  ngOnInit(): void {
this.TenderChange("Active");
   
  }

  
  showloader: boolean = false;

 
  RdbTender="Active";
  TenderChange(val): void {
    this.showloader = true;
    this.tenderlist =[];
    const req = new InputRequest(); 
    req.DIRECTION_ID = "3";

    if(val=="Active"){
      this.RdbTender="Active";
      req.TYPEID = "GET_TENDERS_PENDING"; 

    }
    else if(val=="Archived")
    {
      this.RdbTender="Archived";
      req.TYPEID = "GET_TENDERS_COMPLETED";
    }
    this.service.postDataHome(req, "GetScrollNewMessage").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tenderlist = data.Details;
        
        this.showloader = false;

      }
      else
      {
        this.showloader = false;
  
      }

    });
    


  }
  

  viewdata(url: string) {
    var retVal = confirm("You are being redirected to an external website. Please note that APSWC Website cannot be held responsible for external websites content & privacy policies.");
    if (retVal == true) {
      window.open(url, '_blank');
      return true;
    }
    else {
      return false;
    }
  }
  Redirect() {
    var retVal = confirm("You are being redirected to an external website. Please note that APSWC Website cannot be held responsible for external websites content & privacy policies.");
    if (retVal == true) {
      window.open('https://tender.apeprocurement.gov.in/', '_blank');
      return true;
    }
    else {
      return false;
    }
  }
}