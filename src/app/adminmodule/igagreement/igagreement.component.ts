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


@Component({
  selector: 'app-igagreement',
  templateUrl: './igagreement.component.html',
  styleUrls: ['./igagreement.component.css']
})


 



export class IGAgreementComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  showloader: boolean = false;
  modeltitle: string = "Add";
  isAdmin: boolean = false;
  isEdit: boolean = false;
  frameworkComponents: any;
  public components;
  defaultColDef: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];
  IGGeneralDetails: FormGroup;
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

  preview_Bank: any;
  doc_change: boolean = false;
  public progressC: number;
  public messageC: string;
  BankPath:any;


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


  progress: number = 0;
  message: string = "";
  UploadDocType: string = "";
  UploadDocPath: string = "";

  PanPattern = "[A-Z]{5}[0-9]{4}[A-Z]{1}";
  GstPattern = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$";
  IFSCPattern = "^[A-Z]{4}0[A-Z0-9]{6}$";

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


  WHTypelist: any[];
  whlist: any[];
  preview_Bnk: any;

  preview: string = "";
  seldocpath: any;
  seldoctype: string = "";
  seldoccat: string = "";
  DInvestor:FormGroup;
  IBGForm:FormGroup;
  SDForm:FormGroup
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME'  },
   
    { headerName: 'Investor Name', width: 300, field: 'inV_NAME' },
    { headerName: 'Investor Address', width: 100, field: 'inV_ADDRESS' }, 
    { headerName: 'Godown', width: 150, field: 'godowN_ID', },
    { headerName: 'Agreement  Start Date', width: 150, field: 'agreemenT_DATE' },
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

    let edithtml = "";
    let viewhtml = "";
    if (this.IsPerUpdate == "1")
      edithtml = '<span class="dropdown-item text-center EditClick" ><i class="fa fa-pencil-square-o" >Edit</i></span>';
    if (this.IsPerView == "1")
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye">View</i></span>';

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + viewhtml +
          '</div>';

        return eSpan3;

      },
    };
  }

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center EditClick" || params.event.target.classList.value == "fa fa-pencil-square-o") {
        this.EditOutSourcing(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.EditOutSourcing(params);
      }
    }
    if (params.colDef.cellRenderer == "buttonRenderer") {
      this.EditOutSourcing(params);
    }
  }

  @ViewChild('agGrid') public agGrid: AgGridAngular;
  @ViewChild('addModal') public addModal: ModalDirective; 
  NgbDateStruct:any;
  ngOnInit(): void {
  
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.IGGeneralDetails = this.formBuilder.group({
      Region_Type: [null, Validators.required],
      District: [null, Validators.required],     
      WarehouseName: ['', Validators.required],
      Depositor: [null, Validators.required],
      rsc: ['', Validators.required],
     rssc: ['', Validators.required],
     authr: [''],
     Gno: ['', Validators.required],
     Capacity: ['', Validators.required],
     DOA: ['', Validators.required],
     DOO: ['', Validators.required],
     AgrDOc:[''],
    }); 

    this.DInvestor = this.formBuilder.group({
      IName: [''],
      IAddress: [null, Validators.required],
      CMobile:  ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
     
     AccLength: [],
      AccountHName: ['', Validators.required],
      AccountNumber: ['', Validators.required],
      ConfirmAccountNumber: ['', Validators.required],
      IFSCCode: ['', [Validators.required, Validators.minLength(11), Validators.pattern(this.IFSCPattern)]],
      BankName: ['', Validators.required],
      BranchName: ['', Validators.required],
      PANNo: ['', [Validators.required, Validators.minLength(10), Validators.pattern(this.PanPattern)]],
    }); 


    this.IBGForm = this.formBuilder.group({
      SumI: ['', Validators.required],
      PAP: ['', Validators.required], 
      
      PN: ['', Validators.required],
      PUpto: ['', Validators.required],
      BGA: ['', Validators.required], 
      BGNo: ['', Validators.required], 
      
      BGVU: ['', Validators.required], 
    });
    
    
    this.SDForm = this.formBuilder.group({
      SDA: ['', Validators.required],
      Txtype: ['', Validators.required], 
      
      TxNo: ['', Validators.required],
      TxDate: ['', Validators.required],
      SDUpto: [''], 
      // BGVU: ['', Validators.required], 
    });

    this.LoadDepositor();
    this.Load_WH_Regional_offices();
    this.LoadWhDetails();
    this.LoadIGGodown();

  }

  get ig() { return this.IGGeneralDetails.controls; }
  get bank() { return this.DInvestor.controls; }
  get ibg() { return this.IBGForm.controls; }
  get sd() { return this.SDForm.controls; }

  
   

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    params.api.setRowData(this.oursources);
    //this.gridApi.sizeColumnsToFit();

  } 
  EditOutSourcing(params)
  {

  }
  AddIGAgrement()
  {
this.addModal.show();
  }

  LoadWhDetails() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "Warehouses";
    req.INPUT_08 = "4";//this.ig.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
       
          this.whlist = data.Details;
      }
    },
      error => console.log(error));
  }


  WH_R_Offices:any[];
  Load_WH_Regional_offices() {

    this.service.getData("GetWH_Regionalofficers").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_R_Offices = data.Details;

      } else
        Swal.fire('warning', data.StatusMessage, 'warning'); 
    },
      error => console.log(error)); 
  }
  DistList:any[];
  LoadDistricts() {

    this.DistList = [];
    
    const req = new InputRequest();
    req.INPUT_01 = this.ig.Region_Type.value;
    this.service.postData(req, "GetRegionDistricts").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DistList = data.Details;
      }
    },
      error => console.log(error));

  }

  Depositorlist:any[];
   LoadDepositor() {

    this.Depositorlist = [];
    
    const req = new InputRequest();
    req.TYPEID ="GET_PSUS";
    req.DIRECTION_ID="34"; 
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Depositorlist = data.Details;
      }
    },
      error => console.log(error));

  }

    
  LoadIGGodown() {

   this.oursources = [];
   
   const req = new InputRequest();
   req.TYPEID ="IG_AGREEMENT_GET";
   req.DIRECTION_ID="34"; 
   this.service.postData(req, "ChemicalReports34").subscribe(data => {
     if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
       this.oursources = data.Details;
 
       this.gridApi.setRowData(this.oursources);

     }
   },
     error => console.log(error));

 }


  
  GetIFSCDetails() {
    if (this.bank.IFSCCode.value.length == 11) {
      this.bank.AccountNumber.setValue('');
      this.bank.ConfirmAccountNumber.setValue('');
      this.bank.AccountHName.setValue('');
      this.showloader = true;
      var data = { 'INPUT_01': this.bank.IFSCCode.value };
      this.service.postData(data, "GetIFSCCodeDetails").subscribe(data => {
        this.showloader = false;

        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];

          this.bank.BankName.setValue(result.banK_NAME);
          this.bank.BranchName.setValue(result.branch);
          this.bank.AccLength.setValue(result.aC_LEANTH);

        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');

      },
        error => console.log(error));
    }

  }
 

 
  SubmitIGAgreement()
  {
   
    const req = new InputRequest();
 
    if(this.IGGeneralDetails.invalid)
    {
      return false;
    }
    if(this.DInvestor.invalid)
    {
      return false;
    }
    if(this.IBGForm.invalid)
    {
      return false;
    }
    if(this.SDForm.invalid)
    {
      return false;
    }
    if(!this.BankPath)
    {
      Swal.fire('warning', 'Please Upload The Doument', 'warning');return;
    }
    this.showloader = true;
    req.TYPEID="123";
    req.DIRECTION_ID="34";
    req.INPUT_01 = this.ig.Region_Type.value;
    req.INPUT_02 = this.ig.District.value;
    req.INPUT_03 = this.ig.WarehouseName.value;
    req.INPUT_04 =  this.ig.Depositor.value;
    req.INPUT_05 =  this.ig.rsc.value;
    req.INPUT_06 =  this.ig.rssc.value;
    req.INPUT_07 = this.bank.IName.value;
    req.INPUT_08 = this.bank.IAddress.value;
    req.INPUT_09 = this.bank.CMobile.value; 
    req.INPUT_10 =  this.bank.AccountNumber.value; 
    req.INPUT_11 =  this.bank.IFSCCode.value;
   
    req.INPUT_12 =  this.bank.PANNo.value;
    req.INPUT_13 =   this.ig.authr.value;//this.datef.format( this.ig.District.value);
    req.INPUT_14 =  this.ig.Gno.value;//this.datef.format( this.ig.District.value);
    req.INPUT_15 = this.ig.Capacity.value;
    req.INPUT_16 =  this.datef.format(this.ig.DOA.value);
    req.INPUT_17 =  this.datef.format(this.ig.DOO.value);   


    req.INPUT_18 =  this.ibg.SumI.value;
    req.INPUT_19 =  this.ibg.PAP.value;
    req.INPUT_20 =  this.ibg.PN.value;
    req.INPUT_21 =  this.datef.format(this.ibg.PUpto.value);
    req.INPUT_22 =  this.ibg.BGA.value;
    
    req.INPUT_23 = this.datef.format( this.ibg.BGVU.value);

    req.INPUT_24 =  this.sd.SDA.value;
    req.INPUT_25 =  this.sd.Txtype.value;
    req.INPUT_26 =  this.sd.TxNo.value;
    req.INPUT_27 =  this.sd.Txtype.value;
    req.INPUT_28 =  this.sd.TxNo.value;
    req.INPUT_29 =  this.datef.format(this.sd.TxDate.value);
    req.INPUT_30 =  this.datef.format(this.sd.SDUpto.value);
    req.INPUT_31 =  this.BankPath;
    req.INPUT_32 =  this.ibg.BGNo.value;
     

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) { 
          Swal.fire('success', "IG Agreement Details Saved Successfully !!!", 'success');
          
this.addModal.hide();
this.LoadIGGodown();
           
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

  
  uploadFile(event) {
   // this.dname=docName;
    this.seldocpath = "";
    this.seldoctype = "";
   // this.seldoctype2 = "";
    this.Authstatus = 0;
    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;

      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF') {
        Swal.fire('info', 'Please upload pdf files only', 'info');
        return false;
      }

      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype = 'IMAGE';
      else
        this.seldoctype = 'PDF';

      if (filesize > 10615705) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        return false;
      }
      this.seldoccat = filetype;

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);          
            this.preview_Bank = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath = reader.result as string;
          //this.preview_pohoto = this.seldocpath;
        }

      }

      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "WarehouseDetails");

      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {            
            this.seldoctype = '';
            this.doc_change = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
        else{
          if (event.type === HttpEventType.UploadProgress)
          { 
              this.progressC = Math.round(100 * event.loaded / event.total);
                       
          }            
          else if (event.type === HttpEventType.Response) {
            this.doc_change = true;        
              this.messageC = 'Upload success.';
              this.uploadFinished(event.body);              
                                 
          }
        }
        });
    }
  };

  public uploadFinished = (event) => {   
     
      this.BankPath=event.fullPath;
      
  }

}
