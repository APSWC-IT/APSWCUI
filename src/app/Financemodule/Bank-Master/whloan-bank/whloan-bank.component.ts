import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';

import { MustMatch } from 'src/app/custome-directives/must-match.validator';
import Swal from 'sweetalert2';

import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { AgGridAngular } from 'ag-grid-angular';
import { HttpEventType } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';
//import { OFFICERAPPREJBUTTONRendererComponent } from 'src/app/custome-directives/OfficerApproveRejectbutton-renderer.component';
import { WHBEditBtnCRendererComponent } from 'src/app/custome-directives/whbankeditbtn-render.component';
 

@Component({
  selector: 'app-whloan-bank',
  templateUrl: './whloan-bank.component.html',
  styleUrls: ['./whloan-bank.component.css']
})
export class WHLoanBankComponent implements OnInit {



  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  loguserid: string = sessionStorage.getItem("logUserworkLocationCode");


  columnDefs = [
    // {
    //   headerName: 'Action',unSortIcon: false, cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     clicked: this.EditBankStatus.bind(this)
    //     //viewClick: this.EditBankStatus.bind(this)
    //   }, minWidth: 150,
    // },
    { headerName: 'S.No', width: 90, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'ID', width: 200, field: 'uniquE_ID', cellRenderer: 'actionrender' },
    { headerName: 'Scheme Name', width: 200, field: 'loaN_TYPE' },
    { headerName: 'Account Type', width: 200, field: 'accounT_TYPE' },
    { headerName: 'Account Open Date', width: 200, field: 'accounT_OPENED_DATE' },
    // { headerName: 'IFSC Code', width: 150, field: 'ifsC_CODE' },
    // { headerName: 'Account Holder Name', width: 200, field: 'accounT_HOLDER_NAME' },
    { headerName: 'Status', width: 200, field: 'iS_ACTIVE' }
    // {
    //   headerName: 'Action',unSortIcon: false, cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     historyClick: this.EditBankStatus.bind(this)
    //     //viewClick: this.EditBankStatus.bind(this)
    //   }, minWidth: 150,
    // }
  ];



  showloader: boolean = false;

  submitted: boolean = false;

  gridApi: any;
  gridColumnApi: any;
  defaultColDef: any = [];
  frameworkComponents: any;
  public components;
  WHBankDetailsLi: any = [];
  GEBankname = "";
  GEBBranch = "";
  IFSCPattern = "^[A-Z]{4}[A-Z0-9]{7}$";
  ALphaPattern = "^[a-zA-Z_ ]*$";
  NumberPattern = "^[0-9]*$";
  WHEBBNAME = "";
  WHEBNAME = "";
  BActive = "";
  WHERemarks = "";
  BUniqueid = "";
  ACNOMAXLEN:number=50;
  ACNOMINLEN:number=12;

  NgbDateStruct: any;

  //View  Properties

  VIFSC="";
  VBName="";
  VBBName="";
  VAHName="";
  VBANUM="";
  VSTATUS="";
  VLTYPE="";
  VATYPE="";
  VAODATE="";


  @ViewChild('addModal') public addModal: ModalDirective;
  @ViewChild('EditModal') public EditModal: ModalDirective;
  @ViewChild('VModal') public VModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;

