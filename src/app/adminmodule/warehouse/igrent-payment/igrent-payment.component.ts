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
  selector: 'app-igrent-payment',
  templateUrl: './igrent-payment.component.html',
  styleUrls: ['./igrent-payment.component.css']
})

 
export class IGRentPaymentComponent implements OnInit {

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

  SCT:any;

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
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME'  },
   
    { headerName: 'Godow Number', width: 100, field: 'godowN_NO' },
    { headerName: 'Capacity', width: 100, field: 'capacitY_IN_MTS' }, 
    { headerName: 'particulars', width: 300, field: 'particulars' }, 
    { headerName: 'Period From ', width: 100, field: 'perioD_FROM', },
    { headerName: 'Period To Be Paid From', width: 100, field: 'perioD_TO_BE_PAID_FROM' },
    { headerName: 'Period To Be Paid To', width: 100, field: 'perioD_TO_BE_PAID_TO' },
    { headerName: 'OAB/Monthly Storage Charges', width: 100, field: 'montH_STORAGE_CHARGES' },
    { headerName: 'I.TAX', width: 100, field: 'i_TAX' },

    { headerName: 'Chemical Cost', width: 100, field: 'chemicaL_COST' },
    { headerName: 'P&M Short Fall', width: 100, field: 'p_M_SHORTFALL' },
    { headerName: 'Storage Loss', width: 100, field: 's_LOSS' },
    { headerName: 'IFC', width: 100, field: 'ifc' },
    { headerName: 'Percentage', width: 100, field: 'percentage' },
    { headerName: 'Percentage Amount', width: 100, field: 'percentagE_AMOUNT' },

    { headerName: 'Others', width: 100, field: 'others' },
    { headerName: 'Bank Charges', width: 100, field: 'banK_CHARGES' },
    { headerName: 'Net Payment(Rs)', width: 100, field: 'neT_PAYMENT_RS' },




    
  ];


  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME'  },
   
    { headerName: 'Godow Number', width: 100, field: 'godowN_NO' },
    { headerName: 'Capacity', width: 100, field: 'capacitY_IN_MTS' }, 
    { headerName: 'particulars', width: 300, field: 'particulars' }, 
    { headerName: 'Period From ', width: 100, field: 'perioD_FROM', },
    { headerName: 'Period To Be Paid From', width: 100, field: 'perioD_TO_BE_PAID_FROM' },
    { headerName: 'Period To Be Paid To', width: 100, field: 'perioD_TO_BE_PAID_TO' },
    { headerName: '5% With Held AMounts', width: 100, field: 'withhelD_AMOUNTS' },
    { headerName: 'I.TAX', width: 100, field: 'i_TAX' },
 

    { headerName: 'Others Deduction', width: 100, field: 'others' }, 
    { headerName: 'Net Payment(Rs)', width: 100, field: 'neT_PAYMENT_RS' },




    
  ];


  
  columnDefs2 = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME'  },
   
    { headerName: 'Godow Number', width: 100, field: 'godowN_NO' },
    { headerName: 'Capacity', width: 100, field: 'capacitY_IN_MTS' }, 
    { headerName: 'particulars', width: 300, field: 'particulars' }, 
    { headerName: 'Period From ', width: 100, field: 'perioD_FROM', },
    { headerName: 'Period To Be Paid From', width: 100, field: 'perioD_TO_BE_PAID_FROM' },
    { headerName: 'Period To Be Paid To', width: 100, field: 'perioD_TO_BE_PAID_TO' },
    { headerName: 'OAB/Diff Storage Charges', width: 100, field: 'difF_STG_CHRS' },
    { headerName: 'I.TAX', width: 100, field: 'i_TAX' },

    { headerName: 'Chemical Cost', width: 100, field: 'chemicaL_COST' },
    { headerName: 'P&M Short Fall', width: 100, field: 'p_M_SHORTFALL' },
    

    { headerName: 'Others Deduction', width: 100, field: 'others' }, 
    { headerName: 'Net Payment(Rs)', width: 100, field: 'neT_PAYMENT_RS' },




    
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
     if (this.IsPerView == "1")
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye">View</i></span>';

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +  viewhtml +
          '</div>';

        return eSpan3;

      },
    };
  }

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
       
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        //this.EditOutSourcing(params);
      }
    }
    if (params.colDef.cellRenderer == "buttonRenderer") {
     // this.EditOutSourcing(params);
    }
  }

  @ViewChild('agGrid') public agGrid: AgGridAngular;
  @ViewChild('addModal') public addModal: ModalDirective; 
  NgbDateStruct:any;
  ngOnInit(): void {
  
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.IGGeneralDetails = this.formBuilder.group({
      GNO: [null, Validators.required],
      Capacity: [null, Validators.required],     
      PeriodFrom: [null, Validators.required],
      PeriodPaidFrom: [null, Validators.required],
      PeriodPaidTo: [null, Validators.required],
      MSCharges: [''],
      ITAXP: ['', Validators.required],
      ITAX: ['', Validators.required],
      ChemicalCost: [''],
      PMShortFall: [''],
      StorageLoss: [''],
      IFC: [''],
      PercentageAmount: [''],
      Others: ['', Validators.required],
      WarehouseName: [null, Validators.required],
      BankCharges: [''],
      NetPayment: ['', Validators.required],
      withheld: [''],
      diffStrChar: [''],
      StorageChargesType: ['', Validators.required],
      rno: ['', Validators.required],
      rdate: [null, Validators.required],
      ReservationID: [null, Validators.required],
      Percentage: ['', Validators.required],
    });   
    
    this.LoadWhDetails(); 

  }

  get ig() { return this.IGGeneralDetails.controls; }
   
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    params.api.setRowData(this.RentData);
    //this.gridApi.sizeColumnsToFit();

  }  
  DepName:any;DepID:any;
  LoadIGGodown() {
    this.DepName='';
    this.DepID='';
   this.oursources = [];
   this.ig.GNO.setValue('');
   const req = new InputRequest();
   req.TYPEID ="GODOWN_GET";
   req.DIRECTION_ID="40"; 
   req.INPUT_01=this.ig.WarehouseName.value;
   this.service.postData(req, "CashReceipt40").subscribe(data => {
     if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
       this.oursources = data.Details;
this.DepID=data.Details[0].registratioN_ID;
       this.DepName=data.Details[0].name;
     
     }
   },
     error => console.log(error));

 }

