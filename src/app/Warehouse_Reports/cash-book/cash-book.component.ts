import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { event } from 'jquery';

@Component({
  selector: 'app-cash-book',
  templateUrl: './cash-book.component.html',
  styleUrls: ['./cash-book.component.css']
})
export class CashBookComponent implements OnInit {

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
  showloader: boolean = true;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  DepositorForm: FormGroup;
  InsLevel: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Cash Receipt No.',field:'receipT_NO', width: 150 ,onCellClicked: this.InsertBook.bind(this),cellRenderer: function (params) {
      return '<u style="color:blue">' +params.value+'</u>';}},
      { headerName: 'Cash Receipt No.',field:'receipT_NO', width: 150},
    { headerName: 'Date', width: 150, field: 'date' },
    { headerName: 'Warehouse Receipt No.',field:'wH_RECEIPT_NO', width: 150},
    {
      headerName: 'Storage Charges(gross)', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"storagE_CHARGES_RATE", width: 150},
      ]
    },
    {
      headerName: 'LESS REBATE', width: 150,
      children: [
        {headerName: 'Fertilizers', width: 150},
        {headerName: 'Foodgrains Farmars/Traders', field: 'rebate', width: 150},
      ]
    },
    {
      headerName: 'Insurance Charges', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"insurancE_CHARGES", width: 150},
      ]
    },
    {
      headerName: '9% SGST', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"sgst", width: 150},
      ]
    },
    {
      headerName: '9% CGST', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"cgst", width: 150},
      ]
    },
    {
      headerName: 'Total Collection', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"total", width: 150},
      ]
    },


    {
      headerName: 'Depositor - Traders / Farmers', width: 150,
      children: [
        {headerName: 'Rs. Ps.', width: 150},
      ]
    },
    {
      headerName: 'Godown rent & allowed for monopoly godowns', width: 150,
      children: [
        {headerName: 'Rs. Ps.', width: 150},
      ]
    },
    {
      headerName: 'Exp.Met from revenues if any', width: 150,
      children: [
        {headerName: 'Rs. Ps.', width: 150},
      ]
    },
    {
      headerName: 'Net Collections', width: 150,
      children: [
        {headerName: 'Rs. Ps.', width: 150},
      ]
    },
    { headerName: 'Relittances other than revenues', width: 150,},
    { headerName: 'Total Amount sent to H.O. with D.D.No. and Date', width: 150 },
    { headerName: 'Remarks', width: 150, field: 'remarks' },

  ];
  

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
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],
      FromDate: [],
      ToDate: []

    });


    this.InsLevel = this.formBuilder.group({
      LR_FER: [''],
      LR_FAR_TDS: [''],
      DEPOSITORS_T_F: [''],
      GODOWN_RENT: [''],
      EXP_MET_REVENUES: [''],
      NET_COLLECTIONS: [''],
      REMIITANCES_OTHER_THAN_REVENUES: [''],
      TOTAL_AMOUNT_SENT_H_O: [''],
      TOTAL_AMOUNT_SENT_DATE: [''],
      REMARKS: [''],
    });


    if (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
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

  
  get IL() {return this.InsLevel.controls;}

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
    //req.INPUT_01 = this.workLocationCode;
    req.TYPEID = "CASH_COLLECTION_REPORT";
    req.DIRECTION_ID = "47";
   // req.USER_NAME = "APSWC0002";
    // req.INPUT_01 = "VJ07103"
    req.INPUT_01 = this.workLocationCode;
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.StockDetails = data.Details;
        this.gridApi.setRowData(this.StockDetails);
      }
      else {
        this.pdfbtn = false
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
      }
    },
      error => console.log(error));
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


  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];


    if (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      if (!this.qualty.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.qualty.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }

      if(!this.qualty.ToDate.value)
        {
          Swal.fire("warning","Please Select To Date","warning");
        return false;
        }
       if (!this.qualty.FromDate.value) {
          Swal.fire('warning', "Please Select From Date", 'warning');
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
    req.TYPEID = "CASH_BOOK";

    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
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
  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Cash Receipt No.',field:'casH_RECEIPT_NO', width: 150 },
    { headerName: 'Date', width: 150, field: 'casH_COLLECTION_DATE' },
    { headerName: 'Warehouse Receipt No.',field:'wH_F_A_RECEIPT_NO', width: 150},
    {
      headerName: 'Storage Charges(gross)', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"storagE_CHARGES_GROSS", width: 150},
      ]
    },
    {
      headerName: 'LESS REBATE', width: 150,
      children: [
        {headerName: 'Fertilizers', width: 150,field:"lR_FER"},
        {headerName: 'Foodgrains Farmars/Traders', field: 'lR_FAR_TDS', width: 150},
      ]
    },
    {
      headerName: 'Insurance Charges', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"insurancE_CHARGES", width: 150},
      ]
    },
    {
      headerName: '9% SGST', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"sgst", width: 150},
      ]
    },
    {
      headerName: '9% CGST', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"cgst", width: 150},
      ]
    },
    {
      headerName: 'Total Collection', width: 150,
      children: [
        {headerName: 'Rs. Ps.',field:"totaL_COLLECTION", width: 150},
      ]
    },


    {
      headerName: 'Depositor - Traders / Farmers', width: 150,
      children: [
        {headerName: 'Rs. Ps.', width: 150,field:"depositorS_T_F"},
      ]
    },
    {
      headerName: 'Godown rent & allowed for monopoly godowns', width: 150,
      children: [
        {headerName: 'Rs. Ps.', width: 150,field:"godowN_RENT"},
      ]
    },
    {
      headerName: 'Exp.Met from revenues if any', width: 150,
      children: [
        {headerName: 'Rs. Ps.', width: 150,field:"exP_MET_REVENUES"},
      ]
    },
    {
      headerName: 'Net Collections', width: 150,
      children: [
        {headerName: 'Rs. Ps.', width: 150,field:"neT_COLLECTIONS"},
      ]
    },
    { headerName: 'Remittances other than revenues', width: 150,field:"remiitanceS_OTHER_THAN_REVENUES"},
    { headerName: 'Total Amount sent to H.O', width: 150 ,field:"totaL_AMOUNT_SENT_H_O"},
    { headerName: 'Total Amount sent to H.O Date', width: 150 ,field:"totaL_AMOUNT_SENT_DATE"},
    
    
    { headerName: 'Remarks', width: 150, field: 'remarks' },

  ];
  BindDataNew(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    this.LoadDetailsNew();
    params.api.setRowData(this.StockDetailsNew);
  }
  LoadDetailsNew() {
    this.showloader = true;
    this.StockDetailsNew = [];
    const req = new InputRequest();  
    //req.INPUT_01 = this.workLocationCode;
    req.TYPEID = "CASH_COLLECTION";
    req.DIRECTION_ID = "47";
    req.USER_NAME = "APSWC0002";
   // req.INPUT_01 = "VJ07103"
    req.INPUT_01 = this.workLocationCode;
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






  SaveLevel()
  {
    debugger


    if (!this.IL.LR_FER.value) {
      Swal.fire('warning', "Please Enter Left Rebate Fertilizers", 'warning'); return;
    }
    if (!this.IL.LR_FAR_TDS.value) {
      Swal.fire('warning', "Please Enter Left Rebate Foodgrains Farmers/Traders", 'warning'); return;
    }
    if (!this.IL.DEPOSITORS_T_F.value) {
      Swal.fire('warning', "Please Enter Depositor-Traders/Farmers", 'warning'); return;
    }
    if (!this.IL.GODOWN_RENT.value) {
      Swal.fire('warning', "Please Enter Godown rent & allowed for monopoly godowns", 'warning'); return;
    }
    if (!this.IL.EXP_MET_REVENUES.value) {
      Swal.fire('warning', "Please Enter Exp-Met from revenues if any ", 'warning'); return;
    }
    if (!this.IL.NET_COLLECTIONS.value) {
      Swal.fire('warning', "Please Enter Net Collections", 'warning'); return;
    }
    if (!this.IL.REMIITANCES_OTHER_THAN_REVENUES.value) {
      Swal.fire('warning', "Please Enter Remiittances other than revenues", 'warning'); return;
    }
    if (!this.IL.TOTAL_AMOUNT_SENT_H_O.value) {
      Swal.fire('warning', "Please Enter total amount sent to H.O", 'warning'); return;
    }
    if (!this.IL.TOTAL_AMOUNT_SENT_DATE.value) {
      Swal.fire('warning', "Please Enter  total amount sent to H.O date", 'warning'); return;
    }
    if (!this.IL.REMARKS.value) {
      Swal.fire('warning', "Please Enter remarks", 'warning'); return;
    }

    const req = new InputRequest();
    req.TYPEID = "104";
    req.DIRECTION_ID = "47";
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.receipT_NO;
    req.INPUT_03 = (this.date ? this.date : "").replace("T00:00:00", "");
    req.INPUT_04 = this.wH_RECEIPT_NO;
    req.INPUT_05 = this.storagE_CHARGES_RATE;
    req.INPUT_06 = this.IL.LR_FER.value;
    req.INPUT_07 = this.IL.LR_FAR_TDS.value;
    req.INPUT_08 = this.insurancE_CHARGES;
    req.INPUT_09 = this.sgst;
    req.INPUT_10 = this.cgst;
    req.INPUT_11 = this.total;
    req.INPUT_12 = this.IL.DEPOSITORS_T_F.value;
    req.INPUT_13 = this.IL.GODOWN_RENT.value;
    req.INPUT_14 = this.IL.EXP_MET_REVENUES.value;
    req.INPUT_15 = this.IL.NET_COLLECTIONS.value;
    req.INPUT_16 = this.IL.REMIITANCES_OTHER_THAN_REVENUES.value;
    req.INPUT_17 = this.IL.TOTAL_AMOUNT_SENT_H_O.value;
    req.INPUT_18 = this.datef.format(this.IL.TOTAL_AMOUNT_SENT_DATE.value);
    req.INPUT_19 = this.IL.REMARKS.value;
    
    //q.INPUT_22 = this.datef.format(this.IL.AmtCredited.value);
    
    this.service.postData(req, "LWC47").subscribe(data => {
    this.showloader = false;
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Data Updated Successfully !!!", 'success');
          this.InsLevel.reset();
          this.SaveLevelModal.hide();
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
  
  @ViewChild('SaveLevelModal') public SaveLevelModal: ModalDirective;

  InsertBook(event)
  { 
    
    if(event.node.data.neT_COLLECTIONS != null)
    {
      Swal.fire('Data for this cash receipt number already updated.'); 
      return;
    }
    else if(event.node.data.neT_COLLECTIONS == null || event.node.data.neT_COLLECTIONS == "")
    {
      this.SaveLevelModal.show();
      this.cgst = event.node.data.cgst;
      this.date = event.node.data.date;
      this.insurancE_CHARGES = event.node.data.insurancE_CHARGES;
      this.rebate = event.node.data.rebate;
      this.receipT_NO = event.node.data.receipT_NO;
      this.sgst = event.node.data.sgst;
      this.storagE_CHARGES_RATE = event.node.data.storagE_CHARGES_RATE;
      this.total = event.node.data.total;
      this.wH_RECEIPT_NO = event.node.data.wH_RECEIPT_NO;
    }
  }
  cgst:any;
  date:any;
  insurancE_CHARGES:any;
  rebate:any;
  receipT_NO:any;
  sgst:any;
  storagE_CHARGES_RATE:any;
  total:any;
  wH_RECEIPT_NO:any;
}
