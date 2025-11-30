import { Component, OnInit, ViewChild, EventEmitter, Output, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest, InvoiceInputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { EMPButtonRendererComponent } from 'src/app/custome-directives/Empbutton-renderer.component';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { DomSanitizer } from '@angular/platform-browser';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Pipe, PipeTransform } from '@angular/core';
import 'jspdf-autotable';

@Component({
  selector: 'app-invoices',
  templateUrl: './invoicesApproval.component.html',
  styleUrls: ['./invoicesApproval.component.css']
})


export class InvoicesApprovalComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  worklocationtype: string = sessionStorage.getItem("logUserworkLocationtype");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  isWHManager: string = sessionStorage.getItem("isWHManager");
  logUserworkLocationName: string = sessionStorage.getItem("logUserworkLocationName");


  gridApi: any;
  gridColumnApi: any;
  gridApi1: any;
  gridColumnApi1: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails: any[];
  showloader: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  WHTypelist1: any[];
  whlist1: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  INVOICEFORM: FormGroup;
  INVOICE0108FORM: FormGroup;
  INVOICE0209FORM: FormGroup;
  INVOICE05061213FORM: FormGroup;
  INVOICE14151617FORM: FormGroup;
  INVOICE0310FORM: FormGroup;
  INVOICE07FORM: FormGroup;
  INVOICE0411FORM: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  istable1: boolean = false;
  pdfbtn: boolean = false;
  GstPattern = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$";
  radname: any;
  InvoiceReportForm: FormGroup;
  InvoiceReportForm1: FormGroup;
  @ViewChild('ViewModal') public ViewModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('SaveLevelModal') public SaveLevelModal: ModalDirective;
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Invoice Serial No', width: 200, field: 'invoicE_SERIAL_NO', cellRenderer: 'actionrender' },
    { headerName: 'SAC Code', width: 100, field: 'saC_HSN_CODE' },
        { headerName: 'Name of the Commodity', width: 200, field: 'commoditY_STORED' },
        { headerName: 'Period of Invoice', width: 200, field: 'perioD_OF_INVOICE' },
    { headerName: 'Name of the Region', width: 100, field: 'regioN_NAME' },
    { headerName: 'Name of the Warehouse', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Regional Office Status', width: 100, field: 'rM_STATUS' },
    { headerName: 'Invoice Code', width: 70, field: 'invoicE_CODE' },
    { headerName: 'Date Of Invoice', width: 100, field: 'datE_OF_INVOICE' },
    { headerName: 'Service Receiver Name', width: 150, field: 'sR_NAME' },
        { headerName: 'Invoice Type(B2B/B2C)', width: 150, field: 'invoicE_TYPE' },
        { headerName: 'Service Receiver GST', width: 100, field: 'sR_GSTIN' },
        { headerName: 'Service Receiver Address', width: 200, field: 'sR_ADDRESS' },
        { headerName: 'Service Receiver City', width: 100, field: 'sR_CITY' },

        { headerName: 'Service Receiver State', width: 100, field: 'sR_STATE' },
        { headerName: 'Pincode', width: 100, field: 'pincode' },
        { headerName: 'Taxable Value', width: 100, field: 'totaL_TAXABLE_AMOUNT' },
        { headerName: 'IGST', width: 100, field: 'igst' },
        { headerName: 'CGST', width: 100, field: 'cgst' },
        { headerName: 'SGST', width: 100, field: 'sgst' },
        { headerName: 'Total Invoice Value', width: 100, field: 'totaL_INVOICE_VALUE' },
        { headerName: 'Amount Payable to Contractor(As claimed in the bill given by Contractor)', width: 100, field: 'amounT_PAID_TO_CONTRACTOR' },
        { headerName: 'Supervisory Charges', width: 100, field: 'supervisorY_CHARGES' },
   ];


    columnDefs1 = [
        { headerName: 'S No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: 'Date of Invoice', width: 200, field: 'datE_OF_INVOICE' },
        { headerName: 'Name of the Region', width: 100, field: 'regioN_NAME' },
        { headerName: 'Name of the Warehouse', width: 200, field: 'warehousE_NAME' },
        { headerName: 'Invoice Code', width: 200, field: 'invoicE_CODE' },
        { headerName: 'Invoice Number', width: 200, field: 'invoicE_SERIAL_NO' },
        { headerName: 'HSN/SAC Code', width: 200, field: 'saC_HSN_CODE' },
        { headerName: 'Name of the Commodity', width: 200, field: 'commoditY_STORED' },
        { headerName: 'Regional Office Status', width: 100, field: 'regionaL_OFFICE_STATUS' },
        { headerName: 'Period of Invoice', width: 200, field: 'perioD_OF_INVOICE' },
        //  { headerName: 'Head Office Status', width: 100, field: 'heaD_OFFICE_STATUS' },
        // { headerName: 'Invoice Code', width: 70, field: 'invoicE_CODE' },
        // { headerName: 'Date Of Invoice', width: 100, field: 'datE_OF_INVOICE' },
        // { headerName: 'Month', width: 100, field: 'month' },
        // { headerName: 'Year', width: 100, field: 'year' },
        { headerName: 'Service Receiver Name', width: 150, field: 'sR_NAME' },
        { headerName: 'Invoice Type(B2B/B2C)', width: 150, field: 'invoicE_TYPE' },
        { headerName: 'Service Receiver GST', width: 100, field: 'sR_GSTIN' },
        { headerName: 'Service Receiver Address', width: 200, field: 'sR_ADDRESS' },
        { headerName: 'Service Receiver City', width: 100, field: 'sR_CITY' },
        { headerName: 'Service Receiver State', width: 100, field: 'sR_STATE' },
        { headerName: 'Pincode', width: 100, field: 'pincode' },
        //{ headerName: 'SAC Code', width: 100, field: 'saC_HSN_CODE' },
        { headerName: 'Taxable Value', width: 100, field: 'totaL_TAXABLE_AMOUNT' },
        { headerName: 'IGST', width: 100, field: 'igst' },
        { headerName: 'CGST', width: 100, field: 'cgst' },
        { headerName: 'SGST', width: 100, field: 'sgst' },
        { headerName: 'Total Invoice Value', width: 100, field: 'totaL_INVOICE_VALUE' },
        { headerName: 'Amount Payable to Contractor(As claimed in the bill given by Contractor)', width: 100, field: 'amounT_PAID_TO_CONTRACTOR' },
        { headerName: 'Supervisory Charges', width: 100, field: 'supervisorY_CHARGES' },
    ];
  
  // columnDefs1 = [
  //   { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
  //   { headerName: 'Invoice Serial No', width: 200, field: 'invoicE_SERIAL_NO' },
  //   { headerName: 'Regional Office', width: 100, field: 'regioN_NAME' },
  //   { headerName: 'Regional Office Status', width: 100, field: 'regionaL_OFFICE_STATUS' },
  //   { headerName: 'Head Office Status', width: 100, field: 'heaD_OFFICE_STATUS' },
  //   { headerName: 'Invoice Code', width: 70, field: 'invoicE_CODE' },
  //   { headerName: 'Date Of Invoice', width: 100, field: 'datE_OF_INVOICE' },
  //   { headerName: 'Month', width: 100, field: 'month' },
  //   { headerName: 'Year', width: 100, field: 'year' },
  //   { headerName: 'Service Receiver Name', width: 150, field: 'sR_NAME' },
  //   { headerName: 'Service Receiver Address', width: 200, field: 'sR_ADDRESS' },
  //   { headerName: 'Service Receiver City', width: 100, field: 'sR_CITY' },
  //   { headerName: 'Service Receiver GST', width: 100, field: 'sR_GSTIN' },
  //   { headerName: 'Service Receiver State', width: 100, field: 'sR_STATE' },
  //   { headerName: 'SAC Code', width: 100, field: 'saC_HSN_CODE' },
  //   { headerName: 'Taxable Value', width: 100, field: 'totaL_TAXABLE_AMOUNT' },
  //   { headerName: 'IGST', width: 100, field: 'igst' },
  //   { headerName: 'CGST', width: 100, field: 'cgst' },
  //   { headerName: 'SGST', width: 100, field: 'sgst' },
  //   { headerName: 'Total Invoice Value', width: 100, field: 'totaL_INVOICE_VALUE' },
  // ];

  // amounT_PAID_TO_CONTRACTOR
  // datE_OF_INVOICE
  // gsT_RATE
  
  
  // invoicE_CODE
  // invoicE_SERIAL_NO
  // invoicE_TYPE
  
  // perioD_OF_INVOICE
  // pincode
  
  
  // sR_ADDRESS
  // sR_CITY
  // sR_GSTIN
  // sR_NAME
  // sR_STATE
  // saC_HSN_CODE
  
  // statuS_FLAG
  // supervisorY_CHARGES
  
  
  // warehousE_NAME
  
  

  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,

    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,

    private sanitizer: DomSanitizer

  ) {



    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
    this.icons = {
      filter: ' '
    }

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
      buttonRenderer: EMPButtonRendererComponent,

    }


    let aprrej = "";
    let viewhtml = "";


    let downhtml = "";


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');

        if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") {
          if ((params.data.rM_STATUS == "PENDING")) {
            aprrej = '<span class="dropdown-item text-center Aprrej"><i class="fa fa-check"></i> Approve/Reject</span>';
          }
          else {
            aprrej = "";
          }


        }
        else if (sessionStorage.getItem("logUserworkLocationtype") == "Head Office" && sessionStorage.getItem("logUserSectionID") == '4') {
          if ((params.data.fA_STATUS == "PENDING")) {
            aprrej = '<span class="dropdown-item text-center Aprrej"><i class="fa fa-check"></i> Approve/Reject</span>';
          }
          else {
            aprrej = "";
          }
        }
        else {
          aprrej = "";
        }
        downhtml = '<span class="dropdown-item text-center downClick"><i class="fa fa-download">Download</i></span>';

        viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye">View</i></span>';

        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + aprrej + downhtml +
          '</div>';

        return eSpan3;

      },
    };


  }

  lname: any;
  ngOnInit(): void {

    this.lname = sessionStorage.getItem('logUserworkLocationName');
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.InvoiceReportForm = this.formBuilder.group({
      WHtype: [''],
      Whname: [''],
      ICode: [''],
      month: [''],
      year: [''],
      Region: ['']
    });
    this.InvoiceReportForm1 = this.formBuilder.group({
      WHtype: [''],
      Whname: [''],
      ICode: [''],
      month: [''],
      year: [''],
      Region: ['']
    });
    if (sessionStorage.getItem("logUserworkLocationtype") == "Regional" || sessionStorage.getItem("logUserworkLocationtype") == "Head Office") {
      this.isdiv = true;
      this.radname = "1";
      this.LoadWhDetails('WHTYPE');
      this.LoadWhDetails1('WHTYPE');
    }
    else {
      this.radname = "0";
      this.isdiv = false;
      this.GetDetails();
      this.GetDetails1();
    }
    this.InvoiceCodeGSTMaster();
    this.LoadMonths();
    this.LoadYears();
    this.getregionlist();
  }

  SACtag: boolean = false;
  get invform() { return this.InvoiceReportForm.controls; }
  get invform1() { return this.InvoiceReportForm1.controls; }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.InvoiceRegList);

  }
  Regiontypes:any;
  getregionlist() {
    const req = new InputRequest();
    req.INPUT_01 = "REGIONAL";
    this.showloader = true;
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        debugger
        this.Regiontypes = data.Details;
        if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
          {
            this.RegBool=true;
            this.invform1.Region.patchValue(sessionStorage.getItem("logUserworkLocationCode"));
            this.invform.Region.patchValue(sessionStorage.getItem("logUserworkLocationCode"));
          }
          else{
            this.RegBool=false;
          }
      }
      else {
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }

  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.InvoiceRegList1);

  }
  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center Aprrej" || params.event.target.classList.value == "fa fa-check") {
        this.Approve_Reject(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.View(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center downClick" || params.event.target.classList.value == "fa fa-download") {
        this.Download(params);
      }


    }

  }
  hrefdata: any;
  url: any;
  pdfpath: any;
  base64: any;
  View(params) {

    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "46";
    req.TYPEID = "GET_INVOICE_DATA";
    req.INPUT_01 = params.data.invoicE_SERIAL_NO;
    req.INPUT_02 = params.data.invoicE_CODE;

    this.service.postData(req, "AssetReg46").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        console.log(data.Details);
      }

    },
      error => console.log(error));



    this.service.postData(req, "APSWCMapsInvoiceServiceConsume").subscribe(data => {
      this.showloader = false;
      console.log(data);
      if (data.Status == "Success") {
        let blob: any;
        this.pdfpath = data.CertIssuerData.pdfpath.replace('C:\\websites\\APSWCMaps\\', 'https://uatapswc.ap.gov.in/gowdonmap/')
        console.log(data.CertIssuerData.docBase64);
        //this.base64='data:application/pdf,'+data.CertIssuerData.docBase64;
        if (data.CertIssuerData.docBase64.includes('application/pdf')) {
          blob = this.service.s_sd((data.CertIssuerData.docBase64).split(',')[1], "application/pdf");

        }
        else if (data.CertIssuerData.docBase64.includes('image/png')) {
          blob = this.service.s_sd((data.CertIssuerData.docBase64).split(',')[1], "image/png");

        }
        else if (data.CertIssuerData.docBase64.includes('image/jpg') || data.CertIssuerData.docBase64.includes('image/jpeg')) {
          blob = this.service.s_sd((data.CertIssuerData.docBase64).split(',')[1], "image/jpg");
        }
        else {
          blob = this.service.s_sd((data.CertIssuerData.docBase64), "application/pdf");
        }
        const blobUrl = URL.createObjectURL(blob);
        this.url = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        this.hrefdata = this.url.changingThisBreaksApplicationSecurity;

        window.open(this.hrefdata, '_blank', "width=600,height=600");
        //window.open(this.hrefdata,'_blank');
        this.showloader = false;
        // this.ViewModal.show();
      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));












  }




  Download(params) {

    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "46";
    req.TYPEID = "GET_INVOICE_DATA";
    req.INPUT_01 = params.data.invoicE_SERIAL_NO;
    req.INPUT_02 = params.data.invoicE_CODE;

    this.service.postData(req, "APSWCMapsInvoiceServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.docBase64, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Invoice" + "_" + params.data.invoicE_CODE + "_" + params.data.invoicE_SERIAL_NO + ".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);

        //console.log(data.Details);Base64pdf
        //this.fillPDFData(data.Details[0])
      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));

  }
  Base64return() {
    return this.hrefdata;
  }
  RMFATAG: any;
  Approve_Reject(params) {
    this.RMFATAG = "";
    if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") {
      if (sessionStorage.getItem('logUserrole') != "33" && sessionStorage.getItem('logUserrole') != "2") {
        Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
      }
      if (params.data.rM_STATUS != 'PENDING') {
        Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
      }
      this.RMFATAG = "RM";

    }
    else if (sessionStorage.getItem("logUserworkLocationtype") == "Head Office" && sessionStorage.getItem("logUserSectionID") == '4') {
      if (params.data.rM_STATUS == 'PENDING') {
        Swal.fire('warning', 'RM Approve/Reject Status is Pending', 'warning'); return;
      }
      if (params.data.fA_STATUS != 'PENDING') {
        Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
      }
      this.RMFATAG = "FA";
    }
    else {
      Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
    }

    Swal.fire({
      title: 'Do you want to Approve or Reject the Invoice Code?' + params.data.invoicE_SERIAL_NO,
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Approve',
      denyButtonText: `Reject`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.ApproveRejectSubmit(params, '1');
      } else if (result.isDenied) {
        this.ApproveRejectSubmit(params, '0');
      }
    })
  }

  ApproveRejectSubmit(params, tag) {
    if (this.RMFATAG == "") {
      return false;
    }
    this.Invoicecodes = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "46";
    req.TYPEID = "101";
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = tag;
    req.INPUT_03 = "Remarks";
    req.INPUT_04 = params.data.invoicE_ID;
    req.INPUT_05 = this.RMFATAG;
    req.INPUT_06 = params.data.invoicE_SERIAL_NO;

    this.Invoicecodes = [];
    this.service.postData(req, "AssetReg46").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Status Updated Successfully !!!", 'success');
          this.GetDetails();
          //window.location.href = this.service.sidemenuurl + '/InvoicesApproval';
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
      }
      else {
        Swal.fire('warning', 'Status Updation Failed', 'warning');
      }
    },
      error => console.log(error));
  }

  Invoicecodes: any[];
  InvoiceCodeGSTMaster() {
    this.Invoicecodes = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "41";
    req.TYPEID = "INVOICES_GET";
    this.Invoicecodes = [];
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Invoicecodes = data.Details;
      }
    },
      error => console.log(error));
  }

  mothlist: any[];
  LoadMonths() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.mothlist = data.Details;
      }
    },
      error => console.log(error));
  }



  // LoadWhDetails(val) {

  //   this.showloader = true;
  //   const req = new InputRequest();
  //   req.INPUT_01 = val;
  //   req.INPUT_08 = this.invform.WHtype.value;
  //   this.service.postData(req, "GetWHDetails").subscribe(data => {
  //     this.showloader = false;
  //     if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
  //       if (val == "WHTYPE")
  //         this.WHTypelist = data.Details;
  //       else
  //         this.whlist = data.Details;
  //     }

  //   },
  //     error => console.log(error));


  // }


  LoadWhDetails(val) {
    debugger
    if(this.invform.Region.value == "ALL" && this.invform.WHtype.value == "ALL")
    {
      this.invform.Whname.patchValue("ALL");
    }
    else if(this.invform.Region.value != "ALL" && this.invform.WHtype.value == "ALL")
    {
      const req = new InputRequest();
      req.DIRECTION_ID = "50";
      req.TYPEID = "REGIONAL_OFFICE";
      req.INPUT_01 = "WAREHOUSE";
      req.INPUT_02 = this.invform.Region.value;
      this.showloader = true;
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.whlist = data.Details;
        }
      },
      error => console.log(error));
    }
    else if((this.invform.Region.value == "ALL" && this.invform.WHtype.value != "ALL") || val == "WHTYPE")
    {
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = val;
      req.INPUT_08 = this.invform.WHtype.value;
      this.service.postData(req, "GetWHDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          if (val == "WHTYPE")
            this.WHTypelist = data.Details;
          else
            this.whlist = data.Details;
        }
  
      },
        error => console.log(error));
    }
    else
    {
      const req = new InputRequest();
      req.DIRECTION_ID = "58";
      req.TYPEID = "GET_WAREHOUSES";
      req.INPUT_01 = this.invform.Region.value;
      req.INPUT_02 = this.invform.WHtype.value;
      this.showloader = true;
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.whlist = data.Details;
        }
      },
      error => console.log(error));
    }
  }









  LoadWhDetails1(val) {
    debugger
    if(this.invform1.Region.value == "ALL" && this.invform1.WHtype.value == "ALL")
    {
      this.invform1.Whname.patchValue("ALL");
    }
    else if(this.invform1.Region.value != "ALL" && this.invform1.WHtype.value == "ALL")
    {
      const req = new InputRequest();
      req.DIRECTION_ID = "50";
      req.TYPEID = "REGIONAL_OFFICE";
      req.INPUT_01 = "WAREHOUSE";
      req.INPUT_02 = this.invform1.Region.value;
      this.showloader = true;
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.whlist1 = data.Details;
        }
      },
      error => console.log(error));
    }
    else if((this.invform1.Region.value == "ALL" && this.invform1.WHtype.value != "ALL") || val == "WHTYPE")
    {
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = val;
      req.INPUT_08 = this.invform1.WHtype.value;
      this.service.postData(req, "GetWHDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          if (val == "WHTYPE")
            this.WHTypelist1 = data.Details;
          else
            this.whlist1 = data.Details;
        }
  
      },
        error => console.log(error));
    }
    else
    {
      const req = new InputRequest();
      req.DIRECTION_ID = "58";
      req.TYPEID = "GET_WAREHOUSES";
      req.INPUT_01 = this.invform1.Region.value;
      req.INPUT_02 = this.invform1.WHtype.value;
      this.showloader = true;
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.whlist1 = data.Details;
        }
      },
      error => console.log(error));
    }
  }
  // LoadWhDetails1(val) {



  // }

  LoadWarehouses(val) {
    this.invform.Whname.setValue(null);

    this.istable = false;
    this.LoadWhDetails(val);
  }

  LoadWarehouses1(val) {
    debugger
    this.invform1.Whname.setValue(null);

    this.istable1 = false;
    this.LoadWhDetails1(val);
  }

  

  ISN: any;
  InvoiceRegList: any[];
  InvoiceRegList1: any[];
  GetDetails() {
    this.InvoiceRegList = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "46";
    req.TYPEID = "GET_INVOICE";
    if (sessionStorage.getItem("logUserworkLocationtype") == "Regional" || sessionStorage.getItem("logUserworkLocationtype") == "Head Office") {
      req.INPUT_01 = this.invform.Whname.value == 'ALL' ? null : this.invform.Whname.value;
    }
    else { req.INPUT_01 = this.workLocationCode; }
    req.INPUT_02 = this.invform.ICode.value == 'ALL' ? null : this.invform.ICode.value;
    req.INPUT_03 = this.invform.month.value;
    req.INPUT_04 = this.invform.year.value;
    req.INPUT_05 = this.invform.Region.value == 'ALL' ? null : this.invform.Region.value;
    req.INPUT_06 = this.invform.WHtype.value == 'ALL' ? null : this.invform.WHtype.value;

    this.InvoiceRegList = [];
    this.service.postData(req, "AssetReg46").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.InvoiceRegList = data.Details;
        if(this.InvoiceRegList.length > 0)
        {
          this.exportval = "AR"
        }
        else
        {
          this.exportval = "NONE"
        }
        console.log(this.InvoiceRegList);

        this.istable = true;
        this.gridApi.setRowData(this.InvoiceRegList);
      }
      else {

        this.istable = false;
        this.gridApi.setRowData(this.InvoiceRegList);
      }
    },
      error => console.log(error));
  }


