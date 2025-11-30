import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { AgGridAngular } from 'ag-grid-angular';
import { DSButtonRendererComponent } from 'src/app/custome-directives/DSbutton-renderer.component';
import { TmplAstRecursiveVisitor } from '@angular/compiler';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-whcloan-details',
  templateUrl: './whcloan-details.component.html',
  styleUrls: ['./whcloan-details.component.css']
})
export class WHCLoanDetailsComponent implements OnInit {

  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  //ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  //loguserid: string = sessionStorage.getItem("logUserworkLocationCode");

  loguseradmin: string = sessionStorage.getItem("logUserAdmin");

  //logUserrole: string = sessionStorage.getItem("logUserrole");
  Worklocname: string = sessionStorage.getItem("logUserworkLocationName");
  workLocationType: string = sessionStorage.getItem("logUserworkLocationtype");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  // logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode: any = sessionStorage.getItem("logUserworkLocationCode");
  SecCode: string = sessionStorage.getItem("logUserSectionID");
  Secname: string = sessionStorage.getItem("logUserSectionName");
  Username: string;

  columnDefs = [
    { headerName: 'S.No', width: 80, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
    { headerName: 'Request Id', width: 200, field: 'requesT_ID', cellRenderer: 'actionrender' },
    { headerName: 'New WareHouse Name', width: 200, field: 'warehousE_CODE' },
    { headerName: 'Location', width: 200, field: 'constructioN_LOCATION_NAME' },
    // { headerName: 'Construction Area', width: 150, field: 'wH_CONS_AREA' },
    { headerName: 'WareHouse Capacity', width: 200, field: 'wH_CONS_CAPACITY' },
    { headerName: 'Estimation Amount', width: 200, field: 'estimatioN_AMOUNT' },
    { headerName: 'From Department', width: 150, field: 'froM_DEPARTMENT' },
    { headerName: 'Requested Date', width: 150, field: 'inserteD_ON' },
    { headerName: 'Status', width: 200, field: 'statuS_TEXT' }
    // { headerName: 'Request By', width: 200, field: 'inserteD_BY' },
    // { headerName: 'Request Date', width: 200, field: 'inserteD_ON' },
    // { headerName: 'Remarks', width: 200, field: 'remarks' }
    // { headerName: 'Remarks', width: 200, field: 'remarks' },
    // { headerName: 'Status', width: 200, field: 'forM_STATUS' },
    // { headerName: 'Sanctioned Amount', width: 200, field: 'approveD_AMOUNT' },

    // { headerName: 'Rejected Remarks',  width: 300, field: 'rejecteD_REMARKS'  },
    // { headerName: 'Recent Action at Designation', width: 300, field: 'officeR_DESIGNATION'  },
    // { headerName: 'Recent Action at Name', width: 300, field: 'officeR_NAME'  },
    // {
    //   headerName: 'Action',unSortIcon: false,field: 'ediT_STATUS', cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     CancelClick: this.Cancel.bind(this),
  ];

  columnDefs2 = [
    { headerName: 'S.No', width: 80, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Request Id', width: 200, field: 'requesT_ID' },
    { headerName: 'Request By', width: 200, field: 'emP_NAME' },
    { headerName: 'Request Date', width: 200, field: 'requesteD_DATE' },
    { headerName: 'Status', width: 250, field: 'requesT_STATUS' },
    { headerName: 'Date', width: 200, field: 'date' }
    // { headerName: 'Remarks', width: 150, field: 'remarks' }
    // { headerName: 'Remarks', width: 200, field: 'remarks' },
    // { headerName: 'Status', width: 200, field: 'forM_STATUS' },
    // { headerName: 'Sanctioned Amount', width: 200, field: 'approveD_AMOUNT' },

    // { headerName: 'Rejected Remarks',  width: 300, field: 'rejecteD_REMARKS'  },
    // { headerName: 'Recent Action at Designation', width: 300, field: 'officeR_DESIGNATION'  },
    // { headerName: 'Recent Action at Name', width: 300, field: 'officeR_NAME'  },
    // {
    //   headerName: 'Action',unSortIcon: false,field: 'ediT_STATUS', cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     CancelClick: this.Cancel.bind(this),
  ];

  AppcolumnDefs = [
    { headerName: 'S.No', width: 90, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Request Id', width: 200, field: 'requesT_ID', cellRenderer: 'actionrender' },
    { headerName: 'New WareHouse Name', width: 200, field: 'warehousE_CODE' },
    { headerName: 'Location', width: 200, field: 'constructioN_LOCATION_NAME' },
    // { headerName: 'Construction Area', width: 150, field: 'wH_CONS_AREA' },
    { headerName: 'WareHouse Capacity', width: 200, field: 'wH_CONS_CAPACITY' },
    { headerName: 'Estimation Amount', width: 200, field: 'estimatioN_AMOUNT' },
    { headerName: 'From Department', width: 150, field: 'froM_DEPARTMENT' },
    { headerName: 'Requested Date', width: 150, field: 'inserteD_ON' },
    { headerName: 'Status', width: 200, field: 'statuS_TEXT' }
    // {
    //   headerName: 'Action',unSortIcon: false, field: 'status', width: 200, cellRenderer: 'buttonRenderer',
    //   cellRendererParams:
    //   {
    //     nextClick: this.EditBankStatus.bind(this),
    //     historyClick: this.History.bind(this),
    //     previewClick: this.previewfun.bind(this),

    //   },
    // }
  ];

  ApDcolumnDefs = [
    { headerName: 'S.No', width: 90, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Request Id', width: 200, field: 'requesT_ID', cellRenderer: 'actionrender' },
    { headerName: 'New WareHouse Name', width: 200, field: 'warehousE_CODE' },
    { headerName: 'Location', width: 200, field: 'constructioN_LOCATION_NAME' },
    // { headerName: 'Construction Area', width: 150, field: 'wH_CONS_AREA' },
    { headerName: 'WareHouse Capacity', width: 200, field: 'wH_CONS_CAPACITY' },
    { headerName: 'Estimation Amount', width: 200, field: 'estimatioN_AMOUNT' },
    { headerName: 'From Department', width: 150, field: 'froM_DEPARTMENT' },
    { headerName: 'Requested Date', width: 150, field: 'inserteD_ON' },
    { headerName: 'Status', width: 200, field: 'statuS_TEXT' }
    // {
    //   headerName: 'Action',unSortIcon: false, field: 'status', width: 200, cellRenderer: 'buttonRenderer',
    //   cellRendererParams:
    //   {
    //     nextClick: this.EditBankStatus.bind(this),
    //     historyClick: this.History.bind(this),
    //     previewClick: this.previewfun.bind(this),

    //   },
    // }
  ];

  //Fd Section
  FDcolumnDefs = [
    { headerName: 'S.No', width: 90, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
    { headerName: 'Reference Id', width: 200, field: 'fD_REFERENCE_ID', cellRenderer: 'actionrender' },
    { headerName: 'FDR Number', width: 200, field: 'fdR_NUMBER' },
    { headerName: 'From Account', width: 250, field: 'froM_ACCOUNT' },
    { headerName: 'To Account', width: 250, field: 'tO_ACCCOUNT' },
    { headerName: 'Amount (Fixed Deposit)', width: 250, field: 'amount' },
    { headerName: 'Maturity Period', width: 200, field: 'maturitY_PERIOD' }

    // {
    //   headerName: 'Action',unSortIcon: false, cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     historyClick: this.EMIStatus.bind(this),
    //     RepayClick: this.REPAYSTATUS.bind(this)
    //   }, minWidth: 150,
    // }
  ];

  LcolumnDefs = [
    { headerName: 'S.No', width: 90, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
    { headerName: 'WareHouse Id', width: 250, field: 'wH_REQUEST_ID', cellRenderer: 'actionrender' },
    { headerName: 'WareHouse Name', width: 250, field: 'warehousE_NAME' },
    { headerName: 'Location Name', width: 250, field: 'constructioN_LOCATION_NAME' },
    { headerName: 'Scheme type', width: 200, field: 'loaN_TYPE' },
    { headerName: 'Sanction Date', width: 200, field: 'loaN_SANCTION_DATE' },
    { headerName: 'Sanction Amount', width: 200, field: 'loaN_SANCTION_AMOUNT' },
    { headerName: 'Approved bank', width: 250, field: 'loaN_APPROVED_BANK' },
    { headerName: 'Interest rate', width: 250, field: 'intresT_RATE' },
    // {
    //   headerName: 'Action',unSortIcon: false, cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     historyClick: this.EMIStatus.bind(this),
    //     RepayClick: this.REPAYSTATUS.bind(this)
    //   }, minWidth: 150,
    // }
  ];

  LcolumnDefs2 = [
    { headerName: 'S.No', width: 100, cellRenderer: 'rowIdRenderer2', floatingFilter: false, },
    { headerName: 'Due Date', width: 200, field: 'paymenT_DATE' },
    { headerName: 'Opening Amount', width: 200, field: 'opening' },
    { headerName: 'Installment Amount', width: 200, field: 'monthly_payment' },
    { headerName: 'Closing Amount', width: 200, field: 'closing' }
    // { headerName: 'Opening Balance', width: 150, field: 'opening_BAL' },
    // { headerName: 'Closing Balance', width: 150, field: 'closinG_BAL' },

  ];
 
  LWcolumnDefs2 = [
    { headerName: 'S.No', width: 100, cellRenderer: 'rowIdRenderer2', floatingFilter: false, },
    
    { headerName: 'Intrest Rate', width: 200, field: 'intresT_RATE' },
    { headerName: 'Intrest', width: 200, field: 'intrest' },
    { headerName: 'Loan Amount', width: 200, field: 'loan' },
    { headerName: 'Period Start date', width: 200, field: 'creitstart' },
     { headerName: 'Period End date', width: 150, field: 'quarteR_END' },
     { headerName: 'Quarter', width: 150, field: 'quater' }

  ];

  LEcolumnDefs1 = [
    { headerName: 'S.No', width: 100, cellRenderer: 'rowIdRenderer1', floatingFilter: false, },
    { headerName: 'Due Date', width: 200, field: 'quater_payment_date' },
    { headerName: 'Opening Balance', width: 150, field: 'opening_BAL' },
    { headerName: 'Installment Amount', width: 200, field: 'priN_INSTALLMENT_AMOUNT' },
    { headerName: 'Closing Balance', width: 150, field: 'closinG_BAL' },
    { headerName: 'Status', width: 200, field: 'paymenT_STATUS' }
    // { headerName: 'Opening Balance', width: 150, field: 'opening_BAL' },
    // { headerName: 'Closing Balance', width: 150, field: 'closinG_BAL' },

  ];

  // LWcolumnDefs2 = [
  //   { headerName: 'S.No', width: 100, cellRenderer: 'rowIdRenderer2', floatingFilter: false, },
  //   { headerName: 'Due Date', width: 200, field: 'prin_end_date' },
  //   { headerName: 'Opening Balance', width: 150, field: 'opening' },
  //   { headerName: 'Installment Amount', width: 200, field: 'emi_amount' },
  //   { headerName: 'Closing Balance', width: 150, field: 'closing' }
  //   //{ headerName: 'Status', width: 200, field: 'paymenT_STATUS' }
  //   // { headerName: 'Opening Balance', width: 150, field: 'opening_BAL' },
  //   // { headerName: 'Closing Balance', width: 150, field: 'closinG_BAL' },

  // ];

  showloader: boolean = false;
  Regionli: any = [];
  Distli: any = [];
  RUli: any = [];
  Mandalli: any = [];
  Villageli: any = [];
  gridApi: any;
  gridColumnApi: any;
  defaultColDef: any = [];
  frameworkComponents: any;
  public components;
  WHCDetailsLi: any = [];
  public progress: number;
  public message: string;
  public message1: string;
  doc_change: boolean = false;
  doc_change1: boolean = false;
  response: { dbPath: '' };
  submitted: boolean = false;

  gridApi1: any;
  gridColumnApi1: any;
  HSDetailsLi: any = [];

  IFSCPattern = "^[A-Z]{4}[A-Z0-9]{7}$";
  ALphaPattern = "^[a-zA-Z_ ]*$";
  NumberPattern = "^[0-9]*$";
  AlphaNumPattern = "^[a-zA-Z0-9]*$";


  Pincodedata: any;

  PDIST: any;
  PMAND: any;
  PURFLAG: any;

  LocTli: any = [];
  FORWdli: any = [];
  Designli: any = [];
  Offersli: any = [];

  SLocTli: any = [];
  SFORWdli: any = [];
  SDesignli: any = [];
  SOffersli: any = [];
  SREQID: any; CAREQID: any; Sesubmit: boolean = false; cansubmit: boolean = false; Reqshow: boolean = true;

  //request Preview properties
  PRegionId: any = "";
  PRegion: any = "";
  PPincode: any = "";
  PDISTID: any = "";
  PDISTNAME: any = "";
  PRUID: any = "";
  PRUNAME: any = "";
  PMANID: any = "";
  PMANNAME: any = "";
  PVILLID: any = "";
  PVIllName: any = "";
  PWHNAME: any = "";
  PLOCNAME: any = "";
  PWHAREA: any = "";
  PWHCAPACITY: any = "";
  PEAMT: any = "";
  PWHLAT: any = "";
  PWHLON: any = "";
  PLOCTYPE: any = "";
  PLOCID: any = "";
  PSOCID: any = "";
  PSOCNAME: any = "";
  PDISGID: any = "";
  PDISGNAME: any = "";
  POFFID: any = "";
  POFFNAME: any = "";
  PDOC: any = "";
  PRemarks: any = "";


  // Approvals properties section
  ApRePshow: boolean = true; Rejhide: boolean = false; ApReDshow: boolean = false; APRSubmit: boolean = false; PushSubmit: boolean = false;
  AppgridApi: any;
  AppgridColumnApi: any;
  AppdefaultColDef: any = []; APRLocTli: any = []; AppREQID: any; APRForli: any = []; APRDesigli: any = []; APREMPli: any = [];
  public Appcomponents; appsection: any; appdesign: any; appofficer: any;
 
  AppDetailsLi: any = []; historylist: any = [];

  // Approvals properties done section
  ApDgridApi: any;
  ApDgridColumnApi: any;
  ApDdefaultColDef: any = [];
  public ApDcomponents; ApDDetailsLi: any = [];


  //Fd Section
  FDshow: boolean = false; Addshow: boolean = true; fdsubmitted: boolean = false; usubmitted: boolean = false;
  FDgridApi: any;
  FDgridColumnApi: any;
  FDdefaultColDef: any = [];
  public FDcomponents; FDDetailsLi: any = []; NgbDateStruct: any; FDREQID: any; FDLOCID: any; frombankli: any = []; tobankli: any = []; MAMTSH: boolean = false;
  Debit_Date: string;
  From_Account: string;
  TO_Account: string;
  FDAmount: string;
  M_Period: string;
  M_Amount: string;

  //Loans Section
  Lshow: boolean = false; Newadd: boolean = false; Lsubmitted: boolean = false; Mortch: boolean = false; Rsubmitted: boolean = false;
  LgridApi: any; Lpayshow: boolean = false; Lpayval: any;
  LgridColumnApi: any;
  LdefaultColDef: any = []; LEdefaultColDef: any = []; Loanli: any = []; LWREQID: any; LWLOCID: any; Bankli: any = []; RBankli: any = []; LoanpreEmili: any = [];
  public Lcomponents; public Lcomponents2; public LEcomponents1;
  LPEgridApi: any;
  LPEgridColumnApi: any;
  LPEdefaultColDef: any = []; LEgridApi: any; LoanEmili: any = []; RREQID: any;
  RLUQID: any;
  RSData: any; RLTENU: any;
  LEgridColumnApi: any; public Mprogress: number;
  public Mmessage: string; LStatus: string = ""; WLoanpreEmili: any = []; LWPEgridApi: any; LWPEgridColumnApi: any;

  //preview properties
  Pschemtype: any = "";
  PApproveddate: any = "";
  PSanctioneddate: any = "";
  PCreateddate: any = "";
  PSanctionamt: any = "";
  PAPPbank: any = "";
  PRECBank: any = "";
  PTotlTenure: any = "";
  PInterrate: any = "";
  PPrinRtype: any = "";
  PInterRtype: any = "";
  PMortgage: any = "";
  PLPIFSC: any = "";
  PLPHNAME: any = ""; PLPBANANUM: any = "";
  PLPBANKNAME: any = ""; PLPBBNAME: any = "";
  PLRIFSC: any = "";
  PLRHNAME: any = ""; PLRBANANUM: any = "";
  PLRBANKNAME: any = ""; PLRBBNAME: any = "";
  PLDOC: any = ""; PREMARKS: any = "";

  constructor(private router: Router, private service: CommonServices, private fb: FormBuilder, private datef: CustomDateParserFormatter, private datecon: NgbDatepickerConfig,) {




    if (!this.loguserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }
    else {
      if (this.loguseradmin == "1" || this.isPasswordChanged == "1") {
        this.Username = sessionStorage.getItem("logUserCode");
      }
      else {
        this.router.navigate(['/Login']);
      }
    }

    //Request Section
   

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
      buttonRenderer: DSButtonRendererComponent,
    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        if (params.data.reversE_STATUS == "1") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center SendClick"  ><i class="fa fa-eye"></i>Send</span>' +
            '<span class="dropdown-item text-center cancelClick" ><i class="fa fa-eye"></i>Cancel</span>' +
            // '<span class="dropdown-item text-center LoanClick"><i class="fa fa-eye"></i>Loan Details</span>' +
            // '<span class="dropdown-item text-center FDClick"><i class="fa fa-eye"></i>FD/Maturity Amount Details</span>' +
            '</div>';
          '</div>';
        }
        else {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center histClick"><i class="fa fa-eye"></i>History</span>' +
            '</div>';
        }
        return eSpan3;
      }
    };

    //Approval reject pending section

    this.AppdefaultColDef = {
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

    this.Appcomponents = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        var lspan = ""; var fspan = ""; var fspan1 = "";
        // if (params.data.status == "4" && params.data.lB_STATUS == "0") {
        //   lspan = '<span class="dropdown-item text-center LoanClick"><i class="fa fa-plus-circle"></i>Add Loan Details</span>';
        // }
        //  if (params.data.status == "4") {
        //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
        //     lspan +
        //     '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i>History</span>' +
        //     '<span class="dropdown-item text-center previewClick"><i class="fa fa-eye"></i>View</span>' +
        //     '</div>';

        //     return eSpan3; 
        // }
        // else {
        //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
        //     '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i>History</span>' +
        //     '<span class="dropdown-item text-center previewClick"><i class="fa fa-eye"></i>View</span>' +
        //     '</div>';
        //     return eSpan3; 
        // }

       
//new
         if (params.data.iS_ACTIVE == "1" && params.data.fD_STATUS == "0") {
          fspan = '<span class="dropdown-item text-center FDClick" id="FDClick"><i class="fa fa-plus-circle"></i>FD Details</span>';
        }
        else if (params.data.iS_ACTIVE == "1" && params.data.fD_STATUS == "1") {
          fspan = '<span class="dropdown-item text-center FDMClick"><i class="fa fa-plus-circle"></i>FD Maturity Amount Details</span>';
        }
        else if (params.data.iS_ACTIVE == "1" && params.data.fD_STATUS == "2") {
          fspan = '<span class="dropdown-item text-center FDPClick"><i class="fa fa-plus-circle"></i>FD View Details</span>';
        }
        else if (params.data.iS_ACTIVE == "0" && params.data.fD_STATUS == "1") {
          fspan1 = '<span class="dropdown-item text-center FDMClick"><i class="fa fa-plus-circle"></i>FD Maturity Amount Details</span>';
        }
        else if (params.data.iS_ACTIVE == "0" && params.data.fD_STATUS == "2") {
          fspan1 = '<span class="dropdown-item text-center FDPClick"><i class="fa fa-plus-circle"></i>FD View Details</span>';
        }
         if (params.data.approvE_STATUS == "3" && params.data.lB_STATUS == "0") {
          
          lspan = '<span class="dropdown-item text-center LoanClick"><i class="fa fa-plus-circle"></i>Add Loan Details</span>'+
              '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i>History</span>' +
              '<span class="dropdown-item text-center previewClick"><i class="fa fa-eye"></i>View</span>'
           }

         if (params.data.iS_ACTIVE == "0" && params.data.lB_STATUS == "1" ) {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center LoanClick"><i class="fa fa-plus-circle"></i>Add Loan Details</span>'+
            '<span class="dropdown-item text-center editClick"><i class="fa fa-money"></i>Installments</span>' +
            fspan1 +
            '</div>';
        }
        else if (params.data.iS_ACTIVE == "1" && params.data.lB_STATUS == "1") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center editClick"><i class="fa fa-money"></i>Installments</span>' +
            '<span class="dropdown-item text-center viewClick"><i class="fa fa-inr"></i>Payment</span>' +
            '<span class="dropdown-item text-center LviewClick"><i class="fa fa-eye"></i> View Loan Details</span>' +
            '<span class="dropdown-item text-center LoanClick"><i class="fa fa-plus-circle"></i>Add Loan Details</span>'+
            fspan +
            '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i>History</span>' +
            '<span class="dropdown-item text-center previewClick"><i class="fa fa-eye"></i>View</span>' +
            '</div>';
        }
        else
        {

          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
           lspan +
             '</div>';
           }

        //new end
       
 
       
        return eSpan3;
      }
    };

    this.ApDdefaultColDef = {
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

    this.ApDcomponents = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      }
      // actionrender: function (params) {
      //   var eSpan3 = document.createElement('div');
      //   if (params.data.status == "0") {
      //     eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
      //       '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
      //       '<span class="dropdown-item text-center nextClick" ><i class="fa fa-eye"></i>Approve/Reject</span>' +
      //       '<span class="dropdown-item text-center pushbackClick" ><i class="fa fa-eye"></i>Pushback</span>' +
      //       '<span class="dropdown-item text-center historyClick"><i class="fa fa-eye"></i>History</span>' +
      //       '<span class="dropdown-item text-center previewClick"><i class="fa fa-eye"></i>Preview</span>' +
      //       '</div>';
      //   }
      //   else {
      //     eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
      //       '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
      //       '<span class="dropdown-item text-center historyClick"><i class="fa fa-eye"></i>History</span>' +
      //       '<span class="dropdown-item text-center previewClick"><i class="fa fa-eye"></i>Preview</span>' +
      //       '</div>';
      //   }
      //   return eSpan3;
      // }
    };
    this.LdefaultColDef = {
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

    this.LEdefaultColDef = {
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
    this.FDdefaultColDef = {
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

    this.FDcomponents = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        if (params.data.status == "0") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center editClick"><i class="fa fa-plus-circle"></i>Add Maturity Amount</span>' +
            '<span class="dropdown-item text-center FDviewClick"><i class="fa fa-eye"></i>View</span>' +
            '</div>';
        }
        else if (params.data.status == "1") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center viewClick"><i class="fa fa-eye"></i>View</span>' +
            '</div>';
        }
        return eSpan3;
      }
    };

