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
  selector: 'app-analysis-register',
  templateUrl: './analysis-register.component.html',
  styleUrls: ['./analysis-register.component.css']
})
export class AnalysisRegisterComponent implements OnInit {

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
  commoditylist: any[];
  showloader: boolean = true;

  WHTypelist: any[];
  whlist: any[];
  farmerlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Date Of Acceptance', width: 200, field: 'accepteD_DATE' },
    { headerName: 'Name Of The Miller', width: 200, field: 'namE_OF_THE_SUPPLIER' },
    { headerName: 'Ack No.', width: 100, field: 'acK_NUMBER' },
    { headerName: 'No Of Bags', width: 100, field: 'nO_OF_BAGS' },
    { headerName: 'Quantity', width: 100, field: 'quantity' }, 
    { headerName: 'Variety', width: 100, field: 'varietY_NAME' },
    { headerName: 'Brokens', width: 100,field: 'brokens'},
    { headerName: 'Foreign Matter.', width: 100, field: 'foreign_matter'},
    { headerName: 'Damaged', width: 100, field: 'damage' },
    { headerName: 'Discoloured', width: 100, field: 'discolour' },
    { headerName: 'Damage & Discolour', width: 100, field: 'damage_discolour' },
    { headerName: '% of FRK', width: 100, field: 'peR_FRK' },
    
    { headerName: 'Reds', width: 100, field: 'reds' },
    { headerName: 'Inferiors', width: 100, field: '' },
    { headerName: 'Dehusked', width: 100, field: 'dehusk' },
    { headerName: 'Moisture', width: 100, field: 'moisture_Content' },
    { headerName: 'Slightly Damaged', width: 100, field: 'slightly_damaged' },
    { headerName: 'Immature & Shrivelled', width: 100, field: 'immature_shrivelled' },
    { headerName: 'Weevilled', width: 100, field: 'weevilled' },
    { headerName: 'Chalky', width: 100, field: 'chalky' },
    { headerName: 'Condition Of Gunny', width: 300, field: 'conditioN_OF_BAGS_USED' },
   
   
  ];


  
  GridFillRowData: any[];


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
      FromDate: [null],
      ToDate: [null]

    });


    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');

    }
    else {
      this.isdiv = false;
      this.LoadDetails();
    }
  }

  get qualty() { return this.DepositorForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.GridFillRowData);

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
    // this.qualty.FromDate.setValue(this.datef.format(null));
    // this.qualty.ToDate.setValue(this.datef.format(null));
    this.istable = false;
    this.LoadWhDetails(val);
  }

  


  LoadDetails() {

    this.showloader = true;
    const req = new InputRequest();  
    this.GridFillRowData = [];
    req.TYPEID = "ANALYSIS_REGISTER_REPORT";
    req.INPUT_01 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_04 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_05 = this.datef.format(this.qualty.ToDate.value);
    this.service.postData(req, "WarehouseReports33").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.GridFillRowData = data.Details;
        this.gridApi.setRowData(this.GridFillRowData);
      }
      else {
        this.istable = false;
        this.pdfbtn = false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        //this.gridApi.setRowData([]);

      }

    },
      error => console.log(error));


  }

  minDate: string;
  getCurrentDate(): Date {
      return new Date();
  }

  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];

    if (this.DepositorForm.invalid) {
      return false;
    }

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      if (!this.qualty.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.qualty.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }



    

    }

    if (!this.qualty.FromDate.value) {
      Swal.fire("warning", "Select From Date", "warning");
      return false;
    }
    if (!this.qualty.ToDate.value) {
      Swal.fire("warning", "Select To Date", "warning");
      return false;
    }
    const fromDate = this.datef.format(this.qualty.FromDate.value);
    const toDate = this.datef.format(this.qualty.ToDate.value);

    if (fromDate > toDate) {
      Swal.fire("Warning", "The From Date must be less than or equal to the To Date", "warning");

      this.qualty.FromDate.setValue(null);
      this.qualty.ToDate.setValue(null);
      return false;
    }
    if (this.DepositorForm.invalid) {
      return false;
    }
    this.LoadDetails();
    
  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "33"; 
    req.TYPEID = "ANALYSIS_REGISTER_REPORT";
    req.INPUT_01 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_04 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_05 = this.datef.format(this.qualty.ToDate.value);
    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "ANALYSIS_REGISTER" + ".pdf";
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

}