exportval:any="NONE";
  RegBool:boolean=false;
  GetDetails1() {
    this.showloader = true;
    this.InvoiceRegList1 = [];
    const req = new InputRequest();
    req.DIRECTION_ID = "60";
    req.INPUT_01 = this.invform1.month.value;
    req.INPUT_02 = this.invform1.year.value;
    if (sessionStorage.getItem("logUserworkLocationtype") != "Regional" && sessionStorage.getItem("logUserworkLocationtype") != "Head Office") {
      req.TYPEID = "WAREHOUSE_CODE_GET";
      req.INPUT_03 = this.workLocationCode; 
    }
    else{
      if(this.invform1.Whname.value != "ALL" && this.invform1.ICode.value == "ALL")
      {
        req.TYPEID = "WAREHOUSE_CODE_GET";
        req.INPUT_03 = this.invform1.Whname.value;
      }
      else if(this.invform1.Whname.value != "ALL" && this.invform1.ICode.value != "ALL")
      {
        req.TYPEID = "WAREHOUSE_INVOICE_GET";
        req.INPUT_03 = this.invform1.Whname.value;
        req.INPUT_04 = this.invform1.ICode.value;
      }
      if(this.invform1.WHtype.value == "ALL" && this.invform1.Whname.value == "ALL" && this.invform1.ICode.value == "ALL" && this.invform1.Region.value != "ALL")
      {
        req.TYPEID = "REGION_WISE_GET";
        req.INPUT_03 = this.invform1.Region.value;
      }
      else if(this.invform1.WHtype.value == "ALL" && this.invform1.Whname.value == "ALL" && this.invform1.ICode.value != "ALL" && this.invform1.Region.value != "ALL")
      {
        req.TYPEID = "INVOICE_WISE_GET";
        req.INPUT_03 = this.invform1.Region.value;
        req.INPUT_04 = this.invform1.ICode.value;
      }
      else if(this.invform1.WHtype.value != "ALL" && this.invform1.Whname.value == "ALL" && this.invform1.ICode.value == "ALL" && this.invform1.Region.value != "ALL")
      {
        req.TYPEID = "WAREHOUSE_WISE_GET";
        req.INPUT_03 = this.invform1.Region.value;
        req.INPUT_04 = this.invform1.WHtype.value;
      }
      else if(this.invform1.WHtype.value != "ALL" && this.invform1.Whname.value == "ALL" && this.invform1.ICode.value != "ALL" && this.invform1.Region.value != "ALL")
      {
        req.TYPEID = "WAREHOUSE_INVOICE_GET";
        req.INPUT_03 = this.invform1.Region.value;
        req.INPUT_04 = this.invform1.WHtype.value;
        req.INPUT_05 = this.invform1.ICode.value;
      }
      else if(this.invform1.WHtype.value != "ALL" && this.invform1.Whname.value == "ALL" && this.invform1.ICode.value != "ALL" && this.invform1.Region.value == "ALL")
      {
        req.TYPEID = "WAREHOUSE_INVOICE_GET_1";
        req.INPUT_03 = this.invform1.WHtype.value;
        req.INPUT_04 = this.invform1.ICode.value;
      }
      else if(this.invform1.WHtype.value != "ALL" && this.invform1.Whname.value == "ALL" && this.invform1.ICode.value == "ALL" && this.invform1.Region.value == "ALL")
      {
        req.TYPEID = "WAREHOUSE_TYPE_GET";
        req.INPUT_03 = this.invform1.WHtype.value;
      }  
      else if(this.invform1.WHtype.value == "ALL" && this.invform1.Whname.value == "ALL" && this.invform1.ICode.value == "ALL" && this.invform1.Region.value == "ALL")
      {
        req.TYPEID = "ALL_GET";
      }
    }
    debugger
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.InvoiceRegList1 = data.Details;
        console.log(this.InvoiceRegList1);
        if(this.InvoiceRegList1.length > 0)
        {
          this.exportval = "SS"
        }
        else
        {
          this.exportval = "NONE"
        }
        this.istable1 = true;
        this.gridApi1.setRowData(this.InvoiceRegList1);
      }
      else {
        this.istable1 = false;
        this.gridApi1.setRowData(this.InvoiceRegList1);
      }
    },
      error => console.log(error));
  }



  yearlist: any[];
  LoadYears() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }
    },
      error => console.log(error));
  }






  @ViewChild('table1') table1: ElementRef;
  generateHTMLTableWithHighlight1(): string {
    const table = this.table1.nativeElement;
    const rows = table.getElementsByTagName('tr');

    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].getElementsByTagName('td');
      const cellsh = rows[i].getElementsByTagName('th');
      for (let j = 0; j < cells.length; j++) {
        //cells[j].style.backgroundColor = 'grey';
        cells[j].style.border = '1px solid black';// Change color as per preference
        if (j != 0) {
          cells[j].style.textAlign = 'center';
        }
      }
      for (let j = 0; j < cellsh.length; j++) {
        cellsh[j].style.backgroundColor = '#808080';
        cellsh[j].style.color = 'white';
        cellsh[j].style.border = '1px solid black';// Change color as per preference
      }
    }

    return table.outerHTML;
  }
  ExportDataAsExcel1(): void {
      const htmlTable = this.generateHTMLTableWithHighlight1();
      const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
      const url = URL.createObjectURL(blob);
  
      const a = document.createElement('a');
      a.href = url;
      a.download = 'InvoiceStatement.xls';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.location.href = this.service.sidemenuurl + '/InvoicesApproval';
  }
  
    downloadPDF() {
        const { jsPDF } = require('jspdf');
        require('jspdf-autotable');
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a3' // A3 is larger than A4
        });
        const head = [[
            'S No', 'Date of Invoice', 'Name of the Region', 'Name of the Warehouse', 'Invoice Code',
            'Invoice Number', 'HSN / SAC Code', 'Name of the Commodity', 'Regional Office Status',
            'Period of Invoice', 'Service Receiver Name', 'Invoice Type(B2B / B2C)', 'Service Receiver GST',
            'Service Receiver Address', 'Service Receiver City', 'Service Receiver State', 'Pincode',
            'Taxable Value', 'IGST', 'CGST', 'SGST', 'Total Invoice Value',
            'Amount Payable to Contractor(As claimed in the bill given by Contractor)', 'Supervisory Charges'
        ]];
        const body = this.InvoiceRegList1.map((data: any, index: number) => ([
            index + 1,
            data.datE_OF_INVOICE,
            data.regioN_NAME,
            data.warehousE_NAME,
            data.invoicE_CODE,
            data.invoicE_SERIAL_NO,
            data.saC_HSN_CODE,
            data.commoditY_STORED,
            data.regionaL_OFFICE_STATUS,
            data.perioD_OF_INVOICE,
            data.sR_NAME,
            data.invoicE_TYPE,
            data.sR_GSTIN,
            data.sR_ADDRESS,
            data.sR_CITY,
            data.sR_STATE,
            data.sR_PINCODE,
            data.totaL_TAXABLE_AMOUNT,
            data.igst,
            data.cgst,
            data.sgst,
            data.totaL_INVOICE_VALUE,
            data.amounT_PAID_TO_CONTRACTOR,
            data.supervisorY_CHARGES
        ]));

        doc.autoTable({
            head: head,
            body: body,
            startY: 20,
            styles: {
                fontSize: 5.5,
                //cellPadding: 1,
                overflow: 'linebreak',
                halign: 'center',
                cellPadding: { top: 4, bottom: 4 },
                lineWidth: 0.1, // Optional: border thickness
                lineColor: [0, 0, 0] // Optional: black border
            },
            headStyles: {
                fillColor: [100, 100, 100],  // 🔳 Grey header background
                textColor: [255, 255, 255],  // 🔤 White header text
                fontSize: 7,
                fontStyle: 'bold'
            },
            columnStyles: {
                0: { cellWidth: 10, verticalAlign: 'middle' },
                22: { cellWidth: 45, verticalAlign: 'middle' },
                // Optional: Set width for all 24 columns
            }
        });

        doc.save('InvoiceStatement.pdf');
    }












      @ViewChild('table1_') table1_: ElementRef;
  generateHTMLTableWithHighlight1_(): string {
    const table = this.table1_.nativeElement;
    const rows = table.getElementsByTagName('tr');

    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].getElementsByTagName('td');
      const cellsh = rows[i].getElementsByTagName('th');
      for (let j = 0; j < cells.length; j++) {
        //cells[j].style.backgroundColor = 'grey';
        cells[j].style.border = '1px solid black';// Change color as per preference
        if (j != 0) {
          cells[j].style.textAlign = 'center';
        }
      }
      for (let j = 0; j < cellsh.length; j++) {
        cellsh[j].style.backgroundColor = '#808080';
        cellsh[j].style.color = 'white';
        cellsh[j].style.border = '1px solid black';// Change color as per preference
      }
    }

    return table.outerHTML;
  }
  ExportDataAsExcel1_(): void {
      const htmlTable = this.generateHTMLTableWithHighlight1_();
      const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
      const url = URL.createObjectURL(blob);
  
      const a = document.createElement('a');
      a.href = url;
      a.download = 'InvoiceApproveReject.xls';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.location.href = this.service.sidemenuurl + '/InvoicesApproval';
  }
  
    downloadPDF_() {
      debugger
        const { jsPDF } = require('jspdf');
        require('jspdf-autotable');
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a3' // A3 is larger than A4
        });
        const head = [[
            'S No','Invoice Serial No','SAC Code',
            'Name of the Commodity','Period of Invoice',
            'Name of the Region','Name of the Warehouse',
            'Regional Office Status','Invoice Code','Date Of Invoice','Service Receiver Name',
            'Invoice Type(B2B/B2C)','Service Receiver GST','Service Receiver Address',
            'Service Receiver City','Service Receiver State','Pincode','Taxable Value',
            'IGST','CGST','SGST','Total Invoice Value',
            'Amount Payable to Contractor(As claimed in the bill given by Contractor)','Supervisory Charges'
        ]];
        const body = this.InvoiceRegList.map((data: any, index: number) => ([
            index + 1,data.invoicE_SERIAL_NO,data.saC_HSN_CODE,
            data.commoditY_STORED,data.perioD_OF_INVOICE,
            data.regioN_NAME,data.warehousE_NAME,data.rM_STATUS,
            data.invoicE_CODE,data.datE_OF_INVOICE,data.sR_NAME,
            data.invoicE_TYPE,data.sR_GSTIN,data.sR_ADDRESS,
            data.sR_CITY,data.sR_STATE,data.pincode,
            data.totaL_TAXABLE_AMOUNT,data.igst,data.cgst,
            data.sgst,data.totaL_INVOICE_VALUE,
            data.amounT_PAID_TO_CONTRACTOR,data.supervisorY_CHARGES
        ]));
        doc.autoTable({
            head: head,
            body: body,
            startY: 20,
            styles: {
                fontSize: 5.5,
                //cellPadding: 1,
                overflow: 'linebreak',
                halign: 'center',
                cellPadding: { top: 4, bottom: 4 },
                lineWidth: 0.1, // Optional: border thickness
                lineColor: [0, 0, 0] // Optional: black border
            },
            headStyles: {
                fillColor: [100, 100, 100],  // 🔳 Grey header background
                textColor: [255, 255, 255],  // 🔤 White header text
                fontSize: 7,
                fontStyle: 'bold'
            },
            columnStyles: {
                0: { cellWidth: 10, verticalAlign: 'middle' },
                // Optional: Set width for all 24 columns
            }
        });

        doc.save('InvoiceApproveReject.pdf');
    }

}
