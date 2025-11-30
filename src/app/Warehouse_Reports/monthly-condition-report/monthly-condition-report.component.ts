import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-monthly-condition-report',
  templateUrl: './monthly-condition-report.component.html',
  styleUrls: ['./monthly-condition-report.component.css']
})
export class MonthlyConditionReportComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  MonthlyDetails: any[];
  showloader: boolean = true;
  farmerlist: any[];
  MonthlyConditionForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Center', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Depositor', width: 150, field: 'depositor' },
    { headerName: 'Commodity Name', width: 150, field: 'commoditY_NAME' },
    { headerName: 'Variety Name', width: 150, field: 'varietY_NAME' },
    { headerName: 'Total Stock Position', width: 200, field: 'totaL_STOCK_POSITION' },
    { headerName: 'Clear', width: 100, field: 'clear' },
    { headerName: "Few", width: 100, field: 'few' },
    { headerName: "Heavy", width: 100, field: 'heavey' },
    //{ headerName: 'Total', width: 150, field: 'nO_OF_BAGS' },
    { headerName: "Category", width: 200,

    children:[
      { headerName: 'A', width: 80, field: 'category-A' },
      { headerName: 'B', width: 80, field: 'category-B' },
      { headerName: 'C', width: 80, field: 'category-C' },
      { headerName: 'D', width: 80, field: 'category-D' },
      { headerName: 'URS', width: 100, field: 'urs' },
    ]
   
    },
    { headerName: 'Qty Fumigated', width: 150, field: 'qtY_FUMIGATED' },
    { headerName: "Qty Sprayed", width: 150, 
    children:[
     { headerName: 'Mala Thion', width: 150, field: 'malathion' },
     { headerName: 'Deltamethrin', width: 150, field: 'deltA_MALATHION' },
    ]
   
    }
  ];
  mothlist: any[];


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
      wrapText: true,
      autoHeight: true,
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

    this.MonthlyConditionForm = this.formBuilder.group({
      month: [null, Validators.required],
      Whname:[null, Validators.required], 
      WHtype:[null, Validators.required],


    });
   
    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');
    }
    else {
      this.isdiv = false;
      this.GetDetails();       
    }
    this.LoadMonths();


  }

  get monthly() { return this.MonthlyConditionForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyDetails);

  }

  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.monthly.WHtype.value;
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
    this.monthly.Whname.setValue(null);
   // this.monthly.WHtype.setValue(null);
    this.monthly.month.setValue(null);
    this.istable = false;
    this.LoadWhDetails(val);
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


  LoadDetails() {
    this.MonthlyDetails =[];
    this.showloader = true;
    const req = new InputRequest(); 
    req.TYPEID = "MONTHLY_CONDITION_REPORT";
    req.INPUT_01 = this.monthly.month.value;
    req.INPUT_02 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
    this.service.postData(req, "GetImprest").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.MonthlyDetails = data.Details;
        this.gridApi.setRowData(this.MonthlyDetails);
        

      }
      else {
        this.pdfbtn = false;
        this.gridApi.setRowData(this.MonthlyDetails);
       
      }

    },
      error => console.log(error));


  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  GetDetails() {

    this.isSubmit = true;

    if (this.MonthlyConditionForm.invalid) {
      return false;
    }

    this.MonthlyDetails = [];

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      if (!this.monthly.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.monthly.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }
    }
    if (this.monthly.month.value) {
      if (!this.monthly.month.value) {
        Swal.fire("warning", "Please Select To Month", "warning");
        return false;
      }        
    }

    this.LoadDetails();

  }


  

}
