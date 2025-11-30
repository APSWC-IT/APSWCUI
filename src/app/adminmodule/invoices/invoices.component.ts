import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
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
import { debug } from 'console';


@Component({
  selector: 'app-invoices',
  templateUrl: './invoices.component.html',
  styleUrls: ['./invoices.component.css']
})


export class InvoicesComponent implements OnInit {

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
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails: any[];
  showloader: boolean = false;

  WHTypelist: any[];
  whlist: any[];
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
  pdfbtn: boolean = false;
  GstPattern = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$";
  radname: any;
  InvoiceReportForm: FormGroup;
  @ViewChild('ViewModal') public ViewModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('SaveLevelModal') public SaveLevelModal: ModalDirective;
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Invoice Serial No', width: 200, field: 'invoicE_SERIAL_NO', cellRenderer: 'actionrender' },
    { headerName: 'Regional Office Status', width: 100, field: 'rM_STATUS' },
    { headerName: 'Head Office Status', width: 100, field: 'fA_STATUS' },


    { headerName: 'Invoice Code', width: 70, field: 'invoicE_CODE' },
    { headerName: 'Date Of Invoice', width: 100, field: 'datE_OF_INVOICE' },
    { headerName: 'Service Receiver Name', width: 150, field: 'sR_NAME' },
    { headerName: 'Service Receiver Address', width: 200, field: 'sR_ADDRESS' },
    { headerName: 'Service Receiver City', width: 100, field: 'sR_CITY' },
    { headerName: 'Service Receiver GST', width: 100, field: 'sR_GSTIN' },

