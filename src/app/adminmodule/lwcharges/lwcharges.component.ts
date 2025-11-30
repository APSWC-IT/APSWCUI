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
import { HistorybuttonRendererComponent } from 'src/app/custome-directives/Historybutton-renderer.component';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import * as shajs from 'sha.js';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';


@Component({
  selector: 'app-lwcharges',
  templateUrl: './lwcharges.component.html',
  styleUrls: ['./lwcharges.component.css']
}) 


export class LWChargesComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");

  showloader: boolean = false;
  modeltitle: string = "Add";
  isAdmin: boolean = false;
  isEdit: boolean = false;
  frameworkComponents: any;
  public components;
  defaultColDef: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];

  gridColumnApi1: any = [];
  gridApi1: any = [];
  LWCDetails: FormGroup;
  isSubmit: boolean = false;
  states: any = [];
  districts: any = [];
  urlist: any = [];
  nmandals: any = [];
  nvillages: any = [];
  Pincodedata: any = [];
  public Emp_mob_isvalid: boolean = true;
  oursources: any = [];
  wh_history: any = [];
  Remarks:any;

  SectionID: any;
  code: any;
  Accesstoken: any;
  FilesDD: any;
  Docpath: any;
  Authstatus: any;
  UploadFilesDD: any;
  IssuedDocView: boolean = true;
  viewbtnname: any;
  uri: any;
  DigiDetails: any[];
  showDocpath: any;
  hrefdata: any;
  Details: any;
  name: any;
  dob: any;
  gender: any;
  radname:any;
  AmtSettle:boolean=false;
  AmtSettleForms:boolean=false;
  AmtSettleTrx:boolean=false;

  progress: number = 0;
  message: string = "";
  UploadDocType: string = "";
  UploadDocPath: string = "";

  PanPattern = "[A-Z]{5}[0-9]{4}[A-Z]{1}";
  GstPattern = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$";
  IFSCPattern = "^[A-Z]{4}0[A-Z0-9]{6}$";

  public rowseledted: object;
  vname: string = "";
  vstartdate: string = "";
  venddate: string = "";
  vpanno: string = "";
  vgstno: string = "";
  vstate: string = "";
  vdistrict: string = "";
  varea: string = "";
  vmandal: string = "";
  vvillage: string = "";
  vhno: string = "";
  vstreet: string = "";
  vlanmark: string = "";
  vpincode: string = "";
  vdocumentpath: string = "";
  vastatus: string = "";
  vofficals: any = [];
  textBox:boolean=false; 
  preview: string = "";
  seldocpath: any;
  seldoctype: string = "";
  seldoccat: string = "";
  DInvestor:FormGroup;
  IBGForm:FormGroup;
  SDForm:FormGroup
  LWCForm:FormGroup;
  LWCSDetails:FormGroup;
  LWCMasterForm:FormGroup;
  isdiv:boolean=false;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    // { headerName: 'Bill No', width: 200, field: 'bilL_NUMBER', hide: (sessionStorage.getItem("logUserSectionID") == "1") },
     { headerName: 'Bill No', width: 150, field: 'bilL_NUMBER', cellRenderer: 'actionrender'  },
     
     { headerName: 'RM Status', width: 150, field: 'rM_STATUS' },
     { headerName: 'GM Status', width: 150, field: 'gM_STATUS' },
     { headerName: 'Weigh Bridge Name', width: 150, field: 'lorrY_WB_NAME' },
     { headerName: 'Bill Date', width: 150, field: 'bilL_DATE' },
     { headerName: 'Bill Month', width: 150, field: 'bilL_MONTH' },

     { headerName: 'No Of Trucks Above 10MTs', width: 150, field: 'nO_OF_TRUCKS_ABOVE_10MTS' },
    { headerName: 'No Of Trucks Up To 10MTs', width: 150, field: 'nO_OF_TRUCKS_UPT0_10MTS' },
    { headerName: 'Rate Per Trucks UpTo 10MTs', width: 150, field: 'ratE_PER_TRUCKS', },
    { headerName: 'Rate Per Trucks Above 10MTs', width: 150, field: 'ratE_PER_TRUCKS_ABOVE_10MTS' },
    { headerName: 'TDS', width: 150, field: 'tdS_ONE_PERCENT' }, 

    { headerName: 'Total WB Charges', width: 150, field: 'totaL_WB_CHARGES' }, 
    { headerName: 'Total Payble WB Charges', width: 150, field: 'totaL_PAYBLE_WB_CHARGES' }, 
  ];


  columnDefsMaster = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    
     { headerName: 'LWC Name', width: 150, field: 'namE_OF_LORRY_WEIGHBRIDGE' },
     { headerName: 'PAN Number', width: 150, field: 'paN_NO' },
     { headerName: 'Account Number', width: 150, field: 'accounT_NUMBER' },
     { headerName: 'Account Holder Name', width: 150, field: 'accounT_HOLDER_NAME' },
     { headerName: 'Bank', width: 150, field: 'banK_NAME' },

     { headerName: 'Branch', width: 150, field: 'brancH_NAME' },
  ];


 





  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private uidservice: AadharValidateService,
    private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig,
    private digiservice: DigiServices,
    private sanitizer: DomSanitizer) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }

    if (this.logUserAdmin == "1")
      this.isAdmin = true;

    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      minWidth: 60,
      wrapText: true,
      autoHeight: true,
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
      buttonRenderer: HistorybuttonRendererComponent,
    }

    
   
     

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        let edithtml = "";
        let viewhtml = "";
    let aprrej="";
    let trxdet="";
    let download="";
    
    
    viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye">View</i></span>';
    download ='<span class="dropdown-item text-center downClick"><i class="fa fa-download">Download</i></span>';
         
        if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") 
        {
          if ((params.data.rM_STATUS == "PENDING" )) {
            aprrej = '<span class="dropdown-item text-center Aprrej"><i class="fa fa-check"></i> Approve/Reject</span>';
            // this.AmtSettle=false;
            // this.textBox=true;
          }
          else{
            aprrej="";
            // this.AmtSettle=false;
            // this.textBox=false;

          }
          
         
        }
        else if(sessionStorage.getItem("logUserworkLocationtype") == "Head Office"  && sessionStorage.getItem("logUserSectionID") == '1')
        {
          if ((params.data.gM_STATUS == "PENDING" )) {
            aprrej = '<span class="dropdown-item text-center Aprrej"><i class="fa fa-check"></i> Approve/Reject</span>';
         
          }
          else if((params.data.gM_STATUS != "PENDING"  && params.data.rM_STATUS != "PENDING" &&  (params.data.neT_AMT_SETTLED == '' || params.data.neT_AMT_SETTLED == null)))
          {
            edithtml = '<span class="dropdown-item text-center EditClick" ><i class="fa fa-pencil-square-o" > Amount Settlement</i></span>';
          }
          else if((params.data.gM_STATUS != "PENDING"  && params.data.rM_STATUS != "PENDING"  && (params.data.neT_AMT_SETTLED) && (params.data.paymenT_NUMBER == '' || params.data.paymenT_NUMBER == null) ))
          {
            trxdet= '<span class="dropdown-item text-center pytClick" ><i class="fa fa-money" >Payment Details</i></span>';

          }
          else{
            aprrej="";
            trxdet="";
            edithtml="";

            // this.AmtSettle=false;
            // this.textBox=false;
          }
        }
        else{
          aprrej="";
          trxdet="";
          edithtml="";
        }

        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + aprrej + viewhtml + trxdet + download
          '</div>';

        return eSpan3;

      },
    };
  }

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center Aprrej" || params.event.target.classList.value == "fa fa-check") {
        this.EditOutSourcing(params,'2');
      }
      if (params.event.target.classList.value == "dropdown-item text-center EditClick" || params.event.target.classList.value == "fa fa-pencil-square-o") {
        this.EditOutSourcing(params,'1');
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.EditOutSourcing(params,'3');
      }
      if (params.event.target.classList.value == "dropdown-item text-center pytClick" || params.event.target.classList.value == "fa fa-money") {
        this.EditOutSourcing(params,'4');
      }

      if (params.event.target.classList.value == "dropdown-item text-center downClick" || params.event.target.classList.value == "fa fa-download") {
        this.EditOutSourcing(params,'5');
      }
    }
    if (params.colDef.cellRenderer == "buttonRenderer") {
      this.EditOutSourcing(params,'3');
    }
  }

  @ViewChild('agGrid') public agGrid: AgGridAngular;
  @ViewChild('addModal') public addModal: ModalDirective; 
  @ViewChild('SModal') public SModal: ModalDirective; 
  @ViewChild('ViewModal') public ViewModal: ModalDirective; 
  @ViewChild('PLWMaster') public PLWMaster: ModalDirective; 


  
  
  
  NgbDateStruct:any;
  ngOnInit(): void {
  this.radname="1";
  this.Remarks="";
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.LWCDetails = this.formBuilder.group({
      bn: ['', Validators.required],
      bd: ['', Validators.required],
      month: [null, Validators.required],
      Year: [null, Validators.required],
      not10: ['', Validators.required],
      nota10: ['', Validators.required],
      rpt10: ['', Validators.required],
      rpta10: ['', Validators.required],
      twc: ['', Validators.required],
     
      tpwbc: ['', Validators.required],
      Remarks: ['', Validators.required],
      nlw: ['', Validators.required],
      GST: ['', Validators.required],
      ic: ['', Validators.required],
     PANNo: ['', [Validators.required, Validators.minLength(10), Validators.pattern(this.PanPattern)]],
      
    }); 

    this.LWCForm = this.formBuilder.group({
      month: [null],
      year: [null],
      Whname:[null], 
      WHtype:[null],
       
    });
    

    

    this.LWCMasterForm = this.formBuilder.group({
      nlw: ['', Validators.required],
      PANNo: ['', Validators.required],
      AccLength: [],
      AccountHName: ['', Validators.required],
      AccountNumber: ['', Validators.required],
      ConfirmAccountNumber: ['', Validators.required],
      IFSCCode: ['', Validators.required],
      BankName: ['', Validators.required],
      BranchName: ['', Validators.required],
       
    });
    

    this.LWCSDetails= this.formBuilder.group({
      LWBS: ['', Validators.required],
      tds: ['', Validators.required],
      tdsp: ['', Validators.required],
      GSTS: ['', Validators.required],
      NETAS: ['', Validators.required],
      AccLength: [],
      AccountHName: ['', Validators.required],
      AccountNumber: ['', Validators.required],
      ConfirmAccountNumber: ['', Validators.required],
      IFSCCode: [''],
      BankName: [''],
      BranchName: [''],
      Txtype: [null],
      TxNo: [''],
      TxDate: [null],
      Remarks: [''],
       
    });
    this.LoadDetails();
      this.LoadGalleryyear();
this.LoadMonths(); 
this.LoadLWCMasterDetails();
 
if((sessionStorage.getItem("logUserSectionID") == "1" || this.logUserAdmin == "1"  || this.logUserrole == '33'|| this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')) 
{
  this.isdiv = true; 
  this.LoadWhDetails('WHTYPE');
}
else {
  this.isdiv = false;      
}  

  }

  get lw() { return this.LWCDetails.controls; }
  get monthly() { return this.LWCForm.controls; }
  get lws() { return this.LWCSDetails.controls; }
  get lwmaster() { return this.LWCMasterForm.controls; }

  
  
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    params.api.setRowData(this.oursources);
    //this.gridApi.sizeColumnsToFit();

  } 

  
  BindDataM(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;

    params.api.setRowData(this.LWCMasterData);
    //this.gridApi.sizeColumnsToFit();

  } 
  NOTChange(val)
  {
    if(val=="TDS")
    {
      this.lw.tpwbc.setValue(((Number(this.lw.twc.value) + Number(this.lw.GST.value) + Number(this.lw.ic.value)) ))
    }else{
this.lw.twc.setValue((Number(this.lw.not10.value) * Number(this.lw.rpt10.value))  +(Number(this.lw.nota10.value) * Number(this.lw.rpta10.value)));
    }
  }
val:any;
  LWBData:any[];
  EditOutSourcing(params,val)
  {
    this.val=val;
    if(val == '4')
    {
      this.textBox=false;
      this.AmtSettleTrx=true;
      this.AmtSettleForms=false;
      this.AmtSettle=true;
      this.LoadLWCMasteridDetails(params.node.data.lwC_MASTER_ID);
        }

if(val == '2')
{
  if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") 
  {
   this.AmtSettle=true;
            this.textBox=true;
  }
  else{
    this.AmtSettle=true;
    this.textBox=true;
  }

}
if(val == '1')
{
      this.AmtSettle=true;
      this.AmtSettleForms=true;
      this.AmtSettleTrx=false;
       this.textBox=false;
}
this.LWCSDetails.reset();
this.rowseledted = params.node.data;
let arr = []; 

arr.push(params.node.data);

  this.LWBData=arr;
  this.SModal.show();
if(val == '5')
{ 
  this.SModal.hide();
  const req = new InputRequest(); 
  req.TYPEID="WB_BILL_PROFORMA";
  req.DIRECTION_ID="34";
  req.INPUT_01 =  ((sessionStorage.getItem("logUserSectionID") == '1' || this.logUserAdmin == "1"  || this.logUserrole == '33'|| this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value :this.workLocationCode);
  req.INPUT_02 = this.monthly.month.value;
  req.INPUT_03 = this.monthly.year.value;
  req.INPUT_04 =  this.LWBData[0].bilL_NUMBER;
  
  this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
    this.showloader = false;
    if (data.Status == "Success") {
      var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
      var l = document.createElement('a');
      l.href = window.URL.createObjectURL(b);
      l.download = "LWCBill_"+this.LWBData[0].bilL_NUMBER+".pdf";
      document.body.appendChild(l);
      l.click();
      document.body.removeChild(l);
    }
    else 
      Swal.fire('warning', data.Reason, 'warning');  
  },
    error => console.log(error)); 

}

if(val == '3')
{
  this.SModal.hide();
  this.ViewModal.show();return;
}
    debugger;
   
   // this.LWBData.push(this.rowseledted);
   //this.LWBData=params.data;





  
  }
  AddIGAgrement()
  {
    this.LWCDetails.reset();
     this.addModal.show();
  }
  yearlist:any[];
