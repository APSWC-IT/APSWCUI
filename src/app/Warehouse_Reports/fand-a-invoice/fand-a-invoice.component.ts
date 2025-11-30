import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { Session } from 'protractor';
import { ModalDirective } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-fand-a-invoice',
  templateUrl: './fand-a-invoice.component.html',
  styleUrls: ['./fand-a-invoice.component.css']
})

export class FandAInvoiceComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");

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
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn: boolean = false;
  MasterBool: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;

  // columnDefs = [
  //   { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
  //   { headerName: 'Date', width: 150, field: 'wH_DATE' },
  //   { headerName: 'Rt No', width: 200, field: 'wH_RT_NO' },
  //   { headerName: 'Particulars', width: 300, field: 'wH_PARTICULARS' },
  //   { headerName: 'L.F', width: 150, field: 'wH_LF' },
  //   { headerName: 'Cash Account(Rs)', width: 200, field: 'casH_ACCOUNT' },
  //   { headerName: 'Warehouse Charges and Other Receipt(Rs)', width: 300, field: 'wH_CHARGES' },
  //   { headerName: 'Total(Rs)', width: 200, field: 'wH_TOTAL' },
  //   { headerName: 'Date', width: 150, field: 'rE_date' },
  //   { headerName: 'Vr No', width: 200, field: 'rE_VR_NO' },
  //   { headerName: 'Particulars', width: 300, field: 'rE_PARTICULARS' },
  //   { headerName: 'L.F', width: 150, field: 'rE_LF' },
  //   { headerName: 'Cash Account(Rs)', width: 200, field: 'rE_CASH_ACCOUNT' },
  //   { headerName: 'Remittances to Head Offices(Rs)', width: 300, field: 'remittances' },
  //   { headerName: 'Total(Rs)', width: 200, field: 'rE_TOTAL' },

  // ];
  columnDefs = [
    { headerName: 'S.NO',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Invoice Code', width: 150, field: 'invoicE_SERIAL_NO',checkboxSelection: true},
    { headerName: 'Warehouse name', width: 100, field: 'warehousE_NAME' },
    { headerName: 'Region', width: 150, field: 'region' },
    { headerName: 'Date', width: 150, field: 'datE_OF_INVOICE' },
    { headerName: 'Tax Invoice No', width: 100, field: 'invoicE_CODE' },
    { headerName: 'Period of Invoice', width: 100, field: 'perioD_OF_INVOICE' },
    { headerName: 'HSN Code ', width: 80, field: 'saC_HSN_CODE' },
    { headerName: 'Name of the Party', width: 100, field: 'sR_NAME' },
    { headerName: 'Invoice Type', width: 100, field: 'invoicE_TYPE' },
    { headerName: 'GSTIN', width: 200, field: 'sR_GSTIN' },
    { headerName: 'City', width: 100, field: 'sR_CITY' },
    { headerName: 'Pincode', width: 100 ,field:'pincode'},
    { headerName: 'Total Taxble Value', width: 200, field: 'totaL_TAXABLE_AMOUNT' },
    { headerName: 'CGST Rs.', width: 100, field: 'cgst' },
    { headerName: 'SGST Rs.', width: 100, field: 'sgst' },
    { headerName: 'IGST Rs.', width: 100, field: 'igst' },
    { headerName: 'Total Invoice Value Rs.', width: 100, field: 'totaL_INVOICE_VALUE' },
    { headerName: 'Amount paid to Contractor', width: 100,field:'amounT_PAID_TO_CONTRACTOR'},
    { headerName: 'Supervisor Charges', width: 100, field: 'supervisorY_CHARGES' },
    { headerName: 'GST Rate ', width: 100,field:'gsT_RATE'},
  ];

  columnDefs_1 = [
    { headerName: 'S.NO',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Invoice Code', width: 150, field: 'invoicE_SERIAL_NO'},
    { headerName: 'Warehouse name', width: 100, field: 'warehousE_NAME' },
    { headerName: 'Region', width: 150, field: 'region' },
    { headerName: 'Date', width: 150, field: 'datE_OF_INVOICE' },
    { headerName: 'Tax Invoice No', width: 100, field: 'invoicE_CODE' },
    { headerName: 'Period of Invoice', width: 100, field: 'perioD_OF_INVOICE' },
    { headerName: 'HSN Code ', width: 80, field: 'saC_HSN_CODE' },
    { headerName: 'Name of the Party', width: 100, field: 'sR_NAME' },
    { headerName: 'Invoice Type', width: 100, field: 'invoicE_TYPE' },
    { headerName: 'GSTIN', width: 200, field: 'sR_GSTIN' },
    { headerName: 'City', width: 100, field: 'sR_CITY' },
    { headerName: 'Pincode', width: 100 ,field:'pincode'},
    { headerName: 'Total Taxble Value', width: 200, field: 'totaL_TAXABLE_AMOUNT' },
    { headerName: 'CGST Rs.', width: 100, field: 'cgst' },
    { headerName: 'SGST Rs.', width: 100, field: 'sgst' },
    { headerName: 'IGST Rs.', width: 100, field: 'igst' },
    { headerName: 'Total Invoice Value Rs.', width: 100, field: 'totaL_INVOICE_VALUE' },
    { headerName: 'Amount paid to Contractor', width: 100,field:'amounT_PAID_TO_CONTRACTOR'},
    { headerName: 'Supervisor Charges', width: 100, field: 'supervisorY_CHARGES' },
    { headerName: 'GST Rate ', width: 100,field:'gsT_RATE'},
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


    this.ROForm = this.formBuilder.group({
      ronumber: ['', Validators.required],
      TRANSACTION_NO: ['', Validators.required],
      TRANSACTION_TYPE: ['', Validators.required],
      TRANSACTION_DATE: ['', Validators.required],
      RECEIPT_NO: ['', Validators.required],
      RECEIPT_DATE: ['', Validators.required],
      DEPOSITOR: ['', Validators.required],
      AMOUNT: ['', Validators.required],
    });
    
  }
  ExcelUpdate:boolean=false;
  ngOnInit(): void {
    this.radname = '1';
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],
      FromDate: [],
      ToDate: [],
      Status:[],

    });


    // if (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
    //   this.isdiv = true;
    //   this.istable = false;
    //   this.LoadWhDetails('WHTYPE');

    // }
    // else {
    //   this.istable = true;
    //   this.isdiv = false;
    //   this.LoadDetails();

    // }

    this.GETRADATA();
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

  // LoadDetails() {
  //   this.StockDetails =[];
  //   this.showloader = true;
  //   const req = new InputRequest();  
  //   req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;

  //   req.INPUT_08 = this.qualty.WHtype.value;
  //   req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
  //   req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

  //   this.service.postData(req, "GetCashBook").subscribe(data => {
  //     this.showloader = false;
  //     this.istable = true;
  //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
  //       this.pdfbtn = true;
  //       this.StockDetails = data.Details;
        
  //       this.gridApi.setRowData(this.StockDetails);
  //       //console.log(this.StockDetails);

  //     }
  //     else {
  //       this.pdfbtn = false;
  //       Swal.fire('warning', data.StatusMessage, 'warning');
  //       this.gridApi.setRowData(this.StockDetails);

  //     }




  //   },
  //     error => console.log(error));


  // }

  LoadDetails() {
    this.StockDetails =[];
    this.showloader = true;
    const req = new InputRequest();  
    
    req.TYPEID = "Invoices";
    req.DIRECTION_ID = "47";
    req.INPUT_01 = this.qualty.Status.value;

    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.MasterBool = false;
        this.StockDetails = data.Details;
        this.ExcelUpdate = true;
        this.gridApi.setRowData(this.StockDetails);
        //console.log(this.StockDetails);
       
      

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);

      }




    },
      error => console.log(error));

      
  }

  get qualty() { return this.DepositorForm.controls; }
  
  get rr() { return this.ROForm.controls; }


  GetDetails() {
    if (this.radname == "1") {
      this.isSubmit = true;
      this.StockDetails = [];
      if (!this.qualty.Status.value) {
        Swal.fire("warning", "Please Select status", "warning");
        return;
      }
      this.LoadDetails();
    }
    else if (this.radname == "0") {
      this.isSubmit = true;
      this.StockDetails = [];
      if (!this.qualty.Status.value) {
        Swal.fire("warning", "Please Select status", "warning");
        return;
      }
      this.LoadDetailsNew();
    }

    
  }




  Downloadpdf() {

    // this.showloader = true;
    // const req = new InputRequest();  
    // req.DIRECTION_ID = "13";
    // req.TYPEID = "CASH_BOOK";

    // req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    // req.INPUT_08 = this.qualty.WHtype.value;
    // req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    // req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


    // this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
    //   this.showloader = false;
    //   if (data.Status == "Success") {
    //     var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
    //     var l = document.createElement('a');
    //     l.href = window.URL.createObjectURL(b);
    //     l.download = "CashBook" + ".pdf";
    //     document.body.appendChild(l);
    //     l.click();
    //     document.body.removeChild(l);

    //     //console.log(data.Details);Base64pdf
    //     //this.fillPDFData(data.Details[0])
    //   }
    //   else
    //     Swal.fire('warning', data.Reason, 'warning');

    // },
    //   error => console.log(error));


  }

  ExportToExcel() {
    debugger
    this.gridApiAS.exportDataAsCsv();
  }



 

  reqapp(val) {
    if (val == '0') {
      this.CashBook = false;
      this.CashRegister = true;
    } 
    else if(val == '1') {
      this.CashBook = true;
      this.CashRegister = false;
    }
  }
  CashBook:boolean = true;
  CashRegister:boolean = false;
  

  radname: any;
  gridApi1: any;
  gridColumnApi1: any;
  StockDetailsNew: any[];
      // { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    // { headerName: 'Region', width: 150},
    // { headerName: 'Date', width: 150 },
    // { headerName: 'Warehouse Receipt No.',field:'wH_RECEIPT_NO', width: 150},
    // { headerName: 'Relittances other than revenues', width: 150,},
    // { headerName: 'Total Amount sent to H.O. with D.D.No. and Date', width: 150 },
    // { headerName: 'Remarks', width: 150, field: 'remarks' },
  columnDefs1 = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    
    { headerName: 'Invoice Code', width: 150, field: 'invoicE_SERIAL_NO' ,checkboxSelection: true ,},
    { headerName: 'Warehouse Name ', width: 100, field: 'warehousE_NAME' },
    { headerName: 'Region', width: 100, field: 'region'},
    { headerName: 'Debit Note Date', width: 100, field: 'datE_OF_INVOICE' },
    { headerName: 'Debit / Credit Note Number', width: 100, field: 'invoicE_CODE' },
    { headerName: 'Original Invoice Date', width: 100, field: 'oB_DATE' },
    { headerName: 'Original Invoice Number', width: 100, field: 'oB_SUPPLY_NO' },
    { headerName: 'Party Name', width: 200, field: 'sR_NAME' },
    { headerName: 'GSTIN', width: 100, field: 'sR_GSTIN' },
    { headerName: 'Period', width: 100, field: 'perioD_OF_RESERVATION' },
    { headerName: 'Original Invoice HSN Code', width: 100, field: 'saC_HSN_CODE' },
    { headerName: 'Place', width: 100, field: 'sR_CITY' },
    { headerName: 'Pincode', width: 100, field: 'pincode' },
    { headerName: 'Taxble Value', width: 100, field: 'totaL_TAXABLE_AMOUNT' },
    { headerName: 'CGST Rs.', width: 100, field: 'cgst' },
    { headerName: 'SGST Rs.', width: 100, field: 'sgst' },
    { headerName: 'IGST Rs.', width: 100, field: 'igst' },
    { headerName: 'Invoice Value Rs.', width: 100, field: 'totaL_INVOICE_VALUE' },
    { headerName: 'Amount payable to Contractor(as claimed in the bill given by contractor)', width: 150, field: 'amounT_PAID_TO_CONTRACTOR' },
    { headerName: 'Supervisor Charges', width: 150, field: 'supervisorY_CHARGES' },
    { headerName: 'GST Rate ', width: 100, field: 'gsT_RATE' },
    // { headerName: 'IRN ', width: 150, field: '' },
    // { headerName: 'Code ', width: 150, field: '' },
  ];
  columnDefs_2 = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Invoice Code', width: 150, field: 'invoicE_SERIAL_NO'},
    { headerName: 'Warehouse Name ', width: 100, field: 'warehousE_NAME' },
    { headerName: 'Region', width: 100, field: 'region'},
    { headerName: 'Debit Note Date', width: 100, field: 'datE_OF_INVOICE' },
    { headerName: 'Debit / Credit Note Number', width: 100, field: 'invoicE_CODE' },
    { headerName: 'Original Invoice Date', width: 100, field: 'oB_DATE' },
    { headerName: 'Original Invoice Number', width: 100, field: 'oB_SUPPLY_NO' },
    { headerName: 'Party Name', width: 200, field: 'sR_NAME' },
    { headerName: 'GSTIN', width: 100, field: 'sR_GSTIN' },
    { headerName: 'Period', width: 100, field: 'perioD_OF_RESERVATION' },
    { headerName: 'Original Invoice HSN Code', width: 100, field: 'saC_HSN_CODE' },
    { headerName: 'Place', width: 100, field: 'sR_CITY' },
    { headerName: 'Pincode', width: 100, field: 'pincode' },
    { headerName: 'Taxble Value', width: 100, field: 'totaL_TAXABLE_AMOUNT' },
    { headerName: 'CGST Rs.', width: 100, field: 'cgst' },
    { headerName: 'SGST Rs.', width: 100, field: 'sgst' },
    { headerName: 'IGST Rs.', width: 100, field: 'igst' },
    { headerName: 'Invoice Value Rs.', width: 100, field: 'totaL_INVOICE_VALUE' },
    { headerName: 'Amount payable to Contractor(as claimed in the bill given by contractor)', width: 150, field: 'amounT_PAID_TO_CONTRACTOR' },
    { headerName: 'Supervisor Charges', width: 150, field: 'supervisorY_CHARGES' },
    { headerName: 'GST Rate ', width: 100, field: 'gsT_RATE' },
    // { headerName: 'IRN ', width: 150, field: '' },
    // { headerName: 'Code ', width: 150, field: '' },
    
  ];
  BindDataNew(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    //this.LoadDetailsNew();
    params.api.setRowData(this.StockDetailsNew);
  }
  LoadDetailsNew() {
    debugger
    this.showloader = true;
    this.StockDetailsNew = [];
    const req = new InputRequest();  
    //req.INPUT_01 = this.workLocationCode;
    req.TYPEID = "CREDIT_NOTE";
    req.DIRECTION_ID = "47";
    req.INPUT_01 = this.qualty.Status.value;
    //req.INPUT_01 = "VJ07103"
    //req.INPUT_01 = this.workLocationCode;
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.MasterBool = false;
        this.StockDetailsNew = data.Details;
        this.ExcelUpdate = true;
      
        this.gridApi1.setRowData(this.StockDetailsNew);

      }
      else {
        this.pdfbtn = false;
        this.MasterBool = false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi1.setRowData(this.StockDetailsNew);
      }
    },
      error => console.log(error));
    
    
      
  }
  InSeNoList: any;
  DateOfInList: any;
  RegionList: any;
  getSelectedRows(event): void {
    debugger;
    const selectedNodes = this.agGrid.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.InSeNoList = selectedData.map(node => `${node.invoicE_SERIAL_NO}`).join(',');
    this.DateOfInList = selectedData.map(node => `${node.datE_OF_INVOICE}`).join(',');
    this.RegionList = selectedData.map(node => `${node.region}`).join(',');
  }

  selectedData:any[];
  getSelectedRowData(event) {
    //this.selectedData = this.gridApi.getSelectedRows();
    // this.gridApi.exportDataAsCsv({
    //   onlySelected: (document.querySelector(
    //     '#selectedOnly'
    //   ) as HTMLInputElement).checked,
    // });
    
    
    // debugger
    // this.showloader = true;
    // this.gridApi.exportDataAsCsv();
    // this.showloader = false;
    
    debugger
    this.showloader = true;
    event.api.exportDataAsCsv({onlySelected: true})
    this.showloader = false;
  }
  UpdateDetails()
  {
    if (this.radname == "1") {
      debugger
      
      
      const selectedNodes = this.gridApi.getSelectedNodes();
      const selectedData = selectedNodes.map(node => node.data);
      this.InSeNoList = selectedData.map(node => `${node.invoicE_SERIAL_NO}`)
      if(this.InSeNoList.length > 0)
      {
        this.gridApi.exportDataAsCsv({ onlySelected: true })
      }
      else
      {
        Swal.fire('warning','Please select atleast one row to export to excel', 'warning');
        return;
      }
      this.showloader = true;
      this.InSeNoList = selectedData.map(node => `${node.invoicE_SERIAL_NO}`).join(',');
      const req = new InputRequest();
      req.TYPEID = "105";
      req.DIRECTION_ID = "47";
      req.INPUT_01 = "1";
      req.INPUT_02 = this.InSeNoList;
      this.service.postData(req, "LWC47").subscribe(data => {
        this.showloader = false;
        if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
            Swal.fire('success', "Records Updated Successfully", 'success');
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

      this.showloader = false;
    }else if (this.radname == "0") {
      debugger
      
      const selectedNodes = this.gridApi1.getSelectedNodes();
      const selectedData = selectedNodes.map(node => node.data);
      this.InSeNoList = selectedData.map(node => `${node.invoicE_SERIAL_NO}`)
      if(this.InSeNoList.length > 0)
      {
        this.gridApi1.exportDataAsCsv({ onlySelected: true })
      }
      else
      {
        Swal.fire('warning','Please select atleast one row to export to excel', 'warning');
      }
      this.showloader = true;
      
      this.InSeNoList = selectedData.map(node => `${node.invoicE_SERIAL_NO}`).join(',');
      const req = new InputRequest();
      req.TYPEID = "105";
      req.DIRECTION_ID = "47";
      req.INPUT_01 = "1";
      req.INPUT_02 = this.InSeNoList;
      this.service.postData(req, "LWC47").subscribe(data => {
        this.showloader = false;
        if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
            Swal.fire('success', "Records Updated Successfully", 'success');
            this.LoadDetailsNew();
          }
          else {
            Swal.fire('warning', result.statuS_TEXT, 'warning');
          }

        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');
      },
        error => console.log(error));

      this.showloader = false;
    }
  } 
  StatusChange()
  {
    this.StockDetails =[];
    this.StockDetailsNew =[];
    
  }

  LoadSupplyNorm()
  {
    this.pdfbtn = true;
    this.MasterBool = true;
  }
  LoadSupplyNorm1()
  {
    this.MasterBool = false;
    this.pdfbtn = false;
  }

  SubmitRADetails() {
    
    if(!this.rr.TRANSACTION_NO.value)
    {
      Swal.fire('warning','Please enter Transaction No', 'warning');
      return;
    }
    if(!this.rr.TRANSACTION_TYPE.value)
    {
      Swal.fire('warning','Please enter Transaction Type', 'warning');
      return;
    }
    if(!this.rr.TRANSACTION_DATE.value)
    {
      Swal.fire('warning','Please enter Transaction Date', 'warning');
      return;
    }
    if(!this.rr.RECEIPT_NO.value)
    {
      Swal.fire('warning','Please enter Receipt No', 'warning');
      return;
    }
    if(!this.rr.RECEIPT_DATE.value)
    {
      Swal.fire('warning','Please enter Receipt Date', 'warning');
      return;
    }
    if(!this.rr.DEPOSITOR.value)
    {
      Swal.fire('warning','Please enter Depositor Name', 'warning');
      return;
    }
    if(!this.rr.AMOUNT.value)
    {
      Swal.fire('warning','Please enter Amount', 'warning');
      return;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.rr.TRANSACTION_NO.value;
    req.INPUT_02 = this.rr.TRANSACTION_TYPE.value;
    req.INPUT_03 = this.datef.format(this.rr.TRANSACTION_DATE.value);
    req.INPUT_04 = this.rr.RECEIPT_NO.value;
    req.INPUT_05 = this.datef.format(this.rr.RECEIPT_DATE.value);
    req.INPUT_06 = this.rr.DEPOSITOR.value;
    req.INPUT_07 = this.rr.AMOUNT.value;
    req.TYPEID = "101";
    req.DIRECTION_ID = "48";
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "MIS48").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        //this.Authstatus = "";
        Swal.fire('success', "Release Order Inserted Successfully !!!", 'success');
        this.ROForm.reset();

        //this.reloadCurrentRoute();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
    this.GETRADATA();
  }
  BindDataR(params) {
    this.gridApiR = params.api;
    this.gridColumnApiR = params.columnApi;
    this.GETRADATA()
  }
  ROForm: FormGroup;
  rrSubmit: boolean = false;

  columnDefsR = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },

    { headerName: 'Transaction Number', width: 100, field: 'transactioN_NO' },
    { headerName: 'Transaction Date', width: 150, field: 'transactioN_DATE' },
    { headerName: 'Transaction No', width: 100, field: 'transactioN_NO' },
    { headerName: 'Receipt No', width: 100, field: 'receipT_NO' },
    { headerName: 'Receipt Date', width: 150, field: 'receipT_DATE' },
    { headerName: 'Depositor Name', width: 100, field: 'depositor' },
    { headerName: "Amount", width: 100, field: 'amount' }

  ];

  rolist: any[];
  GETRADATA() {
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "RECEIPT_AMOUNT_GET";
    req.DIRECTION_ID = "48";
    this.service.postData(req, "MIS48").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        console.log(data.Details);
        this.rolist = data.Details;
        this.gridApiR.setRowData(this.rolist);
      }
      else {
        this.gridApiR.setRowData(this.rolist);
      }
    },
      error => console.log(error));
  }
  
  gridColumnApiR: any = [];
  gridApiR: any = [];



  columnDefsAS = [
    { headerName: 'S.NO',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Warehouse', width: 150, field: 'warehousE_NAME'},
    { headerName: 'Month & Year', width: 100, field: 'montH_YEAR' },
    { headerName: 'Invoice No', width: 150, field: 'invoicE_SERIAL_NO' },
    { headerName: 'Stg.chgs Claimed Amount', width: 150, field: 'totaL_INVOICE_VALUE' },
    { headerName: 'Stg.Chgs Settled Amount', width: 100, field: 'amounT_RECOVERED' },
    { headerName: 'TDS Deducted 2%', width: 100, field: 'tdS_DEDUCTION' },
    { headerName: 'Name of Deductions.', width: 80, field: '' },
    { headerName: 'Deductions Amount', width: 100, field: '' },
    { headerName: 'Net Amount Received', width: 100, field: 'neT_AMOUNT_RECEIVED' },
    { headerName: 'O/s Receivable', width: 200, field: 'o_S_RECEIVABLE' },
  ];

  BindDataAS(params) {
    this.gridApiAS = params.api;
    this.gridColumnApiAS = params.columnApi;
    //this.LoadDetails();
    this.LoadDetailsAS();
    params.api.setRowData(this.StockDetailsAS);

  }  

  gridColumnApiAS: any = [];
  gridApiAS: any = [];
  StockDetailsAS: any[];


  LoadDetailsAS() {
    this.StockDetailsAS =[];
    this.showloader = true;
    const req = new InputRequest();  
    
    req.DIRECTION_ID = "48";
    req.TYPEID = "RECOVERED_GET";
    this.service.postData(req, "MIS48").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.StockDetailsAS = data.Details;
        this.gridApiAS.setRowData(this.StockDetailsAS);
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApiAS.setRowData(this.StockDetailsAS);
      }
    },
      error => console.log(error));
  }
  
  @ViewChild('ViewModal') public ViewModal: ModalDirective;
}
