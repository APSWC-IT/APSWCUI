import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { InvoicebuttonRendererComponent } from 'src/app/custome-directives/Invoicebutton-renderer.component';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service'


@Component({
  selector: 'app-depositer-invoice',
  templateUrl: './depositer-invoice.component.html',
  styleUrls: ['./depositer-invoice.component.css']
})
export class DepositerInvoiceComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  isWHManager = sessionStorage.getItem("isWHManager");
  isAdmin = sessionStorage.getItem("logUserAdmin");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");

  NgbDateStruct: any;
  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;

  public icons;
  StockDetails: any[];
  loader: boolean = true;
  DepositorForm: FormGroup;
  WHpushFORM: FormGroup;
  DeductionForm: FormGroup;
  isSubmit: boolean = false;
  isDeduSubmit: boolean = false;
  istable: boolean = false;
  isdiv: boolean = false;

  farmerlist: any[];
  cmdtylist: any[];
  mothlist: any[];
  yearlist: any[];
  WHTypelist: any[];
  whlist: any[];
  invlist: any[];
  invdetlist: any[];
  deductionlist: any[];

  @ViewChild('WHPUSHModal') public WHPUSHModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('DeductionModal') public DeductionModal: ModalDirective;
  @ViewChild('DeductionViewModal') public DeductionViewModal: ModalDirective;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Depositor Id', width: 100, field: 'registereD_ID' },
    { headerName: 'Depositor Name', width: 150, field: 'registratioN_NAME', cellRenderer: 'actionrender' },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME', hide: (this.logusertype == "WAREHOUSE") },
    { headerName: 'Booking Id', width: 150, field: 'bookinG_ID' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    //{ headerName: 'Commodity Id', width: 150, field: 'commoditY_ID' },
    { headerName: 'Contract Type', width: 120, field: 'contracT_TYPE_NAME' },
    { headerName: 'Invoice Mode', width: 100, field: 'invoicE_MODE_NAME' },
    //   { headerName: 'Is Tax Applicable', width: 120, field: 'iS_TAX_APPLICABLE',
    //   cellRenderer: params => {
    //     return params.value ?  (params.value == "1" ? "Taxable" : "Non Taxable") : "";
    //   } 
    // }, 
    { headerName: 'Is Tax Applicable', width: 120, field: 'invoicE_NAME' },
    { headerName: 'Invoice Code', width: 120, field: 'invoicE_CODE' },
    // { headerName: 'Pending Invoices', width: 120, field: 'pending' },
    // { headerName: 'Completed Invoices', width: 120, field: 'completed' },
    {
      headerName: 'Action',unSortIcon: false, width: 160, hide: (this.IsPerAdd != "1"), field: 'invoicE_STATUS', cellRenderer: 'buttonRenderer', floatingFilter: false,
      cellStyle: { 'text-align': "left" },
      cellRendererParams: {
        nextClick: this.Downloadpdf.bind(this),

      },

    },

  ];



  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private EncrDecr: EncrDecrServiceService,

  ) {


    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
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
      buttonRenderer: InvoicebuttonRendererComponent,

    }

    this.icons = {
      filter: ' '
    }

    let deductionhtml = "";
    let viewhtml = "";

    if (this.IsPerUpdate == "1" && this.logusertype=="WAREHOUSE") {
      deductionhtml = '<span class="dropdown-item text-center DeductionClick" ><i class="fa fa-pencil-square-o" > Deduction Details</i></span>';
      viewhtml = '<span class="dropdown-item text-center ViewClick" ><i class="fa fa-eye" > View Details</i></span>';
    }

    this.components = {
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');

        if (params.data.invoicE_STATUS == "1" && params.data.loG_USER_TYPE=="WAREHOUSE") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
              (params.data.alL_DEDUCTIOS == 0 ? deductionhtml : "") +
              (params.data.ateasT_ONE == 1  ? viewhtml : "") +
            '</div>';
        }
        else{
          eSpan3.innerHTML = params.value;
        }

        return eSpan3;

      },
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };


  }

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center DeductionClick" || params.event.target.classList.value == "fa fa-pencil-square-o") {
        this.DeductionDetails(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewDeductionDetails(params);
      }
    }

  }

  ngOnInit(): void {



    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],
      month: [null, Validators.required],
      year: [null, Validators.required],


    });

    this.DeductionForm = this.formBuilder.group({
      InvoiceID: [null, Validators.required],
      REGISTRATION_ID: ['', Validators.required],
      WAREHOUSE_ID: ['', Validators.required],
      BOOKING_ID: ['', Validators.required],
      COMMODITY_ID: ['', Validators.required],
      DStorageCharges: [null, Validators.required],
      DInsCharges: [''],
      RatePerBag: [''],
      DDiscount: [''],
      DAmountWithOutTax: [''],
      DCGST: [''],
      DSGST: [''],
      DInvAmount: [''],
      DRatePerBag: [''],
      DTransLoss: [''],
      DStorageLoss: [''],
      DWithHeld: [''],
      DTDS: [''],
      DDeductions: [''],
      DODeductions: [''],
      DSettleAmount: [''],
      DRemarks: [''],
      IsTax: [''],
    });

    if (this.isAdmin == "1" || this.logUserrole == "2") {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');

    }
    this.WHpushFORM = this.formBuilder.group({
      con: [''],
     
    });

    this.LoadMonths();
    this.LoadYears();


  }
  get te() { return this.WHpushFORM.controls; }
  get qualty() { return this.DepositorForm.controls; }
  get deduction() { return this.DeductionForm.controls; }

  CalDeductions() {
    const storagecharges = Number(this.deduction.DStorageCharges.value ?? 0);
    const insharges = Number(this.deduction.DInsCharges.value ?? 0);
    const disamt = Number(this.deduction.DDiscount.value ?? 0);
    const cgstamt = Number(this.deduction.DCGST.value ?? 0);
    const sgstamt = Number(this.deduction.DSGST.value ?? 0);
    const heldamt = Number(this.deduction.DWithHeld.value ?? 0);
    const transamt = Number(this.deduction.DTransLoss.value ?? 0);
    const storageamt = Number(this.deduction.DStorageLoss.value ?? 0);
    const tdsamt = Number(this.deduction.DTDS.value ?? 0);
    const deductionamt = Number(this.deduction.DDeductions.value ?? 0);
    const odeductionamt = Number(this.deduction.DODeductions.value ?? 0);

    const withouttax = (storagecharges + insharges - disamt).toFixed(3);
    const invamt = (storagecharges + insharges - disamt + cgstamt + sgstamt).toFixed(3);
    const totalinvamt = (storagecharges + insharges - disamt + cgstamt + sgstamt - heldamt - transamt - storageamt - tdsamt - deductionamt - odeductionamt).toFixed(3);

    this.DeductionForm.patchValue({
      DAmountWithOutTax: withouttax,
      DInvAmount: invamt,
      DSettleAmount: totalinvamt,
    })
  }

  DeductionDetails(row) {
    const data = row.data;
    this.isDeduSubmit = false;
    this.invdetlist = [];
    this.DeductionForm.reset();
    this.DeductionForm.patchValue({ REGISTRATION_ID: data.registereD_ID, WAREHOUSE_ID: data.warehousE_ID, BOOKING_ID: data.bookinG_ID, COMMODITY_ID: data.commoditY_ID });
    this.LoadInvoicesList();
  }

  ViewDeductionDetails(row) {
    const data = row.data;
    this.deductionlist = [];

    this.loader = true;
    const req = new InputRequest();  
    req.INPUT_01 = data.warehousE_ID;
    req.INPUT_02 = this.qualty.month.value;
    req.INPUT_03 = this.qualty.year.value;
    req.INPUT_04 = data.registereD_ID;
    req.INPUT_05 = data.commoditY_ID;
    req.INPUT_06 = data.bookinG_ID;
    this.service.postData(req, "GetDeductionDetails").subscribe(data => {
      this.loader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.deductionlist = data.Details;
        this.DeductionViewModal.show();
      }
    },
      error => console.log(error));
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);

  }

  LoadInvoicesList() {
    this.invlist = [];

    this.loader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.deduction.WAREHOUSE_ID.value;
    req.INPUT_02 = this.qualty.month.value;
    req.INPUT_03 = this.qualty.year.value;
    req.INPUT_04 = this.deduction.REGISTRATION_ID.value;
    req.INPUT_05 = this.deduction.COMMODITY_ID.value;
    req.INPUT_06 = this.deduction.BOOKING_ID.value;
    this.service.postData(req, "GetInvoicesList").subscribe(data => {
      this.loader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.invlist = data.Details;
        this.DeductionModal.show();
      }
    },
      error => console.log(error));
  }

  GetInvoiceDetails() {

    if (this.deduction.InvoiceID.value) {
      this.loader = true;
      const req = new InputRequest();  
      req.INPUT_01 = this.deduction.InvoiceID.value;

      this.service.postData(req, "GetInvoiceIDDetails").subscribe(data => {
        this.loader = false;
        //this.DeductionModal.show();
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.invdetlist = data.Details; 
          this.DeductionForm.patchValue({ IsTax: data.Details[0].iS_TAX_APPLICABLE });

          this.DeductionForm.patchValue({
            DStorageCharges: '',
            DInsCharges: '',
            DDiscount: '',
            DAmountWithOutTax: '',
            DCGST: '',
            DSGST: '',
            DInvAmount: '',
            DRatePerBag: '',
            DWithHeld: '',
            DTransLoss: '',
            DStorageLoss: '',
            DTDS: '',
            DDeductions: '',
            DODeductions: '',
            DSettleAmount: '',
            DRemarks: '',
          });
        }
      },
        error => console.log(error));
    }
  }

  SaveDeductionDetails() {
    this.isDeduSubmit = true;

    if (this.DeductionForm.invalid) {
      return false;
    }

    this.loader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.deduction.InvoiceID.value;
    req.INPUT_02 = this.deduction.BOOKING_ID.value;
    req.INPUT_03 = this.deduction.COMMODITY_ID.value;
    req.INPUT_04 = this.deduction.REGISTRATION_ID.value;
    req.INPUT_05 = this.deduction.DStorageCharges.value;
    req.INPUT_06 = this.deduction.DInsCharges.value;
    req.INPUT_07 = this.deduction.DDiscount.value;
    req.INPUT_08 = this.deduction.DAmountWithOutTax.value;
    req.INPUT_09 = this.deduction.DCGST.value;
    req.INPUT_10 = this.deduction.DSGST.value;
    req.INPUT_11 = this.deduction.DInvAmount.value;
    req.INPUT_12 = this.deduction.DRatePerBag.value;
    req.INPUT_13 = this.deduction.DWithHeld.value;
    req.INPUT_14 = this.deduction.DTDS.value;
    req.INPUT_15 = this.deduction.DDeductions.value;
    req.INPUT_16 = this.deduction.DODeductions.value;
    req.INPUT_17 = this.deduction.DSettleAmount.value;
    req.INPUT_18 = this.deduction.DTransLoss.value;
    req.INPUT_19 = this.deduction.DStorageLoss.value;
    req.INPUT_20 = this.deduction.DRemarks.value;
    req.INPUT_21 = this.deduction.WAREHOUSE_ID.value;

    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = 'WEB';
    this.service.postData(req, "SaveDeductionDetails").subscribe(data => {
      this.loader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Invoice Deduction Details Save Successfully !!!", 'success');
        this.LoadDetails();
        this.DeductionModal.hide();
        
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }

  LoadWhDetails(val) {

    this.loader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.qualty.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.loader = false;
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
    this.qualty.Whname.setValue(null);
    this.qualty.month.setValue(null);
    this.qualty.year.setValue(null);
    this.istable = false;
    this.LoadWhDetails(val);
  }

  LoadDetails() {

    this.loader = true;
    const req = new InputRequest();  
    req.INPUT_02 = (this.isAdmin == "1" || this.logUserrole == "2") ? this.qualty.Whname.value : (this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUserName) ;
    req.INPUT_03 = this.qualty.month.value;
    req.INPUT_04 = this.qualty.year.value;
    req.INPUT_10 = this.logusertype;
    this.service.postData(req, "GetInvoiceDetails").subscribe(data => {
      this.loader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.StockDetails = data.Details;
        this.gridApi.setRowData(this.StockDetails);


      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(data.Details);

      }

    },
      error => console.log(error));

  }


  LoadMonths() {
    this.loader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.loader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.mothlist = data.Details;
        let month = ('0' + (this.NgbDateStruct.month)).slice(-2)
        this.mothlist = this.mothlist.filter(m => m.column2 <= month);

      }

    },
      error => console.log(error));


  }

  LoadYears() {

    this.loader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.loader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }

    },
      error => console.log(error));


  }

  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];

    if (this.isAdmin == "1" || this.logUserrole == "2") {
      if (!this.qualty.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.qualty.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }



    }


    if (this.DepositorForm.invalid) {
      return false;
    }
    this.LoadDetails();

  }