LoadGalleryyear()
{
  const req = new InputRequest(); 

  req.TYPEID = "GALLERY_YEAR";

  
  this.service.postDataHome(req, "GalleryPhotosGet").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.yearlist = data.Details;

   
    }
    else {
      Swal.fire('error', data.StatusMessage, 'error');
    }
  });
} 

SubmitLWS()
{
 
  if(this.val == "1")
  {
     
if(!this.lws.LWBS.value || !this.lws.GSTS.value || !this.lws.NETAS.value || !this.lws.tdsp.value || !this.lws.tds.value)
{
  Swal.fire('warning', 'All Fieds are  Mandatory', 'warning');return
}
    const req = new InputRequest();
    req.TYPEID="132";
    req.DIRECTION_ID="34";
    const rowsleted = this.rowseledted as any;
      req.INPUT_01=this.lws.LWBS.value;
      req.INPUT_02=this.lws.GSTS.value;
      req.INPUT_03=this.lws.NETAS.value;
      req.INPUT_05=this.lws.tdsp.value;
     req.INPUT_04=this.lws.tds.value;
      // req.INPUT_06=this.datef.format(this.lws.TxDate.value);
      req.INPUT_07=this.lws.Remarks.value;
      req.INPUT_08= rowsleted.warehousE_CODE;
      req.INPUT_09= rowsleted.trX_ID; 
  
      req.INPUT_13= sessionStorage.getItem("logUserworkLocationCode");
      this.showloader = true;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) { 
          Swal.fire('success', "Private Lorry Weigh Bridge  Amount Setteled Derails Saved Successfully !!!", 'success');
           this.SModal.hide();
           this.LoadDetails();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
  
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
  
    },
      error => console.log(error));
  }
  if(this.val == "4")
  {
    const req = new InputRequest();
    req.TYPEID="141";
    req.DIRECTION_ID="34";
    const rowsleted = this.rowseledted as any;
   
if(!this.lws.BranchName.value || !this.lws.BankName.value || !this.lws.Txtype.value || !this.lws.TxNo.value || !this.lws.TxDate.value || !this.lws.AccountHName.value || !this.lws.BankName.value || !this.lws.ConfirmAccountNumber.value  || !this.lws.IFSCCode.value )
{
  Swal.fire('warning', 'All Fieds are  Mandatory', 'warning');return
}

if( this.lws.AccountNumber.value != this.lws.ConfirmAccountNumber.value)
{
  Swal.fire('warning', 'Confirm Account Number Must Match With Account Number', 'warning');return
}

      req.INPUT_04=this.lws.Txtype.value;
      req.INPUT_05=this.lws.TxNo.value;
      req.INPUT_06=this.datef.format(this.lws.TxDate.value);
      req.INPUT_07=this.lws.Remarks.value;
      req.INPUT_08= rowsleted.warehousE_CODE;
      req.INPUT_09= rowsleted.trX_ID; 

      req.INPUT_10=this.lws.AccountHName.value;
      req.INPUT_11=this.lws.BankName.value;
      req.INPUT_12=this.lws.ConfirmAccountNumber.value;
      req.INPUT_13=this.lws.IFSCCode.value;

   
      this.showloader = true;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) { 
          Swal.fire('success', "Private Lorry Weigh Bridge  Amount Setteled Derails Saved Successfully !!!", 'success');
           this.SModal.hide();
           this.LoadDetails();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
  
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
  
    },
      error => console.log(error));
  }
 
}
 
  SubmitIGAgreement()
  {
  
    if (this.LWCDetails.invalid) {
      return false;
    }
    const req = new InputRequest();
    req.TYPEID="125";
    req.DIRECTION_ID="34";
   
      req.INPUT_01=this.lw.bn.value;
      req.INPUT_02=this.datef.format(this.lw.bd.value);
      req.INPUT_03=this.lw.Year.value;
      req.INPUT_04=this.lw.month.value;
      req.INPUT_05=this.lw.not10.value;
      req.INPUT_06=this.lw.nota10.value;
      req.INPUT_07=this.lw.rpt10.value;
      req.INPUT_08=this.lw.twc.value;
      //req.INPUT_09=this.lw.tds.value;
      req.INPUT_10=this.lw.tpwbc.value;
      req.INPUT_11=this.lw.Remarks.value;
      req.INPUT_12=this.lw.rpta10.value; 
      req.INPUT_14=this.lw.nlw.value.split(':')[2]; 
      req.INPUT_15=this.lw.GST.value; 
      req.INPUT_16=this.lw.ic.value; 
     

req.INPUT_17=this.lw.PANNo.value;
req.INPUT_18=this.lw.nlw.value.split(':')[0]; 
      req.INPUT_13=  this.workLocationCode  //((this.logUserAdmin == "1"  || this.logUserrole == '33'|| this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value :this.workLocationCode);
            this.showloader = true;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) { 
          Swal.fire('success', "Private Lorry Weigh Bridge  Details Saved Successfully !!!", 'success');
           this.addModal.hide();
           this.LoadDetails();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }



  mothlist:any[];
  LoadMonths() {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Months';
    req.INPUT_02 = "";  
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.mothlist = data.Details;  
      }  
    },
      error => console.log(error));  
  }    


  LoadDetails() {
    
    this.showloader = true;
    this.oursources = [];
    const req = new InputRequest(); 
    req.TYPEID="WB_BILL_PROFORMA";
    req.DIRECTION_ID="34";
    req.INPUT_01 =  ((sessionStorage.getItem("logUserSectionID") == '1' || this.logUserAdmin == "1"  || this.logUserrole == '33'|| this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value :this.workLocationCode);
    req.INPUT_02 = this.monthly.month.value;
    req.INPUT_03 = this.monthly.year.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        
        this.oursources = data.Details;
        this.gridApi.setRowData(this.oursources);
        
      }
     
    },
      error => console.log(error));   

      
  }
  WHTypelist:any[];
  whlist:any[];
  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.monthly.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "WHTYPE")
          this.WHTypelist = data.Details;
        else
          this.whlist = data.Details;
      }

    },
      error => console.log(error));


  }

   
  LoadWarehouses(val) {
    this.monthly.Whname.setValue(null); 
    this.monthly.month.setValue(null);
    this.monthly.year.setValue(null);
     
    this.LoadWhDetails(val);
  }
  TDSPercentageChange()
  {
    if( this.lws.LWBS.value && this.lws.GSTS.value && this.lws.tdsp.value)
    {
    this.lws.tds.setValue(Math.round((  this.lws.tdsp.value * ((Number(this.lws.LWBS.value)) ) ) / 100));
    this.lws.NETAS.setValue((((Number(this.lws.LWBS.value) + Number(this.lws.GSTS.value)) - this.lws.tds.value)).toFixed(2));
    }
    else{
      this.lws.tds.setValue('0');
      this.lws.NETAS.setValue('0');
    }


  }

  reqapp(val)
  {

  }
  RMFATAG:any;
  Approve()
  {

    debugger;
    const req = new InputRequest();
      req.TYPEID="140";
      req.DIRECTION_ID="34";

      this.RMFATAG="";
      if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") 
     {
       if(sessionStorage.getItem('logUserrole') !=  "33" && sessionStorage.getItem('logUserrole') !=  "2")
       {
         Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
       }
       if(this.LWBData[0].rM_STATUS != 'PENDING')
       {
         Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
       }
       this.RMFATAG="RM";
       
     }
     else if(sessionStorage.getItem("logUserworkLocationtype") == "Head Office" && sessionStorage.getItem("logUserSectionID") == '1')
     {
       if(this.LWBData[0].rM_STATUS == 'PENDING')
       {
         Swal.fire('warning', 'RM Approve/Reject Status is Pending', 'warning'); return;
       }
       if(this.LWBData[0].gM_STATUS != 'PENDING')
       {
         Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
       }
       this.RMFATAG="BL";
     }
     else{
       Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
     }
     
      if(this.Remarks)
      {
        Swal.fire('warning', 'Please enter Remarks', 'warning'); return;
      }
      this.showloader = true;
     
        req.INPUT_01=this.logUsercode;
        req.INPUT_02=this.radname;
        req.INPUT_03=this.Remarks;
        req.INPUT_04=this.LWBData[0].trX_ID;
        req.INPUT_05=this.RMFATAG
         
          
      
      this.service.postData(req, "ChemicalReports34").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
   this.SModal.hide();
            Swal.fire('success', "Submitted Successfully", 'success');
             this.LoadDetails();
          }
          else {
            Swal.fire('warning', result.statuS_TEXT, 'warning');
          }
  
        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');
      },
        error => console.log(error));

  }

   

  GetIFSCDetails() {
    if (this.lwmaster.IFSCCode.value.length == 11) {


      this.lwmaster.AccountNumber.setValue('');
      this.lwmaster.ConfirmAccountNumber.setValue('');
      this.lwmaster.AccountHName.setValue('');
      this.showloader = true;

      var data = { 'INPUT_01': this.lwmaster.IFSCCode.value };

      this.service.postData(data, "GetIFSCCodeDetails").subscribe(data => {
        this.showloader = false;

        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];


          this.lwmaster.AccLength.setValue(result.aC_LEANTH);
          this.lwmaster.BankName.setValue(result.banK_NAME);
          this.lwmaster.BranchName.setValue(result.branch);


        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');

      },
        error => console.log(error));
    }

  }
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  AddLWBMaster()
  {
if(sessionStorage.getItem("isWHManager") == "1")
{

  this.LWCMasterForm.reset();
  this.PLWMaster.show();
}
else{
  Swal.fire('warning', 'You Does not have permission for add the record', 'warning');return;
}

  }
  nlWchange()
  {
    debugger;
    if(this.lw.nlw.value)
    {
      this.lw.PANNo.setValue(this.lw.nlw.value.split(':')[1])
    }
  }
