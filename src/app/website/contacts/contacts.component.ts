import { Component, OnInit, ViewChild } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';

import { Router } from '@angular/router';

@Component({
  selector: 'app-contacts',
  templateUrl: './contacts.component.html',
  styleUrls: ['./contacts.component.css']
})
export class contactsComponent implements OnInit {

  @ViewChild('ArchivedList') public ArchivedList: ModalDirective;
  ismodal: boolean = false;
  tenderlist: any = [];
  tendersarchivelist: any = [];
  constructor(private router: Router, private service: CommonServices) { }


  ngOnInit(): void {
    this.GetHeadDet();
    //this.GetRegionWiseMngr();
    // this.GetRegionWiseMngr('REGION');
    // this.GetRegionWiseMngr('WAREHOUSE');
    //  this.GetRegionWiseMngr('HEADOFFICE');
  }

  showloader: boolean = false;

  //RegEmplist: any[];
  HedEmplist: any[];
  GetHeadDet() {
    this.HedEmplist = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "58";
    req.TYPEID = "GET_PRESENT_CADRE";
    this.service.postDataHome(req, "GetScrollNewMessage").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { return; } if (data.StatusCode == "100") {
        this.HedEmplist = data.Details;
      }
      else {
        this.HedEmplist = [];
      }
    });
  }

  hrefdata: any;
  CircularView(filepath) {
    // this.decryptFile1(filepath);
    if (this.service.baseUrl.includes('uat')) {
      this.hrefdata = filepath.replace('wwwroot', 'https://uatapswc.ap.gov.in/apswcapp')
      window.open(this.hrefdata, '_blank');
    }
    else {
      this.hrefdata = filepath.replace('wwwroot', 'https://apswc.ap.gov.in/apswcapp')
      window.open(this.hrefdata, '_blank');
    }
  }



}