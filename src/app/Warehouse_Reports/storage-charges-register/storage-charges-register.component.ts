import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';


@Component({
  selector: 'app-storage-charges-register',
  templateUrl: './storage-charges-register.component.html',
  styleUrls: ['./storage-charges-register.component.css']
})
export class StorageChargesRegisterComponent implements OnInit {


  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails: any[];
  showloader: boolean = true;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Depositor Name', width: 150, field: 'registratioN_NAME' },
    { headerName: 'Invoice Month', width: 100, field: 'invoicE_MONTH' },
    { headerName: 'Invoice Number', width: 120, field: 'invoicE_NO' },
    { headerName: 'Invoice Date', width: 100, field: 'invoicE_DATE' },
    { headerName: 'Rate Per Bag', width: 100, field: 'rate' },
    { headerName: 'No Of Bags', width: 100, field: 'nO_OF_BAGS' },
    { headerName: "Total Invoice Amount", width: 150, field: 'totaL_INVOICE_VALUE' },
    { headerName: "Settled Rate Per Bag", width: 200, field: 'deductioN_RATE_PER_BAG' },
    { headerName: "Settled Storage Charges", width: 200, field: 'deductioN_STORAGE_OR_HT_CHARGES' },
    { headerName: "Settled Insurance Charges", width: 200, field: 'deductioN_INSURANCE_OR_SUPERVISSION_CHAR' },
    { headerName: "Settled Settled Discount", width: 200, field: 'deductioN_DISCOUNT' },
    { headerName: 'Settled Amount Without Tax', width: 200, field: 'deductioN_AMOUNT_WITHOUT_TAX' },
    { headerName: 'Settled CGST', width: 150, field: 'deductioN_CGST_AMT' },
    { headerName: 'Settled SGST', width: 150, field: 'deductioN_SGDT_AMT' },
    { headerName: 'Invoice Amount', width: 150, field: 'deductioN_INVOICE_AMOUNT' },
    { headerName: '10% With Held', width: 150, field: 'witH_HELD_10PER' },
    { headerName: 'IT Charges(TDS)', width: 150, field: 'iT_CHARGES' },
    { headerName: 'Transit Loss', width: 150, field: 'tranS_LOSS' },
    { headerName: 'Storage Loss', width: 150, field: 'storagE_LOSS' },
    { headerName: 'Deductions', width: 150, field: 'deductions' },
    { headerName: 'Other Deductions', width: 150, field: 'otheR_DEDUCTIONS' },
    { headerName: 'Net Settled Amount', width: 150, field: 'neT_SETTLEMENT' },
    { headerName: 'Remarks', width: 150, field: 'remarks' },

  ];



  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,

    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,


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
      filter: true,
      floatingFilter: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };
  }

  ngOnInit(): void {
    this.radname = '1';
    this.LoadYears();
    this.LoadMonths();
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],
      FromDate: [],
      ToDate: [],
      Month: [],
      Year: [],

    });


    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');

    }
    else {
      this.istable = true;
      this.isdiv = false;
      this.LoadDetails();

    }
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);

  }

  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.qualty.WHtype.value;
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
    this.qualty.Whname.setValue(null);
    this.qualty.FromDate.setValue(this.datef.format(null));
    this.qualty.ToDate.setValue(this.datef.format(null));
    this.istable = false;
    this.LoadWhDetails(val);
  }

  LoadDetails() {

    this.showloader = true;
    this.StockDetails = [];
    const req = new InputRequest();  
    req.INPUT_01 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;

    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "GetStorageChargesData").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.StockDetails = data.Details;
        
        this.gridApi.setRowData(this.StockDetails);
        //console.log(this.StockDetails);

      }
      else {
        this.pdfbtn = false
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
        
      }

    },
      error => console.log(error));


  }


  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];


    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      if (!this.qualty.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.qualty.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }
      // if (this.qualty.FromDate.value) {
      //   if (!this.qualty.ToDate.value) {
      //     Swal.fire("warning", "Please Select To Date", "warning");
      //     return false;
      //   }
      //   if (this.datef.GreaterDate(this.qualty.FromDate.value, this.qualty.ToDate.value)) {
      //     Swal.fire('warning', "To Date Shoud be greater than From Date", 'warning');
      //     return false;
      //   }
      // }
      if(!this.qualty.ToDate.value)
        {
          Swal.fire("warning","Please Select To Date","warning");
        return false;
        }
       if (!this.qualty.FromDate.value) {
          Swal.fire('warning', "Please Select From Date", 'warning');
          return false;
        }


      if (this.DepositorForm.invalid) {
        return false;
      }
      this.LoadDetails();

    }
    else {

      if(!this.qualty.ToDate.value)
      {
        Swal.fire("warning","Please Select To Date","warning");
      return false;
      }
     if (!this.qualty.FromDate.value) {
        Swal.fire('warning', "Please Select From Date", 'warning');
        return false;
      }


      if (this.DepositorForm.invalid) {
        return false;
      }

      this.LoadDetails();

    }
  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "INVOICE_DEDUCTION_REPORT";

    req.INPUT_01 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "CashBook" + ".pdf";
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

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }


  
  reqapp(val) {
    if (val == '0') {
      this.StorageCharges = false;
      this.StorageChargesNew = true;
    } 
    else if(val == '1') {
      this.StorageCharges = true;
      this.StorageChargesNew = false;
    }
  }
  StorageCharges:boolean = true;
  StorageChargesNew:boolean = false;

  radname: any;
  gridApi1: any;
  gridColumnApi1: any;
  StockDetailsNew: any[];
  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'NAME OF THE WAREHOUSE',field:'warehousE_CODE', width: 150},
    { headerName: 'MONTH/YEAR', width: 150, field: 'montH_YEAR' },
    { headerName: 'Reser/OAR/GWT',field:'', width: 150},
    { headerName: 'Rate per Bag/MT/Bale',field:'ratE_PER_BAG', width: 150},
    { headerName: 'Invoice No',field:'invoicE_SERIAL_NO', width: 150},
    { headerName: 'Date',field:'datE_OF_INVOICE', width: 150},
    { headerName: 'Claiming Details',
      children:[
        { headerName: 'Stg Chgs Amount',field:'storagE_CHARGES_AMOUNT', width: 150},
        { headerName: 'Insurance',field:'insurancE_CHARGES', width: 150},
        { headerName: 'GST',field:'gst', width: 150},
        { headerName: 'TOTAL',field:'totaL_INVOICE_VALUE', width: 150},
      ]
    },
    {
      headerName: 'Amount settled by DepositorDetails',
      children: [
        { headerName: 'Stg Chgs Amount', field: 'asD_STG_CHGS_AMOUNT', width: 150 },
        { headerName: 'Insurance', field: 'asD_INSURANCE', width: 150 },
        { headerName: 'GST', field: 'asD_GST', width: 150 },
        { headerName: 'Total', field: 'asD_TOTAL', width: 150 },
        {
          headerName: 'Deductions',
          children: [
            { headerName: 'TDS', field: 'asD_TDS', width: 150 },
            { headerName: 'S/L', field: 'asD_S_L', width: 150 },
            { headerName: 'T/L', field: 'asD_T_L', width: 150 },
            { headerName: 'IFC', field: 'asD_IFC', width: 150 },
            { headerName: 'Withheld %', field: 'asD_WITHHELD_PER', width: 150 },
            { headerName: 'Withheld Amount', field: 'asD_WITHHELD_AMOUNT', width: 150 },
            { headerName: 'Others', field: 'asD_OTHERS', width: 150 },
            { headerName: 'Total Deductions', field: 'asD_TOTAL_DEDUCTION', width: 150 },
          ]
        },
        { headerName: 'Net Settled', field: 'asD_NET_SETTLED', width: 150 },
      ]
    },
    { headerName: 'Chequ e.No./Online', width: 150,field: 'transactioN_TYPE'},
    { headerName: 'Date', width: 150 ,field: 'transactioN_DATE'},
    { headerName: 'Amt Credited to Ho Date', width: 150,field: 'amounT_CREDITED_TO_HO_DATE' },
    { headerName: 'H.O. Receipt No. & Date', width: 150 ,field: 'hO_RECEIPT_NO_DATE'},
    { headerName: 'Out Standing', width: 150,field: 'ouT_STANDING' },
  ];
  BindDataNew(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    //this.LoadDetailsNew();
    params.api.setRowData(this.StockDetailsNew);
  }
  LoadDetailsNew() {
    this.showloader = true;
    this.StockDetailsNew = [];
    const req = new InputRequest();  
    req.TYPEID = "AMOUNT_RECOVERED";
    req.DIRECTION_ID = "47";
    req.INPUT_01 = this.qualty.Month.value;
    req.INPUT_02 = this.qualty.Year.value;
    req.INPUT_03 = this.workLocationCode;
    //req.INPUT_03 = "VJ07101";
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.StockDetailsNew = data.Details;
        this.gridApi1.setRowData(this.StockDetailsNew);
      }
      else {
        this.pdfbtn = false
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi1.setRowData(this.StockDetailsNew);
      }
    },
      error => console.log(error));
  }




  LoadMonths() {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.mothlist = data.Details;

      }

    },
      error => console.log(error));

  }

  LoadYears() {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;

      }

    },
      error => console.log(error));


  }
  
  mothlist: any[];
  yearlist: any[];
}