whid:any;  rece:any;
invcodes: any = [];
  Downloadpdf(ivlist) {
     
    let now: Date = new Date();
    const dataiv = ivlist.rowData;

    if (dataiv.invoicE_STATUS == "0" && this.isWHManager != "1") {
      Swal.fire("warning", "You Are Not Authorized To Generate Invoice", "warning");
      return false;
    }
    this.whid=(this.isAdmin == "1" || this.logUserrole == "2") ? this.qualty.Whname.value : (this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUserName);
  //   if(dataiv.pending.includes(','))
  //   {
  //  this.invcodes=dataiv.pending.split(',')
  //   }
  //   else{
  //     this.invcodes.push(dataiv.pending);
  //   }
    //var encrypted=this.EncrDecr.set(sessionStorage.getItem("logUserName")+":"+sessionStorage.getItem("logUserCode")+":"+sessionStorage.getItem("logUserDesigName")+":"+sessionStorage.getItem("logUserworkLocationCode")+":"+"WAREHOUSE_INVOICES"+":"+this.qualty.year.value+":"+this.qualty.month.value+":"+dataiv.registereD_ID+":"+dataiv.bookinG_ID+":"+dataiv.invoicE_MODE+":"+dataiv.iS_TAX_APPLICABLE+":"+dataiv.contracT_TYPE+":"+this.qualty.Whname.value+":"+dataiv.invoicE_CODE+":"+dataiv.commoditY_ID);
 
//logUserName-0
                    //logUserCode-1
                    //logUserDesigName-2
                    //logUserworkLocationCode-3
                    //logUserworkLocationName-4
   // this.router.navigate(['http^//localhost:58650/Esign/esignrequest.aspx?id='+encrypted]);
  //  window.open("https://uatapswc.ap.gov.in/esigntest/Esign/esignrequest.aspx?id="+encrypted)


 //live code start

// var encrypted=sessionStorage.getItem("logUserName")+"^"+
// sessionStorage.getItem("logUserCode")+"^"+
// sessionStorage.getItem("logUserDesigName")+"^"+
// sessionStorage.getItem("logUserworkLocationCode")+"^"+
// sessionStorage.getItem("logUserworkLocationName")+"^"+
// "WAREHOUSE_INVOICES"+"^"+
// this.qualty.year.value+"^"+
// this.qualty.month.value+"^"+
// dataiv.registereD_ID+"^"+
// dataiv.bookinG_ID+"^"+
// dataiv.invoicE_MODE+"^"+
// dataiv.iS_TAX_APPLICABLE+"^"+
// dataiv.contracT_TYPE+"^"+
// this.whid+"^"+
// //  this.invcodes[0]+"^"+
// dataiv.invoicE_CODE+"^"+
// dataiv.commoditY_ID;


//     this.rece="https://apswc.ap.gov.in/esigntest/Esign/esignrequest.aspx?id="+encrypted;
//     this.WHPUSHModal.show();

//Live code end


//Testing COde Start

    this.loader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "18";
    //req.TYPEID="SPACE_RESERVATION";
    req.TYPEID = "WAREHOUSE_INVOICES";
    req.INPUT_02 = this.qualty.year.value;
    req.INPUT_03 = this.qualty.month.value;
    req.INPUT_04 = dataiv.registereD_ID;
    req.INPUT_05 = dataiv.bookinG_ID;
    req.INPUT_06 = dataiv.invoicE_MODE;
    req.INPUT_07 = dataiv.iS_TAX_APPLICABLE;
    req.INPUT_08 = this.logUserName;
    req.INPUT_09 = dataiv.contracT_TYPE;
    req.INPUT_10 = (this.isAdmin == "1" || this.logUserrole == "2") ? this.qualty.Whname.value : (this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUserName) ;
    req.INPUT_11 = dataiv.invoicE_CODE;
    req.INPUT_12 = dataiv.commoditY_ID;
    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {

      if (data.Status == "Success") {
        if (data.CertIssuerData.Base64pdf && data.CertIssuerData.Base64pdf != "101") {
          var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
          var l = document.createElement('a');
          l.href = window.URL.createObjectURL(b);
          l.download = dataiv.registratioN_NAME + "_" + dataiv.contracT_TYPE_NAME + "_" + "Invoice" + ".pdf";
          document.body.appendChild(l);
          l.click();
          document.body.removeChild(l);
        }
        if (data.CertIssuerData.Base64pdf2 && data.CertIssuerData.Base64pdf2 != "101") {
          var b = this.service.s_sd(data.CertIssuerData.Base64pdf2, 'application/pdf');
          var l = document.createElement('a');
          l.href = window.URL.createObjectURL(b);
          l.download = dataiv.registratioN_NAME + "_" + dataiv.contracT_TYPE_NAME + "_" + "Invoice" + ".pdf";
          document.body.appendChild(l);
          l.click();
          document.body.removeChild(l);
        }

        if (data.CertIssuerData.Base64pdf3 && data.CertIssuerData.Base64pdf3 != "101") {
          var b = this.service.s_sd(data.CertIssuerData.Base64pdf3, 'application/pdf');
          var l = document.createElement('a');
          l.href = window.URL.createObjectURL(b);
          l.download = dataiv.registratioN_NAME + "_" + dataiv.contracT_TYPE_NAME + "_" + "Invoice" + ".pdf";
          document.body.appendChild(l);
          l.click();
          document.body.removeChild(l);
        }
        if (data.CertIssuerData.Base64pdf4 && data.CertIssuerData.Base64pdf4 != "101") {
          var b = this.service.s_sd(data.CertIssuerData.Base64pdf4, 'application/pdf');
          var l = document.createElement('a');
          l.href = window.URL.createObjectURL(b);
          l.download = dataiv.registratioN_NAME + "_" + dataiv.contracT_TYPE_NAME + "_" + "Invoice" + ".pdf";
          document.body.appendChild(l);
          l.click();
          document.body.removeChild(l);
        }




        //console.log(data.Details);Base64pdf
        //this.fillPDFData(data.Details[0])
        this.GetDetails();
        this.loader = false;
      }
      else {
        Swal.fire('warning', data.Reason, 'warning');
        this.loader = false;
      }

    },
      error => console.log(error));


    //Tesring Code end

  }
  consent()
  {

    if (!this.te.con.value) {
      Swal.fire('warning', "Please Accept consent", 'warning');
      return false;
    }
    else
    {
      
       window.open(this.rece)
    }
  }
  CloseWHPUSHModal()
  {
    this.WHPUSHModal.hide();
  }

}