  constructor(
    private router:Router,
    private fb: FormBuilder,
    private service: CommonServices,
    private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig
  ) {

    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      wrapText: true,
      autoHeight: true,
      minWidth: 60,
      filter: true,
      floatingFilter: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };
    this.frameworkComponents = {
      buttonRenderer: WHBEditBtnCRendererComponent,
    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
          '<span class="dropdown-item text-center editClick"><i class="fa fa-edit"></i>Edit</span>' +
          '<span class="dropdown-item text-center viewClick"><i class="fa fa-eye"></i>View</span>' +
          '</div>';

        return eSpan3;
      }
    };

  }

  ngOnInit(): void {
    this.LoadWHBANKDetailsLi();



  }
  //data1=[];data={};
  EditBankStatus(row) {
    // this.data1=[];
    // this.data = row.rowData;
    // this.data1.push(this.data);
    // alert(this.data1[0].accounT_HOLDER_NAME);
    // alert(this.data1[0].banK_NAME)
    // this.Subf.WHEBBNAME.setValue(data.branch_NAME);
    // this.Subf.WHEBNAME.setValue(data.bank_NAME);uniquE_ID
    this.WHEBNAME = row.data.banK_NAME;
    this.BUniqueid = row.data.uniquE_ID;
    this.WHEBBNAME = row.data.banK_BRANCH;
    this.BActive = row.data.active_Status; this.WHERemarks = "";
    //alert(this.BActive);                                                       
    this.EditModal.show();
  }

  EClosemodal() {
    this.WHEBNAME = ""; this.BUniqueid = ""; this.WHEBBNAME = ""; this.BActive = ""; this.WHERemarks = "";
    this.EditModal.hide();
  }

  VClosemodal(){
    this.VModal.hide();
  }

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-edit") {
        this.EditBankStatus(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center viewClick" || params.event.target.classList.value == "fa fa-close") {
        this.ViewBankDetails(params);
      }
    }
  }

  BindData(params) {
    this.WHBankDetailsLi = [];
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.WHBankDetailsLi);
  }

  ViewBankDetails(row){
    this.VIFSC=row.data.ifsC_CODE;
    this.VBName=row.data.banK_NAME;
    this.VBBName=row.data.banK_BRANCH;
    this.VAHName=row.data.accounT_HOLDER_NAME;
    this.VAODATE=row.data.accounT_OPENED_DATE;
    this.VLTYPE=row.data.loaN_TYPE;
    this.VATYPE=row.data.accounT_TYPE;
    this.VSTATUS=row.data.iS_ACTIVE;
    this.VBANUM=row.data.banK_ACCOUNT_NUM;
    this.VModal.show();
  }

  EDITBDetails() {
    if(this.BActive==""||this.BActive==null||this.BActive==undefined){
      Swal.fire("info","Please select Active or Inactive","info");return;
    }
    if(this.WHERemarks==""||this.WHERemarks==null||this.WHERemarks==undefined){
      Swal.fire("info","Please Enter Remarks","info");return;
    }
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.BUniqueid;
    req.INPUT_02 = this.BActive;
    req.INPUT_03 = this.WHERemarks;
    req.USER_NAME = this.logUsercode;
    req.INPUT_04 = this.loguserrole;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "UPDFWHBANKMasterDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHEBNAME = ""; this.BUniqueid = ""; this.WHEBBNAME = ""; this.BActive = ""; this.WHERemarks = "";
        this.EditModal.hide();
        Swal.fire("success", d.StatusMessage, "success");
        this.LoadWHBANKDetailsLi();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  LoadWHBANKDetailsLi() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.logUsercode;
    this.service.postData(req, "GETFWHBANKMasterDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHBankDetailsLi = d.Details;
        this.gridApi.setRowData(this.WHBankDetailsLi);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }


  BankAddForm = this.fb.group({
    AccLength: [],
    WHCACTYPE:['',Validators.required],
    WHCCIFSC: ['', [Validators.required, Validators.pattern(this.IFSCPattern), Validators.maxLength(11)]],
    AccountHName: ['', [Validators.required, Validators.pattern(this.ALphaPattern), Validators.maxLength(100)]],
    WHCCBAnumber: ['', [Validators.required, Validators.pattern(this.NumberPattern),Validators.minLength(this.ACNOMINLEN), Validators.maxLength(this.ACNOMAXLEN)]],
    WHCCBCAnumber: ['', [Validators.required, Validators.pattern(this.NumberPattern),Validators.minLength(this.ACNOMINLEN), Validators.maxLength(this.ACNOMAXLEN)]],
    WHCLTNAME: ['', [Validators.required, Validators.pattern(this.ALphaPattern), Validators.maxLength(100)]],
    WHCLRemarks: ['', Validators.required],
    BankName: ['', Validators.required],
    WHCCBBname: ['', Validators.required],
    WHCLCRDDate:['',Validators.required]
  }, {
    validator: MustMatch('WHCCBAnumber', 'WHCCBCAnumber')
  });

  GetIFSCDetails() {
    if (this.bank.WHCCIFSC.value.length == 11) {
      this.showloader = true;
      var data = { 'INPUT_01': this.bank.WHCCIFSC.value };
      this.service.postData(data, "GetIFSCCodeDetails").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          let result = data.Details[0];
          this.bank.BankName.disable();
          this.bank.WHCCBBname.disable();
          this.bank.BankName.setValue(result.banK_NAME);
          this.bank.WHCCBBname.setValue(result.branch);
          this.bank.AccLength.setValue(result.aC_LEANTH);
           this.ACNOMAXLEN=this.bank.AccLength.value;
           this.ACNOMINLEN=this.bank.AccLength.value;
        }
        else {
           this.ACNOMAXLEN=50;this.ACNOMINLEN=12;
          this.bank.BankName.enable();
          this.bank.WHCCBBname.enable();
          Swal.fire('warning', data.StatusMessage, 'warning');
        }
      },
        error => console.log(error));
    }

  }

  AddWHLoan() {
    this.BankAddForm.reset();
    this.addModal.show();
  }

  Closemodal() {
    this.BankAddForm.reset();
    this.addModal.hide();
  }

  get bank() { return this.BankAddForm.controls; }

  SubmitAddDetails() {
    this.submitted = true;

    if (this.BankAddForm.invalid) {
      return false;
    }

    if (this.bank.BankName.value == "" || this.bank.BankName.value == null || this.bank.BankName.value == undefined) {
      Swal.fire("info", "Bank Name is Required", "info"); return;
    }
    if (this.bank.WHCCBBname.value == "" || this.bank.WHCCBBname.value == null || this.bank.WHCCBBname.value == undefined) {
      Swal.fire("info", "Branch Name is Required", "info"); return;
    }
    if (this.bank.AccLength.value != "" && this.bank.AccLength.value != null || this.bank.AccLength.value != undefined) {
      if(this.bank.WHCCBAnumber.value.length!=this.bank.AccLength.value){
        Swal.fire("info", "Account Number length for this"+this.bank.BankName.value+" is "+this.bank.AccLength.value+" Not Matching", "info"); return;
      }
    }
    if (this.bank.WHCCBAnumber.value !== this.bank.WHCCBCAnumber.value) {
      Swal.fire("info",  "Account Number and confirm Account number Must Match.", "info"); return;
    }
    

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.bank.BankName.value;
    req.INPUT_02 = this.bank.WHCCBBname.value;
    req.INPUT_03 = this.bank.WHCCBAnumber.value;
    req.INPUT_04 = this.bank.WHCCIFSC.value;
    req.INPUT_05 = this.bank.AccountHName.value;
    req.INPUT_06 = "1";
    req.INPUT_07 = this.bank.WHCLRemarks.value;
    req.INPUT_08 = this.loguserrole;
    req.INPUT_09 = this.bank.WHCLTNAME.value;
    req.INPUT_10 = this.logUsercode;
    req.INPUT_12=this.bank.WHCACTYPE.value;
    req.INPUT_13=this.datef.format(this.bank.WHCLCRDDate.value);
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';
    this.service.postData(req, "SaveFWHBANKMasterDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.BankAddForm.reset();
        this.addModal.hide();
        Swal.fire("success", d.StatusMessage, "success");
        this.LoadWHBANKDetailsLi();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
    }, error => console.log(error));
  }

}