LWCMasterData:[];
  LoadLWCMasterDetails() {
    
    this.showloader = true;
    this.LWCMasterData = [];
    const req = new InputRequest(); 
    req.TYPEID="PRIVATE_LORRY_WB";
    req.DIRECTION_ID="47";
    req.INPUT_01 =  this.workLocationCode;
    
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        
        this.LWCMasterData = data.Details;
        this.gridApi1.setRowData(this.LWCMasterData);
        
      }
     
    },
      error => console.log(error));   

      
  }

 
  LoadLWCMasteridDetails(val) {
    
    this.showloader = true;
    this.LWCMasterData = [];
    const req = new InputRequest(); 
    req.TYPEID="PRIVATE_LORRY_WB";
    req.DIRECTION_ID="47";
    req.INPUT_01 =  this.monthly.Whname.value;
    req.INPUT_02=val;
    
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        console.log(data.Details);
       // this.LWCMasterData = data.Details;
        
        this.lws.IFSCCode.setValue(data.Details[0].ifsC_CODE);
        this.lws.AccountHName.setValue(data.Details[0].accounT_HOLDER_NAME);
        this.lws.AccountNumber.setValue(data.Details[0].accounT_NUMBER);
        this.lws.ConfirmAccountNumber.setValue(data.Details[0].accounT_NUMBER);
        this.lws.BankName.setValue(data.Details[0].banK_NAME);
        this.lws.BranchName.setValue(data.Details[0].brancH_NAME);

      }
     
    },
      error => console.log(error));   

      
  }


  LWBMasterInsert()
  {

    debugger;
    this.showloader=true;
    
  
    if (this.LWCMasterForm.invalid) {
      return false;
    }

    const req = new InputRequest();
    
if( this.lwmaster.AccountNumber.value != this.lwmaster.ConfirmAccountNumber.value)
{
  Swal.fire('warning', 'Confirm Account Number Must Match With Account Number', 'warning');return
}
      req.TYPEID="109";
      req.DIRECTION_ID="47";

     req.INPUT_01 = this.workLocationCode;
        req.INPUT_02=this.lwmaster.nlw.value;
        req.INPUT_08=this.lwmaster.PANNo.value;
        req.INPUT_09=this.lwmaster.IFSCCode.value;
        req.INPUT_03=this.lwmaster.AccountHName.value;
        req.INPUT_04=this.lwmaster.AccountNumber.value;
        req.INPUT_05=this.lwmaster.ConfirmAccountNumber.value;
        req.INPUT_06=this.lwmaster.BankName.value;
        req.INPUT_07=this.lwmaster.BranchName.value;
      
      this.service.postData(req, "LWC47").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
   
            Swal.fire('success', "Submitted Successfully", 'success');
            this.LWCMasterForm.reset();
             this.LoadLWCMasterDetails();
          }
          else {
            Swal.fire('warning', result.statuS_TEXT, 'warning');
          }
  
        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');
      },
        error => console.log(error));

  }
 
}
