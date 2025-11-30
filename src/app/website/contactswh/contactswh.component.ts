import { Component, OnInit, ViewChild } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';

import { Router } from '@angular/router';

@Component({
  selector: 'app-contactswh',
  templateUrl: './contactswh.component.html',
  styleUrls: ['./contactswh.component.css']
})
export class contactswhComponent implements OnInit {

  @ViewChild('ArchivedList') public ArchivedList: ModalDirective;
  ismodal: boolean = false;
  tenderlist: any = [];
  tendersarchivelist: any = [];
  constructor(private router: Router, private service: CommonServices) { }


  ngOnInit(): void {
    this.GetRegionWiseMngr('WAREHOUSE');
   }

  showloader: boolean = false;





  RegEmplist: any[];
  HedEmplist: any[];
  WhEmplist: any[];
  GetRegionWiseMngr(i) {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "46";
    if (i == 'REGION') {
      req.TYPEID = "GET_REGION";
    }
    else if (i == 'WAREHOUSE') {
      req.TYPEID = "GET_WAREHOUSE";
    }
    else if (i == 'HEADOFFICE') {
      req.TYPEID = "GET_HEADOFFICE";
    }
    this.service.postDataHome(req, "GetScrollNewMessage").subscribe(data => {
      if (data.statusCode == "401") { return; } if (data.StatusCode == "100") {
        if (i == 'REGION') {
          this.RegEmplist = data.Details;
        }
        else if (i == 'WAREHOUSE') {
          this.WhEmplist = data.Details;
        }
        else if (i == 'HEADOFFICE') {
          this.HedEmplist = data.Details;
        }
        this.showloader = false;
      }
      else {
        this.showloader = false;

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