    { headerName: 'Service Receiver State', width: 100, field: 'sR_STATE' },
    { headerName: 'SAC Code', width: 100, field: 'saC_HSN_CODE' },
    { headerName: 'Total Invoice Value', width: 100, field: 'totaL_INVOICE_VALUE' },


  ];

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
    });



    this.LevelForm = this.formBuilder.group({
      Month: [''],
      Year: [''],

    });
    this.InsLevel = this.formBuilder.group({
      AmountRecovered: [''],
      TransactionDate: [''],
      TransactionType: [''],
      TransactionNumber: [''],
      Remarks: [''],

      StgChgsAmount: [''],
      Insurance: [''],
      GST: [''],
      TOTAL: [''],
      TDS: [''],

      S_L: [''],
      T_L: [''],
      IFC: [''],
      WithPer: [''],
      Withheld: [''],
      Others: [''],
      TotalDeduction: [''],
      NotSettled: [''],
      CheckOnline: [''],
      Date: [''],
      AmtCredited: [''],
      HOReceiptNOdate: [''],
      OutStanding: [''],
    });

    this.INVOICE0108FORM = this.formBuilder.group({
      RebPer: ['', Validators.required],
      RebateValue: ['', Validators.required],
      LDPer: [''],
      LDValue: [''],
      TatTax: ['', Validators.required],
      CGST: ['', Validators.required],
      SGST: ['', Validators.required],
      IGST: ['', Validators.required],
      TotInvValue: ['', Validators.required],
      Month: ['', Validators.required],
      Year: ['', Validators.required],
      INVOICE01: new FormArray([
        this.formBuilder.group({


          Commodity: ['', Validators.required],
          ResSpace: ['', Validators.required],
          POInvoice: ['', Validators.required],
          POInvoiceFrom: ['', Validators.required],
          POInvoiceTo: ['', Validators.required],
          Rate: ['', Validators.required],
          Months: ['', Validators.required],
          Days: ['', Validators.required],
          Total: ['', Validators.required],


        })
      ]),
    });



    this.INVOICE0411FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],

      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      Month: [''],
      Year: [''],
      RefID: [''],
      POInv: [''],
      POInvFrom: [''],
      POInvTo: [''],
      Commodity: [''],
      INVOICE04: new FormArray([
        this.formBuilder.group({


          NOT: [''],
          NOB: [''],
          HandChargRate: [''],
          HandASOR: [''],
          TotalHan: [''],


        })
      ]),
    });



    this.INVOICE07FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],

      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      Month: [''],
      Year: [''],
      INVOICE07: new FormArray([
        this.formBuilder.group({


          Commodity: [''],
          stockstore: [''],
          MaxStockGty: [''],
          VOS: [''],
          ROI: [''],
          Total: [''],
          Rate:['']


        })
      ]),
    });


    this.INVOICE0310FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],

      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],

      VOS: [''],
      NOD: [''],
      Rate: [''],
      InsurValue: [''],


      INVOICE03: new FormArray([
        this.formBuilder.group({
          Commodity: [''],
          WHR: [''],
          DoDeposit: [''],
          CRT: [''],
          DODelivery: [''],

          NOBags: [''],
          ROBags: [''],
          NODays: [''],
          Month: [''],
          Week: [''],
          Total: [''],
          RebatePer: [''],
          RebateVal: [''],
          BeforeRebate: [''],
        })
      ]),
    });




    this.INVOICE0209FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],
      LDPer: [''],
      LDValue: [''],
      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      Month: [''],
      Year: [''],
      TotStrCharges: [''],
      InsCharges: [''],
      Commodity: [''],
      Reserved: [''],
      Tot_Tax_AMount: [''],
      IVOF: [''],
      INOD: [''],
      IRate: [''],

      RS_Gross_Total: [''],
      RS_LDPer: [''],
      RS_LDValue: [''],
      RS_Net_Total: [''],


      CO_Gross_Total: [''],
      CO_LDPer: [''],
      CO_LDValue: [''],
      CO_Net_Total: [''],

      INVOICE02: new FormArray([
        this.formBuilder.group({
          Date: [''],
          OB: [''],
          Receipt: [''],
          GC: [''],
          Total: [''],
          EOR: [''],
          Deliveries: [''],
          GR: [''],
          Balance: [''],
          ADEOR: [''],
          CBalance: [''],
          POS: [''],
          POSFrom: [''],
          POSTo: [''],
          NOD: [''],
          Month: [''],
          Week: [''],
          Rate: [''],
          Amount: [''],

        })
      ]),



      INVOICE_RS02: new FormArray([
        this.formBuilder.group({
          From: [''],
          To: [''],
          CBalance: [''],
          NOD: [''],
          Month: [''],
          Week: [''],
          Rate: [''],

          Amount: [''],




        })
      ]),

      INVOICE_CO02: new FormArray([
        this.formBuilder.group({
          From: [''],
          To: [''],
          CBalance: [''],
          NOD: [''],
          Month: [''],
          Week: [''],
          Rate: [''],

          Amount: [''],




        })
      ]),
    });





    this.INVOICE14151617FORM = this.formBuilder.group({

      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      DOS: [''],
      Total: [''],

      RebateValue: [''],
      RebPer: [''],



    });



    this.INVOICE05061213FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],
      LDPer: [''],
      LDValue: [''],
      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      SupNo: [''],
      SupDate: [''],

      INVOICE05: new FormArray([
        this.formBuilder.group({
          DebitCreditParticulars: [''],
          Total: [''],


        })
      ]),
    });

    this.INVOICEFORM = this.formBuilder.group({
      ICode: [null, Validators.required],
      Depositor: [null, Validators.required],
      address: ['', Validators.required],
      City: ['', Validators.required],
      State: ['', Validators.required],
      GST: [''],
      DOI: ['', Validators.required],
      Submitted: [''],
      SubmittedTotext: [''],
      Pincode: ['', Validators.required],
      Reserved: [''],
      SupNo: [''],
      SupDate: [''],
      InvSerNo: [''],
      SRes: [''],
      SAC: ['', Validators.required],
      PeriodResFormArray: new FormArray([
        this.formBuilder.group({
          PRes: [''],
          PResFrom: [''],
          PResTo: [''],

        })
      ]),







    });
    // if (sessionStorage.getItem("logUserworkLocationtype") == "Regional" || sessionStorage.getItem("logUserworkLocationtype") == "Head Office") {
    //   this.isdiv = true;
    //   this.invoicediv = false;
    //   this.invoice1=false;
    //   this.invoice2=true;
    //   this.invoice3=false;
    //   this.radname = "1";
    //   this.LoadWhDetails('WHTYPE');
    // }
    // else {
    this.radname = "0";
    this.invoicediv = true;
    this.isdiv = false;
    this.invoice2 = false;
    this.invoice1 = true;
    this.invoice3 = false;
    this.GetDetails();
    //}

    this.InvoiceCodeGSTMaster();
    this.LoadDepositors();
    this.LoadDepositors1();
    this.ServiceProvider();
    this.GSTRates();
    this.LoadMonths();
    this.LoadYears();
    this.LoadStates();
  }

  SACtag: boolean = false;
  invoicediv: boolean = false;


  get invform() { return this.InvoiceReportForm.controls; }


  get dep() { return this.INVOICEFORM.controls; }
  get pr() { return this.dep.PeriodResFormArray as FormArray; }


  get dep0108() { return this.INVOICE0108FORM.controls; }
  get I01() { return this.dep0108.INVOICE01 as FormArray; }




  get dep0209() { return this.INVOICE0209FORM.controls; }
  get I02() { return this.dep0209.INVOICE02 as FormArray; }
  get I0RS2() { return this.dep0209.INVOICE_RS02 as FormArray; }
  get I0CO2() { return this.dep0209.INVOICE_CO02 as FormArray; }

  get dep0310() { return this.INVOICE0310FORM.controls; }
  get I03() { return this.dep0310.INVOICE03 as FormArray; }



  get dep05061213() { return this.INVOICE05061213FORM.controls; }
  get I05() { return this.dep05061213.INVOICE05 as FormArray; }





  get dep14151617() { return this.INVOICE14151617FORM.controls; }



  get dep07() { return this.INVOICE07FORM.controls; }
  get I07() { return this.dep07.INVOICE07 as FormArray; }



  get dep0411() { return this.INVOICE0411FORM.controls; }
  get I04() { return this.dep0411.INVOICE04 as FormArray; }


  RemoveRow(index) {
    this.I01.removeAt(index);
  }

  AddRow() {
    this.I01.push(this.formBuilder.group({
      Commodity: ['', Validators.required],
      ResSpace: ['', Validators.required],
      POInvoice: ['', Validators.required],
      POInvoiceFrom: ['', Validators.required],
      POInvoiceTo: ['', Validators.required],
      Rate: ['', Validators.required],
      Months: ['', Validators.required],
      Days: ['', Validators.required],
      Total: ['', Validators.required],
    }));
  }

  Remove05Row(index) {
    this.I05.removeAt(index);
  }

  Add05Row() {
    this.I05.push(this.formBuilder.group({
      DebitCreditParticulars: [''],
      Total: [''],
    }));
  }

  Remove03Row(index) {
    this.I03.removeAt(index);
  }

  Add03Row() {
    this.I03.push(this.formBuilder.group({
      Commodity: [''],
      WHR: [''],
      DoDeposit: [''],
      CRT: [''],
      DODelivery: [''],

      NOBags: [''],
      ROBags: [''],
      NODays: [''],
      Month: [''],
      Week: [''],
      Total: [''],
      RebatePer: [''],
      RebateVal: [''],
      BeforeRebate: [''],
    }));
  }



  Remove02Row(index) {
    this.I02.removeAt(index);
  }

  RemoveRS02Row(index) {
    this.I0RS2.removeAt(index);
  }


  RemoveCO02Row(index) {
    this.I0CO2.removeAt(index);
  }

  Add02Row() {
    this.I02.push(this.formBuilder.group({
      Date: [''],
      OB: [''],
      Receipt: [''],
      GC: [''],
      Total: [''],
      EOR: [''],
      Deliveries: [''],
      GR: [''],
      Balance: [''],
      ADEOR: [''],
      CBalance: [''],
      POS: [''],
      POSFrom: [''],
      POSTo: [''],
      NOD: [''],
      Month: [''],
      Week: [''],
      Rate: [''],
      Amount: [''],
    }));
  }
  AddRS02Row() {
    this.I0RS2.push(this.formBuilder.group({
      From: [''],
      To: [''],
      CBalance: [''],
      NOD: [''],
      Month: [''],
      Week: [''],
      Rate: [''],

      Amount: [''],
    }));
  }

  AddCO02Row() {
    this.I0CO2.push(this.formBuilder.group({
      From: [''],
      To: [''],
      CBalance: [''],
      NOD: [''],
      Month: [''],
      Week: [''],
      Rate: [''],

      Amount: [''],
    }));
  }

  Remove07Row(index) {
    this.I07.removeAt(index);
  }

  Add07Row() {
    this.I07.push(this.formBuilder.group({
      // Commodity: [''],
      // DateMaxStock: [''],
      // MaxStockQty: [''],
      // Rate: [''],
      // StockValue: [''],
      // RateInsurance: [''],
      // Total: [''],
      
          Commodity: [''],
          stockstore: [''],
          MaxStockGty: [''],
          VOS: [''],
          ROI: [''],
          Total: [''],
          Rate:['']
    }));
  }





  Remove04Row(index) {
    this.I04.removeAt(index);
  }

  Add04Row() {
    this.I04.push(this.formBuilder.group({

      NOT: [''],
      NOB: [''],
      HandChargRate: [''],
      HandASOR: [''],
      TotalHan: [''],


    }));
  }

  RemovePRes(index) {
    this.pr.removeAt(index);
  }

  AddPRes() {
    this.pr.push(this.formBuilder.group({

      PResFrom: [''],
      PResTo: [''],
      PRes: [''],

    }));
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.InvoiceRegList);

  }

  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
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
          this.reloadCurrentRoute();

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


  SPCodeGet() {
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
  DeposiList: any[];
  LoadDepositors() {
    this.showloader = true;
    const req = new InputRequest();
    this.DeposiList = [];

    req.INPUT_01 = "Farmers";
    //req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DeposiList = data.Details;
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })
  }
  DeposiList1: any[];
  LoadDepositors1() {
    this.showloader = true;
    const req = new InputRequest();
    this.DeposiList1 = [];
    req.INPUT_01 = "Farmers";
    req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DeposiList1 = data.Details;
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })
  }
  gstvalid: any;
  ICodeChange() {
    this.IDes = this.dep.ICode.value.split(':')[1];
  }
  IDes: any;
  methodname: any;
  Save() {
    this.gstvalid = "";

    const req = new InvoiceInputRequest();
    // if (this.isWHManager != "1") {
    //   Swal.fire('warning', "you don't have the permission for insert the invoice data", 'warning'); return
    // }

    if (this.dep.GST.value) {

      if (this.dep.GST.value.length >= 14) {


        let a = 65, b = 55, c = 36;
        const isValidFormat = (new RegExp('^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[A-Z0-9]{1}[Z]{1}[A-Z0-9]{1}$')).test(this.dep.GST.value);
        const isValidGSTIN = Array.from(this.dep.GST.value).reduce((i: any, j: any, k: any, g: any) => {
          var p = (p = (j.charCodeAt(0) < a ? parseInt(j) : j.charCodeAt(0) - b) * (k % 2 + 1)) > c ? 1 + (p - c) : p;
          return k < 14 ? i + p : j == ((c = (c - (i % c))) < 10 ? c : String.fromCharCode(c + b));
        }, 0);
        this.gstvalid = isValidFormat
          ? isValidFormat && isValidGSTIN
            ? 'Valid GSTIN'
            : 'Invalid GSTIN'
          : 'Invalid GSTIN';
        if (this.gstvalid == 'Invalid GSTIN') {
          Swal.fire('warning', "Please enter Enter Valid GST Number", 'warning'); this.showloader = false; return
        }
        console.log(isValidFormat)
        console.log(isValidGSTIN)
      }
    }

    // if(this.INVOICEFORM.invalid)
    // {
    //   return false;
    // }

    this.showloader = true;


    if (this.dep.ICode.value.split(':')[0] == '01' || this.dep.ICode.value.split(':')[0] == '08') {

      if (this.dep.ICode.value == "" || this.dep.ICode.value == null) {
        Swal.fire('warning', "Please select Invoice Code", 'warning'); this.showloader = false; return
      }
      if (this.dep.Depositor.value == "" || this.dep.Depositor.value == null) {
        Swal.fire('warning', "Please Enter Depositor Name", 'warning'); this.showloader = false; return
      }
      if (this.dep.address.value == "" || this.dep.address.value == null) {
        Swal.fire('warning', "Please Enter Address ", 'warning'); this.showloader = false; return
      }
      if (this.dep.City.value == "" || this.dep.City.value == null) {
        Swal.fire('warning', "Please Enter City ", 'warning'); this.showloader = false; return
      }
      if (this.dep.State.value == "" || this.dep.State.value == null) {
        Swal.fire('warning', "Please Enter State ", 'warning'); this.showloader = false; return
      }
      // if (this.dep.GST.value == "" || this.dep.GST.value == null) {
      //   Swal.fire('warning', "Please Enter GST Number", 'warning'); this.showloader = false; return
      // }
      if (this.dep.Pincode.value == "" || this.dep.Pincode.value == null) {
        Swal.fire('warning', "Please Enter Pincode ", 'warning'); this.showloader = false; return
      }
      if (this.dep.Submitted.value == "" || this.dep.Submitted.value == null) {
        Swal.fire('warning', "Please Enter Submitted  Name", 'warning'); this.showloader = false; return
      }
      if (this.dep.DOI.value == "" || this.dep.DOI.value == null) {
        Swal.fire('warning', "Please Select Date of Invoice ", 'warning'); this.showloader = false; return
      }
      if (this.dep.SRes.value == "" || this.dep.SRes.value == null) {
        Swal.fire('warning', "Please Enter Space Reserved", 'warning'); this.showloader = false; return
      }
      if (this.dep.SAC.value == "" || this.dep.SAC.value == null) {
        Swal.fire('warning', "Please Enter SAC Code", 'warning'); this.showloader = false; return
      }
      if (this.dep0108.Month.value == "" || this.dep0108.Month.value == null) {
        Swal.fire('warning', "Please Select the Month", 'warning'); this.showloader = false; return
      }
      if (this.dep0108.Year.value == "" || this.dep0108.Year.value == null) {
        Swal.fire('warning', "Please Select the Year", 'warning'); this.showloader = false; return
      }
      if (this.dep.ICode.value.split(':')[0] == '08') {
        if (this.dep0108.CGST.value == "" || this.dep0108.CGST.value == null) {
          Swal.fire('warning', "Please Enter CGST", 'warning'); this.showloader = false; return
        }
        if (this.dep0108.SGST.value == "" || this.dep0108.SGST.value == null) {
          Swal.fire('warning', "Please Enter SGST", 'warning'); this.showloader = false; return
        }
        if (this.dep0108.IGST.value == "" || this.dep0108.IGST.value == null) {
          Swal.fire('warning', "Please Enter IGST", 'warning'); this.showloader = false; return
        }
        if (this.dep0108.TatTax.value == "" || this.dep0108.TatTax.value == null) {
          Swal.fire('warning', "Please Enter Total Tax Amount", 'warning'); this.showloader = false; return
        }

      }
      for (let i = 0; i < this.I01.length; i++) {

        if (this.I01.value[i].Total === "" || this.I01.value[i].Total === null) {
          Swal.fire('warning', "Please Enter Total", 'warning'); this.showloader = false; return
        }
         if (this.dep0108.RebPer.value === "" || this.dep0108.RebPer.value === null) {
          Swal.fire('warning', "Please Enter Rebate", 'warning'); this.showloader = false; return
        }


      }

      // if (this.INVOICEFORM.invalid) {
      //   Swal.fire('warning', "Please enter All fields,All fields are mandatory ", 'warning'); this.showloader = false; return
      // }
      let Commoditylist: string[] = [];
      let ResSpacelist: string[] = [];

      let POInvoicelist: string[] = [];
      let Ratelist: string[] = [];
      let Totallist: string[] = [];

      let Monthlist: string[] = [];
      let Dayslist: string[] = [];

      let PerOfReslist: string[] = [];
      for (let i = 0; i < this.I01.length; i++) {

        Commoditylist.push(this.I01.value[i].Commodity);
        ResSpacelist.push(this.I01.value[i].ResSpace);
        POInvoicelist.push(this.I01.value[i].POInvoice);
        Ratelist.push(this.I01.value[i].Rate);
        Totallist.push(this.I01.value[i].Total);
        Monthlist.push(this.I01.value[i].Months);
        Dayslist.push(this.I01.value[i].Days);
      }


      for (let j = 0; j < this.pr.length; j++) {
        PerOfReslist.push(this.pr.value[j].PRes);
      }

      req.TYPEID = "102";
      req.DIRECTION_ID = "42";
      this.methodname = "FCI42";
      req.INPUT_01 = sessionStorage.getItem("WID") + this.dep.ICode.value.split(':')[0] + this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.dep.DOI.value;
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = this.dep.SAC.value;
      req.INPUT_07 = this.dep0108.Month.value;
      req.INPUT_08 = this.dep0108.Year.value;
      req.INPUT_09 = "SP0000001";

      req.INPUT_10 = Commoditylist.join(',');
      req.INPUT_11 = ResSpacelist.join(',');

      req.INPUT_12 = POInvoicelist.join(',');
      req.INPUT_13 = Ratelist.join(',');
      req.INPUT_14 = Totallist.join(',');

      if (this.dep.ICode.value.split(':')[0] == '08') {
        req.INPUT_15 = this.dep0108.CGST.value;
        req.INPUT_16 = this.dep0108.SGST.value;
        req.INPUT_17 = this.dep0108.IGST.value;
        req.INPUT_23 = this.dep0108.TatTax.value;
      }



      req.INPUT_18 = Monthlist.join(',');
      req.INPUT_19 = Dayslist.join(',');
      req.INPUT_20 = this.dep0108.RebPer.value;
      req.INPUT_21 = this.dep0108.RebateValue.value;

      req.INPUT_22 = PerOfReslist.join(',');

      req.INPUT_24 = this.dep0108.TotInvValue.value;

      req.INPUT_25 = this.dep.Depositor.value;
      req.INPUT_26 = this.dep.address.value;
      req.INPUT_27 = this.dep.City.value;
      req.INPUT_28 = this.dep.State.value;
      req.INPUT_29 = this.dep.GST.value;

      req.INPUT_30 = this.dep.Submitted.value;
      // req.INPUT_30 = this.dep0108.LDPer.value;
      // req.INPUT_31 = this.dep0108.LDValue.value;
      req.INPUT_31 = this.dep.Pincode.value;
      req.INPUT_32 = this.igst;
    }
    else if (this.dep.ICode.value.split(':')[0] == '02' || this.dep.ICode.value.split(':')[0] == '09') {

      let PerOfReslist: string[] = [];
      let Datelist: string[] = [];
      let OBlist: string[] = [];
      let Receiptlist: string[] = [];
      let GClist: string[] = [];
      let Totallist: string[] = [];
      let EORlist: string[] = [];

      let Deliverieslist: string[] = [];
      let GRlist: string[] = [];
      let Balancelist: string[] = [];
      let ADEORlist: string[] = [];
      let CBalancelist: string[] = [];
      let POSlist: string[] = [];


      let NODlist: string[] = [];
      let Monthlist: string[] = [];

      let Weeklist: string[] = [];
      let Ratelist: string[] = [];
      let Amountlist: string[] = [];



        if (this.dep.ICode.value.split(':')[0] == '02' || this.dep.ICode.value.split(':')[0] == '09') {
                debugger;
                for (let i = 0; i < this.I02.length; i++) {

                    if (this.I02.value[i].OB === "" || this.I02.value[i].OB === null) {

                        Swal.fire('warning', "Please Enter Opening Balance", 'warning'); this.showloader = false; return false;
                    }
                    if (this.I02.value[i].Receipt === "" || this.I02.value[i].Receipt === null) {

                        Swal.fire('warning', "Please Enter Receipt_bags", 'warning'); this.showloader = false; return false;
                    }
                    if (this.I02.value[i].Total === "" || this.I02.value[i].Total === null) {
                        Swal.fire('warning', "Please Enter Total ", 'warning'); this.showloader = false; return false;
                    }


                    if (this.I02.value[i].EOR === "" || this.I02.value[i].EOR === null) {

                        Swal.fire('warning', "Please Enter Excess Over Reservation ", 'warning'); this.showloader = false; return false;
                    }
                    if (this.I02.value[i].Deliveries === "" || this.I02.value[i].Deliveries === null) {

                        Swal.fire('warning', "Please Enter Deliveries", 'warning'); this.showloader = false; return false;
                    }
                    if (this.I02.value[i].Balance === "" || this.I02.value[i].Balance === null) {

                        Swal.fire('warning', "Please Enter  After Delivery Balance", 'warning'); this.showloader = false; return false;
                    }

                    if (this.I02.value[i].ADEOR === "" || this.I02.value[i].ADEOR === null) {

                        Swal.fire('warning', "Please Enter  After Excess Over Reservation", 'warning'); this.showloader = false; return false;
                    }
                    if (this.I02.value[i].CBalance === "" || this.I02.value[i].CBalance === null) {

                        Swal.fire('warning', "Please Enter After Delivery Chargable Balance", 'warning'); this.showloader = false; return false;
                    }

                    if (this.I02.value[i].Amount === "" || this.I02.value[i].Amount === null) {
                        Swal.fire('warning', "Please Enter Total Amount", 'warning'); this.showloader = false; return false;
                    }

                }



                for (let i = 0; i < this.I0RS2.length; i++) {
                    if (this.I0RS2.value[i].Amount === "" || this.I0RS2.value[i].Amount === null) {
                        Swal.fire('warning', "Please Enter the Received Stock Amount", 'warning'); this.showloader = false; return
                    }

                }
                for (let i = 0; i < this.I0CO2.length; i++) {
                    if (this.I0CO2.value[i].Amount === "" || this.I0CO2.value[i].Amount === null) {
                        Swal.fire('warning', "Please Enter the Carried Over Stock Amount", 'warning'); this.showloader = false; return
                    }
                }
                if (this.dep0209.InsCharges.value === "" || this.dep0209.InsCharges.value == null) {
                    Swal.fire('warning', "Please Enter Insurance Charges Amount", 'warning'); this.showloader = false; return
                }

            }



      for (let i = 0; i < this.I02.length; i++) {

        Datelist.push(this.I02.value[i].Date);
        OBlist.push(this.I02.value[i].OB);
        Receiptlist.push(this.I02.value[i].Receipt);
        GClist.push(this.I02.value[i].GC);
        Totallist.push(this.I02.value[i].Total);
        EORlist.push(this.I02.value[i].EOR);
        Deliverieslist.push(this.I02.value[i].Deliveries);
        GRlist.push(this.I02.value[i].GR);
        Balancelist.push(this.I02.value[i].Balance);
        ADEORlist.push(this.I02.value[i].ADEOR);
        CBalancelist.push(this.I02.value[i].CBalance);
        POSlist.push(this.I02.value[i].POS);
        NODlist.push(this.I02.value[i].NOD);
        Monthlist.push(this.I02.value[i].Month);
        Weeklist.push(this.I02.value[i].Week);
        Ratelist.push(this.I02.value[i].Rate);
        Amountlist.push(this.I02.value[i].Amount);
      }
      for (let j = 0; j < this.pr.length; j++) {


        PerOfReslist.push(this.pr.value[j].PRes);

      }
      let Fromlist: string[] = [];
      let Tolist: string[] = [];
      let RSCBalancelist: string[] = [];
      let RSNODlist: string[] = [];
      let RSMonthlist: string[] = [];
      let RSWeeklist: string[] = [];
      let RSRatelist: string[] = [];
      let RSAmountlist: string[] = [];
      for (let i = 0; i < this.I0RS2.length; i++) {
        Fromlist.push(this.I0RS2.value[i].From);
        Tolist.push(this.I0RS2.value[i].To);
        RSCBalancelist.push(this.I0RS2.value[i].CBalance);
        RSNODlist.push(this.I0RS2.value[i].NOD);
        RSMonthlist.push(this.I0RS2.value[i].Month);
        RSWeeklist.push(this.I0RS2.value[i].Week);
        RSRatelist.push(this.I0RS2.value[i].Rate);
        RSAmountlist.push(this.I0RS2.value[i].Amount);

      }

      let COFromlist: string[] = [];
      let COTolist: string[] = [];
      let COCBalancelist: string[] = [];
      let CONODlist: string[] = [];
      let COMonthlist: string[] = [];
      let COWeeklist: string[] = [];
      let CORatelist: string[] = [];
      let COAmountlist: string[] = [];
      for (let i = 0; i < this.I0CO2.length; i++) {
        COFromlist.push(this.I0CO2.value[i].From);
        COTolist.push(this.I0CO2.value[i].To);
        COCBalancelist.push(this.I0CO2.value[i].CBalance);
        CONODlist.push(this.I0CO2.value[i].NOD);
        COMonthlist.push(this.I0CO2.value[i].Month);
        COWeeklist.push(this.I0CO2.value[i].Week);
        CORatelist.push(this.I0CO2.value[i].Rate);
        COAmountlist.push(this.I0CO2.value[i].Amount);

      }





      req.TYPEID = "103";
      req.DIRECTION_ID = "201";
      this.methodname = "Invoices75";
      req.INPUT_01 = sessionStorage.getItem("WID") + this.dep.ICode.value.split(':')[0] + this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.dep.DOI.value;
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = this.dep.SAC.value;
      req.INPUT_07 = this.dep0209.Month.value;
      req.INPUT_08 = this.dep0209.Year.value;
      req.INPUT_09 = "SP0000001"

      req.INPUT_10 = PerOfReslist.join(',');
      req.INPUT_11 = Datelist.join(',');
      req.INPUT_12 = OBlist.join(',');
      req.INPUT_13 = Receiptlist.join(',');
      req.INPUT_14 = GClist.join(',');

      req.INPUT_15 = EORlist.join(',');
      req.INPUT_16 = Deliverieslist.join(',');
      req.INPUT_17 = GRlist.join(',');
      req.INPUT_18 = Balancelist.join(',');
      req.INPUT_19 = ADEORlist.join(',');
      req.INPUT_20 = CBalancelist.join(',');
      req.INPUT_21 = POSlist.join(',');
      req.INPUT_22 = NODlist.join(',');
      req.INPUT_23 = Monthlist.join(',');
      req.INPUT_24 = Monthlist.join(',');
      req.INPUT_25 = Weeklist.join(',');
      req.INPUT_26 = Ratelist.join(',');
      req.INPUT_27 = Amountlist.join(',');

      req.INPUT_28 = this.dep0209.TatTax.value;
      req.INPUT_29 = this.dep0209.RebPer.value;
      req.INPUT_30 = this.dep0209.RebateValue.value;
      req.INPUT_31 = this.dep0209.TotStrCharges.value;
      req.INPUT_32 = this.dep0209.InsCharges.value;
      req.INPUT_33 = this.dep0209.TotInvValue.value;

      req.INPUT_34 = this.dep.Depositor.value;
      req.INPUT_35 = this.dep.address.value;
      req.INPUT_36 = this.dep.City.value;
      req.INPUT_37 = this.dep.State.value;
      req.INPUT_38 = this.dep.GST.value;

      if (this.dep.ICode.value.split(':')[0] == '09') {
        req.INPUT_39 = this.dep0209.CGST.value;
        req.INPUT_40 = this.dep0209.SGST.value;
        req.INPUT_41 = this.dep0209.IGST.value;
      }



      req.INPUT_42 = this.dep0209.Month.value;
      req.INPUT_43 = this.dep0209.Commodity.value;
      req.INPUT_44 = this.dep0209.Reserved.value;
      req.INPUT_45 = Totallist.join(',');
      req.INPUT_46 = this.dep.Submitted.value;

      req.INPUT_47 = this.dep0209.IVOF.value;
      req.INPUT_48 = this.dep0209.INOD.value;
      req.INPUT_49 = this.dep0209.IRate.value;



      req.INPUT_50 = this.dep0209.TatTax.value;
      req.INPUT_51 = this.dep0209.TotStrCharges.value;
      req.INPUT_52 = Fromlist.join(',');
      req.INPUT_53 = Tolist.join(',');


      req.INPUT_54 = RSCBalancelist.join(',');
      req.INPUT_55 = RSNODlist.join(',');

      req.INPUT_56 = RSRatelist.join(',');
      req.INPUT_57 = RSAmountlist.join(',');

      req.INPUT_58 = this.dep0209.RS_Gross_Total.value;
      req.INPUT_59 = this.dep0209.RS_LDPer.value;
      req.INPUT_60 = this.dep0209.RS_LDValue.value;
      req.INPUT_61 = this.dep0209.RS_Net_Total.value;



      req.INPUT_62 = COFromlist.join(',');
      req.INPUT_63 = COTolist.join(',');
      req.INPUT_64 = COCBalancelist.join(',');
      req.INPUT_65 = CONODlist.join(',');
      req.INPUT_66 = CORatelist.join(',');
      req.INPUT_67 = COAmountlist.join(',');
      req.INPUT_68 = COMonthlist.join(',');
      req.INPUT_69 = COWeeklist.join(',');

      req.INPUT_70 = this.dep0209.CO_Gross_Total.value;
      req.INPUT_71 = this.dep0209.CO_LDPer.value;
      req.INPUT_72 = this.dep0209.CO_LDValue.value;
      req.INPUT_73 = this.dep0209.CO_Net_Total.value;

      req.INPUT_74 = this.dep.Pincode.value;
      req.INPUT_75 = this.igst;
    }


    else if (this.dep.ICode.value.split(':')[0] == '12' || this.dep.ICode.value.split(':')[0] == '13' || this.dep.ICode.value.split(':')[0] == '05' || this.dep.ICode.value.split(':')[0] == '06') {

        for (let i = 0; i < this.I05.length; i++) {

                if (this.I05.value[i].Total === "" || this.I05.value[i].Total === null) {
                    Swal.fire('warning', "Please Total Amount", 'warning'); this.showloader = false; return false
                }

            }



      let Particularlist: string[] = [];
      let amountlist: string[] = [];

      let PerOfReslist: string[] = [];

      for (let i = 0; i < this.I05.length; i++) {

        Particularlist.push(this.I05.value[i].DebitCreditParticulars);
        amountlist.push(this.I05.value[i].Total);

      }


      for (let j = 0; j < this.pr.length; j++) {
        PerOfReslist.push(this.pr.value[j].PRes);
      }

      req.TYPEID = "101";
      req.DIRECTION_ID = "43";
      this.methodname = "Invoice43";
      req.INPUT_01 = sessionStorage.getItem("WID") + this.dep.ICode.value.split(':')[0] + this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.dep.DOI.value;
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = this.dep.SAC.value;
      // req.INPUT_07 =  this.dep0108.Month.value;
      // req.INPUT_08 =  this.dep0108.Month.value;
      req.INPUT_09 = "SP0000001";

      req.INPUT_10 = PerOfReslist.join(',');
      req.INPUT_11 = Particularlist.join(',');
      req.INPUT_12 = amountlist.join(',');

      req.INPUT_13 = this.dep05061213.SupNo.value;
      req.INPUT_14 = this.dep05061213.SupDate.value;
      req.INPUT_15 = this.dep05061213.TotInvValue.value;


      if (this.dep.ICode.value.split(':')[0] == '12' || this.dep.ICode.value.split(':')[0] == '13') {

        req.INPUT_16 = this.dep05061213.TatTax.value;


        req.INPUT_17 = this.dep05061213.CGST.value;
        req.INPUT_18 = this.dep05061213.SGST.value;
        req.INPUT_19 = this.dep05061213.IGST.value;

        req.INPUT_26 = this.dep.SubmittedTotext.value;
      }
      else {
        req.INPUT_26 = this.dep.Submitted.value;
      }

      req.INPUT_20 = "Remarks";

      req.INPUT_21 = this.dep.Depositor.value;
      req.INPUT_22 = this.dep.address.value;
      req.INPUT_23 = this.dep.City.value;
      req.INPUT_24 = this.dep.State.value;
      req.INPUT_25 = this.dep.GST.value;

      req.INPUT_27 = this.dep.Pincode.value;
      req.INPUT_28 = this.igst;

    }
    else if (this.dep.ICode.value.split(':')[0] == '14' || this.dep.ICode.value.split(':')[0] == '15' || this.dep.ICode.value.split(':')[0] == '16' || this.dep.ICode.value.split(':')[0] == '17') {



      req.TYPEID = "101";
      req.DIRECTION_ID = "44";
      this.methodname = "Invoice44";
      req.INPUT_01 = sessionStorage.getItem("WID") + this.dep.ICode.value.split(':')[0] + this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.dep.DOI.value;
      // req.INPUT_05 =  this.dep.SRes.value;
      req.INPUT_06 = this.dep.SAC.value;
      // req.INPUT_07 =  this.dep0108.Month.value;
      // req.INPUT_08 =  this.dep0108.Month.value;
      req.INPUT_09 = "SP0000001";

      req.INPUT_10 = this.dep14151617.DOS.value;

      req.INPUT_12 = this.dep14151617.Total.value;
      if (this.dep14151617.TatTax.value) {
        req.INPUT_13 = this.dep14151617.TatTax.value;
      }
      if (this.dep14151617.CGST.value) {
        req.INPUT_14 = this.dep14151617.CGST.value;
      }

      if (this.dep14151617.SGST.value) {
        req.INPUT_15 = this.dep14151617.SGST.value;
      }


      if (this.dep14151617.IGST.value) {
        req.INPUT_16 = this.dep14151617.IGST.value;
      }




      req.INPUT_17 = this.dep14151617.TotInvValue.value;
      req.INPUT_18 = "Remarks";


      req.INPUT_19 = this.dep.Depositor.value;
      req.INPUT_20 = this.dep.address.value;
      req.INPUT_21 = this.dep.City.value;
      req.INPUT_22 = this.dep.State.value;
      req.INPUT_23 = this.dep.GST.value;
      if (this.dep.ICode.value.split(':')[0] == '14' || this.dep.ICode.value.split(':')[0] == '17') {
        req.INPUT_24 = this.dep.SubmittedTotext.value;
      }
      else {
        req.INPUT_24 = this.dep.Submitted.value;
      }


      req.INPUT_25 = this.dep.Pincode.value;
      req.INPUT_26 = this.igst;


      req.INPUT_27 = this.dep14151617.RebPer.value;
      req.INPUT_28 = this.dep14151617.RebateValue.value;

    }

    else if (this.dep.ICode.value.split(':')[0] == '03' || this.dep.ICode.value.split(':')[0] == '10') {

       for (let i = 0; i < this.pr.length; i++) {
                if (this.pr.at(i).get('PResFrom')?.value === "" || this.pr.at(i).get('PResFrom')?.value === null) {
                    Swal.fire('warning', "Please Enter Period of Reservation from date", 'warning'); this.showloader = false; return
                }
                if (this.pr.at(i).get('PResTo')?.value === "" || this.pr.at(i).get('PResTo')?.value === null) {
                    Swal.fire('warning', "Please EnterPeriod of Reservation To data", 'warning'); this.showloader = false; return
                }
                if (this.pr.at(i).get('PRes')?.value === "" || this.pr.at(i).get('PRes')?.value === null) {
                    Swal.fire('warning', "Please Enter Reserved Space", 'warning'); this.showloader = false; return
                }
            }
            for (let i = 0; i < this.I03.length; i++) {
                if (this.I03.value[i].NOBags === "" || this.I03.value[i].NOBags === null) {
                    Swal.fire('warning', "Please Enter No Of bags/MTs/Area", 'warning'); this.showloader = false; return false
                }
                if (this.I03.value[i].RebatePer === "" || this.I03.value[i].RebatePer === null) {
                    Swal.fire('warning', "Please Enter Rebate Percentage", 'warning'); this.showloader = false; return false
                }
                if (this.I03.value[i].RebateVal === "" || this.I03.value[i].RebateVal === null) {
                    Swal.fire('warning', "Please Enter Rebate Value", 'warning'); this.showloader = false; return false
                }
                if (this.I03.value[i].Total === "" || this.I03.value[i].Total === null) {
                    Swal.fire('warning', "Please Enter	Total Amount After Rebate", 'warning'); this.showloader = false; return false
                }
            }

      let Commoditylist: string[] = [];
      let WHRlist: string[] = [];

      let DoDepositlist: string[] = [];
      let CRTlist: string[] = [];
      let DODeliverylist: string[] = [];

      let NOBagslist: string[] = [];

      let ROBagslist: string[] = [];
      let NODayslist: string[] = [];
      let Totallist: string[] = [];
      let PerOfReslist: string[] = [];

      let Monthlist: string[] = [];
      let Weeklist: string[] = [];

      let rebperlist: string[] = [];
      let rebvallist: string[] = [];
      for (let i = 0; i < this.I03.length; i++) {

        Commoditylist.push(this.I03.value[i].Commodity);
        WHRlist.push(this.I03.value[i].WHR);
        DoDepositlist.push(this.datef.format(this.I03.value[i].DoDeposit));
        CRTlist.push(this.I03.value[i].CRT);
        DODeliverylist.push(this.datef.format(this.I03.value[i].DODelivery));

        NOBagslist.push(this.I03.value[i].NOBags);
        ROBagslist.push(this.I03.value[i].ROBags);
        NODayslist.push(this.I03.value[i].NODays);
        Totallist.push(this.I03.value[i].Total);

        Monthlist.push(this.I03.value[i].Month);
        Weeklist.push(this.I03.value[i].Week);



        rebperlist.push(this.I03.value[i].RebatePer);
        rebvallist.push(this.I03.value[i].RebateVal);
      }
      for (let j = 0; j < this.pr.length; j++) {
        PerOfReslist.push(this.pr.value[j].PRes);
      }
      req.TYPEID = "101";
      req.DIRECTION_ID = "106";
      this.methodname = "Invoices";
      req.INPUT_01 = sessionStorage.getItem("WID") + this.dep.ICode.value.split(':')[0] + this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.dep.DOI.value;
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = this.dep.SAC.value;
      // //uncommented on 05-05-2025
      // req.INPUT_07 =  this.dep0108.Month.value;
      // req.INPUT_08 =  this.dep0108.Year.value;
      // //uncommented on 05-05-2025
      req.INPUT_09 = "SP0000001";

      req.INPUT_10 = PerOfReslist.join(',');
      req.INPUT_11 = Commoditylist.join(',');

      req.INPUT_12 = WHRlist.join(',');
      req.INPUT_13 = DoDepositlist.join(',');
      req.INPUT_14 = CRTlist.join(',');

      req.INPUT_15 = DODeliverylist.join(',');
      req.INPUT_16 = NOBagslist.join(',');
      req.INPUT_17 = ROBagslist.join(',');


      req.INPUT_18 = Monthlist.join(',');
      req.INPUT_19 = Weeklist.join(',');
      req.INPUT_20 = NODayslist.join(',');
      req.INPUT_21 = Totallist.join(',');
      req.INPUT_22 = rebperlist.join(',');

      req.INPUT_23 = this.dep0310.VOS.value;
      req.INPUT_24 = this.dep0310.NOD.value;
      req.INPUT_25 = this.dep0310.Rate.value;
      if (this.dep.ICode.value.split(':')[0] == '10') {
        req.INPUT_26 = this.dep0310.TatTax.value;

        req.INPUT_28 = this.dep0310.CGST.value;
        req.INPUT_29 = this.dep0310.SGST.value;
        req.INPUT_30 = this.dep0310.IGST.value;
      }
      req.INPUT_27 = this.dep0310.TotInvValue.value;

      req.INPUT_31 = "Remarks";
      req.INPUT_32 = this.dep.Depositor.value;
      req.INPUT_33 = this.dep.address.value;
      req.INPUT_34 = this.dep.City.value;
      req.INPUT_35 = this.dep.State.value;
      req.INPUT_36 = this.dep.GST.value;
      req.INPUT_37 = rebvallist.join(',');
      req.INPUT_38 = this.dep0310.InsurValue.value;
      req.INPUT_39 = this.dep.Submitted.value;
      req.INPUT_40 = this.dep.Pincode.value;
      req.INPUT_41 = this.igst;
    }


    else if (this.dep.ICode.value.split(':')[0] == '04' || this.dep.ICode.value.split(':')[0] == '11') {

       for (let i = 0; i < this.I04.length; i++) {
                if (this.I04.value[i].NOB === "" || this.I04.value[i].NOB === null) {
                    Swal.fire('warning', "Please Enter	No Of Bags", 'warning'); this.showloader = false; return false
                }

            }

      let NOBlist: string[] = [];
      let HandChargRatelist: string[] = [];

      let HandASORlist: string[] = [];
      let TotalHanlist: string[] = [];
      let NOTlist: string[] = [];



      let PerOfReslist: string[] = [];

      for (let i = 0; i < this.I04.length; i++) {

        NOBlist.push(this.I04.value[i].NOB);
        HandChargRatelist.push(this.I04.value[i].HandChargRate);
        HandASORlist.push(this.I04.value[i].HandASOR);
        TotalHanlist.push(this.I04.value[i].TotalHan);
        NOTlist.push(this.I04.value[i].NOT);
      }
      for (let j = 0; j < this.pr.length; j++) {
        PerOfReslist.push(this.pr.value[j].PRes);
      }
      req.TYPEID = "101";
      req.DIRECTION_ID = "107";
      this.methodname = "Invoices";
      req.INPUT_01 = sessionStorage.getItem("WID") + this.dep.ICode.value.split(':')[0] + this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.dep.DOI.value;
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = this.dep.SAC.value;
      // req.INPUT_07 =  this.dep0108.Month.value;
      // req.INPUT_08 =  this.dep0108.Month.value;
      req.INPUT_09 = "SP0000001";

      req.INPUT_15 = this.pr.value[0].PRes;
      req.INPUT_10 = NOTlist.join(',');

      req.INPUT_11 = NOBlist.join(',');
      req.INPUT_12 = HandChargRatelist.join(',');
      req.INPUT_13 = HandASORlist.join(',');

      req.INPUT_14 = TotalHanlist.join(',');

      req.INPUT_16 = this.dep0411.RebateValue.value;


      req.INPUT_20 = this.dep0411.TatTax.value;
      req.INPUT_21 = this.dep0411.TotInvValue.value;

      if (this.dep.ICode.value.split(':')[0] == '11') {

        req.INPUT_17 = this.dep0411.CGST.value;
        req.INPUT_18 = this.dep0411.SGST.value;
        req.INPUT_19 = this.dep0411.IGST.value;
      }

      req.INPUT_22 = this.dep.Depositor.value;
      req.INPUT_23 = this.dep.address.value;
      req.INPUT_24 = this.dep.City.value;
      req.INPUT_25 = this.dep.State.value;
      req.INPUT_26 = this.dep.GST.value;
      req.INPUT_27 = this.dep.Submitted.value;
      req.INPUT_28 = this.dep0411.RefID.value;
      req.INPUT_29 = this.dep0411.POInv.value;
      req.INPUT_30 = this.dep0411.Commodity.value;
      req.INPUT_31 = this.dep0411.RebPer.value;
      req.INPUT_32 = this.dep.Pincode.value;
      req.INPUT_33 = this.igst;
      req.INPUT_34 = this.dep0411.TotInvValue.value;
    }

    else if (this.dep.ICode.value.split(':')[0] == '07') {
      debugger;


        for (let i = 0; i < this.I07.length; i++) {
                if (this.I07.value[i].Rate === "" || this.I07.value[i].Rate === null) {
                    Swal.fire('warning', "Please Enter	Rate(Bag/Area/MT)(Rs.)", 'warning'); this.showloader = false; return false
                }

                 if (this.I07.value[i].VOS === "" || this.I07.value[i].VOS === null) {
                    Swal.fire('warning', "Please Enter	Value Of Stock(Rs)", 'warning'); this.showloader = false; return false
                }
               
                
                if (this.I07.value[i].ROI === "" || this.I07.value[i].ROI === null) {
                    Swal.fire('warning', "Please Enter	Rate Of Insurance", 'warning'); this.showloader = false; return false
                }

               
                if (this.I07.value[i].Total === "" || this.I07.value[i].Total === null) {
                    Swal.fire('warning', "Please Enter Total Amount,'warning')"); this.showloader = false; return false
                }



            }




      let Commoditylist: string[] = [];
      let stockstorelist: string[] = [];

      let MaxStockGtylist: string[] = [];
      let Ratelist: string[] = [];
      let VOSlist: string[] = [];
      let ROIlist: string[] = [];
      let Totallist: string[] = [];

      let PerOfReslist: string[] = [];
      for (let i = 0; i < this.I07.length; i++) {

        Commoditylist.push(this.I07.value[i].Commodity);
        stockstorelist.push(this.I07.value[i].stockstore);
        MaxStockGtylist.push(this.I07.value[i].MaxStockGty);
        Ratelist.push(this.I07.value[i].Rate);

        VOSlist.push(this.I07.value[i].VOS);
        ROIlist.push(this.I07.value[i].ROI);
        Totallist.push(this.I07.value[i].Total);
      }


      for (let j = 0; j < this.pr.length; j++) {
        PerOfReslist.push(this.pr.value[j].PRes);
      }

      req.TYPEID = "101";
      req.DIRECTION_ID = "45";
      this.methodname = "Invoice45";
      req.INPUT_01 = sessionStorage.getItem("WID") + this.dep.ICode.value.split(':')[0] + this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.dep.DOI.value;
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = this.dep.SAC.value;
      req.INPUT_07 = this.dep07.Month.value;
      req.INPUT_08 = this.dep07.Year.value;
      req.INPUT_09 = "SP0000001";
      req.INPUT_10 = PerOfReslist.join(',');

      req.INPUT_11 = Commoditylist.join(',');
      req.INPUT_12 = stockstorelist.join(',');

      req.INPUT_13 = MaxStockGtylist.join(',');
      req.INPUT_14 = Ratelist.join(',');
      req.INPUT_15 = VOSlist.join(',');
      req.INPUT_16 = ROIlist.join(',');
      req.INPUT_17 = Totallist.join(',');
      req.INPUT_18 = this.dep07.TatTax.value;
      req.INPUT_19 = this.dep07.TotInvValue.value;


      req.INPUT_20 = this.dep07.CGST.value;
      req.INPUT_21 = this.dep07.SGST.value;
      req.INPUT_22 = this.dep07.IGST.value;


      req.INPUT_23 = "Remarks";

      req.INPUT_19 = this.dep07.Month.value;
      req.INPUT_24 = this.dep.Depositor.value;
      req.INPUT_25 = this.dep.address.value;
      req.INPUT_26 = this.dep.City.value;
      req.INPUT_27 = this.dep.State.value;
      req.INPUT_28 = this.dep.GST.value;
      req.INPUT_29 = this.dep07.Month.value;

      req.INPUT_30 = this.dep07.RebPer.value;
      req.INPUT_31 = this.dep07.RebateValue.value;
      req.INPUT_32 = this.dep.Submitted.value;
      req.INPUT_33 = this.dep.Pincode.value;
      req.INPUT_34 = this.igst;

      // req.INPUT_30 = this.dep0108.LDPer.value;
      // req.INPUT_31 = this.dep0108.LDValue.value;
    }
    debugger;
    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, this.methodname).subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          debugger;
          Swal.fire('success', "Invoice Details Submitted Successfully !!!", 'success');
          this.reloadCurrentRoute();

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

  ServiceProviderList: any[];
  ServiceProvider() {
    this.ServiceProviderList = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "41";
    req.TYPEID = "INVOICES_CODES_GET";
    //req.INPUT_01 =this.workLocationCode; 
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.ServiceProviderList = data.Details;
        console.log(data.Details);
      }
    },
      error => console.log(error));
  }

  cgstsgst: any;
  igst: any;


  GSTRatesList: any[];
  GSTRates() {
    this.GSTRatesList = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "41";
    req.TYPEID = "GST_RATES";
    req.INPUT_01 = this.workLocationCode;
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.GSTRatesList = data.Details;
        for (var i = 0; i < this.GSTRatesList.length; i++) {


          if (this.GSTRatesList[i].iteM_NAME.includes('IGST')) {
            this.igst = this.GSTRatesList[i].pM_RATE;
          }
          else {
            this.cgstsgst = this.GSTRatesList[i].pM_RATE;
          }

        }
        console.log(data.Details);
      }
    },
      error => console.log(error));
  }
  incdec: any;
  invselectlist: any[];

  reqapp(val) {
    if (val == '0') {
      this.invoicediv = true;
      this.invoice1 = true;
      this.invoice2 = false;
      this.invoice3 = false;
    }
    // else if(val == '1') {
    //   this.invoicediv = false;
    //   this.invoice1 = false;
    //   this.invoice2 = true;
    //   this.invoice3 = false;
    // }
    else if (val == '2') {
      this.invoice1 = false;
      this.invoice2 = false;
      this.invoice3 = true;
    }
  }
  invoice1: boolean = true;
  invoice2: boolean = false;
  invoice3: boolean = false;
  invchange() {
    this.SuperChSum = 0;

    this.IDes = "";
    this.ISN = "";
    this.pr.reset();
    this.pr.clear();
    this.AddPRes();

    this.INVOICE0108FORM.reset();
    this.I01.reset();
    this.I01.clear();
    this.AddRow();


    this.INVOICE0209FORM.reset();
    this.I02.reset();
    this.I02.clear();
    this.Add02Row();


    this.INVOICE0310FORM.reset();
    this.I03.reset();
    this.I03.clear();
    this.Add03Row();



    this.INVOICE0411FORM.reset();
    this.I04.reset();
    this.I04.clear();
    this.Add04Row();



    this.INVOICE05061213FORM.reset();
    this.I05.reset();
    this.I05.clear();
    this.Add05Row();



    this.INVOICE07FORM.reset();
    this.I07.reset();
    this.I07.clear();
    this.Add07Row();



    this.I0RS2.reset();
    this.I0RS2.clear();
    this.AddRS02Row();

    this.INVOICE14151617FORM.reset();


    this.I0CO2.reset();
    this.I0CO2.clear();
    this.AddCO02Row();
    // if (this.isWHManager != "1") {
    //   this.dep.ICode.setValue('');
    //   Swal.fire('warning', "you don't have the permission for insert the invoice data", 'warning'); return
    // }

    this.invselectlist = this.Invoicecodes.filter(doc => doc.iteM_ID == this.dep.ICode.value.split(':')[0]);
    console.log(this.invselectlist);
    this.IDes = this.invselectlist[0].iteM_NAME;

    this.ISN = sessionStorage.getItem("WID") + this.dep.ICode.value.split(':')[0];

    if (this.dep.ICode.value.split(':')[0] == '12' || this.dep.ICode.value.split(':')[0] == '05') {
      this.incdec = "Increase";
    }
    else {
      this.incdec = "Decrease";
    }


    if (this.dep.ICode.value.split(':')[0] == '04' || this.dep.ICode.value.split(':')[0] == '11') {
      this.GetContractDetails();
      this.GetHandTTrxData();
      if (this.dep.ICode.value.split(':')[0] == '04') {
        this.dep0411.RebPer.setValue('8');
      } else { this.dep0411.RebPer.setValue('15'); }

    }

    if (this.dep.ICode.value.split(':')[0] == '01') {
      this.SACtag = true;
      this.dep.SAC.setValue('996729');
      this.invtitle = "BILL OF SUPPLY (NON-TAXABLE) INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '02') {
      this.SACtag = true;
      this.dep.SAC.setValue('996729');
      this.invtitle = "BILL OF SUPPLY (NON-TAXABLE) INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '03') {
      this.SACtag = true;
      this.dep.SAC.setValue('996729');
      this.invtitle = "BILL OF SUPPLY (NON-TAXABLE) INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '04') {
      this.SACtag = true;
      this.dep.SAC.setValue('996719');
      this.invtitle = "H&T (NON-TAX) INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '05') {
      this.SACtag = false;
      this.dep.SAC.setValue('');
      this.invtitle = "BILL OF SUPPLY - DEBIT NOTE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '06') {
      this.SACtag = false;
      this.dep.SAC.setValue('');
      this.invtitle = "BILL OF SUPPLY - CREDIT NOTE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '07') {
      this.SACtag = false;
      this.dep.SAC.setValue('');
      this.invtitle = "TAX INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '08') {
      this.SACtag = true;
      this.dep.SAC.setValue('996729');
      this.invtitle = "BILL OF SUPPLY (TAXABLE) INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '09') {
      this.SACtag = true;
      this.dep.SAC.setValue('996729');
      this.invtitle = "BILL OF SUPPLY (TAXABLE) INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '10') {
      this.SACtag = true;
      this.dep.SAC.setValue('996729');
      this.invtitle = "BILL OF SUPPLY (TAXABLE) INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '11') {
      this.SACtag = true;
      this.dep.SAC.setValue('996719');
      this.invtitle = "H&T (TAXABLE) INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '12') {
      this.SACtag = false;
      this.dep.SAC.setValue('');
      this.invtitle = "TAX INVOICE-DEBIT NOTE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '13') {
      this.SACtag = false;
      this.dep.SAC.setValue('');
      this.invtitle = "TAX INVOICE-CREDIT NOTE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '14') {
      this.SACtag = false;
      this.dep.SAC.setValue('');
      this.invtitle = "Receipt Voucher";
    }
    else if (this.dep.ICode.value.split(':')[0] == '15') {
      this.SACtag = false;
      this.dep.SAC.setValue('');
      this.invtitle = "Payment Voucher";
    }
    else if (this.dep.ICode.value.split(':')[0] == '16') {
      this.SACtag = false;
      this.dep.SAC.setValue('');
      this.invtitle = "TAX INVOICE";
    }
    else if (this.dep.ICode.value.split(':')[0] == '17') {
      this.SACtag = false;
      this.dep.SAC.setValue('');
      this.invtitle = "TAX INVOICE";
    }


    this.GSTChange();

  }

  invtitle: any;

  hatttrxList: any[];
  GetHandTTrxData() {

    this.I04.reset();
    this.I04.clear();
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "H_T_TRX_TYPES";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.hatttrxList = data.Details;
        for (var i = 0; i < this.hatttrxList.length; i++) {

          this.I04.push(this.formBuilder.group({
            NOT: [''],
            NOB: [''],
            HandChargRate: [''],
            HandASOR: [''],
            TotalHan: [''],
          }));



          this.I04.controls[i].patchValue({
            NOT: this.hatttrxList[i].iteM_NAME,



          });

        }


      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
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



  LoadWhDetails(val) {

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

  LoadWarehouses(val) {
    this.invform.Whname.setValue(null);

    this.istable = false;
    this.LoadWhDetails(val);
  }


  ISN: any;
  InvoiceRegList: any[];
  GetDetails() {
    this.InvoiceRegList = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "46";
    req.TYPEID = "GET_INVOICE";
    if (sessionStorage.getItem("logUserworkLocationtype") == "Regional" || sessionStorage.getItem("logUserworkLocationtype") == "Head Office") {
      req.INPUT_01 = this.invform.Whname.value;
    }
    else { req.INPUT_01 = this.workLocationCode; }
    req.INPUT_02 = this.invform.ICode.value;
    req.INPUT_03 = this.invform.month.value;
    req.INPUT_04 = this.invform.year.value;

    this.InvoiceRegList = [];
    this.service.postData(req, "AssetReg46").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.InvoiceRegList = data.Details;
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
  DaysInMonth: number;
  yearSelect() {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "DAYS";
    req.INPUT_01 = this.dep0108.Month.value;//"month";
    req.INPUT_02 = this.dep0108.Year.value;//"YEAR";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        //this.yearlist = data.Details;
        this.DaysInMonth = Number(data.Details[0]["days"]);
      }
    },
      error => console.log(error));
  }


  MonthsDays0108(i, type) {
    debugger
    this.showloader = true;
    if (type == 'R') {

      this.I01.controls[i].patchValue({
        Months: '0',
        Days: '0',
        Total: '',
      });
      this.dep0108.RebateValue.setValue('0');
     // this.dep0108.RebPer.setValue('0');
    }

    if (type == 'M') {
      this.I01.controls[i].patchValue({
        Days: '0',
        Total: (Number(this.I01.value[i].ResSpace) * Number(this.I01.value[i].Months) * Number(this.I01.value[i].Rate)).toFixed(2)
      });
      this.dep0108.RebateValue.setValue('0');
     // this.dep0108.RebPer.setValue('0');
      //   //Newly added on 23/06/2025
      // this.MonthsDays0108('','Reb');
      // //Newly added on 23/06/2025
    }
    if (type == 'D') {
      this.I01.controls[i].patchValue({
        Months: '0',
        Total: ((Number(this.I01.value[i].ResSpace) * Number(this.I01.value[i].Rate)) * (Number(this.I01.value[i].Days) / this.DaysInMonth)).toFixed(2)
      });
      this.dep0108.RebateValue.setValue('0');
      //this.dep0108.RebPer.setValue('0');

    }
    this.dep0108.TatTax.setValue('0');
    this.TotAmt = 0;
    for (let i = 0; i < this.I01.length; i++) {
      this.TotAmt = Number(this.I01.value[i].Total) + Number(this.TotAmt);
    }
    if (type == 'Reb') {

      this.dep0108.RebateValue.setValue(Number((Number(this.dep0108.RebPer.value) / 100) * Number(this.TotAmt)).toFixed(2));
      this.dep0108.TatTax.setValue((Number(this.TotAmt) - Number(this.dep0108.RebateValue.value)).toFixed(2))
    }

    if (this.dep.ICode.value.split(':')[0] == '08') {
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep0108.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0108.TatTax.value))).toFixed(2));
        this.dep0108.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0108.TatTax.value))).toFixed(2));
        this.dep0108.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.igsttag = true;
        this.dep0108.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep0108.TatTax.value))).toFixed(2));
        this.dep0108.CGST.setValue('0');
        this.dep0108.SGST.setValue('0');
      }
    }
    if (this.dep.ICode.value.split(':')[0] == '01') {
      this.dep0108.TotInvValue.setValue(Number(this.dep0108.TatTax.value).toFixed(2))
    }
    else if (this.dep.ICode.value.split(':')[0] == '08') {
      this.dep0108.TotInvValue.setValue((Number(this.dep0108.TatTax.value) + Number(this.dep0108.IGST.value) + Number(this.dep0108.CGST.value) + Number(this.dep0108.SGST.value)).toFixed(2))
    }

    this.showloader = false;
  }

  MonthsDays0310(i, type) {
    debugger;
    if (type == 'NOB') {

      this.I03.controls[i].patchValue({
        ROBags: '',
        Month: '',
        Week: '',
        RebatePer: '',
      });

    }
    if (type == 'Rate') {
      this.I03.controls[i].patchValue({

        Month: '',
        Week: '',
        RebatePer: '',
      });


    }

    if (type == 'M') {
      this.I03.controls[i].patchValue({

        Week: '',
        RebatePer: '',
      });


    }

    if (type == 'W') {
      this.I03.controls[i].patchValue({

        RebatePer: '',
      });


    }

    if (type == 'Reb') {
      this.I03.controls[i].patchValue({

        RebateVal: '',
      });


    }
    if (type == 'Ins') {

      this.dep0310.InsurValue.setValue(Number(this.dep0310.VOS.value) * Number(this.dep0310.Rate.value) / 100); return;

    }

    if (i >= 0) {
      if (Number(this.I03.value[i].Week) <= 7) {


        this.Cal0310 = (Number(this.I03.value[i].Month) + 0.25) * Number(this.I03.value[i].NOBags) * Number(this.I03.value[i].ROBags)


      }
      else if (Number(this.I03.value[i].Week) <= 14) {
        this.Cal0310 = (Number(this.I03.value[i].Month) + 0.50) * Number(this.I03.value[i].NOBags) * Number(this.I03.value[i].ROBags)
      }
      else if (Number(this.I03.value[i].Week) <= 21) {
        this.Cal0310 = (Number(this.I03.value[i].Month) + 0.75) * Number(this.I03.value[i].NOBags) * Number(this.I03.value[i].ROBags)
      }
      else if (Number(this.I03.value[i].Week) <= 30) {
        this.Cal0310 = (Number(this.I03.value[i].Month) + 1) * Number(this.I03.value[i].NOBags) * Number(this.I03.value[i].ROBags)
      }
      debugger;
      this.I03.controls[i].patchValue({

        RebateVal: Number((Number(this.I03.value[i].RebatePer) / 100) * Number(this.Cal0310)).toFixed(2),
      });
      this.I03.controls[i].patchValue({

        Total: Number(this.Cal0310 - this.I03.value[i].RebateVal).toFixed(2),
      });
    }
    this.dep0310.InsurValue.setValue(Number(this.dep0310.VOS.value) * Number(this.dep0310.Rate.value) / 100);
    this.TotAmt = 0;
    for (let j = 0; j < this.I03.length; j++) {
      this.TotAmt = Number(this.I03.value[j].Total) + Number(this.TotAmt);
    }
    this.dep0310.TatTax.setValue((Number(this.TotAmt) + Number(this.dep0310.InsurValue.value)).toFixed(2))


    if (this.dep.ICode.value.split(':')[0] == '10') {
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep0310.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0310.TatTax.value))).toFixed(2));
        this.dep0310.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0310.TatTax.value))).toFixed(2));
        this.dep0310.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.igsttag = true;
        this.dep0310.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep0310.TatTax.value))).toFixed(2));
        this.dep0310.CGST.setValue('0');
        this.dep0310.SGST.setValue('0');
      }
    }
    if (this.dep.ICode.value.split(':')[0] == '03') {
      this.dep0310.TotInvValue.setValue(Number(this.dep0310.TatTax.value).toFixed(2))
    }
    else if (this.dep.ICode.value.split(':')[0] == '10') {
      this.dep0310.TotInvValue.setValue((Number(this.dep0310.TatTax.value) + Number(this.dep0310.IGST.value) + Number(this.dep0310.CGST.value) + Number(this.dep0310.SGST.value)).toFixed(2))
    }



  }


  INV0310Change(i) {
    if (i == 200) {
      this.dep0310.InsurValue.setValue(Number(this.dep0310.VOS.value) * Number(this.dep0310.Rate.value) / 100);
      i = this.I03.length - 1;
    }

    this.I03.controls[i].patchValue({

      RebateVal: '',
      Total: '',
    });
    this.I03.controls[i].patchValue({

      RebateVal: Number((Number(this.I03.value[i].RebatePer) / 100) * Number(this.I03.value[i].BeforeRebate)).toFixed(2),
    });
    this.I03.controls[i].patchValue({

      Total: Number((Number(this.I03.value[i].BeforeRebate)) - Number(this.I03.value[i].RebateVal)).toFixed(2),
    });

    this.TotAmt = 0;
    for (let j = 0; j < this.I03.length; j++) {
      this.TotAmt = Number(this.I03.value[j].Total) + Number(this.TotAmt);
    }

    this.dep0310.TatTax.setValue((Number(this.TotAmt) + Number(this.dep0310.InsurValue.value)).toFixed(2))
    if (this.dep.ICode.value.split(':')[0] == '10') {
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep0310.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0310.TatTax.value))).toFixed(2));
        this.dep0310.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0310.TatTax.value))).toFixed(2));
        this.dep0310.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.igsttag = true;
        this.dep0310.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep0310.TatTax.value))).toFixed(2));
        this.dep0310.CGST.setValue('0');
        this.dep0310.SGST.setValue('0');
      }
    }
    if (this.dep.ICode.value.split(':')[0] == '03') {
      this.dep0310.TotInvValue.setValue(Number(this.dep0310.TatTax.value).toFixed(2))
    }
    else if (this.dep.ICode.value.split(':')[0] == '10') {
      this.dep0310.TotInvValue.setValue((Number(this.dep0310.TatTax.value) + Number(this.dep0310.IGST.value) + Number(this.dep0310.CGST.value) + Number(this.dep0310.SGST.value)).toFixed(2))
    }

  }


  Cal0310: any
  GSTChange() {
    debugger;
    if (this.dep.GST.value.substring(0, 2).includes('37')) {
      this.dep.State.setValue('Andhra Pradesh');
    }
    else {
      this.dep.State.setValue('');
    }
    if (this.dep.ICode.value.split(':')[0] == '08') {
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep.State.setValue('Andhra Pradesh');
        this.dep0108.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0108.TatTax.value))).toFixed(2));
        this.dep0108.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0108.TatTax.value))).toFixed(2));
        this.dep0108.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.dep.State.setValue('');

        this.igsttag = true;
        this.dep0108.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep0108.TatTax.value))).toFixed(2));
        this.dep0108.CGST.setValue('0');
        this.dep0108.SGST.setValue('0');
      }
    }


    if (this.dep.ICode.value.split(':')[0] == '10') {
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep.State.setValue('Andhra Pradesh');
        this.dep0310.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0310.TatTax.value))).toFixed(2));
        this.dep0310.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0310.TatTax.value))).toFixed(2));
        this.dep0310.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.dep.State.setValue('');

        this.igsttag = true;
        this.dep0310.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep0310.TatTax.value))).toFixed(2));
        this.dep0310.CGST.setValue('0');
        this.dep0310.SGST.setValue('0');
      }
    }
    if (this.dep.ICode.value.split(':')[0] == '11') {
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep.State.setValue('Andhra Pradesh');
        this.dep0411.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0411.TatTax.value))).toFixed(2));
        this.dep0411.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0411.TatTax.value))).toFixed(2));
        this.dep0411.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.dep.State.setValue('');

        this.igsttag = true;
        this.dep0411.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep0411.TatTax.value))).toFixed(2));
        this.dep0411.CGST.setValue('0');
        this.dep0411.SGST.setValue('0');
      }
    }

    if (this.dep.ICode.value.split(':')[0] == '12' || this.dep.ICode.value.split(':')[0] == '13') {
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep.State.setValue('Andhra Pradesh');
        this.dep05061213.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep05061213.TatTax.value))).toFixed(2));
        this.dep05061213.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep05061213.TatTax.value))).toFixed(2));
        this.dep05061213.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.dep.State.setValue('');

        this.igsttag = true;
        this.dep05061213.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep05061213.TatTax.value))).toFixed(2));
        this.dep05061213.CGST.setValue('0');
        this.dep05061213.SGST.setValue('0');
      }

      this.dep05061213.TotInvValue.setValue(Number(this.dep05061213.TatTax.value) + Number(this.dep05061213.CGST.value) + Number(this.dep05061213.SGST.value) + Number(this.dep05061213.IGST.value));

    }


    if (this.dep.ICode.value.split(':')[0] == '14' || this.dep.ICode.value.split(':')[0] == '15' || this.dep.ICode.value.split(':')[0] == '16' || this.dep.ICode.value.split(':')[0] == '17') {
      this.dep14151617.RebateValue.setValue((Number((Number(this.dep14151617.RebPer.value) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
      this.dep14151617.TatTax.setValue(Number(Number(this.dep14151617.Total.value) - Number(this.dep14151617.RebateValue.value)).toFixed(2));
      //this.dep14151617.TatTax.setValue(Number(this.dep14151617.Total.value).toFixed(2));
      //this.dep14151617.RebateValue.setValue((Number((Number(this.dep14151617.RebPer.value) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep.State.setValue('Andhra Pradesh');
        this.dep14151617.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
        this.dep14151617.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
        this.dep14151617.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.dep.State.setValue('');

        this.igsttag = true;
        this.dep14151617.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
        this.dep14151617.CGST.setValue('0');
        this.dep14151617.SGST.setValue('0');
      }

      //this.dep14151617.TotInvValue.setValue(Number(this.dep14151617.TatTax.value) + Number(this.dep14151617.CGST.value) + Number(this.dep14151617.SGST.value) + Number(this.dep14151617.IGST.value) - Number(this.dep14151617.RebateValue.value)  );
      this.dep14151617.TotInvValue.setValue(Number(this.dep14151617.TatTax.value) + Number(this.dep14151617.CGST.value) + Number(this.dep14151617.SGST.value) + Number(this.dep14151617.IGST.value));

    }



    if (this.dep.ICode.value.split(':')[0] == '02' || this.dep.ICode.value.split(':')[0] == '09') {
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep.State.setValue('Andhra Pradesh');
        this.dep0209.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0209.Tot_Tax_AMount.value))).toFixed(2));
        this.dep0209.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep0209.Tot_Tax_AMount.value))).toFixed(2));
        this.dep0209.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.dep.State.setValue('');

        this.igsttag = true;
        this.dep0209.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep05061213.Tot_Tax_AMount.value))).toFixed(2));
        this.dep0209.CGST.setValue('0');
        this.dep0209.SGST.setValue('0');
      }

      this.dep0209.TotInvValue.setValue(Number(this.dep0209.Tot_Tax_AMount.value) + Number(this.dep0209.CGST.value) + Number(this.dep0209.SGST.value) + Number(this.dep0209.IGST.value));

    }
    //this.loaddepDetByGST();
  }
  loaddepDetByGST() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "58";
    req.TYPEID = "GST_DEPOSITER";
    req.INPUT_01 = this.dep.GST.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.dep.address.patchValue(data.Details[0].address);
        this.dep.City.patchValue(data.Details[0].city);
        this.dep.Depositor.patchValue(data.Details[0].name);
        this.dep.Pincode.patchValue(data.Details[0].pincode);
      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
      }
    },
      error => console.log(error));
  }

  DepositorChange() {
    debugger
    this.showloader = true;
    if (this.dep.ICode.value == null || this.dep.ICode.value == '') {
      Swal.fire('warning', 'Please select Invoice Code', 'warning');
      this.showloader = false;
      this.dep.Depositor.patchValue(null);
      return false;
    }
    const req = new InputRequest();
    req.DIRECTION_ID = "58";
    req.TYPEID = "DEPOSITER_GET";
    req.INPUT_01 = this.dep.Depositor.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        debugger
        this.dep.GST.patchValue(data.Details[0].paN_NO);
        this.dep.address.patchValue(data.Details[0].address);
        this.dep.City.patchValue(data.Details[0].city);
        this.dep.Depositor.patchValue(data.Details[0].name);
        this.dep.Pincode.patchValue(data.Details[0].pincode);
        this.GSTChange();
      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
      }
    },
      error => console.log(error));
  }

  TotAmt: any;
  igsttag: boolean = false;
  osR_PERCENTAGE: any;
  GetContractDetails() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.workLocationCode;
    this.osR_PERCENTAGE = "";

    this.service.postData(req, "GetHTMappingDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {


        this.osR_PERCENTAGE = data.Details[0].osR_PERCENTAGE


      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
      }

    },
      error => console.log(error));
  }
  // INV14151617Cal()
  // {
  //   this.dep14151617.TatTax.setValue(Number(this.dep14151617.Total.value).toFixed(2));
  //   this.dep14151617.RebateValue.setValue((Number((Number(this.dep14151617.RebPer.value) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
  //   if(this.dep.ICode.value.split(':')[0] == '14' || this.dep.ICode.value.split(':')[0] == '15' || this.dep.ICode.value.split(':')[0] == '16' || this.dep.ICode.value.split(':')[0] == '17'){

  //     if (this.dep.GST.value.substring(0, 2).includes('37')) {
  //       this.dep14151617.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
  //       this.dep14151617.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
  //       this.dep14151617.IGST.setValue('0');
  //       this.igsttag = false;
  //     }
  //     else {
  //       this.igsttag = true;
  //       this.dep14151617.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
  //       this.dep14151617.CGST.setValue('0');
  //       this.dep14151617.SGST.setValue('0');
  //     }

  //     this.dep14151617.TotInvValue.setValue(Number(this.dep14151617.TatTax.value) + Number(this.dep14151617.CGST.value) + Number(this.dep14151617.SGST.value) + Number(this.dep14151617.IGST.value)  - Number(this.dep14151617.RebateValue.value)  );

  //   }
  // }





  INV14151617Cal() {
    this.dep14151617.RebateValue.setValue((Number((Number(this.dep14151617.RebPer.value) / 100) * Number(this.dep14151617.Total.value))).toFixed(2));
    this.dep14151617.TatTax.setValue(Number(Number(this.dep14151617.Total.value) - Number(this.dep14151617.RebateValue.value)).toFixed(2));

    if (this.dep.ICode.value.split(':')[0] == '14' || this.dep.ICode.value.split(':')[0] == '15' || this.dep.ICode.value.split(':')[0] == '16' || this.dep.ICode.value.split(':')[0] == '17') {

      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep.State.setValue('Andhra Pradesh');
        this.dep14151617.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
        this.dep14151617.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
        this.dep14151617.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.dep.State.setValue('');
        this.igsttag = true;
        this.dep14151617.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep14151617.TatTax.value))).toFixed(2));
        this.dep14151617.CGST.setValue('0');
        this.dep14151617.SGST.setValue('0');
      }

      //this.dep14151617.TotInvValue.setValue(Number(this.dep14151617.TatTax.value) + Number(this.dep14151617.CGST.value) + Number(this.dep14151617.SGST.value) + Number(this.dep14151617.IGST.value)  - Number(this.dep14151617.RebateValue.value)  );
      this.dep14151617.TotInvValue.setValue(Number(this.dep14151617.TatTax.value) + Number(this.dep14151617.CGST.value) + Number(this.dep14151617.SGST.value) + Number(this.dep14151617.IGST.value));

    }
  }




  SuperChSum: any;
  INV0209AMTChange() {
    debugger;
    this.dep0209.TatTax.setValue(0);
    for (let j = 0; j < this.I02.length; j++) {
      this.dep0209.TatTax.setValue(Number(this.dep0209.TatTax.value) + Number(this.I02.value[j].Amount))


    }
    this.dep0209.RebateValue.setValue((Number((Number(this.dep0209.RebPer.value) / 100) * Number(this.dep0209.TatTax.value))).toFixed(2));
    this.dep0209.TotStrCharges.setValue(Number(this.dep0209.TatTax.value) - Number(this.dep0209.RebateValue.value));
    this.dep0209.Tot_Tax_AMount.setValue(Number(this.dep0209.TotStrCharges.value) + Number(this.dep0209.RS_Net_Total.value) + Number(this.dep0209.CO_Net_Total.value) + Number(this.dep0209.InsCharges.value));
    this.dep0209.TotInvValue.setValue(Number(this.dep0209.TotStrCharges.value) + Number(this.dep0209.RS_Net_Total.value) + Number(this.dep0209.CO_Net_Total.value) + Number(this.dep0209.InsCharges.value));
    if (this.dep.ICode.value.split(':')[0] == '09') {
      this.GSTChange();
    }
  }


  INVRStock0209AMTChange() {
    this.dep0209.RS_Gross_Total.setValue(0);
    for (let j = 0; j < this.I0RS2.length; j++) {
      this.dep0209.RS_Gross_Total.setValue(Number(this.dep0209.RS_Gross_Total.value) + Number(this.I0RS2.value[j].Amount))


    }
    this.dep0209.RS_LDValue.setValue((Number((Number(this.dep0209.RS_LDPer.value) / 100) * Number(this.dep0209.RS_Gross_Total.value))).toFixed(2));
    this.dep0209.RS_Net_Total.setValue(Number(this.dep0209.RS_Gross_Total.value) - Number(this.dep0209.RS_LDValue.value));
    this.dep0209.Tot_Tax_AMount.setValue(Number(this.dep0209.TotStrCharges.value) + Number(this.dep0209.RS_Net_Total.value) + Number(this.dep0209.CO_Net_Total.value) + Number(this.dep0209.InsCharges.value));
    this.dep0209.TotInvValue.setValue(Number(this.dep0209.TotStrCharges.value) + Number(this.dep0209.RS_Net_Total.value) + Number(this.dep0209.CO_Net_Total.value) + Number(this.dep0209.InsCharges.value));
    if (this.dep.ICode.value.split(':')[0] == '09') {
      this.GSTChange();
    }
  }
  INVCOS0209AMTChange() {
    this.dep0209.CO_Gross_Total.setValue(0);
    for (let j = 0; j < this.I0CO2.length; j++) {
      this.dep0209.CO_Gross_Total.setValue(Number(this.dep0209.CO_Gross_Total.value) + Number(this.I0CO2.value[j].Amount))


    }
    this.dep0209.CO_LDValue.setValue((Number((Number(this.dep0209.CO_LDPer.value) / 100) * Number(this.dep0209.CO_Gross_Total.value))).toFixed(2));
    this.dep0209.CO_Net_Total.setValue(Number(this.dep0209.CO_Gross_Total.value) - Number(this.dep0209.CO_LDValue.value));
    this.dep0209.Tot_Tax_AMount.setValue(Number(this.dep0209.TotStrCharges.value) + Number(this.dep0209.RS_Net_Total.value) + Number(this.dep0209.CO_Net_Total.value) + Number(this.dep0209.InsCharges.value));
    this.dep0209.TotInvValue.setValue(Number(this.dep0209.TotStrCharges.value) + Number(this.dep0209.RS_Net_Total.value) + Number(this.dep0209.CO_Net_Total.value) + Number(this.dep0209.InsCharges.value));
    if (this.dep.ICode.value.split(':')[0] == '09') {
      this.GSTChange();
    }
  }
  INS02098Change() {
    this.dep0209.Tot_Tax_AMount.setValue(Number(this.dep0209.TotStrCharges.value) + Number(this.dep0209.RS_Net_Total.value) + Number(this.dep0209.CO_Net_Total.value) + Number(this.dep0209.InsCharges.value));
    this.dep0209.TotInvValue.setValue(Number(this.dep0209.TotStrCharges.value) + Number(this.dep0209.RS_Net_Total.value) + Number(this.dep0209.CO_Net_Total.value) + Number(this.dep0209.InsCharges.value));
    if (this.dep.ICode.value.split(':')[0] == '09') {
      this.GSTChange();
    }
  }
  INV04Cal(i, type) {
    if (type == 'NOB') {
      this.I04.controls[i].patchValue({
        HandChargRate: '',
        HandASOR: '',
        TotalHan: '',
        TatTax: '',
      });
    }
    if (type == 'Rate') {
      debugger
      // this.I04.controls[i].patchValue({
      //   HandASOR: '',
      //   TotalHan: '',
      //   TatTax: '',
      // });
      // if (this.I04.value[i].NOT == 'Transported Quantity') {
      //   this.I04.controls[i].patchValue({
      //     HandASOR: 0,
      //     TotalHan: '',
      //   });
      // }
      // else {
      //   this.I04.controls[i].patchValue({
      //     HandASOR: (Number((Number(this.osR_PERCENTAGE) / 100) * Number(this.I04.value[i].HandChargRate))).toFixed(2),
      //     TotalHan: '',
      //   });
      // }
      // this.I04.controls[i].patchValue({
      //   TotalHan: Number(this.I04.value[i].HandChargRate) + Number(this.I04.value[i].HandASOR),
      // });
      this.TotAmt = 0;
      for (let j = 0; j < this.I04.length; j++) {
        this.TotAmt = Number(this.I04.value[j].TotalHan) + Number(this.TotAmt);
      }
      this.dep0411.TatTax.setValue(Number(this.TotAmt).toFixed(2));
      this.dep0411.RebateValue.setValue((Number((Number(this.dep0411.RebPer.value) / 100) * Number(this.dep0411.TatTax.value))).toFixed(2));
      if (this.dep.ICode.value.split(':')[0] == '04') {
        this.dep0411.TotInvValue.setValue(Number(this.dep0411.RebateValue.value) + Number(this.dep0411.TatTax.value));
        this.SuperChSum = 0;
        this.SuperChSum = Number(this.dep0411.RebateValue.value) + Number(this.dep0411.TatTax.value);
      }
      else {
        this.SuperChSum = 0;
        this.SuperChSum = Number(this.dep0411.RebateValue.value) + Number(this.dep0411.TatTax.value);
        if (this.dep.ICode.value.split(':')[0] == '11') {
          if (this.dep.GST.value.substring(0, 2).includes('37')) {
            this.dep0411.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.SuperChSum))).toFixed(2));
            this.dep0411.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.SuperChSum))).toFixed(2));
            this.dep0411.IGST.setValue('0');
            this.igsttag = false;
          }
          else {
            this.igsttag = true;
            this.dep0411.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.SuperChSum))).toFixed(2));
            this.dep0411.CGST.setValue('0');
            this.dep0411.SGST.setValue('0');
          }
        }
        this.dep0411.TotInvValue.setValue(Number(this.dep0411.RebateValue.value) + Number(this.dep0411.TatTax.value) + Number(this.dep0411.IGST.value) + Number(this.dep0411.SGST.value) + Number(this.dep0411.CGST.value));
      }
    }
  }
  INV0506Cal(i) {

    this.dep05061213.TatTax.setValue('0')
    for (let j = 0; j < this.I05.length; j++) {
      this.dep05061213.TatTax.setValue(Number(this.I05.value[j].Total) + Number(this.dep05061213.TatTax.value));
    }



    if (this.dep.ICode.value.split(':')[0] == '12' || this.dep.ICode.value.split(':')[0] == '13') {
      if (this.dep.GST.value.substring(0, 2).includes('37')) {
        this.dep05061213.CGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep05061213.TatTax.value))).toFixed(2));
        this.dep05061213.SGST.setValue((Number((Number(this.cgstsgst) / 100) * Number(this.dep05061213.TatTax.value))).toFixed(2));
        this.dep05061213.IGST.setValue('0');
        this.igsttag = false;
      }
      else {
        this.igsttag = true;
        this.dep05061213.IGST.setValue((Number((Number(this.igst) / 100) * Number(this.dep05061213.TatTax.value))).toFixed(2));
        this.dep05061213.CGST.setValue('0');
        this.dep05061213.SGST.setValue('0');
      }

      this.dep05061213.TotInvValue.setValue((Number(this.dep05061213.TatTax.value) + Number(this.dep05061213.CGST.value) + Number(this.dep05061213.SGST.value) + Number(this.dep05061213.IGST.value)).toFixed(2));

    }
    else {
      this.dep05061213.TotInvValue.setValue(Number(this.dep05061213.TatTax.value).toFixed(2));
    }

  }
















  GetLevelDetails() {
    //this.GetLevel1Details();
    this.GetLevel2Details();
    this.level1 = false;
    this.level2 = true;
    this.level3 = false;
    this.level4 = false;

  }
  gridApiLevel1: any;
  gridColumnApiLevel1: any;
  InvoiceLevel1List: any[];
  BindDataLevel1(params) {
    debugger
    this.gridApiLevel1 = params.api;
    this.gridColumnApiLevel1 = params.columnApi;
    params.api.setRowData(this.InvoiceLevel1List);
  }
  GetLevel1Details() {
    if (!this.Level.Month.value) {
      Swal.fire('warning', "Please select Month", 'warning'); return;
    }
    if (!this.Level.Year.value) {
      Swal.fire('warning', "Please select Year", 'warning'); return;
    }
    this.InvoiceLevel1List = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "47";
    req.TYPEID = "HEAD_OFFICE";
    req.INPUT_01 = this.Level.Month.value;
    req.INPUT_02 = this.Level.Year.value;
    this.InvoiceLevel1List = [];
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.InvoiceLevel1List = data.Details;
        console.log(this.InvoiceLevel1List);

        this.istable = true;
        this.gridApiLevel1.setRowData(this.InvoiceLevel1List);
      }
      else {

        this.istable = false;
        this.gridApiLevel1.setRowData(this.InvoiceLevel1List);
      }
    },
      error => console.log(error));
  }

  columnDefsLevel1 = [
    { headerName: '#', unSortIcon: false, width: "60", cellRenderer: 'rowIdRenderer', floatingFilter: false },
    // {
    //   headerName: 'Depositor Name', width: 500, field: 'sR_NAME',  onCellClicked: this.makeCellClicked.bind(this),

    //   tooltipField: "sR_NAME", headerTooltip: "region"
    // },
    {
      headerName: 'Depositor Name', width: "200", field: 'sR_NAME', onCellClicked: this.dataclickedLevel1.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';

      },
      tooltipField: "Depositor Name", headerTooltip: "sR_NAME"
    },
    //{ headerName: 'Invoice Serial No',width:200,field: 'invoicE_SERIAL_NO' },
    { headerName: 'No Of Invoices Raised', width: "180", field: 'counT_INVOICE_SERIAL_NO' },
    { headerName: 'Claim Ammount', width: "180", field: 'amounT_TO_BE_RECOVERED' },
    { headerName: 'Settlement Amount', width: "180", field: 'amounT_RECOVERED' },
    { headerName: 'Outstanding Amount', width: "180", field: 'haS_TO_BE_RECOVERED' },
  ];
  dataclickedLevel1(event) {
    //this.GetLevel2Details(event.node.data.sR_NAME);
    this.level1 = false;
    this.level2 = true;
    this.level3 = false;
    this.level4 = false;
  }
  gridApiLevel2: any;
  gridColumnApiLevel2: any;
  InvoiceLevel2List: any[];
  BindDataLevel2(params) {
    debugger
    this.gridApiLevel2 = params.api;
    this.gridColumnApiLevel2 = params.columnApi;
    params.api.setRowData(this.InvoiceLevel2List);
    //this.GetLevel2Details(params.node.data.sR_NAME);
  }
  GetLevel2Details() {
    debugger
    if (!this.Level.Month.value) {
      Swal.fire('warning', "Please select Month", 'warning'); return;
    }
    if (!this.Level.Year.value) {
      Swal.fire('warning', "Please select Year", 'warning'); return;
    }
    this.InvoiceLevel2List = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "47";
    req.TYPEID = "REGION_WISE";
    req.INPUT_01 = this.Level.Month.value;
    req.INPUT_02 = this.Level.Year.value;
    //req.INPUT_03=DepostiotName;
    //req.INPUT_04=this.workLocationCode;
    this.InvoiceLevel2List = [];
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.InvoiceLevel2List = data.Details;
        console.log(this.InvoiceLevel2List);

        this.istable = true;
        this.gridApiLevel2.setRowData(this.InvoiceLevel2List);
      }
      else {

        this.istable = false;
        this.gridApiLevel2.setRowData(this.InvoiceLevel2List);
      }
    },
      error => console.log(error));
  }
  columnDefsLevel2 = [
    { headerName: '#', unSortIcon: false, width: "60", cellRenderer: 'rowIdRenderer', floatingFilter: false },
    {
      headerName: 'Region Name', field: 'regioN_NAME', width: "185", onCellClicked: this.dataclickedLevel2.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';

      },
      tooltipField: "Region Name", headerTooltip: "regioN_NAME"
    },
    { headerName: 'No Of Invoices Raised', width: "185", field: 'counT_INVOICE_SERIAL_NO' },
    { headerName: 'Claim Ammount', width: "185", field: 'amounT_TO_BE_RECOVERED' },
    { headerName: 'Settlement Amount', width: "185", field: 'amounT_RECOVERED' },
    { headerName: 'Outstanding Amount', width: "185", field: 'haS_TO_BE_RECOVERED' },

  ];
  dataclickedLevel2(event) {
    this.GetLevel3Details(event.node.data.regioN_CODE);
    this.level1 = false;
    this.level2 = false;
    this.level3 = true;
    this.level4 = false;
  }
  gridApiLevel3: any;
  gridColumnApiLevel3: any;
  InvoiceLevel3List: any[];
  BindDataLevel3(params) {
    debugger
    this.gridApiLevel3 = params.api;
    this.gridColumnApiLevel3 = params.columnApi;
    params.api.setRowData(this.InvoiceLevel3List);
    this.GetLevel3Details(params.node.data.regioN_CODE);
  }
  GetLevel3Details(RegionName) {
    debugger
    if (!this.Level.Month.value) {
      Swal.fire('warning', "Please select Month", 'warning'); return;
    }
    if (!this.Level.Year.value) {
      Swal.fire('warning', "Please select Year", 'warning'); return;
    }
    this.InvoiceLevel3List = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "47";
    req.TYPEID = "WAREHOUSE_WISE";
    req.INPUT_01 = RegionName;
    req.INPUT_02 = this.Level.Month.value;
    req.INPUT_03 = this.Level.Year.value;
    //req.INPUT_04=this.workLocationCode;
    this.InvoiceLevel3List = [];
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.InvoiceLevel3List = data.Details;
        console.log(this.InvoiceLevel3List);

        this.istable = true;
        this.gridApiLevel3.setRowData(this.InvoiceLevel3List);
      }
      else {

        this.istable = false;
        this.gridApiLevel3.setRowData(this.InvoiceLevel3List);
      }
    },
      error => console.log(error));
  }
  columnDefsLevel3 = [
    { headerName: '#', unSortIcon: false, width: "60", cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Region Name', width: "150", field: 'regioN_NAME' },
    {
      headerName: 'Warehouse Name', width: "150", field: 'warehousE_NAME', onCellClicked: this.dataclickedLevel3.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';

      },
      tooltipField: "Warehouse Name", headerTooltip: "warehousE_NAME"
    },
    { headerName: 'No Of Invoices Raised', width: "150", field: 'counT_INVOICE_SERIAL_NO' },
    { headerName: 'Claim Ammount', width: "150", field: 'amounT_TO_BE_RECOVERED' },
    { headerName: 'Settlement Amount', width: "150", field: 'amounT_RECOVERED' },
    { headerName: 'Outstanding Amount', width: "150", field: 'haS_TO_BE_RECOVERED' },
  ];






  dataclickedLevel3(event) {
    this.GetLevel4Details(event.node.data.warehousE_CODE);
    this.level1 = false;
    this.level2 = false;
    this.level3 = false;
    this.level4 = true;
    this.InsLevel.reset();
  }
  gridApiLevel4: any;
  gridColumnApiLevel4: any;
  InvoiceLevel4List: any[];
  BindDataLevel4(params) {
    debugger
    this.gridApiLevel4 = params.api;
    this.gridColumnApiLevel4 = params.columnApi;
    params.api.setRowData(this.InvoiceLevel4List);
    this.GetLevel4Details(params.node.data.regioN_CODE);
  }
  GetLevel4Details(WarehouseName) {
    debugger
    if (!this.Level.Month.value) {
      Swal.fire('warning', "Please select Month", 'warning'); return;
    }
    if (!this.Level.Year.value) {
      Swal.fire('warning', "Please select Year", 'warning'); return;
    }
    this.InvoiceLevel3List = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "47";
    req.TYPEID = "DETAIL_WISE";
    req.INPUT_03 = WarehouseName;
    req.INPUT_01 = this.Level.Month.value;
    req.INPUT_02 = this.Level.Year.value;
    //req.INPUT_04=this.workLocationCode;
    this.InvoiceLevel4List = [];
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.InvoiceLevel4List = data.Details;
        console.log(this.InvoiceLevel4List);

        this.istable = true;
        this.gridApiLevel4.setRowData(this.InvoiceLevel4List);
      }
      else {

        this.istable = false;
        this.gridApiLevel4.setRowData(this.InvoiceLevel4List);
      }
    },
      error => console.log(error));
  }
  columnDefsLevel4 = [
    { headerName: '#', unSortIcon: false, width: "60", cellRenderer: 'rowIdRenderer', floatingFilter: false },
    //{ headerName: 'Region Name',width:200,field: 'regioN_NAME'},
    { headerName: 'Region Name', width: "150", field: 'regioN_NAME' },

    { headerName: 'Warehouse Name', width: "150", field: 'warehousE_NAME' },
    {
      headerName: 'Invoice Serial No', width: "150", field: 'invoicE_SERIAL_NO', onCellClicked: this.dataclickedLevel4.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';

      },
      tooltipField: "Invoice Serial No", headerTooltip: "invoicE_SERIAL_NO"
    },
    { headerName: 'Claim Ammount', width: "150", field: 'amounT_TO_BE_RECOVERED' },
    { headerName: 'Settlement Amount', width: "150", field: 'amounT_RECOVERED' },
    { headerName: 'Outstanding Amount', width: "150", field: 'haS_TO_BE_RECOVERED' },

  ];



  level1: boolean = false;
  level2: boolean = true;
  level3: boolean = false;
  level4: boolean = false;
  Back() {
    // if(this.level2)
    // {
    //   this.level1=true;
    //   this.level2=false;
    //   this.level3=false;
    //   this.level4=false;
    //   this.InsInputs=false;
    // }
    if (this.level3) {
      this.level1 = false;
      this.level2 = true;
      this.level3 = false;
      this.level4 = false;
      this.InsInputs = false;
    }
    if (this.level4) {
      this.level1 = false;
      this.level2 = false;
      this.level3 = true;
      this.level4 = false;
      this.InsInputs = false;
    }
    if (this.InsInputs) {
      this.level1 = false;
      this.level2 = false;
      this.level3 = false;
      this.level4 = true;
      this.InsInputs = false;
    }
  }
  LevelForm: FormGroup;
  InsInputs: boolean = false;
  dataclickedLevel4(event) {
    this.SaveLevelModal.show();
    this.LoadTrxNum();
    this.level1 = false;
    this.level2 = false;
    this.level3 = false;
    this.level4 = true;
    //this.InsInputs = true;
    this.InvSerialNo = event.node.data.invoicE_SERIAL_NO;
    this.InvCode = event.node.data.invoicE_CODE;
    this.ClaimAmount = event.node.data.amounT_TO_BE_RECOVERED;
    this.SettlementAmount = event.node.data.amounT_RECOVERED;
    this.OutstandingAmount = event.node.data.haS_TO_BE_RECOVERED;
    this.WarehouseName = event.node.data.warehousE_NAME;
    this.RegionName = event.node.data.regioN_NAME;
  }
  InvSerialNo: any;
  InvCode: any;
  ClaimAmount: any;
  SettlementAmount: any;
  OutstandingAmount: any;
  WarehouseName: any;
  RegionName: any;

  get Level() { return this.LevelForm.controls; }
  get IL() { return this.InsLevel.controls; }

  InsLevel: FormGroup;
  SaveLevel() {
    debugger
    if (this.ClaimAmount == this.SettlementAmount) {
      Swal.fire('warning', "Claim Amount settled already", 'warning'); return;
    }
    if (this.OutstandingAmount == "0") {
      Swal.fire('warning', "Can't settle when outstanding amount is '0'", 'warning'); return;
    }
    if (!this.IL.AmountRecovered.value) {
      Swal.fire('warning', "Please Enter amount recovered", 'warning'); return;
    }
    if (!this.IL.TransactionDate.value) {
      Swal.fire('warning', "Please Enter transaction date", 'warning'); return;
    }
    if (!this.IL.TransactionType.value) {
      Swal.fire('warning', "Please select transaction type", 'warning'); return;
    }
    if (!this.IL.TransactionNumber.value) {
      Swal.fire('warning', "Please Enter transaction number", 'warning'); return;
    }
    if (!this.IL.StgChgsAmount.value) {
      Swal.fire('warning', "Please Enter storage charges amount", 'warning'); return;
    }
    if (!this.IL.Insurance.value) {
      Swal.fire('warning', "Please Insurance", 'warning'); return;
    }
    if (!this.IL.GST.value) {
      Swal.fire('warning', "Please Enter GST number", 'warning'); return;
    }
    if (!this.IL.TOTAL.value) {
      Swal.fire('warning', "Please Enter TOTAL number", 'warning'); return;
    }
    if (!this.IL.TDS.value) {
      Swal.fire('warning', "Please Enter IDS number", 'warning'); return;
    }
    if (!this.IL.S_L.value) {
      Swal.fire('warning', "Please Enter S/L number", 'warning'); return;
    }
    if (!this.IL.T_L.value) {
      Swal.fire('warning', "Please Enter T/L number", 'warning'); return;
    }
    if (!this.IL.IFC.value) {
      Swal.fire('warning', "Please Enter IFC number", 'warning'); return;
    }
    if (!this.IL.Withheld.value) {
      Swal.fire('warning', "Please Enter With Held", 'warning'); return;
    }
    if (!this.IL.Others.value) {
      Swal.fire('warning', "Please Enter Others", 'warning'); return;
    }
    if (!this.IL.TotalDeduction.value) {
      Swal.fire('warning', "Please Enter Total Deduction ", 'warning'); return;
    }
    if (!this.IL.NotSettled.value) {
      Swal.fire('warning', "Please Enter Not Settled", 'warning'); return;
    }
    if (!this.IL.CheckOnline.value) {
      Swal.fire('warning', "Please Enter Check Online", 'warning'); return;
    }
    if (!this.IL.AmtCredited.value) {
      Swal.fire('warning', "Please Enter Amount Credited", 'warning'); return;
    }
    if (!this.IL.HOReceiptNOdate.value) {
      Swal.fire('warning', "Please Enter HOReceiptNOdate", 'warning'); return;
    }
    if (!this.IL.OutStanding.value) {
      Swal.fire('warning', "Please Enter Out Standing", 'warning'); return;
    }
    const req = new InputRequest();
    req.TYPEID = "102";
    req.DIRECTION_ID = "47";
    req.INPUT_01 = this.InvCode;
    req.INPUT_02 = this.InvSerialNo;
    req.INPUT_03 = this.workLocationCode;
    req.INPUT_04 = this.IL.AmountRecovered.value;
    req.INPUT_05 = this.datef.format(this.IL.TransactionDate.value);
    req.INPUT_06 = this.IL.TransactionType.value;
    req.INPUT_07 = this.IL.TransactionNumber.value;
    req.INPUT_08 = this.IL.Remarks.value;
    req.INPUT_09 = this.IL.StgChgsAmount.value;
    req.INPUT_10 = this.IL.Insurance.value;
    req.INPUT_11 = this.IL.GST.value;
    req.INPUT_12 = this.IL.TOTAL.value;
    req.INPUT_13 = this.IL.TDS.value;
    req.INPUT_14 = this.IL.S_L.value;
    req.INPUT_15 = this.IL.T_L.value;
    req.INPUT_16 = this.IL.IFC.value;
    req.INPUT_17 = this.IL.WithPer.value;
    req.INPUT_18 = this.IL.Withheld.value;
    req.INPUT_19 = this.IL.Others.value;
    req.INPUT_20 = this.IL.TotalDeduction.value;
    req.INPUT_21 = this.IL.NotSettled.value;
    req.INPUT_22 = this.datef.format(this.IL.AmtCredited.value);
    req.INPUT_23 = this.IL.HOReceiptNOdate.value;
    req.INPUT_24 = this.IL.OutStanding.value;
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Data Updated Successfully !!!", 'success');
          this.InsLevel.reset();
          this.SaveLevelModal.hide();
          this.reloadCurrentRoute();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
    this.GetLevelDetails();
  }

  TrxNum: any[];

  LoadTrxNum() {

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "REMAINING_AMOUNT_GET";
    req.DIRECTION_ID = "48";
    this.service.postData(req, "MIS48").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.TrxNum = data.Details;
      }

    },
      error => console.log(error));


  }
  //TransactionType:any;
  TransactionTypeArr: any[];
  //TransactionDate:Date;
  TrxChange() {
    debugger
    this.TransactionTypeArr = this.TrxNum.filter((m) => m.transactioN_NO == this.IL.TransactionNumber.value);
    //this.TransactionType = this.TransactionTypeArr[0].transactioN_TYPE;
    //this.TransactionDate = this.TransactionTypeArr[0].transactioN_DATE;
    this.IL.TransactionType.setValue(this.TransactionTypeArr[0].transactioN_TYPE);
    this.IL.TransactionDate.setValue(this.datef.parse((this.TransactionTypeArr[0].transactioN_DATE ? this.TransactionTypeArr[0].transactioN_DATE : "").replace("T00:00:00", "")))
  }
  TrxClear() {
    this.InsLevel.reset();
  }

  DateChange(i) {
    // this.pr.controls[i].patchValue({
    // PRes:(this.pr.value[i].PResFrom+' to '+this.pr.value[i].PResTo)
    // });    
    debugger
    if ((this.pr.value[i].PResFrom != '' || this.pr.value[i].PResFrom != null) && (this.pr.value[i].PResTo != '' || this.pr.value[i].PResTo != null)) {
      if (this.pr.value[i].PResTo < this.pr.value[i].PResFrom) {
        this.pr.controls[i].patchValue({
          PRes: '',
          PResFrom: '',
          PResTo: '',
        });
        // this.pr.value[i].PRes.patchValue('');
        // this.pr.value[i].PResFrom.patchValue('');
        // this.pr.value[i].PResTo.patchValue('');
        Swal.fire("Warning", "The To Date must be greater than the From Date", "warning");
        return false;
      }
      else {
        this.pr.controls[i].patchValue({ PRes: (this.pr.value[i].PResFrom + ' to ' + this.pr.value[i].PResTo) });
      }
    }

  }

  DateChangePOI(i) {
    // this.I01.controls[i].patchValue({
    // POInvoice:(this.I01.value[i].POInvoiceFrom+' to '+this.I01.value[i].POInvoiceTo)
    // });
    debugger
    if ((this.I01.value[i].POInvoiceFrom != '' || this.I01.value[i].POInvoiceFrom != null) && (this.I01.value[i].POInvoiceTo != '' || this.I01.value[i].POInvoiceTo != null)) {
      if (this.I01.value[i].POInvoiceTo < this.I01.value[i].POInvoiceFrom) {
        this.I01.controls[i].patchValue({
          POInvoice: '',
          POInvoiceFrom: '',
          POInvoiceTo: '',
        });
        // this.I01.value[i].POInvoice.patchValue('');
        // this.I01.value[i].POInvoiceFrom.patchValue('');
        // this.I01.value[i].POInvoiceTo.patchValue('');
        Swal.fire("Warning", "The To Date must be greater than the From Date", "warning");
        return false;
      }
      else {
        this.I01.controls[i].patchValue({ POInvoice: (this.I01.value[i].POInvoiceFrom + ' to ' + this.I01.value[i].POInvoiceTo) });
      }
    }

  }


  DateChangePOS(i) {
    // this.I02.controls[i].patchValue({
    // POS:(this.I02.value[i].POSFrom+' to '+this.I02.value[i].POSTo)
    // });
    debugger
    if ((this.I02.value[i].POSFrom != '' || this.I02.value[i].POSFrom != null) && (this.I02.value[i].POSTo != '' || this.I02.value[i].POSTo != null)) {
      if (this.I02.value[i].POSTo < this.I02.value[i].POSFrom) {
        this.I02.controls[i].patchValue({
          POS: '',
          POSFrom: '',
          POSTo: '',
        });
        // this.I02.value[i].POS.patchValue('');
        // this.I02.value[i].POSFrom.patchValue('');
        // this.I02.value[i].POSTo.patchValue('');
        Swal.fire("Warning", "The To Date must be greater than the From Date", "warning");
        return false;
      }
      else {
        this.I02.controls[i].patchValue({ POS: (this.I02.value[i].POSFrom + ' to ' + this.I02.value[i].POSTo) });
      }
    }
  }

  DateChangePOInv() {
    debugger
    if ((this.dep0411.POInvFrom.value != '' || this.dep0411.POInvFrom.value != null) && (this.dep0411.POInvTo.value != '' || this.dep0411.POInvTo.value != null)) {
      if (this.dep0411.POInvTo.value < this.dep0411.POInvFrom.value) {
        this.dep0411.POInv.patchValue('');
        this.dep0411.POInvFrom.patchValue('');
        this.dep0411.POInvTo.patchValue('');
        Swal.fire("Warning", "The To Date must be greater than the From Date", "warning");
        return false;
      }
      else {
        this.dep0411.POInv.patchValue(this.dep0411.POInvFrom.value + ' to ' + this.dep0411.POInvTo.value);
      }
    }
  }

  getCurrentDate(): Date {
    return new Date();
  }

  LoadStates() {
    this.service.getData("GetStates").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.states = data.Details;
      }
    },
      error => console.log(error));
  }

  states: any[];
  //   ToDateChange(i) {
  //     debugger
  //     if (this.datef.format(this.RFFWL.value[i].RelievingDate) < this.datef.format(this.RFFWL.value[i].JoiningDate2)) {
  //         Swal.fire("Warning", "The Joining Date must be greater than the Relieving Date", "warning");
  //         this.RFFWL.controls[i].patchValue({
  //             JoiningDate2:null,
  //             RelievingDate:null,
  //         });
  //         return false;
  //     }
  // }
}