    this.Lcomponents = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        var fspan = ""; var fspan1 = "";
        if (params.data.iS_ACTIVE == "1" && params.data.fD_STATUS == "0") {
          fspan = '<span class="dropdown-item text-center FDClick" id="FDClick"><i class="fa fa-plus-circle"></i>FD Details</span>';
        }
        else if (params.data.iS_ACTIVE == "1" && params.data.fD_STATUS == "1") {
          fspan = '<span class="dropdown-item text-center FDMClick"><i class="fa fa-plus-circle"></i>FD Maturity Amount Details</span>';
        }
        else if (params.data.iS_ACTIVE == "1" && params.data.fD_STATUS == "2") {
          fspan = '<span class="dropdown-item text-center FDPClick"><i class="fa fa-plus-circle"></i>FD View Details</span>';
        }
        if (params.data.iS_ACTIVE == "0" && params.data.fD_STATUS == "1") {
          fspan1 = '<span class="dropdown-item text-center FDMClick"><i class="fa fa-plus-circle"></i>FD Maturity Amount Details</span>';
        }
        else if (params.data.iS_ACTIVE == "0" && params.data.fD_STATUS == "2") {
          fspan1 = '<span class="dropdown-item text-center FDPClick"><i class="fa fa-plus-circle"></i>FD View Details</span>';
        }
        if (params.data.iS_ACTIVE == "0") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center editClick"><i class="fa fa-money"></i>Installments</span>' +
            fspan1 +
            '</div>';
        }
        else if (params.data.iS_ACTIVE == "1") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center editClick"><i class="fa fa-money"></i>Installments</span>' +
            '<span class="dropdown-item text-center viewClick"><i class="fa fa-inr"></i>Payment</span>' +
            '<span class="dropdown-item text-center LviewClick"><i class="fa fa-eye"></i>Loan View Details</span>' +
            fspan +
            '</div>';
        }

        return eSpan3;
      }
    }


    this.LPEdefaultColDef = {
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

    this.Lcomponents2 = {
      rowIdRenderer2: function (params) {
        return '' + (params.rowIndex + 1);
      },
    }
    this.LEcomponents1 = {
      rowIdRenderer1: function (params) {
        return '' + (params.rowIndex + 1);
      },
    }


    this.LoadWHLREQDetailsLi();
  }

  //request popups
  @ViewChild('addModal') public addModal: ModalDirective;
  @ViewChild('PREEMIMODAL') public PREEMIMODAL: ModalDirective;
  @ViewChild('VModal') public VModal: ModalDirective;
  @ViewChild('sendModal') public sendModal: ModalDirective;
  @ViewChild('WHCANModal') public WHCANModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('agGrid1') agGrid1: AgGridAngular;


  // Approve reject Popups
  @ViewChild('APPagGrid') APPagGrid: AgGridAngular;
  @ViewChild('WHAPRModal') WHAPRModal: ModalDirective;
  @ViewChild('WHPUSHModal') WHPUSHModal: ModalDirective;
  @ViewChild('historyempModal') historyempModal: ModalDirective;
  @ViewChild('mrPreviewModal') mrPreviewModal: ModalDirective;

  // Approve reject done Popups
  @ViewChild('APDagGrid') APDagGrid: AgGridAngular;

  //Fd Section
  @ViewChild('FDagGrid') FDagGrid: AgGridAngular;
  @ViewChild('FDaddModal') FDaddModal: ModalDirective;
  @ViewChild('UPDModal') UPDModal: ModalDirective;
  @ViewChild('PREModal') PREModal: ModalDirective;
  @ViewChild('WHLFMODAL') WHLFMODAL: ModalDirective;
  @ViewChild('FDVPREModal') FDVPREModal: ModalDirective;

  //Loans Section
  @ViewChild('LagGrid') LagGrid: AgGridAngular;
  @ViewChild('LEagGrid1') LEagGrid1: AgGridAngular;
  @ViewChild('LWEagGrid1') LWEagGrid1: AgGridAngular;
  @ViewChild('LaddModal') LaddModal: ModalDirective;
  @ViewChild('LPREEMIMODAL') LPREEMIMODAL: ModalDirective;
  @ViewChild('LVModal') LVModal: ModalDirective;
  @ViewChild('LEMIMODAL') LEMIMODAL: ModalDirective;
  @ViewChild('RepayModal') RepayModal: ModalDirective;
  @ViewChild('WHLIMODAL') WHLIMODAL: ModalDirective;
  @ViewChild('WHLVPRModal') WHLVPRModal: ModalDirective;
  @ViewChild('LWPREEMIMODAL') LWPREEMIMODAL: ModalDirective;
  @ViewChild('WRepayModal') WRepayModal: ModalDirective;

  ngOnInit(): void {
    let now: Date = new Date();
    // this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.LoadWHCDetailsLi();
    this.LoadLocationTypes();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.WHCDetailsLi);
  }

  BindData2(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    params.api.setRowData(this.HSDetailsLi);
  }

  //Fd Section
  FDBindData(params) {
    this.FDgridApi = params.api;
    this.FDgridColumnApi = params.columnApi;
    params.api.setRowData(this.FDDetailsLi);
  }

  LBindData(params) {
    this.LgridApi = params.api;
    this.LgridColumnApi = params.columnApi;
    params.api.setRowData(this.Loanli);
  }
  LEBindData1(params) {
    this.LEgridApi = params.api;
    this.LEgridColumnApi = params.columnApi;
    params.api.setRowData(this.LoanEmili);
  }
  LBindData2(params) {
    this.LPEgridApi = params.api;
    this.LPEgridColumnApi = params.columnApi;
    params.api.setRowData(this.LoanpreEmili);
  }
  LBindData3(params) {
    this.LWPEgridApi = params.api;
    this.LWPEgridColumnApi = params.columnApi;
    params.api.setRowData(this.WLoanpreEmili);
  }
  LoadFDDetails() {
    this.showloader = true; this.FDDetailsLi = []; //this.Addshow = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.logUsercode;
    req.INPUT_02 = this.FDREQID;
    this.service.postData(req, "GETFWHLFDDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.FDDetailsLi = d.Details;
        this.FDgridApi.setRowData(this.FDDetailsLi);
        //this.Addshow = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }
  AddWHLoan() {
    this.WHFDAddForm.reset();
    this.LoadFromBankMasters();
    this.FDaddModal.show();
  }
  BackWHLoan() {
    this.ApRePshow = true; this.ApReDshow = false; this.Lshow = false; this.FDshow = false;
    this.Reqshow = true;
    window.location.reload();
  }
   
  LEClosemodal() {
    this.LEMIMODAL.hide();
  }
  LoadFromBankMasters() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'LRB';
    this.service.postData(req, "GETFWHBANKList").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.frombankli = d.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage + " Please add Loan Received Bank Details in Warehouse Bank Masters", "info");

      }
    }, error => console.log(error));
  }
  EMIStatus(row) {
    debugger;
    if (row.data.loaN_TYPE == "WIF") {
      this.showloader = true; this.WLoanpreEmili = [];
      const req = new InputRequest();  
    //  req.TYPEID = "WIF_PRIN_EMI_PRE_CAL";
    req.DIRECTION_ID="20";
    req.TYPEID = "INTREST_WIF";
     // req.INPUT_01 = row.data.loaN_SANCTION_DATE;
     req.INPUT_01 =row.data.loaN_UNIQUE_ID
      // req.INPUT_02 = row.data.loaN_SANCTION_AMOUNT;
      // req.INPUT_03 = row.data.intresT_RATE;
      // req.INPUT_04 = row.data.loaN_TENURE;
    //  this.service.postData(req, "GETFWHWIFLOANLIST").subscribe(d => {
      this.service.postData(req, "WIFINTREST").subscribe(d => {
        if (d.StatusCode === 100) {
          this.showloader = false;
          this.WLoanpreEmili = d.Details;
          this.LWPEgridApi.setRowData(this.WLoanpreEmili);
          this.LWPREEMIMODAL.show();

          // this.Bankli = d.Details;
        }
        else {
          this.showloader = false;
          Swal.fire("info", d.StatusMessage, "info");
          this.LWPREEMIMODAL.hide();
        }
      }, error => console.log(error));
    }
    else {
      this.LoadEmiSlot(row.data.loaN_UNIQUE_ID, row.data.loaN_SANCTION_DATE, row.data.loaN_TENURE);
    }
  }
  LoadEmiSlot(UId, SDATE, Tenure) {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = UId;
    req.INPUT_02 = SDATE;
    req.INPUT_03 = Tenure;
    this.service.postData(req, "GETFWHLEMIDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.LoanEmili = d.Details;
        this.LEgridApi.setRowData(this.LoanEmili);
        this.LEMIMODAL.show();

        // this.Bankli = d.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
        this.LEMIMODAL.hide();
      }
    }, error => console.log(error));
  }

  LoadLoanGet() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.logUsercode;
    req.INPUT_02 = this.LWREQID;
    req.INPUT_03 = this.LWLOCID;
    this.service.postData(req, "GETFWHLoanDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.Loanli = d.Details;
        // this.LStatus = "1";
        this.LgridApi.setRowData(this.Loanli);
        // this.Newadd = false;
      }
      else {
        //this.LStatus = "0";
        this.showloader = false; //this.Newadd = true;
        //Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }
  Frombkch() {
    this.tobankli = null;
    this.WHCF.TobkName.setValue('');
    this.LoadToBankMasters();
  }
  LoadToBankMasters() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'FDB';
    this.service.postData(req, "GETFWHBANKList").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.tobankli = d.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage + " Please add FD Bank Details in Warehouse Bank Masters", "info");

      }
    }, error => console.log(error));
  }
  FDdataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-close") {
        this.MaturityAMTS(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center FDviewClick" || params.event.target.classList.value == "fa fa-close") {
        this.FDviewdata(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center viewClick" || params.event.target.classList.value == "fa fa-close") {
        this.FDPreviewdata(params);
      }
    }
  }
  Ldataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-close") {
        this.EMIStatus(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center viewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.REPAYSTATUS(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center LviewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.Lviewdata(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center FDClick" || params.event.target.classList.value == "fa fa-plus-circle") {
        this.FDPAGEClick(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center FDMClick" || params.event.target.classList.value == "fa fa-plus-circle") {
        this.FDMAMTClick(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center FDPClick" || params.event.target.classList.value == "fa fa-plus-circle") {
        this.FDViewClick(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center LoanClick" || params.event.target.classList.value == "fa fa-plus-circle") {
        this.LoanPageclick(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center LoanIRPClick" || params.event.target.classList.value == "fa fa-plus-circle") {
        this.LoanEMRepayclick(params);
      }

      else if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-eye") {
        this.History(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center previewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.previewfun(params);
      }
    }
  }

  // LAddWHLoan() {
  //   this.WHCLoanAddForm.reset();
  //   this.LoadWHDRPDetailsLi();
  //   this.LoadBankMasters();
  //   this.LaddModal.show();
  // }

  Bankchange() {
    this.showloader = true; this.RBankli = null; this.LWHCF.AddLRBank.setValue('');
    const req = new InputRequest();  
    req.INPUT_01 = this.LWHCF.AddLABank.value;
    this.service.postData(req, "GETFWHBANKDetailsList").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.LWHCF.WHLBIFSC.setValue(d.Details[0].ifsC_CODE);
        this.LWHCF.WHLAHName.setValue(d.Details[0].accounT_HOLDER_NAME);
        this.LWHCF.WHLBAnumber.setValue(d.Details[0].banK_ACCOUNT_NUM);
        this.LWHCF.WHLPBname.setValue(d.Details[0].banK_NAME);
        this.LWHCF.WHLBBname.setValue(d.Details[0].banK_BRANCH);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
      this.LoadRBankMasters();
    }, error => console.log(error));
  }

  REPAYSTATUS(row) {
    this.Lpayval = "";
    this.RREQID = row.data.requesT_ID;
    this.RLUQID = row.data.loaN_UNIQUE_ID;
    this.RSData = row.data.loaN_SANCTION_DATE;
    this.RLTENU = row.data.loaN_TENURE;
    //  this.Lpayval=row.data.paymenT_ENABLE_STATUS;
    if (row.data.loaN_TYPE == "WIF") {
      this.showloader = true;
      const req = new InputRequest();  
      req.TYPEID = "WIF_PRINCIPAL_EMI_PAY_CAL";
      req.INPUT_01 = row.data.loaN_UNIQUE_ID;
      this.service.postData(req, "GETFWHWIFLOANLIST").subscribe(d => {
        this.showloader = false;
        if (d.StatusCode == "100") {
          this.WIsubf.WIFSAmount.setValue(d.Details[0].opening);
          this.WIsubf.WIFLSDate.setValue(d.Details[0].prin_start_date);
          this.WIsubf.WIFLIRate.setValue(d.Details[0].intrest_rate);
          this.WIsubf.WIFDate.setValue(d.Details[0].prin_end_date);
          this.WIsubf.WILEMIAMount.setValue(d.Details[0].emi_amount);
          this.WIsubf.WIFLaDate.setValue(d.Details[0].last_payment_date);
          this.WIsubf.WIFHLUNID.setValue(row.data.loaN_UNIQUE_ID);
          this.WIsubf.WIFHREQID.setValue(row.data.requesT_ID);
          this.WRepayModal.show();
        }
        else {
          this.WRepayModal.hide();
          Swal.fire("info", "No Data Found", "info");
        }
      }, error => console.log(error));

      this.showloader = true;
      const Ireq = new InputRequest();
      Ireq.TYPEID = "WIF_INTREST_GET";
      Ireq.INPUT_01 = row.data.loaN_UNIQUE_ID;
      Ireq.INPUT_02 = row.data.requesT_ID;
      this.service.postData(Ireq, "GETFWHWIFLOANLIST").subscribe(d => {
        this.showloader = false;
        if (d.StatusCode == "100") {
          this.WIFIsubf.WIFISAmount.setValue(d.Details[0].santion_amount);
          this.WIFIsubf.WIFILSDate.setValue(d.Details[0].santion_date);
          this.WIFIsubf.WIFILIRate.setValue(d.Details[0].intrest_rate);
          this.WIFIsubf.WIFQIDate.setValue(d.Details[0].quater_end_date);
          this.WIFIsubf.WILIQPeriod.setValue(d.Details[0].quater_period);
          this.WIFIsubf.WILIFYEAR.setValue(d.Details[0].fiN_YEAR);
          this.WIFIsubf.WIFILaDate.setValue(d.Details[0].last_paid_date);
          this.WIFIsubf.WIFIAMT.setValue(d.Details[0].intrest_amount);
          this.WIFIsubf.WIFIHLUNID.setValue(d.Details[0].loan_uniq_id);
          this.WIFIsubf.WIFIHREQID.setValue(d.Details[0].requesT_ID);
          // this.WRepayModal.show();
        }
        else {
          //this.WRepayModal.hide();
          //Swal.fire("info","No Data Found","info");
        }
      }, error => console.log(error));
    }
    else {
      this.Lsubf.WHLIAMount.disable();
      this.LoadRepayDetails(this.RREQID, this.RLUQID, this.RSData, this.RLTENU, "1");
    }

  }
  LoadRBankMasters() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'LRB';
    this.service.postData(req, "GETFWHBANKList").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.RBankli = d.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage + " Please add Loan Received Bank Details in Warehouse Bank Masters", "info");

      }
    }, error => console.log(error));
  }
  RBankchange() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.LWHCF.AddLRBank.value;
    this.service.postData(req, "GETFWHBANKDetailsList").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.LWHCF.WHLRBIFSC.setValue(d.Details[0].ifsC_CODE);
        this.LWHCF.AccountHName.setValue(d.Details[0].accounT_HOLDER_NAME);
        this.LWHCF.WHLRBAnumber.setValue(d.Details[0].banK_ACCOUNT_NUM);
        this.LWHCF.WHLRBname.setValue(d.Details[0].banK_NAME);
        this.LWHCF.WHLRBBname.setValue(d.Details[0].banK_BRANCH);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
      this.LoadRBankMasters();
    }, error => console.log(error));
  }
  LoadBankMasters() {
    this.showloader = true; this.Bankli = [];
    const req = new InputRequest();  
    req.INPUT_01 = 'LPB';
    this.service.postData(req, "GETFWHBANKList").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.Bankli = d.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage + " Please add Loan Approved Bank Details in Warehouse Bank Masters", "info");

      }
    }, error => console.log(error));
  }
  QTvalue: any;
  Quatersget() {
    this.QTvalue = "";
    if (this.LWHCF.AddLTSType.value == "" || this.LWHCF.AddLTSType.value == null || this.LWHCF.AddLTSType.value == undefined) {
      Swal.fire("info", "Please enter Tenure", "info"); return;
    }
    if (this.LWHCF.WHCLSDate.value == "" || this.LWHCF.WHCLSDate.value == null || this.LWHCF.WHCLSDate.value == undefined) {
      Swal.fire("info", "Please Select Sanction Date", "info"); return;
    }
    if (this.LWHCF.AddLTSType.value.length == "2" || this.LWHCF.AddLTSType.value.length == "1") {

      const req = new InputRequest();  
      req.INPUT_02 = this.LWHCF.AddLTSType.value;
      req.INPUT_03 = this.datef.format(this.LWHCF.WHCLSDate.value);
      this.service.postData(req, "GETFWHNOOFQUATERS").subscribe(d => {
        if (d.StatusCode === 100) {
          this.showloader = false;
          let qvalue = d.Details[0].quater;
          this.QTvalue = qvalue;
        }
        else {
          this.showloader = false;
          Swal.fire("info", d.StatusMessage, "info");
        }
      }, error => console.log(error));
    }
  }

  PREInstallments() {
    if (this.LWHCF.WHCLSCHTYPE.value == "" || this.LWHCF.WHCLSCHTYPE.value == null || this.LWHCF.WHCLSCHTYPE.value == undefined) {
      Swal.fire("info", "Please select Scheme Type", "info"); return;
    }
    if (this.LWHCF.WHCLSDate.value == "" || this.LWHCF.WHCLSDate.value == null || this.LWHCF.WHCLSDate.value == undefined) {
      Swal.fire("info", "Please select Sanction Date", "info"); return;
    }
    if (this.LWHCF.WHCLSAmount.value == "" || this.LWHCF.WHCLSAmount.value == null || this.LWHCF.WHCLSAmount.value == undefined) {
      Swal.fire("info", "Please enter Sanction Amount", "info"); return;
    }
    if (this.LWHCF.AddLTSType.value == "" || this.LWHCF.AddLTSType.value == null || this.LWHCF.AddLTSType.value == undefined) {
      Swal.fire("info", "Please enter Tenure", "info"); return;
    }
    if (this.LWHCF.WHCLSCHTYPE.value.toUpperCase() == "WIF") {
      if (this.LWHCF.WHLIRate.value == "" || this.LWHCF.WHLIRate.value == null || this.LWHCF.WHLIRate.value == undefined) {
        Swal.fire("info", "Please enter Interest rate", "info"); return;
      }
      else {
        this.showloader = true; this.WLoanpreEmili = [];
        const req = new InputRequest();  
        req.TYPEID = "WIF_PRIN_EMI_PRE_CAL";
        req.INPUT_01 = this.datef.format(this.LWHCF.WHCLSDate.value);
        // req.INPUT_02 = this.LWHCF.AddLTSType.value;
        req.INPUT_02 = this.LWHCF.WHCLSAmount.value;
        req.INPUT_03 = this.LWHCF.WHLIRate.value;
        req.INPUT_04 = this.LWHCF.AddLTSType.value;
        this.service.postData(req, "GETFWHWIFLOANLIST").subscribe(d => {
          if (d.StatusCode === 100) {
            this.showloader = false;
            this.WLoanpreEmili = d.Details;
            this.LWPEgridApi.setRowData(this.WLoanpreEmili);
            this.LWPREEMIMODAL.show();
          }
          else {
            this.showloader = false;
            Swal.fire("info", d.StatusMessage, "info");
            this.LWPREEMIMODAL.hide();
          }
        }, error => console.log(error));
      }
    }
    if (this.LWHCF.WHCLSCHTYPE.value.toUpperCase() == "NIDA") {
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = this.datef.format(this.LWHCF.WHCLSDate.value);
      req.INPUT_02 = this.LWHCF.AddLTSType.value;
      req.INPUT_03 = this.LWHCF.WHCLSAmount.value;
      req.INPUT_04 = this.QTvalue;
      req.INPUT_05 = this.LWHCF.WHCLSCHTYPE.value;
      this.service.postData(req, "GETFWHLPREEMICHAT").subscribe(d => {
        if (d.StatusCode === 100) {
          this.showloader = false;
          this.LoanpreEmili = d.Details;
          this.LPEgridApi.setRowData(this.LoanpreEmili);
          this.LPREEMIMODAL.show();
        }
        else {
          this.showloader = false;
          Swal.fire("info", d.StatusMessage, "info"); this.QTvalue = "";
          this.LPREEMIMODAL.hide();
        }
      }, error => console.log(error));
    }
  }

  Mortgch() {
    if (this.LWHCF.AddMORTType.value == "Yes") {
      this.Mortch = true;
    }
    else {
      this.Mortch = false;
    }
  }
  LoadWHDRPDetailsLi() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.LWREQID;
    req.INPUT_02 = this.LWLOCID;
    this.service.postData(req, "GETFWHLDRPLIST").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        // this.WHList = d.Details;
        this.LWHCF.WHName.setValue(d.Details[0].warehousE_CODE);
        this.LWHCF.WHCLWHName.setValue(d.Details[0].constructioN_LOCATION_NAME);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }
  WHLFClosemodal() {
    this.WHLFMODAL.hide();
  }
  WHLClosemodal() {
    this.WHLIMODAL.hide();
  }
  PreviewAddDetails() {
    this.Lsubmitted = true;

    if (this.WHCLoanAddForm.invalid) {
      return false;
    }

    this.showloader = true;

    this.Pschemtype = this.LWHCF.WHCLSCHTYPE.value;
    this.PApproveddate = this.datef.format(this.LWHCF.WHCLADate.value);
    this.PSanctioneddate = this.datef.format(this.LWHCF.WHCLSDate.value);
    this.PCreateddate = this.datef.format(this.LWHCF.WHCLCRDDate.value);

    for (var i = 0; i <= this.Bankli.length - 1; i++) {
      if (this.LWHCF.AddLABank.value == this.Bankli[i].uniquE_ID) {
        this.PAPPbank = this.Bankli[i].banK_DETAILS;
        break;
      }
    }
    for (var i = 0; i <= this.RBankli.length - 1; i++) {
      if (this.LWHCF.AddLRBank.value == this.RBankli[i].uniquE_ID) {
        this.PRECBank = this.RBankli[i].banK_DETAILS;
        break;
      }
    }

    this.PSanctionamt = this.LWHCF.WHCLSAmount.value;
    // this.PAPPbank = this.WHCF.AddLABank.value;
    // this.PRECBank = this.WHCF.AddLRBank.value;
    this.PTotlTenure = this.LWHCF.AddLTSType.value;
    this.PInterrate = this.LWHCF.WHLIRate.value;
    this.PPrinRtype = this.LWHCF.AddLRSType.value;
    this.PInterRtype = this.LWHCF.AddIMRType.value;
    this.PMortgage = this.LWHCF.AddMORTType.value;
    this.PLPHNAME = this.LWHCF.WHLAHName.value;
    this.PLPBANANUM = this.LWHCF.WHLBAnumber.value;
    this.PLPIFSC = this.LWHCF.WHLBIFSC.value;
    this.PLPBANKNAME = this.LWHCF.WHLPBname.value;
    this.PLPBBNAME = this.LWHCF.WHLBBname.value;
    this.PLRHNAME = this.LWHCF.AccountHName.value;
    this.PLRBANANUM = this.LWHCF.WHLRBAnumber.value;
    this.PLRIFSC = this.LWHCF.WHLRBIFSC.value;
    this.PLRBANKNAME = this.LWHCF.WHLRBname.value;
    this.PLRBBNAME = this.LWHCF.WHLRBBname.value;
    this.PLDOC = this.LWHCF.WHLADOC.value;
    this.showloader = false;
    this.LVModal.show();
  }

  LPEClosemodal() {
    this.LPREEMIMODAL.hide();
  }
  get LWHCF() {
    return this.WHCLoanAddForm.controls;
  }

  WHCLoanAddForm = this.fb.group({
    WHCLADate: ['', Validators.required],
    WHCLSDate: ['', Validators.required],
    WHCLCRDDate: ['', Validators.required],
    AddIMRType: ['', Validators.required],
    WHCLSAmount: ['', [Validators.required, Validators.pattern(this.NumberPattern)]],
    AddLTSType: ['', [Validators.required, Validators.pattern(this.NumberPattern)]],
    AddLABank: ['', Validators.required],
    WHLBAnumber: ['', Validators.required],
    WHLBIFSC: ['', Validators.required],
    WHLBBname: ['', Validators.required],
    WHLIRate: ['', Validators.required],
    AddLRSType: ['', Validators.required],
    WHLADOC: ['', Validators.required],
    AddMORTType: ['', Validators.required],
    WHLRBIFSC: ['', [Validators.required, Validators.pattern(this.IFSCPattern), Validators.maxLength(11)]],
    WHLRBAnumber: ['', [Validators.required, Validators.pattern(this.NumberPattern)]],
    WHLRBBname: ['', Validators.required],
    WHLAHName: ['', Validators.required],
    WHLPBname: ['', Validators.required],
    WHCLWHName: [],
    WHName: [],
    AccLength: [],
    WHMORADOC: [],
    AccountHName: ['', [Validators.required, Validators.pattern(this.ALphaPattern), Validators.maxLength(100)]],
    // WHLRBCAnumber: ['', [Validators.required, Validators.pattern(this.NumberPattern)]],
    WHLRBname: ['', Validators.required],
    AddLRBank: ['', Validators.required],
    // FDWHLRBBname: ['', Validators.required],
    // FDWHLRBname: ['', Validators.required],
    // FDWHLRBCAnumber: ['', [Validators.required,Validators.pattern(this.NumberPattern)]],
    // FDWHLRBAnumber: ['', [Validators.required,Validators.pattern(this.NumberPattern)]],
    // FDAccountHName: ['', [Validators.required,Validators.pattern(this.ALphaPattern)]],
    // FDWHLRBIFSC: ['', [Validators.required,Validators.pattern(this.IFSCPattern),Validators.maxLength(11)]],
    // FDWHQAMOUNT: ['', [Validators.required,Validators.pattern(this.NumberPattern)]],
    // FDAccLength: [],
    FDWHRemarks: ['', Validators.required],
    WHCLSCHTYPE: ['', Validators.required]
  });


  UPDDetails() {
    this.usubmitted = true;
    if (this.WHFDUPDForm.invalid) {
      return false;
    }
    Swal.fire({
      title: 'Are you sure ? Do you want to add Maturity amount for this FD Details.',
      showCancelButton: true,
      confirmButtonText: `Add`,
    }).then((result) => {
      if (result.isConfirmed) {
        this.showloader = true;
        const req = new InputRequest();  
        req.INPUT_01 = this.UHCF.FDREFNUM.value;
        req.INPUT_02 = this.UHCF.WHMPAMOUNT.value;
        req.INPUT_03 = this.UHCF.FDRemarks.value;
        req.INPUT_04 = "1";
        req.INPUT_05 = this.FDREQID;//this.WHRID;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        this.service.postData(req, "UPDFWHLFDDETAILS").subscribe(d => {
          if (d.StatusCode === 100) {
            this.showloader = false;
            this.WHFDUPDForm.reset();
            this.UPDModal.hide(); this.WHLFMODAL.hide(); //this.LoadFDDetails();
            Swal.fire("success", d.StatusMessage, "success");
            this.LoadLoanGet();
          }
          else {
            this.showloader = false;
            Swal.fire("info", d.StatusMessage, "info");
          }
        }, error => console.log(error));
      } else {
        this.UPDModal.hide();
        // this.LoadFDDetails();
      }
    })


  }

  SubmitFDAddDetails() {
    this.fdsubmitted = true;

    if (this.WHFDAddForm.invalid) {
      return false;
    }
    if (this.WHCF.FrombkName.value == this.WHCF.TobkName.value) {
      Swal.fire("info", "Frombank and Tobank matching please select different bank", "info"); return;
    }

    Swal.fire({
      title: 'Are you sure ? Do you want to Save this FD Details.',
      showCancelButton: true,
      confirmButtonText: `Save`,
    }).then((result) => {
      if (result.isConfirmed) {

        this.showloader = true;
        const req = new InputRequest();  
        req.INPUT_01 = this.WHCF.WHFDRNUM.value;
        req.INPUT_02 = this.WHCF.FrombkName.value;
        req.INPUT_03 = this.WHCF.TobkName.value;
        req.INPUT_04 = this.WHCF.WHAmount.value;
        // req.INPUT_05 = this.WHCF.WHMPAMOUNT.value;
        req.INPUT_06 = this.WHCF.WHMPINM.value;
        req.INPUT_07 = "1";
        req.INPUT_08 = this.WHCF.FDWHRemarks.value;
        req.INPUT_09 = this.datef.format(this.WHCF.WHDebitDate.value);
        req.INPUT_10 = this.FDREQID;//this.WHRID;
        req.INPUT_11 = this.FDLOCID;//this.WHRLOCID;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        this.service.postData(req, "SaveFWHLFDDETAILS").subscribe(d => {
          if (d.StatusCode === 100) {
            this.showloader = false;
            this.WHFDAddForm.reset();
            this.FDaddModal.hide(); this.LoadLoanGet(); //this.LoadFDDetails();
            Swal.fire("success", d.StatusMessage, "success");
            //this.LoadFDDetails();
          }
          else {
            this.showloader = false;
            Swal.fire("info", d.StatusMessage, "info");
          }
        }, error => console.log(error));
      } else {
        this.FDaddModal.hide();
        //this.LoadFDDetails();
      }
    })
  }
  //Approve reject pending section
  AppBindData(params) {
    this.AppgridApi = params.api;
    this.AppgridColumnApi = params.columnApi;
    params.api.setRowData(this.AppDetailsLi);
  }

  //Approve reject done section
  ApDBindData(params) {
    this.ApDgridApi = params.api;
    this.ApDgridColumnApi = params.columnApi;
    params.api.setRowData(this.ApDDetailsLi);
  }

  ApDdataclicked(params) {

  }

  MaturityAMTS(row) {
    this.UHCF.FDDebitDate.setValue(row.data.fD_DEBIT_DATE);
    this.UHCF.FDFBANK.setValue(row.data.froM_ACCOUNT);
    this.UHCF.FDTOBANK.setValue(row.data.tO_ACCCOUNT);
    this.UHCF.FDFDRNUM.setValue(row.data.fdR_NUMBER);
    this.UHCF.FDAMOUNT.setValue(row.data.amount);
    this.UHCF.FDMAPERIOD.setValue(row.data.maturitY_PERIOD);
    this.UHCF.FDREFNUM.setValue(row.data.fD_REFERENCE_ID);
    this.UHCF.WHLPRECLOSURE.setValue("No");
    const req = new InputRequest();  
    req.INPUT_01 = row.data.fD_REFERENCE_ID;
    this.service.postData(req, "GETFWHLFDMonths").subscribe(d => {
      if (d.StatusCode === 100) {
        this.MAMTSH = true;
      }
      else {
        this.MAMTSH = false;
        Swal.fire("info", "Maturity Period not completed yet.", "info");
      }
    }, error => console.log(error));
    this.UPDModal.show();
  }
  UClosemodal() {
    this.UPDModal.hide();
  }
  FDviewdata(row) {
    this.Debit_Date = row.data.fD_DEBIT_DATE;
    this.From_Account = row.data.froM_ACCOUNT;
    this.TO_Account = row.data.tO_ACCCOUNT;
    this.FDAmount = row.data.amount;
    this.M_Period = row.data.maturitY_PERIOD;
    //this.M_Amount = row.data.maturitY_AMOUNT;
    this.FDVPREModal.show();
  }

  Lviewdata(row) {
    this.Debit_Date = row.data.constructioN_LOCATION_NAME;
    this.From_Account = row.data.loaN_SANCTION_AMOUNT;
    this.TO_Account = row.data.loaN_SANCTION_DATE;
    this.FDAmount = row.data.loaN_APPROVED_BANK;
    this.M_Period = row.data.loaN_TYPE;
    this.M_Amount = row.data.intresT_RATE;
    this.WHLVPRModal.show();
  }
  WHLVPRClosemodal() {
    this.Debit_Date = "";
    this.From_Account = "";
    this.TO_Account = "";
    this.FDAmount = "";
    this.M_Period = "";
    this.M_Amount = "";
    this.WHLVPRModal.hide();
  }
  FDPreviewdata(row) {
    this.Debit_Date = row.data.fD_DEBIT_DATE;
    this.From_Account = row.data.froM_ACCOUNT;
    this.TO_Account = row.data.tO_ACCCOUNT;
    this.FDAmount = row.data.amount;
    this.M_Period = row.data.maturitY_PERIOD;
    this.M_Amount = row.data.maturitY_AMOUNT;
    this.PREModal.show();
  }
  FDVPRClosemodal() {
    this.Debit_Date = "";
    this.From_Account = "";
    this.TO_Account = "";
    this.FDAmount = "";
    this.M_Period = "";
    //this.M_Amount = "";
    this.FDVPREModal.hide();
  }
  PRClosemodal() {
    this.Debit_Date = "";
    this.From_Account = "";
    this.TO_Account = "";
    this.FDAmount = "";
    this.M_Period = "";
    this.M_Amount = "";
    this.PREModal.hide();
  }
  LoadWHLREQDetailsLi() {
    this.showloader = true; this.AppDetailsLi = null;
    const req = new InputRequest();  
    req.INPUT_01 = this.logUsercode;
    req.INPUT_02 = "APPROVAL";
    this.service.postData(req, "GETFinWHCDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.AppDetailsLi = d.Details;
        this.AppgridApi.setRowData(this.AppDetailsLi);
      }
      else {
        this.showloader = false; this.AppDetailsLi = null;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
    // const req = new InputRequest();  
    // alert(this.workLocationType);
    // if (this.workLocationType.toUpperCase() == "HEAD OFFICE") {
    //   req.INPUT_02 = this.SecCode;
    // }
    // else {
    //   req.INPUT_02 = this.workLocationCode;
    // }

    // this.service.postData(req, "GETFWHLREQUESTLIST").subscribe(d => {
    //   if (d.StatusCode === 100) {
    //     this.showloader = false;
    //     this.AppDetailsLi = d.Details;
    //     this.AppgridApi.setRowData(this.AppDetailsLi);
    //   }
    //   else {
    //     this.showloader = false;
    //     Swal.fire("info", d.StatusMessage, "info");
    //   }
    // }, error => console.log(error));
  }

  LoadWHLdONEDetailsLi() {
    this.showloader = true; this.ApDDetailsLi = null;
    const req = new InputRequest();  

    req.INPUT_01 = this.logUsercode;
    req.INPUT_02 = "DONE";
    this.service.postData(req, "GETFinWHCDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.ApDDetailsLi = d.Details;
        this.ApDgridApi.setRowData(this.ApDDetailsLi);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }



  Appdataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {

      if (params.event.target.classList.value == "dropdown-item text-center nextClick" || params.event.target.classList.value == "fa fa-close") {
        this.EditBankStatus(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center pushbackClick" || params.event.target.classList.value == "fa fa-close") {
        this.Pushbackstatus(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center LoanClick" || params.event.target.classList.value == "fa fa-plus-circle") {
        this.LoanPageclick(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center LoanIRPClick" || params.event.target.classList.value == "fa fa-plus-circle") {
        this.LoanEMRepayclick(params);
      }

      else if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-eye") {
        this.History(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center previewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.previewfun(params);
      }
    }
  }
  get aprf() {
    return this.WHAPRFORM.controls;
  }

  WHAPRFORM = this.fb.group({
    dsApproverej: [''],
    loctionName: [''],
    dsSectionName: [''],
    dsDesigName: [''],
    dsOffName: [''],
    dsoffremarks: ['']
  });

  CloseWHAPRModal() {
    this.WHAPRModal.hide();
  }
  FDClosemodal() {
    this.FDaddModal.hide();
  }
  LWPEClosemodal() {
    this.LWPREEMIMODAL.hide();
  }
  LRClosemodal() {
    this.RREQID = "";
    this.RLUQID = "";
    this.RSData = "";
    this.Lsubf.WHLDOPI.setValue('');
    this.Lsubf.remarks.setValue('');
    this.LoanRepAYAddForm.reset();
    this.RepayModal.hide();
  }
  Preclosechg() {
    if (this.UHCF.WHLPRECLOSURE.value == "Yes") {
      Swal.fire({
        title: 'Are you sure?Do you want to Pre Closure this FD Details.',
        showCancelButton: true,
        confirmButtonText: `Yes`,
      }).then((result) => {
        if (result.isConfirmed) {
          this.MAMTSH = true;
        } else {
          this.UHCF.WHLPRECLOSURE.setValue("No");
          this.MAMTSH = false;
        }
      })
    }
    else if (this.UHCF.WHLPRECLOSURE.value == "No") {
      this.MAMTSH = false;
    }
  }
  LPreclosechg() {
    if (this.Lsubf.WHLPRECLOSURE.value == "Yes") {
      this.Lsubf.WHLIAMount.enable();
      this.LoadRepayDetails(this.RREQID, this.RLUQID, this.RSData, this.RLTENU, "2");
    }
    else if (this.Lsubf.WHLPRECLOSURE.value == "No") {
      this.Lsubf.WHLIAMount.disable();
      this.LoadRepayDetails(this.RREQID, this.RLUQID, this.RSData, this.RLTENU, "1");
    }
  }


  LoadRepayDetails(RQID, LUID, LSDATE, LTEN, LType) {
    this.Lpayval = ""; this.Lpayshow = false;
    const req = new InputRequest();  
    req.INPUT_01 = RQID;
    req.INPUT_02 = LUID;
    req.INPUT_03 = LSDATE;
    req.INPUT_04 = LTEN;
    this.service.postData(req, "GETFWHLSDATALIST").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.Lsubf.WHSAmount.setValue(d.Details[0].loaN_SANCTION_AMOUNT);
        this.Lsubf.WHLSDate.setValue(d.Details[0].loaN_SANCTION_DATE);
        this.Lsubf.WHLIRate.setValue(d.Details[0].intresT_RATE);
        this.Lsubf.WHLQPeriod.setValue(d.Details[0].quater_period);
        if (LType == "1") {
          this.Lsubf.WHLIAMount.setValue(d.Details[0].intrest_amount);
          this.Lsubf.WHLEMIAMount.setValue(d.Details[0].principaL_EMI_AMOUNT);
          // const val = parseFloat(this.Lsubf.WHLEMIAMount.value) + parseFloat(this.Lsubf.WHLIAMount.value);
        }
        if (LType == "2") {
          this.Lsubf.WHLIAMount.setValue('');
          this.Lsubf.WHLEMIAMount.setValue(d.Details[0].balancE_PRINCIPAL_AMOUNT);
        }
        this.Lsubf.WHPRAMT.setValue(d.Details[0].balancE_PRINCIPAL_AMOUNT);
        this.Lsubf.WHTDate.setValue(d.Details[0].financiaL_YEAR);
        this.Lsubf.WHFDate.setValue(d.Details[0].last_emi_paid_date);
        this.Lsubf.WHLUNID.setValue(d.Details[0].loaN_UNIQUE_ID);
        this.Lsubf.WHREQID.setValue(d.Details[0].wH_REQUEST_ID);
        this.Lsubf.WHQENDate.setValue(d.Details[0].quater_end_date);
        //this.subf.WHFDate.setValue(d.Details[0].principaL_EMI_AMOUNT);
        // this.subf.WHLUNID.setValue(d.Details[0].loaN_UNIQUE_ID);loaN_UNIQUE_ID,wH_REQUEST_ID
        this.Lsubf.WHLTenure.setValue(d.Details[0].loaN_TENURE);

        this.Lsubf.WHLNOQTRS.setValue(d.Details[0].nO_OF_QUARTERS);
        this.Lsubf.WHLDOPI.setValue('');
        this.Lsubf.remarks.setValue('');
        this.Lpayval = d.Details[0].paymenT_ENABLE_STATUS;
        if (this.Lpayval == "1") {
          this.Lpayshow = true;
        }
        else {
          this.Lpayshow = false;
        }

        this.RepayModal.show();
        const val = parseFloat(this.Lsubf.WHLEMIAMount.value) + parseFloat(this.Lsubf.WHLIAMount.value);
        this.Lsubf.RWHTAMT.setValue(val);
      }
      else {
        this.showloader = false; this.RepayModal.hide();
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  Linterstch() {
    const val = parseFloat(this.Lsubf.WHLEMIAMount.value) + parseFloat(this.Lsubf.WHLIAMount.value);
    this.Lsubf.RWHTAMT.setValue(val);
  }

  get Lsubf() { return this.LoanRepAYAddForm.controls; }

  LoanRepAYAddForm = this.fb.group({

    WHSAmount: ['', Validators.required],
    WHLSDate: ['', Validators.required],
    WHLIRate: ['', Validators.required],
    WHLDOPI: ['', Validators.required],
    WHLQPeriod: ['', Validators.required],
    WHFDate: ['', Validators.required],
    WHTDate: ['', Validators.required],
    WHLIAMount: ['', Validators.required],
    remarks: ['', Validators.required],
    WHLEMIAMount: ['', Validators.required],
    WHLNOQTRS: ['', Validators.required],
    WHLTenure: ['', Validators.required],
    WHQENDate: ['', Validators.required],
    WHLUNID: [],
    WHREQID: [],
    WHLPRECLOSURE: [],
    WHPRAMT: [],
    RWHTAMT: []
  })
  Wisubmitted: boolean = false; WiFsubmitted: boolean = false;

  get WIsubf() {
    return this.WLoanRepAYAddForm.controls;
  }
  WLoanRepAYAddForm = this.fb.group({
    WIFSAmount: [''], WIFLSDate: [''], WIFLIRate: [''], WIFDate: [''], WILEMIAMount: [''], WIFLDOPI: ['', Validators.required], Wiremarks: [''], WIFLaDate: [''], WIFHLUNID: [''], WIFHREQID: ['']
  })
  get WIFIsubf() {
    return this.WIFLoanRepAYAddForm.controls;
  }
  WIFLoanRepAYAddForm = this.fb.group({
    WIFISAmount: [''], WIFILSDate: [''], WIFILIRate: [''], WIFQIDate: [''], WILIQPeriod: [''], WILIFYEAR: [''], WIFILaDate: [''],
    WIFILDOPI: ['', Validators.required], WiFremarks: [''], WIFIAMT: [''],
    WIFIHLUNID: [''], WIFIHREQID: ['']
  })
  LWRClosemodal() {
    this.WLoanRepAYAddForm.reset();
    this.WRepayModal.hide();
  }
  WIFIPayAddDetails() {
    this.WiFsubmitted = true;
    if (this.WIFLoanRepAYAddForm.invalid) {
      return false;
    }

    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = this.WIFIsubf.WIFISAmount.value;
    //this.datef.parse((empdata.dob ? empdata.dob : "").replace("T00:00:00", ""))
    req.INPUT_02 = this.WIFIsubf.WIFILSDate.value;
    req.INPUT_03 = this.WIFIsubf.WIFILIRate.value;
    req.INPUT_04 = this.datef.format(this.WIFIsubf.WIFILDOPI.value);
    req.INPUT_05 = this.WIFIsubf.WILIQPeriod.value;
    req.INPUT_06 = this.WIFIsubf.WIFILaDate.value;
    req.INPUT_07 = this.WIFIsubf.WIFIAMT.value;
    req.INPUT_08 = this.WIFIsubf.WIFIHLUNID.value;
    req.INPUT_09 = "1";
    req.INPUT_10 = this.WIFIsubf.WiFremarks.value;
    req.INPUT_11 = this.loguserrole;
    req.INPUT_12 = this.WIFIsubf.WIFIHREQID.value;
    req.INPUT_13 = this.WIFIsubf.WILIFYEAR.value;
    req.INPUT_14 = this.WIFIsubf.WIFQIDate.value;
    //alert(this.Lsubf.WHPRAMT.value);
    req.INPUT_16 = "INTREST";
    // req.INPUT_17=this.Lsubf.WHLEMIAMount.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';

    this.service.postData(req, "SaveFWHLREPAYDETAILS").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WIFLoanRepAYAddForm.reset();
        this.WRepayModal.hide(); this.WHLIMODAL.hide();
        Swal.fire("success", d.StatusMessage, "success");
        this.LoadWHLREQDetailsLi();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }
  WIPayAddDetails() {
    this.Wisubmitted = true;
    if (this.WLoanRepAYAddForm.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.WIsubf.WIFSAmount.value;
    req.INPUT_02 = this.WIsubf.WIFLSDate.value;
    req.INPUT_03 = this.WIsubf.WIFLIRate.value;
    req.INPUT_04 = this.datef.format(this.WIsubf.WIFLDOPI.value);
    req.INPUT_06 = this.WIsubf.WIFLaDate.value;
    req.INPUT_08 = this.WIsubf.WIFHLUNID.value;
    req.INPUT_09 = "1";
    req.INPUT_10 = this.WIsubf.Wiremarks.value;
    req.INPUT_11 = this.loguserrole;
    req.INPUT_12 = this.WIsubf.WIFHREQID.value;// this.Lsubf.WHREQID.value;
    // req.INPUT_13 = this.Lsubf.WHTDate.value;
    req.INPUT_14 = this.WIsubf.WIFDate.value;
    req.INPUT_16 = "PRINCIPAL";
    req.INPUT_17 = this.WIsubf.WILEMIAMount.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';

    this.service.postData(req, "SaveFWHLREPAYDETAILS").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WLoanRepAYAddForm.reset();
        this.WRepayModal.hide(); this.WHLIMODAL.hide();
        Swal.fire("success", d.StatusMessage, "success");
        this.LoadWHLREQDetailsLi();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  PayAddDetails() {
    this.Rsubmitted = true;

    if (this.LoanRepAYAddForm.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.Lsubf.WHSAmount.value;
    //this.datef.parse((empdata.dob ? empdata.dob : "").replace("T00:00:00", ""))
    req.INPUT_02 = this.Lsubf.WHLSDate.value;
    req.INPUT_03 = this.Lsubf.WHLIRate.value;
    req.INPUT_04 = this.datef.format(this.Lsubf.WHLDOPI.value);
    req.INPUT_05 = this.Lsubf.WHLQPeriod.value;
    req.INPUT_06 = this.Lsubf.WHFDate.value;
    req.INPUT_07 = this.Lsubf.WHLIAMount.value;
    req.INPUT_08 = this.Lsubf.WHLUNID.value;
    req.INPUT_09 = "1";
    req.INPUT_10 = this.Lsubf.remarks.value;
    req.INPUT_11 = this.loguserrole;
    req.INPUT_12 = this.Lsubf.WHREQID.value;
    req.INPUT_13 = this.Lsubf.WHTDate.value;
    req.INPUT_14 = this.Lsubf.WHQENDate.value;
    //alert(this.Lsubf.WHPRAMT.value);
    if (this.Lsubf.WHPRAMT.value > 0 && this.Lsubf.WHLPRECLOSURE.value == "No") {
      req.INPUT_15 = "1";
    }
    else if (this.Lsubf.WHLPRECLOSURE.value == "Yes") {
      req.INPUT_15 = "0";
    }
    else if (this.Lsubf.WHPRAMT.value <= 0) {
      req.INPUT_15 = "0";
    }

    req.INPUT_16 = "INTEREST_PRINICIPAL";
    req.INPUT_17 = this.Lsubf.WHLEMIAMount.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';

    this.service.postData(req, "SaveFWHLREPAYDETAILS").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.LoanRepAYAddForm.reset();
        this.RepayModal.hide(); this.WHLIMODAL.hide();
        Swal.fire("success", d.StatusMessage, "success");
        this.LoadWHLREQDetailsLi();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }


  PFDEPTID: any; PDTYPE: any; POFFICER: any; PTODeptid: any;
  Pushbackstatus(row) {
    this.AppREQID = row.data.requesT_ID;
    this.PFDEPTID = row.data.froM_DEPT_ID;
    this.PDTYPE = row.data.froM_DEPT_TYPE;
    this.POFFICER = row.data.froM_OFFICER_CODE;
    this.PTODeptid = row.data.tO_DEPT_ID;
    this.WHPUSHModal.show();
  }

  CloseWHPUSHModal() {
    this.WHPUSHModal.hide();
  }


  pushsubmit() {
    this.PushSubmit = true;

    if (this.WHpushFORM.invalid) {
      return false;
    }

    Swal.fire({
      title: 'Are you sure ? Do you want to Pushback this WareHouse Request Details.',
      showCancelButton: true,
      confirmButtonText: `Pushback`,
    }).then((result) => {
      if (result.isConfirmed) {
        const req = new InputRequest();  
        req.TYPEID = "112";
        req.INPUT_01 = this.AppREQID;
        req.INPUT_02 = this.PFDEPTID;
        req.INPUT_04 = this.pushf.pushremarks.value;//remarks
        req.INPUT_05 = this.workLocationType;//department type
        req.INPUT_06 = this.POFFICER;//officer code
        req.INPUT_10 = this.PDTYPE;
        req.INPUT_11 = this.PTODeptid;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        this.service.postData(req, "WHSaveemployeeloanApproveDetails").subscribe(data => {
          const empaddarray = data;
          if (empaddarray.StatusCode == "100") {
            this.showloader = false;
            this.WHPUSHModal.hide();
            Swal.fire("success", data.StatusMessage, "success");
            this.LoadWHLREQDetailsLi();
          }
          else {
            this.showloader = false;
            Swal.fire("info", data.StatusMessage, "info");
          }
        },
          error => console.log(error));
      }
      else {
        this.WHPUSHModal.hide();
      }
    })

  }

  get pushf() {
    return this.WHpushFORM.controls;
  }

  WHpushFORM = this.fb.group({
    pushremarks: ['', Validators.required]
  });

  EditBankStatus(row) {
    this.WHAPRFORM.reset();
    const data = row.data;
    this.AppREQID = data.requesT_ID;
    this.appsection = data.froM_DEPARTMENT;
    this.appdesign = data.froM_DESINGNATION;
    this.appofficer = data.froM_OFFICER_NAME;
    this.GETLocationTypes();
    this.WHAPRModal.show();
  }

  hidehistorymasterModal() {
    this.historyempModal.hide();
  }

  WHLoanApprovalpreviewForm = this.fb.group({
    dsApproverej: [''],
    dsSectionName: [''],
    dsDesigName: [''],
    dsOffName: [''],
    ddsoffremarks: [''],
    photo: ['']
  });
  base64sstringpath: any;
  APcertificates() {
    this.base64sstringpath = this.WHLoanApprovalpreviewForm.controls.photo.value;
    this.decryptFile(this.base64sstringpath);
  }
  certificates() {
    this.base64sstringpath = this.subf.WHDOC.value;
    this.decryptFile(this.base64sstringpath);
  }
  Lcertificates() {
    this.base64sstringpath = this.LWHCF.WHLADOC.value;
    this.decryptFile(this.base64sstringpath);
  }
  decryptFile(imagepth: string) {
    if (imagepth) {
      //this.pdf="wwwroot\\MedicalReimbursementRequest\\14-06-2021\\sample_14_06_2021_10_49_59.pdf";
      this.service.decryptFile(imagepth, "DecryptFile")
        .subscribe(data => {
          var ext = imagepth.split('.').pop();
          var filename = imagepth.replace(/^.*[\\\/]/, '');
          if (ext == "pdf") {
            this.downloadPdf(data.docBase64, filename);
          }
          else {
            var newTab = window.open();
            newTab.document.body.innerHTML = '<img src=' + data.docBase64 + ' width="100%" height="100%">';

          }

        },
          error => {
            console.log(error);
          });
    }
    else {

    }
  }


  downloadPdf(base64String, fileName) {
    const source = base64String;//`data:application/pdf;base64,${base64String}`;
    const link = document.createElement("a");
    link.href = source;
    link.download = `${fileName}.pdf`
    link.click();
  }
  // bankname: any; bankholname: any; accno: any; ifsc: any; bankbranch: any;
  statname: any; remarks: any; Preloca: any;
  reqamount: any; empcode: any; empname: any; whcpcty; any; whconstrtaraa: any;
  previewfun(row) {

    // this.forwardeddivs = true;
    const data = row.data;
    this.WHLoanApprovalpreviewForm.controls.photo.setValue(row.data.reQ_DOCUMENT);
    this.AppREQID = data.requesT_ID;
    // this.APREJval = null;
    // this.bankname = data.banK_NAME;
    // this.bankholname = data.accounT_HOLDER_NAME
    // this.accno = data.banK_ACCOUNT_NUM;
    // this.ifsc = data.ifsC_CODE;
    // this.bankbranch = data.banK_BRANCH;
    this.mrPreviewModal.show();
    this.statname = data.statuS_TEXT;
    this.remarks = data.remarks;
    this.reqamount = data.estimatioN_AMOUNT;
    this.empcode = data.froM_OFFICER_CODE;
    this.empname = data.froM_DEPARTMENT;
    this.whcpcty = data.wH_CONS_CAPACITY;
    this.whconstrtaraa = data.wH_CONS_AREA;
    this.Preloca = data.constructioN_LOCATION_NAME;
  }

  hidepreviewTaxModal() {
    this.WHLoanApprovalpreviewForm.reset();
    this.mrPreviewModal.hide();

  }

  History(ROW): void {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = ROW.data.requesT_ID;
    req.INPUT_02 = "HISTORY";
    this.service.postData(req, "GETFinWHCDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.historylist = d.Details; this.historyempModal.show();
      }
      else {
        this.showloader = false; this.historylist = null;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));



    //this.requestid = ROW.data.requesT_ID;
    //this.showloader = true;
    // const data = row.rowData;
    // const req = new InputRequest();  
    // this.showloader = true;
    // req.INPUT_01 = ROW.data.requesT_ID;

    // this.service.postData(req, "GetWhhistory").subscribe(data => {
    //   this.showloader = false;
    //   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
    //     this.historyempModal.show();
    //     this.historylist = data.Details;
    //   }
    //   else {
    //     this.historylist = null;
    //     this.showloader = false;
    //     Swal.fire("info", "No History Found", "info");
    //   }
    // },
    //   error => console.log(error));
  }


  GETLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.APRLocTli = data.Details;
      }
    },
      error => console.log(error));
  }

  APRLOCchange() {
    this.APRLoadSections();
  }


  APRLoadSections() {
    this.APRForli = null; this.APRDesigli = null; this.APREMPli = null;
    this.aprf.dsSectionName.setValue('');
    this.aprf.dsDesigName.setValue('');
    this.aprf.dsOffName.setValue('');
    const req = new InputRequest();  
    req.INPUT_01 = this.aprf.loctionName.value;
    this.service.postData(req, "Getregionsections").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.APRForli = data.Details;
      }
    },
      error => console.log(error));
  }

  Aprsectionchange() {
    this.Aprgetdesignations();
  }

  Aprgetdesignations() {
    this.APRDesigli = null; this.APREMPli = null;
    this.aprf.dsDesigName.setValue('');
    this.aprf.dsOffName.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.INPUT_01 = this.aprf.loctionName.value;
    req.INPUT_02 = this.aprf.dsSectionName.value;
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.APRDesigli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.APRDesigli = null;
      }
    },
      error => console.log(error));

  }


  APRdesignch() {
    this.APREMPli = null; this.aprf.dsOffName.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.aprf.dsDesigName.value;
    req.INPUT_02 = this.aprf.dsSectionName.value;
    req.INPUT_03 = this.aprf.loctionName.value;
    req.USER_NAME = this.logUsercode;

    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.APREMPli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.APREMPli = null;
      }
    },
      error => console.log(error));
  }

  dsApproverejch() {
    if (this.aprf.dsApproverej.value == "1") {
      this.Rejhide = true;
    }
    else if (this.aprf.dsApproverej.value == "0") {
      this.Rejhide = false;
    }
  }

 

  Aprejsubmit() {

    this.APRSubmit = true;

    const req = new InputRequest();  

    if (this.aprf.dsApproverej.value == "" || this.aprf.dsApproverej.value == null || this.aprf.dsApproverej.value == undefined) {
      Swal.fire("info", "Please select Approve or Reject", "info"); return;
    }
    if (this.aprf.dsApproverej.value == "1") {

      if (this.aprf.loctionName.value == "" || this.aprf.loctionName.value == null || this.aprf.loctionName.value == undefined) {
        Swal.fire("info", "Please select location type", "info"); return;
      }
      if (this.aprf.dsSectionName.value == "" || this.aprf.dsSectionName.value == null || this.aprf.dsSectionName.value == undefined) {
        Swal.fire("info", "Please select Section", "info"); return;
      }
      if (this.aprf.dsDesigName.value == "" || this.aprf.dsDesigName.value == null || this.aprf.dsDesigName.value == undefined) {
        Swal.fire("info", "Please select Designation", "info"); return;
      }
      if (this.aprf.dsOffName.value == "" || this.aprf.dsOffName.value == null || this.aprf.dsOffName.value == undefined) {
        Swal.fire("info", "Please select Employee Name", "info"); return;
      }

      req.TYPEID = "108";
      req.INPUT_01 = this.AppREQID;
      req.INPUT_02 = this.aprf.dsSectionName.value;
      req.INPUT_04 = this.aprf.dsoffremarks.value;
      req.INPUT_05 = this.aprf.loctionName.value;
      req.INPUT_06 = this.aprf.dsOffName.value;
      req.INPUT_07 = this.workLocationType;
    }
    if (this.aprf.dsApproverej.value == "0") {
      req.TYPEID = "109";
      req.INPUT_01 = this.AppREQID;
      if (this.workLocationType.toUpperCase() == "HEAD OFFICE") {
        req.INPUT_02 = this.SecCode;
      }
      else {
        req.INPUT_02 = this.workLocationCode;
      }
      // req.INPUT_02 = this.SecCode;
      req.INPUT_04 = this.aprf.dsoffremarks.value;
      req.INPUT_05 = this.workLocationType;
    }

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "WHSaveemployeeloanApproveDetails").subscribe(data => {
      const empaddarray = data;
      if (empaddarray.StatusCode == "100") {
        this.showloader = false;this.LoadWHLREQDetailsLi();
        this.WHAPRModal.hide();
        Swal.fire("success", data.StatusMessage, "success");
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }


  SClosemodal() {
    this.sendModal.hide();
  }
  CloseWHCANModal() {
    this.WHCANModal.hide();
  }
  LoadWHCDetailsLi() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.logUsercode;
    req.INPUT_02 = "REQUEST";
    this.service.postData(req, "GETFinWHCDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHCDetailsLi = d.Details;
        this.gridApi.setRowData(this.WHCDetailsLi);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }


  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center histClick" || params.event.target.classList.value == "fa fa-eye") {
        this.LoadHSDetailsLi();
      }
      if (params.event.target.classList.value == "dropdown-item text-center SendClick" || params.event.target.classList.value == "fa fa-close") {
        this.SendStatus(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center cancelClick" || params.event.target.classList.value == "fa fa-close") {
        this.CancelStatus(params);
      }
    }
  }

  SendStatus(row) {
    this.SREQID = row.data.requesT_ID;
    this.SLoadLocationTypes();
    this.sendModal.show();
  }

  CancelStatus(row) {
    this.CAREQID = row.data.requesT_ID;
    this.WHCANModal.show();
  }


  get Senf() {
    return this.EsendForm.controls;
  }
  EsendForm = this.fb.group({
    SWorkLocType: ['', Validators.required],
    SFORWardTO: ['', Validators.required],
    SODesign: ['', Validators.required],
    SOFFICER: ['', Validators.required],
    Sremarks: ['', Validators.required]
  });

  get canf() {
    return this.WHCanFORM.controls;
  }
  WHCanFORM = this.fb.group({
    Canremarks: ['', Validators.required]
  });

  Cansubmit() {

    this.cansubmit = true;
    if (this.WHCanFORM.invalid) {
      return false;
    }
    Swal.fire({
      title: 'Are you sure ? Do you want to Cancel this WareHouse Request Details.',
      showCancelButton: true,
      confirmButtonText: `Yes`,
    }).then((result) => {
      if (result.isConfirmed) {
        this.showloader = true;
        const req = new InputRequest();  
        req.TYPEID = "114";
        req.INPUT_01 = this.CAREQID;// this.REQID;
        //req.INPUT_02 = this.Senf.SFORWardTO.value; // TO scode
        req.INPUT_04 = this.canf.Canremarks.value; // this.pushf.pushremarks.value;//remarks
        req.INPUT_05 = this.workLocationType; //
        // req.INPUT_06 = this.Senf.SOFFICER.value; //to Officer code
        // req.INPUT_10 = this.Senf.SWorkLocType.value;   // to department type
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        this.service.postData(req, "WHSaveemployeeloanApproveDetails").subscribe(data => {
          const empaddarray = data;
          if (empaddarray.StatusCode == "100") {
            this.showloader = false;
            this.WHCanFORM.reset();
            this.WHCANModal.hide(); this.LoadWHCDetailsLi();
            Swal.fire("success", data.StatusMessage, "success");
          }
          else {
            this.showloader = false;
            Swal.fire("info", data.StatusMessage, "info");
          }
        },
          error => console.log(error));

      }
      else {
        this.WHCanFORM.reset();
        this.WHCANModal.hide();
      }
    })

  }
  sendDetails() {
    this.Sesubmit = true;
    if (this.EsendForm.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "113";
    req.INPUT_01 = this.SREQID;// this.REQID;
    req.INPUT_02 = this.Senf.SFORWardTO.value; // TO scode
    req.INPUT_04 = this.Senf.Sremarks.value; // this.pushf.pushremarks.value;//remarks
    req.INPUT_05 = this.workLocationType; //
    req.INPUT_06 = this.Senf.SOFFICER.value; //to Officer code
    req.INPUT_10 = this.Senf.SWorkLocType.value;   // to department type
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "WHSaveemployeeloanApproveDetails").subscribe(data => {
      const empaddarray = data;
      if (empaddarray.StatusCode == "100") {
        this.showloader = false;
        this.EsendForm.reset();
        this.sendModal.hide(); this.LoadWHCDetailsLi();
        Swal.fire("success", data.StatusMessage, "success");
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }
  FDPAGEClick(row) {
    // sessionStorage.setItem("WHID", row.data.requesT_ID);
    // sessionStorage.setItem("WHLOCID", row.data.wH_LOCATION_ID);
    // this.router.navigate(['/WHLFDDetails']);
    this.FDREQID = ""; this.FDLOCID = "";
    this.FDREQID = row.data.requesT_ID;
    this.FDLOCID = row.data.wH_LOCATION_ID;
    
    this.WHFDAddForm.reset();
    this.LoadFromBankMasters();
    this.FDaddModal.show();
    //this.LoadFDDetails();
  }

  FDMAMTClick(row) {
    this.FDREQID = ""; this.FDLOCID = "";
    this.FDREQID = row.data.requesT_ID;
    this.FDLOCID = row.data.wH_LOCATION_ID;


   // this.LoadFDDetails();

   this.showloader = true; this.FDDetailsLi = []; //this.Addshow = true;
   const req = new InputRequest();  
   req.INPUT_01 = this.logUsercode;
   req.INPUT_02 = this.FDREQID;
   this.service.postData(req, "GETFWHLFDDetails").subscribe(d => {
     if (d.StatusCode === 100) {
       this.showloader = false;
       this.FDDetailsLi = d.Details;
      // this.FDgridApi.setRowData(this.FDDetailsLi);
       //this.Addshow = false;
       this.UHCF.FDDebitDate.setValue(this.FDDetailsLi[0].fD_DEBIT_DATE);
       this.UHCF.FDFBANK.setValue(this.FDDetailsLi[0].froM_ACCOUNT);
       this.UHCF.FDTOBANK.setValue(this.FDDetailsLi[0].tO_ACCCOUNT);
       this.UHCF.FDFDRNUM.setValue(this.FDDetailsLi[0].fdR_NUMBER);
       this.UHCF.FDAMOUNT.setValue(this.FDDetailsLi[0].amount);
       this.UHCF.FDMAPERIOD.setValue(this.FDDetailsLi[0].maturitY_PERIOD);
       this.UHCF.FDREFNUM.setValue(this.FDDetailsLi[0].fD_REFERENCE_ID);
       this.UHCF.WHLPRECLOSURE.setValue("No");
       const req = new InputRequest();  
       req.INPUT_01 = this.FDDetailsLi[0].fD_REFERENCE_ID;
       this.service.postData(req, "GETFWHLFDMonths").subscribe(d => {
         if (d.StatusCode === 100) {
           this.MAMTSH = true;
         }
         else {
           this.MAMTSH = false;
           Swal.fire("info", "Maturity Period not completed yet.", "info");
         }
       }, error => console.log(error));
       this.UPDModal.show();
     }
     else {
       this.showloader = false;
       Swal.fire("info", d.StatusMessage, "info");
     }
   }, error => console.log(error));
    //this.WHLFMODAL.show();
  }

  FDViewClick(row) {
    this.FDREQID = row.data.requesT_ID;
    this.FDLOCID = row.data.wH_LOCATION_ID;
    this.LoadFDDetails();
    this.WHLFMODAL.show();
  }

  LoanPageclick(row) {
    // sessionStorage.setItem("WHID", row.data.requesT_ID);
    // sessionStorage.setItem("WHLOCID", row.data.wH_LOCATION_ID);
    // this.router.navigate(['/WHCLoanDetails']);

    this.LWREQID = row.data.requesT_ID;
    this.LWLOCID = row.data.wH_LOCATION_ID;
    
    this.Lsubf.WHLPRECLOSURE.setValue('No');
    this.WHCLoanAddForm.reset();
    this.LoadWHDRPDetailsLi();
    this.LoadBankMasters();
    this.LaddModal.show();
    //this.LoadLoanGet();
  }
  LoanEMRepayclick(row) {
    this.LWREQID = row.data.requesT_ID;
    this.LWLOCID = row.data.wH_LOCATION_ID;

    this.LoadLoanGet();

    this.WHLIMODAL.show();
  }
  VClosemodal() {
    this.VModal.hide();
    this.PreviewClear();
  }
  LClosemodal() {
    this.LaddModal.hide();
  }
  Lpreviewclear() {
    this.Pschemtype = "";
    this.PApproveddate = "";
    this.PSanctioneddate = "";
    this.PCreateddate = "";
    this.PSanctionamt = "";
    this.PAPPbank = "";
    this.PRECBank = "";
    this.PTotlTenure = "";
    this.PInterrate = "";
    this.PPrinRtype = "";
    this.PInterRtype = "";
    this.PMortgage = "";
    this.PLPIFSC = "";
    this.PLPHNAME = ""; this.PLPBANANUM = "";
    this.PLPBANKNAME = ""; this.PLPBBNAME = "";
    this.PLRIFSC = "";
    this.PLRHNAME = ""; this.PLRBANANUM = "";
    this.PLRBANKNAME = ""; this.PLRBBNAME = "";
    this.PLDOC = ""; this.PREMARKS = "";
  }

  LVClosemodal() {
    this.LVModal.hide();
    this.Lpreviewclear();
  }
  PEClosemodal() {
    this.PREEMIMODAL.hide();
  }
  pincodech() {
    if (this.subf.WHPincode.value.length == "6") {
      if (this.subf.AddRegion.value == "" || this.subf.AddRegion.value == null || this.subf.AddRegion.value == undefined) {
        Swal.fire("info", "Please select Region", "info"); return;
      }
      else {
        this.showloader = true;
        const req = new InputRequest();  
        req.INPUT_01 = this.subf.WHPincode.value;
        req.INPUT_02 = this.subf.AddRegion.value;
        this.service.postData(req, "GetPincodeDetails").subscribe(d => {
          if (d.StatusCode == "100") {
            this.Pincodedata = d.Details;
            this.PDIST = this.Pincodedata[0].districT_CODE.toString();
            this.PMAND = this.Pincodedata[0].mmC_CODE.toString();
            this.PURFLAG = this.Pincodedata[0].id.toString();
            this.GetDistrictslist();
          }
          else {
            this.showloader = false;
            Swal.fire("info", d.StatusMessage, "info");
            this.PDIST = ""; this.PMAND = ""; this.PURFLAG = "";
            this.subf.AddRu.enable(); this.subf.Addmandal.enable();
            this.GetDistrictslist();
          }
        }, error => console.log(error));
      }
    }
  }

  PreviewClear() {
    this.PRegionId = ""; this.PRegion = ""; this.PPincode = "";
    this.PDISTID = ""; this.PDISTNAME = ""; this.PRUID = "";
    this.PRUNAME = "";
    this.PMANID = "";
    this.PMANNAME = "";
    this.PVILLID = "";
    this.PVIllName = "";
    this.PWHNAME = "";
    this.PLOCNAME = "";
    this.PWHAREA = "";
    this.PWHCAPACITY = "";
    this.PEAMT = "";
    this.PWHLAT = "";
    this.PWHLON = "";
    this.PLOCTYPE = "";
    this.PLOCID = "";
    this.PSOCID = "";
    this.PSOCNAME = "";
    this.PDISGID = "";
    this.PDISGNAME = "";
    this.POFFID = "";
    this.POFFNAME = "";
    this.PDOC = "";
    this.PRemarks = "";
  }

  LoadHSDetailsLi() {
    this.showloader = true;
    const req = new InputRequest();  
    //req.INPUT_01 = this.logUsercode;
    req.INPUT_01 = this.logUsercode;
    req.INPUT_02 = "HISTORY";
    this.service.postData(req, "GETFWHLEMPREQHIST").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.HSDetailsLi = d.Details;
        this.gridApi1.setRowData(this.HSDetailsLi);
        this.PREEMIMODAL.show();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  get subf() { return this.EnggMaintenanceAddForm.controls; }

  EnggMaintenanceAddForm = this.fb.group({
    WHPincode: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.minLength(6), Validators.maxLength(6)]],
    warehousename: ['', [Validators.required, Validators.pattern(this.ALphaPattern), Validators.maxLength(100)]],
    locationname: ['', [Validators.required, Validators.pattern(this.AlphaNumPattern), Validators.maxLength(100)]],
    estimationamount: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(50)]],
    latitude: ['', Validators.required],
    longitude: ['', Validators.required],
    capacity: ['', [Validators.required, Validators.maxLength(10)]],
    remarks: ['', Validators.required],
    AddRegion: ['', Validators.required],
    warehousearea: ['', [Validators.required, Validators.pattern(this.AlphaNumPattern), Validators.maxLength(100)]],
    WHDOC: ['', Validators.required],
    Adddistrict: ['', Validators.required],
    AddRu: ['', Validators.required],
    Addmandal: ['', Validators.required],
    AddVillage: ['', Validators.required],
    WorkLocType: ['', Validators.required],
    FORWardTO: ['', Validators.required],
    ODesign: ['', Validators.required],
    OFFICER: ['', Validators.required]
    // Base64Image:[''],
    // StockDOC:[''],
    // ImagePath:[''],
    // Editactive:[''],
    // EditReason:['']
  });


  LSubmitAddDetails() {
    // this.submitted = true;
    // if (this.WHCLoanAddForm.invalid) {
    //   return false;
    // }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.datef.format(this.LWHCF.WHCLADate.value);
    req.INPUT_02 = this.LWHCF.WHCLSAmount.value;
    req.INPUT_03 = this.LWHCF.AddLABank.value;
    req.INPUT_04 = this.LWHCF.WHLBAnumber.value;
    req.INPUT_05 = this.LWHCF.WHLBIFSC.value;
    req.INPUT_06 = this.LWHCF.WHLBBname.value;
    req.INPUT_07 = this.LWHCF.WHLIRate.value;
    req.INPUT_08 = this.LWHCF.AddLRSType.value;
    req.INPUT_09 = this.LWHCF.WHLADOC.value;
    req.INPUT_10 = '1';
    req.INPUT_11 = this.LWHCF.FDWHRemarks.value;
    req.INPUT_12 = this.logUsercode;
    req.INPUT_13 = this.LWHCF.AddLTSType.value;
    req.INPUT_14 = this.datef.format(this.LWHCF.WHCLSDate.value);
    req.INPUT_18 = this.LWHCF.WHLAHName.value;
    req.INPUT_19 = this.LWHCF.AddMORTType.value;
    req.INPUT_20 = this.LWHCF.WHLRBAnumber.value;
    req.INPUT_21 = this.LWHCF.WHLRBIFSC.value;
    req.INPUT_22 = this.LWHCF.WHLRBname.value;
    req.INPUT_23 = this.LWHCF.WHLRBBname.value;
    req.INPUT_24 = this.LWHCF.AccountHName.value;
    req.INPUT_25 = this.QTvalue;
    req.INPUT_26 = this.LWREQID;
    // req.INPUT_27 = this.WHCF.FDWHLRBAnumber.value;
    // req.INPUT_28 = this.WHCF.FDWHLRBIFSC.value;
    // req.INPUT_29 = this.WHCF.FDWHLRBname.value;
    // req.INPUT_30 = this.WHCF.FDWHLRBBname.value;
    req.INPUT_31 = this.LWLOCID;
    req.INPUT_32 = this.LWHCF.WHMORADOC.value;
    req.INPUT_33 = this.LWHCF.WHCLSCHTYPE.value;
    req.INPUT_34 = this.datef.format(this.LWHCF.WHCLCRDDate.value);
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'Web';

    this.service.postData(req, "SaveFWHCLoanDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHCLoanAddForm.reset(); this.LVModal.hide();
        this.LaddModal.hide(); this.LoadWHLREQDetailsLi();
        Swal.fire("success", d.StatusMessage, "success");
        this.Lpreviewclear();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
    }, error => console.log(error));
  }

  Addwarehousecons() {
    this.Regionli = null;
    this.Distli = null;
    this.RUli = null;
    this.Mandalli = null;
    this.EnggMaintenanceAddForm.reset();
    // alert(sessionStorage.getItem("logUserworkLocationtype"));
    this.LoadRegions();
    this.addModal.show();
  }

  LoadRegions() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "REGIONAL";
    //this.service.postData(req, "GetDEEODetails").subscribe(data => {
    this.service.getData("GetWHRegionslist").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Regionli = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");

      }
    }, error => console.log(error));
  }

  GetDistrictslist() {
    this.showloader = true;
    this.Distli = null; this.RUli = null; this.Mandalli = null; this.Villageli = null;
    this.subf.Adddistrict.setValue('');
    this.subf.AddRu.setValue(''); this.subf.Addmandal.setValue(''); this.subf.AddVillage.setValue('');
    this.subf.Adddistrict.enable();
    const req = new InputRequest();  
    req.INPUT_01 = this.subf.AddRegion.value;

    //this.service.postData(req, "GetRegionDistricts").subscribe(d => {
    this.service.postData(req, "GetFWHDistrictlist").subscribe(d => {
      if (d.StatusCode == "100") {
        this.Distli = d.Details;
        if (this.PDIST != "" && this.PDIST != null && this.PDIST != undefined) {
          this.subf.Adddistrict.setValue(this.PDIST);
          this.subf.Adddistrict.disable();
          this.GetRuralUrban();
        }
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
    }, error => console.log(error));
  }

  GetRuralUrban() {
    this.showloader = true;
    this.RUli = null; this.Mandalli = null; this.Villageli = null;
    this.subf.AddRu.setValue(''); this.subf.Addmandal.setValue(''); this.subf.AddVillage.setValue('');
    this.subf.AddRu.enable();
    this.service.getData("GetFWHRUlist").subscribe(d => {
      if (d.StatusCode == "100") {
        this.RUli = d.Details;
        this.showloader = false;
        if (this.PURFLAG != "" && this.PURFLAG != null && this.PURFLAG != undefined) {
          this.subf.AddRu.setValue(this.PURFLAG);
          this.subf.AddRu.disable();
          this.Getmandallist();
        }
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
    }, error => console.log(error));
  }
  Getmandallist() {
    this.showloader = true;
    this.Mandalli = null; this.Villageli = null;
    this.subf.Addmandal.setValue(''); this.subf.AddVillage.setValue('');
    this.subf.Addmandal.enable();
    const req = new InputRequest();  
    req.INPUT_01 = this.subf.AddRu.value;
    req.INPUT_02 = this.subf.Adddistrict.value;
    this.service.postData(req, "GetMandlas").subscribe(d => {
      //this.service.postData(req, "GetFWHMandallist").subscribe(d => {
      if (d.StatusCode == "100") {
        this.Mandalli = d.Details; this.subf.Addmandal.enable();
        this.showloader = false;
        if (this.PMAND != "" && this.PMAND != null && this.PMAND != undefined) {
          this.subf.Addmandal.setValue(this.PMAND);
          this.subf.Addmandal.disable();
          this.GetVillagelist();
        }
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
    }, error => console.log(error));
  }
  Getvillages() {
    this.GetVillagelist();
  }
  GetVillagelist() {
    this.showloader = true; this.Villageli = null; this.subf.AddVillage.setValue('');
    const req = new InputRequest();  
    //req.INPUT_01 = this.subf.AddRu.value;
    req.INPUT_02 = this.subf.Adddistrict.value;
    req.INPUT_03 = this.subf.Addmandal.value;
    this.service.postData(req, "GetVillages").subscribe(d => {
      // this.service.postData(req, "GetFWHMandallist").subscribe(d => {
      if (d.StatusCode == "100") {
        this.Villageli = d.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }


  SLoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.SLocTli = data.Details;
      }
    },
      error => console.log(error));
  }

  SLocationChange() {
    this.SLoadSections();
  }


  SLoadSections() {
    this.SFORWdli = null; this.SDesignli = null; this.SOffersli = null;
    this.Senf.SFORWardTO.setValue('');
    this.Senf.SODesign.setValue('');
    this.Senf.SOFFICER.setValue('');
    const req = new InputRequest();  
    req.INPUT_01 = this.Senf.SWorkLocType.value;
    this.service.postData(req, "Getregionsections").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.SFORWdli = data.Details;
      }
    },
      error => console.log(error));
  }

  Ssectionchange() {
    this.Sgetdesignations();
  }


  Sgetdesignations() {
    this.SDesignli = null; this.SOffersli = null;
    this.Senf.SODesign.setValue('');
    this.Senf.SOFFICER.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.INPUT_01 = this.Senf.SWorkLocType.value;
    req.INPUT_02 = this.Senf.SFORWardTO.value;
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.SDesignli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.SDesignli = null;
      }
    },
      error => console.log(error));

  }


  Sloadofficers() {
    this.SOffersli = null; this.Senf.SOFFICER.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.Senf.SODesign.value;
    req.INPUT_02 = this.Senf.SFORWardTO.value;
    req.INPUT_03 = this.Senf.SWorkLocType.value;
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.SOffersli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.SOffersli = null;
      }
    },
      error => console.log(error));
  }


  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.LocTli = data.Details;
      }
    },
      error => console.log(error));
  }

  LocationChange() {
    this.LoadSections();
  }


  LoadSections() {
    this.FORWdli = null; this.Designli = null; this.Offersli = null;
    this.subf.FORWardTO.setValue('');
    this.subf.ODesign.setValue('');
    this.subf.OFFICER.setValue('');
    const req = new InputRequest();  
    req.INPUT_01 = this.subf.WorkLocType.value;
    this.service.postData(req, "Getregionsections").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.FORWdli = data.Details;
      }
    },
      error => console.log(error));
  }

  sectionchange() {
    this.getdesignations();
  }


  getdesignations() {
    this.Designli = null; this.Offersli = null;
    this.subf.ODesign.setValue('');
    this.subf.OFFICER.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.INPUT_01 = this.subf.WorkLocType.value;
    req.INPUT_02 = this.subf.FORWardTO.value;
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Designli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Designli = null;
      }
    },
      error => console.log(error));

  }


  loadofficers() {
    this.Offersli = null; this.subf.OFFICER.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.subf.ODesign.value;
    req.INPUT_02 = this.subf.FORWardTO.value;
    req.INPUT_03 = this.subf.WorkLocType.value;
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Offersli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Offersli = null;
      }
    },
      error => console.log(error));
  }


  Closemodal() {
    this.Regionli = null;
    this.Distli = null;
    this.RUli = null;
    this.Mandalli = null;
    this.EnggMaintenanceAddForm.reset();
    this.addModal.hide();
  }

  get WHCF() {
    return this.WHFDAddForm.controls;
  }
  WHFDAddForm = this.fb.group({
    FrombkName: ['', Validators.required],
    WHDebitDate: ['', Validators.required],
    TobkName: ['', Validators.required],
    WHFDRNUM: ['', [Validators.required, Validators.pattern(this.AlphaNumPattern), Validators.maxLength(15)]],
    WHAmount: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(50)]],
    WHMPINM: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(3)]],
    // WHMPAMOUNT: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(50)]],
    FDWHRemarks: ['', Validators.required]
  });

  get UHCF() {
    return this.WHFDUPDForm.controls;
  }

  WHFDUPDForm = this.fb.group({
    FDDebitDate: ['', Validators.required],
    FDFBANK: ['', Validators.required],
    FDTOBANK: ['', Validators.required],
    FDFDRNUM: ['', Validators.required],
    FDAMOUNT: ['', Validators.required],
    FDMAPERIOD: ['', Validators.required],
    WHMPAMOUNT: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(50)]],
    FDRemarks: ['', Validators.required],
    WHLPRECLOSURE: [],
    FDREFNUM: []
  });



  PreviewDetails() {

    this.submitted = true;
    if (this.EnggMaintenanceAddForm.invalid) {
      return false;
    }

    for (let i = 0; i <= this.Regionli.length - 1; i++) {
      if (this.Regionli[i].regioN_CODE == this.subf.AddRegion.value) {
        this.PRegionId = this.Regionli[i].regioN_CODE;
        this.PRegion = this.Regionli[i].region;
        break;
      }
    }
    for (let i = 0; i <= this.Distli.length - 1; i++) {
      if (this.Distli[i].districT_CODE == this.subf.Adddistrict.value) {
        this.PDISTID = this.Distli[i].districT_CODE;
        this.PDISTNAME = this.Distli[i].districT_NAME;
        break;
      }
    }
    for (let i = 0; i <= this.RUli.length - 1; i++) {
      if (this.RUli[i].id == this.subf.AddRu.value) {
        this.PRUID = this.RUli[i].id;
        this.PRUNAME = this.RUli[i].urbaN_RURAL;
        break;
      }
    }
    for (let i = 0; i <= this.Mandalli.length - 1; i++) {
      if (this.Mandalli[i].mmC_CODE == this.subf.Addmandal.value) {
        this.PMANID = this.Mandalli[i].mmC_CODE;
        this.PMANNAME = this.Mandalli[i].mmC_NAME;
        break;
      }
    }
    for (let i = 0; i <= this.Villageli.length - 1; i++) {
      if (this.Villageli[i].warD_VILLAGE_CODE == this.subf.AddVillage.value) {
        this.PVILLID = this.Villageli[i].warD_VILLAGE_CODE;
        this.PVIllName = this.Villageli[i].warD_VILLAGE_NAME;
        break;
      }
    }
    for (let i = 0; i <= this.LocTli.length - 1; i++) {
      if (this.LocTli[i].worK_LOCATION == this.subf.WorkLocType.value) {
        this.PLOCID = this.LocTli[i].worK_LOCATION;
        this.PLOCTYPE = this.LocTli[i].worK_LOCATION;
        break;
      }
    }
    for (let i = 0; i <= this.FORWdli.length - 1; i++) {
      if (this.FORWdli[i].id == this.subf.FORWardTO.value) {
        this.PSOCID = this.FORWdli[i].id;
        this.PSOCNAME = this.FORWdli[i].locatioN_NAME;
        break;
      }
    }

    for (let i = 0; i <= this.Designli.length - 1; i++) {
      if (this.Designli[i].designatioN_ID == this.subf.ODesign.value) {
        this.PDISGID = this.Designli[i].designatioN_ID;
        this.PDISGNAME = this.Designli[i].officeR_DESIGNATION;
        break;
      }
    }

    for (let i = 0; i <= this.Offersli.length - 1; i++) {
      if (this.Offersli[i].emP_CODE == this.subf.OFFICER.value) {
        this.POFFID = this.Offersli[i].emP_CODE;
        this.POFFNAME = this.Offersli[i].officeR_NAME;
        break;
      }
    }

    this.PPincode = this.subf.WHPincode.value;
    this.PWHNAME = this.subf.warehousename.value;
    this.PLOCNAME = this.subf.locationname.value;
    this.PWHAREA = this.subf.warehousearea.value;
    this.PWHCAPACITY = this.subf.capacity.value;
    this.PEAMT = this.subf.estimationamount.value;
    this.PWHLAT = this.subf.latitude.value;
    this.PWHLON = this.subf.longitude.value;
    this.PDOC = this.subf.WHDOC.value;
    this.PRemarks = this.subf.remarks.value;

    this.VModal.show();
  }

  SubmitAddDetails() {


    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.subf.warehousename.value;
    req.INPUT_02 = this.subf.locationname.value;
    req.INPUT_03 = this.subf.estimationamount.value;
    req.INPUT_04 = this.subf.latitude.value;
    req.INPUT_05 = this.subf.longitude.value;
    req.INPUT_06 = this.subf.WHDOC.value;
    req.INPUT_07 = this.subf.warehousearea.value;
    req.INPUT_08 = this.subf.capacity.value;
    req.INPUT_09 = this.subf.Adddistrict.value;
    req.INPUT_10 = this.subf.Addmandal.value;
    req.INPUT_11 = this.subf.AddRegion.value;
    req.INPUT_12 = this.subf.remarks.value;
    req.INPUT_13 = this.loguserrole;
    req.INPUT_14 = this.subf.WHPincode.value;
    req.INPUT_15 = this.subf.AddVillage.value;
    req.INPUT_16 = this.workLocationType;
    req.INPUT_17 = this.SecCode;
    req.INPUT_18 = this.logUsercode;
    req.INPUT_19 = this.subf.WorkLocType.value;
    req.INPUT_20 = this.subf.FORWardTO.value;
    req.INPUT_21 = this.subf.OFFICER.value;
    req.INPUT_22 = "0";
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'Web';
    this.service.postData(req, "SaveFinWHCDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.EnggMaintenanceAddForm.reset();
        this.VModal.hide();
        this.addModal.hide(); this.PreviewClear();
        Swal.fire("success", d.StatusMessage, "success");
        this.LoadWHCDetailsLi();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
    }, error => console.log(error));
  }

  uploadFile(event) {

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

      if (filesize > 10615705) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "WHLoanAgreement");

      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            //this.seldoctype = '';
            this.progress = 0;
            this.doc_change=false;

            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{
          if (event.type === HttpEventType.UploadProgress)
            this.progress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.doc_change = true;
            this.message = 'Upload success.';
            this.uploadFinished(event.body, "DOC");
          }
        }

        });


    }
  };

  public uploadFinished = (event, doctype) => {
    if (doctype == 'DOC')
      this.LWHCF.WHLADOC.setValue(event.fullPath);
  }

  MuploadFile(event) {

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

      if (filesize > 10615705) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "WHCLoanDetails");

      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            //this.seldoctype = '';
            this.Mprogress = 0;
            this.doc_change1=false;

            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{
          if (event.type === HttpEventType.UploadProgress)
            this.Mprogress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.doc_change1 = true;
            this.Mmessage = 'Upload success.';
            this.muploadFinished(event.body, "DOC");
          }
        }
        });
    }
  };

  public muploadFinished = (event, doctype) => {
    if (doctype == 'DOC')
      this.LWHCF.WHMORADOC.setValue(event.fullPath);
  }

  Rprogress: number;
  Rmessage: string; Rdoc_change1: boolean = false;

  RuploadFile(event) {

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

      if (filesize > 10615705) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "WHConstructionRequest");

      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            //this.seldoctype = '';
            this.Rprogress = 0;
            this.Rdoc_change1=false;

            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{
          if (event.type === HttpEventType.UploadProgress)
            this.Rprogress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.Rdoc_change1 = true;
            this.Rmessage = 'Upload success.';
            this.RuploadFinished(event.body, "DOC");
          }
        }
        });
    }
  };


  public RuploadFinished = (event, doctype) => {
    if (doctype == 'DOC')
      this.subf.WHDOC.setValue(event.fullPath);
  }

  pagechange(page){
    if(page == "rfp")
    {
      //this.router.navigate(['/RFPApproveReject']);
      window.location.href = this.service.sidemenuurl + '/RFPApproveReject';
    }
    else if(page == "wcd")
    {
      
      //this.router.navigate(['/WHConstructionRequestRFP']);
      window.location.href = this.service.sidemenuurl + '/WHConstructionRequestRFP';
    }
    else if(page == "wcr")
    {
      
      //this.router.navigate(['/WHConstructionRequest']);
      window.location.href = this.service.sidemenuurl + '/WHConstructionRequest';
    }
    else if(page == "loan")
    {
      
      
    }
    else if(page == "l1")
    {
      
      //this.router.navigate(['/AssignL1']);
      window.location.href = this.service.sidemenuurl + '/AssignL1';
    }
    else if(page == "pwcr")
    {
      
      //this.router.navigate(['/WarehouseConstructionPayment']);
      window.location.href = this.service.sidemenuurl + '/WarehouseConstructionPayment';
    }
  }
}