RentData:any[];
 
 LoadDetails() {

  this.RentData = [];
  
  const req = new InputRequest();
  req.TYPEID ="STORAGE_CHARGES_GET";
  req.DIRECTION_ID="40"; 
  req.INPUT_01=this.SCT;
  
  this.service.postData(req, "CashReceipt40").subscribe(data => {
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
      this.RentData = data.Details;
      
      this.gridApi.setRowData(this.RentData);
      

    }
  },
    error => console.log(error));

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
 
RIDChange()
{
  if(this.ig.ReservationID.value){
  this.ig.PeriodFrom.setValue(this.datef.parse2((this.ig.ReservationID.value.split('^')[1] ? this.ig.ReservationID.value.split('^')[1]: "").replace("T00:00:00", "")));
}}
reservationList:any[];
LoadReservationList() {
  this.showloader = true;
  const req = new InputRequest(); 
  req.TYPEID="STORAGE_BOOKING_DROPDOWN";
  req.DIRECTION_ID="40"; 
  req.INPUT_01 = this.ig.WarehouseName.value;
  req.INPUT_02 = this.DepID;
  this.service.postData(req, "CashReceipt40").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
     
        this.reservationList = data.Details;
    }
  },
    error => console.log(error));
}
 
  SubmitIGAgreement()
  {
   
    const req = new InputRequest();
 
    if(this.IGGeneralDetails.invalid)
    {
      Swal.fire('warning', 'All Fields Are Mandatory', 'warning');
      return false;
    }


    if(this.ig.StorageChargesType.value  == "Storage_Charges_Share" || this.ig.StorageChargesType.value  == "OAR_Storage_Charges_Share" )
    {
      if(!this.ig.MSCharges.value)
      {
        Swal.fire('warning', 'Enter Monthly Storage Charges', 'warning');
      return false;
      }
      else  if(!this.ig.StorageLoss.value)
      {
        Swal.fire('warning', 'Enter  Storage Loss', 'warning');
      return false;
      }
      else  if(!this.ig.IFC.value)
      {
        Swal.fire('warning', 'Enter  IFC ', 'warning');
      return false;
      }
      else  if(!this.ig.Percentage.value)
      {
        Swal.fire('warning', 'Enter  Percentage ', 'warning');
      return false;
      }
      else  if(!this.ig.PercentageAmount.value)
      {
        Swal.fire('warning', 'Enter  Percentage Amount ', 'warning');
      return false;
      }
      else  if(!this.ig.BankCharges.value)
      {
        Swal.fire('warning', 'Enter  Bank Charges ', 'warning');
      return false;
      }
      req.INPUT_06 =  this.ig.MSCharges.value;
      req.INPUT_10 =  this.ig.StorageLoss.value; 
    req.INPUT_11 =  this.ig.IFC.value;
    req.INPUT_12 =  this.ig.Percentage.value;
    req.INPUT_19 =  this.ig.PercentageAmount.value;
    req.INPUT_14 =  this.ig.BankCharges.value;

    }
    if(this.ig.StorageChargesType.value  == "Storage_Charges_Share" || this.ig.StorageChargesType.value  == "OAR_Storage_Charges_Share"  || this.ig.StorageChargesType.value  ==  "Differential_Storage_Charges" || this.ig.StorageChargesType.value =="OAR_Differential_Storage_Charges")
    {
      if(!this.ig.ChemicalCost.value)
      {
        Swal.fire('warning', 'Enter  Chemical Cost ', 'warning');
      return false;
      }
      else  if(!this.ig.PMShortFall.value)
      {
        Swal.fire('warning', 'Enter  Chemical Cost ', 'warning');
      return false;
      }

      req.INPUT_08 =  this.ig.ChemicalCost.value;
    req.INPUT_09 =  this.ig.PMShortFall.value;

    }

    if(this.ig.StorageChargesType.value  ==  "Differential_Storage_Charges" || this.ig.StorageChargesType.value =="OAR_Differential_Storage_Charges")
    {
      if(!this.ig.diffStrChar.value)
      {
        Swal.fire('warning', 'Enter  Difference Storage Charges ', 'warning');
      return false;
      }
      req.INPUT_17 =  this.ig.diffStrChar.value;
    }

    
    if(this.ig.StorageChargesType.value  ==  "withHeld_5")
    {
      if(!this.ig.withheld.value)
      {
        Swal.fire('warning', 'Enter 5% With Held Amount  ', 'warning');
      return false;
      }
      req.INPUT_16 =  this.ig.withheld.value;
    }
      
    this.showloader = true;
    req.TYPEID="102";
    req.DIRECTION_ID="40";
    req.INPUT_01 = this.ig.GNO.value;
    req.INPUT_02 = this.ig.Capacity.value;
    req.INPUT_03 = this.ig.WarehouseName.value;
    req.INPUT_04 =  this.datef.format(this.ig.PeriodFrom.value);
    req.INPUT_05 =   this.datef.format(this.ig.PeriodPaidFrom.value);   
    req.INPUT_07 =  this.ig.ITAX.value;
    req.INPUT_13 =  this.ig.Others.value; 
    req.INPUT_15 =  this.ig.NetPayment.value;
    req.INPUT_18 =  this.datef.format(this.ig.PeriodPaidTo.value); 
    req.INPUT_20 =  this.ig.ITAXP.value;
    req.INPUT_21 =  this.ig.StorageChargesType.value;

    req.INPUT_22 =   this.DepID;
    req.INPUT_23 =  this.ig.rno.value;
    req.INPUT_24 =  this.datef.format(this.ig.rdate.value);
    req.INPUT_25 =  this.ig.ReservationID.value.split('^')[0];

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "CashReceipt40").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) { 
          Swal.fire('success', "IG Rent Details Saved Successfully !!!", 'success');
          
this.addModal.hide();

           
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

  AddIGAgrement()
  {
    this.IGGeneralDetails.reset();
    this.addModal.show();

  }

  SCTChange()
  {
    this.LoadDetails();
  }
 
  monoar:any;
  ChangeST()
  {

   // this.IGGeneralDetails.reset();
    if(this.ig.StorageChargesType.value=="OAR_Storage_Charges_Share" || this.ig.StorageChargesType.value=="OAR_Differential_Storage_Charges")
    {
      this.monoar="OAR";
    }
    else{
      this.monoar="";
    }
  }

  NetValueCalculation()
  {
this.ig.NetPayment.setValue((Number(this.ig.MSCharges.value) + Number(this.ig.diffStrChar.value)) -
 (Number(this.ig.ITAX.value)  + Number(this.ig.ChemicalCost.value) +Number(this.ig.PMShortFall.value) + 
 Number(this.ig.StorageLoss.value) + Number(this.ig.IFC.value) +Number(this.ig.PercentageAmount.value) +
  Number(this.ig.Others.value) + Number(this.ig.BankCharges.value) +Number(this.ig.diffStrChar.value) + 
  Number(this.ig.withheld.value)  ));
  }
 
   

}

