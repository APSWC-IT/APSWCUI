import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';


@Component({
  selector: 'app-whlrepay-details',
  templateUrl: './whlrepay-details.component.html',
  styleUrls: ['./whlrepay-details.component.css']
})
export class WHLRepayDetailsComponent implements OnInit {


  loguseradmin: string = sessionStorage.getItem("logUserAdmin");

  logUserrole: string = sessionStorage.getItem("logUserrole");
  Worklocname = sessionStorage.getItem("logUserworkLocationName");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  SecCode: string = sessionStorage.getItem("logUserSectionID");
  Secname: string = sessionStorage.getItem("logUserSectionName");


  showloader: boolean = false;
  submitted: boolean = false;

  WHList: any = [];
  WHLTYlist:any=[];

  @ViewChild('EditModal') public EditModal: ModalDirective;
  //@ViewChild('agGrid') agGrid: AgGridAngular;

  constructor(

    private router: Router,
    private service: CommonServices,
    private fb: FormBuilder,
    private datef:CustomDateParserFormatter

  ) { }

  ngOnInit(): void {
  }

  get subf() { return this.LoanRepAYAddForm.controls; }

  LoanRepAYAddForm = this.fb.group({
    SLWareHouse: ['', Validators.required],
    SLType:['',Validators.required],
    WHSAmount: ['', Validators.required],
    WHLSDate: ['', Validators.required],
    WHLIRate: ['', Validators.required],
    WHLDOPI: ['', Validators.required],
    WHLQPeriod: ['', Validators.required],
    WHFDate: ['', Validators.required],
    WHTDate: ['', Validators.required],
    WHLIAMount: ['', Validators.required],
    remarks: ['', Validators.required],
    WHLEMIAMount:['',Validators.required],
    WHLNOQTRS:['',Validators.required],
    WHLTenure:['',Validators.required],
    WHLUNID: [],
    WHLTSNAT:[]
  })


  LoadWHDRPDetailsLi() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = '';
    this.service.postData(req, "GETFWHLDRPLIST").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHList = d.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  ChangeWarelist(){
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.subf.SLWareHouse.value;
    this.service.postData(req, "GETFWHLTYPEDRPLIST").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHLTYlist = d.Details;
        this.subf.WHLTSNAT.setValue(d.Details[0].column1);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  ChangeLoanlist() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.subf.SLWareHouse.value;
    req.INPUT_02 = this.subf.SLType.value;
    req.INPUT_03 = this.subf.WHLTSNAT.value;
    this.service.postData(req, "GETFWHLSDATALIST").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.subf.WHSAmount.setValue(d.Details[0].loaN_SANCTION_AMOUNT);
        this.subf.WHLSDate.setValue(d.Details[0].loaN_SANCTION_DATE);
        this.subf.WHLIRate.setValue(d.Details[0].intresT_RATE);
        this.subf.WHLQPeriod.setValue(d.Details[0].quater_period);
        this.subf.WHLIAMount.setValue(d.Details[0].intrest_amount);
        this.subf.WHTDate.setValue(d.Details[0].financiaL_YEAR);
        this.subf.WHFDate.setValue(d.Details[0].last_emi_paid_date);
        //this.subf.WHFDate.setValue(d.Details[0].principaL_EMI_AMOUNT);
        this.subf.WHLUNID.setValue(d.Details[0].loaN_UNIQUE_ID);
        this.subf.WHLTenure.setValue(d.Details[0].loaN_TENURE);
        this.subf.WHLEMIAMount.setValue(d.Details[0].principaL_EMI_AMOUNT);
        this.subf.WHLNOQTRS.setValue(d.Details[0].nO_OF_QUARTERS);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  Closemodal() {
    this.EditModal.hide();
  }

  AddWHLoan() {
    this.LoadWHDRPDetailsLi();
    this.EditModal.show();
  }



  SubmitAddDetails() {
    this.submitted = true;

    if (this.LoanRepAYAddForm.invalid) {
      return false;
    }

    const req = new InputRequest();  
    req.INPUT_01 = this.subf.WHSAmount.value;
    req.INPUT_02 = this.datef.format(this.subf.WHLSDate.value);
    req.INPUT_03 = this.subf.WHLIRate.value;
    req.INPUT_04 = this.subf.WHLDOPI.value;
    req.INPUT_05 = this.subf.WHLQPeriod.value;
    req.INPUT_06 = this.datef.format(this.subf.WHFDate.value);
    req.INPUT_07 = this.subf.WHLIAMount.value;
    req.INPUT_10 =  this.subf.remarks.value;
    req.INPUT_11 = this.logUserrole;
    req.INPUT_12 = this.subf.SLWareHouse.value;
    req.INPUT_13 = this.datef.format(this.subf.WHTDate.value);
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';

    this.service.postData(req, "SaveFWHLREPAYDETAILS").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.LoanRepAYAddForm.reset();
        this.EditModal.hide();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }
}

