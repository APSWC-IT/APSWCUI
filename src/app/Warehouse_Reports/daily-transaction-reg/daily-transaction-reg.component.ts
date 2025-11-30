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
  selector: 'app-daily-transaction-reg',
  templateUrl: './daily-transaction-reg.component.html',
  styleUrls: ['./daily-transaction-reg.component.css']
})
export class DailyTransactionRegComponent implements OnInit {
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
  pdfbtn: boolean = false;

  DTRabstractDetails: any[];
  gridApi1: any;
  gridColumnApi1: any;




  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'G.No', width: 100, field: 'godowN_NAME' },
    { headerName: 'Name of the Depositor', width: 200, field: 'name_of_party' },
    { headerName: 'Commodity/Variety', width: 130, field: 'commodity' },
    { headerName: 'ACK/WHR No. or RO no./date', width: 200, field: 'acK_NUMBER' },

    {
      headerName: 'RECEIPTS', width: 300,
      children: [
        { headerName: 'No. of Bags', field: 'stacK_IN_BAGS', width: 100 },
        { headerName: 'GC', field: 'gc', width: 80 },
        { headerName: 'Net Weight(MTs)', field: 'stacK_IN_WEIGHT', width: 150 }, 
        { headerName: 'Storage Gain', field: 'storagE_GAIN', width: 110 },
      ]
    },

    {
      headerName: 'ISSUES', width: 300,
      children: [ 
        { headerName: 'No.of Bags', field: 'stacK_OUT_BAGS', width: 100 },
        { headerName: 'GR', field: 'gr', width: 80 },
        { headerName: 'Net Weight(MTs)', field: 'stacK_OUT_WEIGHT', width: 150 },
        { headerName: 'Storage Loss', field: 'storagE_LOSS', width: 110 },
         
      ]
    },
   ];

   columnDefs1 = [
    { headerName: 'Sl.No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Godown No./Compartment No.', width: 200, field: 'godowN_NAME' },
    { headerName: 'Name of the Depositor', width: 200, field: 'namE_OF_THE_DEPOSITER' },
    { headerName: 'Commodity/Variety', width: 130, field: 'commoditY_VARIETY' },
    { headerName: 'Bags', width: 100, field: 'iN_BAGS' },

    { headerName: 'GC', width: 100, field: 'gc' },
    { headerName: 'Qty', width: 100, field: 'iN_QTY' },
    { headerName: 'Storage Gain', width: 110, field: 'storagE_GAIN' },
    { headerName: 'Bags', width: 100, field: 'ouT_BAGS' },
    { headerName: 'GR', width: 100, field: 'gr' },
    { headerName: 'Qty', width: 100, field: 'ouT_QTY' },
    { headerName: 'Storage Loss', width: 110, field: 'storagE_LOSS' },
   ]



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
  }


  ngOnInit(): void {


    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],
      FromDate: [],
      ToDate: []

    });


    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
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

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);
  }

  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;    
    params.api.setRowData(this.DTRabstractDetails);
  }

  LoadDetails() {
    this.StockDetails =[];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.FromDate.value);

    this.service.postData(req, "GetDailyTransactionRegister").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.StockDetails = data.Details;
        this.gridApi.setRowData(this.StockDetails);
      }
      else {
        this.pdfbtn = false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
       }
    },
      error => console.log(error));
  }

  LoadDTRAbstract()
  {
    this.DTRabstractDetails =[];
    this.showloader = true;
    const req = new InputRequest(); 
    //req.DIRECTION_ID="33";
    req.TYPEID="DTR_ABSTRACT_REPORT"
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.FromDate.value);

    this.service.postData(req, "BANDLReports33").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.DTRabstractDetails = data.Details;
        this.gridApi1.setRowData(this.DTRabstractDetails);
      }
      else {
        this.pdfbtn = false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi1.setRowData(this.DTRabstractDetails);
       }
    },
      error => console.log(error));
  }



  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];


    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      if (!this.qualty.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.qualty.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }

      // if(!this.qualty.FromDate.value)
      //   {
      //     Swal.fire("warning","Please Select To Date","warning");
      //   return false;
      //   }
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
      this.LoadDTRAbstract();

    }
    else {
      // if(!this.qualty.ToDate.value)
      //   {
      //     Swal.fire("warning","Please Select To Date","warning");
      //   return false;
      //   }
       if (!this.qualty.FromDate.value) {
          Swal.fire('warning', "Please Select From Date", 'warning');
          return false;
        }


      if (this.DepositorForm.invalid) {
        return false;
      }

      this.LoadDetails();
      this.LoadDTRAbstract();

    }




  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "DAILY_TRANSACTION_REG";
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.FromDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Daily_Transaction_Reg" + ".pdf";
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


  DownloadpdfDTR() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID="33";
    req.TYPEID="DTR_ABSTRACT_REPORT"
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.FromDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Daily_Transaction_Abstract_Reg" + ".pdf";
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

  ExportToExcel(val) {
    if(val=="DTR")
    {
    this.gridApi.exportDataAsCsv();
    
    }
    else{
      this.gridApi1.exportDataAsCsv();
    }
  }

}


