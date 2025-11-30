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
  selector: 'app-mandqcreports',
  templateUrl: './mandqcreports.component.html',
  styleUrls: ['./mandqcreports.component.css']
})



export class MANDQCReportsComponent implements OnInit {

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
  MonthlyMGLRDetails: any[];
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
  MQC: any;
  MQCR: any;
  yearlist: any[];
  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Center', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Depositor', width: 150, field: 'depositor' },
    { headerName: 'Commodity Name', width: 150, field: 'commoditY_NAME' },
    { headerName: 'Variety Name', width: 150, field: 'varietY_NAME' },
    { headerName: 'Total Stock Position', width: 200, field: 'totaL_STOCK_POSITION' },
    { headerName: 'Clear', width: 100, field: 'clear' },
    { headerName: "Few", width: 100, field: 'few' },
    { headerName: "Heavy", width: 100, field: 'heavey' },
    //{ headerName: 'Total', width: 150, field: 'nO_OF_BAGS' },
    {
      headerName: "Category", width: 200,

      children: [
        { headerName: 'A', width: 80, field: 'category_A' },
        { headerName: 'B', width: 80, field: 'category_B' },
        { headerName: 'C', width: 80, field: 'category_C' },
        { headerName: 'D', width: 80, field: 'category_D' },
        { headerName: 'URS', width: 100, field: 'urs' },
      ]

    },
    { headerName: 'Qty Fumigated', width: 150, field: 'qtY_FUMIGATED' },
    {
      headerName: "Qty Sprayed", width: 150,
      children: [
        { headerName: 'Mala Thion', width: 150, field: 'malathion' },
        { headerName: 'Deltamethrin', width: 150, field: 'deltA_MALATHION' },
      ]

    }
  ];

  columnDefsMGLR = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Godown Number', width: 150, field: 'godown' },
    { headerName: 'Stack Number', width: 150, field: 'stacK_NUMBER' },
    { headerName: 'Commodity Name', width: 150, field: 'commoditY_VARIETY' },
    { headerName: 'Date Of Receipt', width: 150, field: 'datE_OF_RECEIPT' },

    {
      headerName: "Receipt", width: 150,
      children: [
        { headerName: 'Source of Receipt', width: 150, field: 'sourcE_OF_RECEIPT' },
        { headerName: 'Mode of Weighment', width: 150, field: 'reC_MODE_OF_WEIGHTMENT' },
        { headerName: 'Category', width: 150, field: 'receipT_CATEGORY' },
        { headerName: 'Moisture', width: 150, field: 'receipT_MOISTURE' },
        { headerName: 'Bags', width: 150, field: 'receipT_BAGS' },
        { headerName: 'GC', width: 150, field: 'gc' },
        { headerName: 'Weight(In Mts-Kgs)', width: 150, field: 'receipT_WEIGHT' },
      ]
    },

    {
      headerName: "Issue", width: 150,
      children: [
        { headerName: 'Date of Dispatch', width: 150, field: 'datE_OF_DISPATCH' },
        { headerName: 'Mode of Weighment', width: 150, field: 'issuE_MODE_OF_WEIGHTMENT' },
        { headerName: 'Category', width: 150, field: 'issuE_CATEGORY' },
        { headerName: 'Moisture', width: 150, field: 'issuE_MOISTURE' },
        { headerName: 'Bags', width: 150, field: 'issuE_BAGS' },
        { headerName: 'GR', width: 150, field: 'gr' },
        { headerName: 'Weight(In Mts-Kgs)', width: 150, field: 'issuE_WEIGHT' },
      ]
    },

    { headerName: 'Diff in Moisture', width: 200, field: 'difF_IN_MOISTURE' },
    { headerName: 'Period of storage(In Days)', width: 100, field: 'perioD_OF_STORAGE' },
    { headerName: "Stg.Loss", width: 100, field: 'storagE_LOSS' },
    { headerName: "Stg.gain", width: 100, field: 'storagE_GAIN' },
    { headerName: '% Of Loss/Gain', width: 150, field: 'gaiN_LOSS_PERCENTAGE' },
    { headerName: 'Reasons', width: 150, field: 'reasons' },

  ];


  columnDefsMFR = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Center', width: 200, field: 'centeR_NAME' },
    { headerName: 'Godown/Stack Number', width: 150, field: 'stacK_NAME' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    { headerName: 'Date Of Receipt', width: 150, field: 'datE_OF_RECEIPT' },
    { headerName: 'No Of Bags', width: 200, field: 'nO_OF_BAGS' },
    { headerName: 'Weight', width: 100, field: 'weight' }, 
    { headerName: "Extent Of Infestation", width: 100, field: 'extensioN_OF_INFESTATION' },

    { headerName: 'Classification', width: 150, field: 'classification' },

    { headerName: 'Date Of Fumigation/Inspection', width: 150, field: 'datE_OF_FUMIGATION' },
    { headerName: 'Previous Date Of Fumigation ', width: 150, field: 'previouS_DATE_OF_FUMIGATION' },
    { headerName: 'Name Of The Fumigant', width: 150, field: 'namE_OF_THE_FUMIGANT' },
    { headerName: 'Dosage', width: 150, field: 'dosage' },
    { headerName: 'Chemical Qty Consumed', width: 150, field: 'chemicaL_QTY_CONSUMED' },
    { headerName: 'Date Of Degassing', width: 150, field: 'datE_OF_DEGASING' },
    { headerName: '% Of Killing', width: 150, field: 'peR_OF_KILLING' },
    { headerName: 'Classification After Degassing', width: 150, field: 'classificatioN_AFTER_DEGASING' },

  ];


  columnDefsMAR = [

    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Warehouse', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Depositor', width: 150, field: 'name' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    { headerName: 'Upto 6 Months(In MTs)', width: 150, field: 'uptO_SIX_MONTHS' },
    { headerName: ' 6 Months To One(1) Year(In MTs)', width: 200, field: 'siX_MONTHS_TO_ONE_YEAR' },
    { headerName: 'Above One(1) Year(In MTs)', width: 100, field: 'abovE_ONE_YEAR' },
    { headerName: "Above 2 Years(In MTs)", width: 100, field: 'abovE_TWO_YEAR' },
    { headerName: "Total (In MTs)", width: 100, field: 'total' },


  ];

  
  columnDefsMCHR = [

    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Warehouse', width: 200, field: 'location' },
    { headerName: 'Name of The Chemical', width: 150, field: 'chemicaL_NAME' },
    { headerName: 'Opening Balance', width: 150, field: 'opening' },
    { headerName: 'Receipt', width: 150, field: 'receipt' },
    { headerName: 'Issues', width: 150, field: 'issues' },
    { headerName: 'Issue Internal', width: 150, field: 'issueS_INT' },
    { headerName: "Closing Balance", width: 150, field: 'closing' },

    { headerName: "Month", width: 150, field: 'month' }, 
    { headerName: "Year", width: 150, field: 'year' }, 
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
      month: [null],
      year: [null],
      Whname: [null],
      WHtype: [null],
      Godown: [null],
      Compart: [null],
      Stack: [null],
      cmdity: [null],
      Farmer: [null],
      Region_Type: [null],
    });

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');
    }
    else {
      this.isdiv = false;
      this.GetDetails();
    }
  }

  get monthly() { return this.MonthlyConditionForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyDetails);
  }

  BindDataMGLR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyMGLRDetails);
  }
  BindDataMCHR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyMCHRDetails);
  }
  
  

  BindDataMFR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyFDetails);

  }
  BindDataMAR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyADetails);

  }
  MonthlyMCHRDetails:any[];
  MonthlyFDetails: any[]; MonthlyADetails: any[];
  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_08 = this.monthly.WHtype.value;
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

  LoadWarehouses(val) {
    this.monthly.Whname.setValue(null);
    // this.monthly.WHtype.setValue(null);
    this.monthly.month.setValue(null);
    this.monthly.year.setValue(null);
    this.istable = false;
    if(this.monthly.WHtype.value == 'Region' )
    {
      this.Load_WH_Regional_offices()
       
    }
    if(this.monthly.WHtype.value == 'H0001')
    {

    }
    else{
      this.LoadWhDetails(val);
    }
   
  }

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

methodname:any;
  LoadDetails() {
this.methodname="";
    this.showloader = true;
    const req = new InputRequest();
    if (this.MQC == "MCR") {
      this.MonthlyDetails = [];
      this.methodname="DepartmentReports";
      req.DIRECTION_ID = "30";
      req.TYPEID = "MONTHLY_CONDITION_REPORT";
      req.INPUT_01 = this.monthly.month.value;
      req.INPUT_03 = this.monthly.year.value;
      req.INPUT_02 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if (this.MQC == "MGLR") {
      this.MonthlyMGLRDetails = [];
      req.DIRECTION_ID = "33";
      req.TYPEID = "GAIN_LOSS_REPORT";
      this.methodname="BANDLReports33";
      req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
      req.INPUT_02 = this.monthly.month.value;
      req.INPUT_03 = this.monthly.year.value;
      req.INPUT_04 = this.monthly.Farmer.value;
    }
    else if (this.MQC == "MAR") {
      this.MonthlyADetails = [];
      req.DIRECTION_ID = "33";
      req.TYPEID = "AGE_WISE_FG_REPORT";
      this.methodname="BANDLReports33";
      req.INPUT_03 = this.monthly.month.value;
      req.INPUT_02 = this.monthly.cmdity.value;
      req.INPUT_04 = this.monthly.year.value;
      req.INPUT_05 = this.monthly.Farmer.value;

      req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if (this.MQC == "MFR") {
      this.MonthlyFDetails = [];
      req.DIRECTION_ID = "33";
      req.TYPEID = "MONTHLY_FUMIGATION_REPORT";
      this.methodname="BANDLReports33";

      req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
      req.INPUT_02 = this.monthly.month.value;
      req.INPUT_03 = this.monthly.Stack.value;
      req.INPUT_04 = this.monthly.year.value;
    }
    else if (this.MQC == "MCHR") {
      this.MonthlyMCHRDetails = [];
      req.DIRECTION_ID = "41";
      req.TYPEID = "MONTHLY_CHEMICAL_REPORT";
      this.methodname="PendingToken41";
if(this.monthly.WHtype.value == 'Region')
{
req.INPUT_01 =this.monthly.Region_Type.value;
}
else if(this.monthly.WHtype.value == 'H0001')
{
req.INPUT_01 =this.monthly.WHtype.value;
}
else{
  req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
}
     
      req.INPUT_02 = this.monthly.month.value;
      
      req.INPUT_03 = this.monthly.year.value;
    }
    else {
      this.showloader = false;
      return false;
    }
    this.service.postData(req, this.methodname).subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.pdfbtn = true;
        if (this.MQC == "MCR") {
          this.MonthlyDetails = data.Details;
          this.gridApi.setRowData(this.MonthlyDetails);
        }
        else if (this.MQC == "MGLR") {
          this.MonthlyMGLRDetails = data.Details;
          this.gridApi.setRowData(this.MonthlyMGLRDetails);
        }
        else if (this.MQC == "MFR") {
          this.MonthlyFDetails = data.Details;
          this.gridApi.setRowData(this.MonthlyFDetails);
        }

        else if (this.MQC == "MAR") {
          this.MonthlyADetails = data.Details;
          this.gridApi.setRowData(this.MonthlyADetails);
        }
        else if (this.MQC == "MCHR") {
          this.MonthlyMCHRDetails = data.Details;
          this.gridApi.setRowData(this.MonthlyMCHRDetails);
        }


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

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33')  {
      if (!this.monthly.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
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
  Compartlist: any[]; Stacklist: any[]; Godownlist: any[];

  LoadGodowns(val) {

    this.monthly.month.setValue(null);
    this.monthly.year.setValue(null);
    this.monthly.Godown.setValue(null);
    this.monthly.Compart.setValue(null);
    this.monthly.cmdity.setValue(null);
    this.monthly.Stack.setValue(null);
    this.monthly.Farmer.setValue(null);
    this.Godownlist = [];
    this.Stacklist = [];
    this.farmerlist = [];
    this.cmdtylist = [];
    this.MonthlyDetails = [];
    this.MonthlyADetails = [];
    this.MonthlyFDetails = [];
    this.Compartlist = [];

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Godownlist = data.Details;
      }

    },
      error => console.log(error));


  }
  ChangeGodown(val) {

    this.monthly.Compart.setValue(null);
    this.monthly.Stack.setValue(null);
    ;
    this.Compartlist = [];
    this.Stacklist = [];
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.monthly.Godown.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Compartlist = data.Details;
      }

    },
      error => console.log(error));


  }




  ChangeCompartment(val) {

    this.monthly.Stack.setValue(null);
    this.Stacklist = [];
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.monthly.Godown.value;
    req.INPUT_04 = this.monthly.Compart.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Stacklist = data.Details;
      }

    },
      error => console.log(error));


  }
  cmdtylist: any[];

  LoadCommodites(val) {

    this.cmdtylist = [];
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.monthly.Farmer.value;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.cmdtylist = data.Details;

      }

    },
      error => console.log(error));


  }
  LoadFarmers(val) {
    this.farmerlist = [];
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.farmerlist = data.Details;
      }

    },
      error => console.log(error));


  }
  MQCRChange() {
    let url = "";
    if (this.MQCR == "JSR") { url = "https://apswc.ap.gov.in/APSWCAPP/MQCRegister/JointSampleRegister.xlsx" } else if (this.MQCR == "SR") { url = "https://apswc.ap.gov.in/APSWCAPP/MQCRegister/SpillageRegister.xlsx" } else if (this.MQCR == "SC") { url = "https://apswc.ap.gov.in/APSWCAPP/MQCRegister/StackCard.xlsx" } else { url = "https://apswc.ap.gov.in/APSWCAPP/MQCRegister/DisinfestationCard.xlsx" }
    window.open(url, "_blank");
  }

  MQCChange() {
    this.monthly.month.setValue(null);
    this.monthly.Godown.setValue(null);
    this.monthly.Compart.setValue(null);
    this.monthly.cmdity.setValue(null);
    this.monthly.Stack.setValue(null);
    this.monthly.Farmer.setValue(null);
    this.Godownlist = [];
    this.Stacklist = [];
    this.farmerlist = [];
    this.cmdtylist = [];
    this.MonthlyDetails = [];
    this.MonthlyADetails = [];
    this.MonthlyFDetails = [];
    this.Compartlist = [];
    this.LoadMonths();
    this.LoadYears();
    this.LoadGodowns('Godown');
  }

  Downloadpdf() {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    if (this.MQC == "MCR") {
      this.MonthlyDetails = [];
      req.DIRECTION_ID = "30";
      req.TYPEID = "MONTHLY_CONDITION_REPORT";
      req.INPUT_01 = this.monthly.month.value;
      req.INPUT_03 = this.monthly.year.value;
      req.INPUT_02 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if (this.MQC == "MGLR") {
      this.MonthlyMGLRDetails = [];
      req.DIRECTION_ID = "33";
      req.TYPEID = "GAIN_LOSS_REPORT";
      req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
      req.INPUT_02 = this.monthly.month.value;
      req.INPUT_03 = this.monthly.year.value;
      req.INPUT_04 = this.monthly.Farmer.value;
    }
    else if (this.MQC == "MAR") {
      this.MonthlyADetails = [];
      req.DIRECTION_ID = "33";
      req.TYPEID = "AGE_WISE_FG_REPORT";
      req.INPUT_03 = this.monthly.month.value;
      req.INPUT_02 = this.monthly.cmdity.value;
      req.INPUT_04 = this.monthly.year.value;
      req.INPUT_05 = this.monthly.Farmer.value;

      req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if (this.MQC == "MFR") {
      this.MonthlyFDetails = [];
      req.DIRECTION_ID = "33";
      req.TYPEID = "MONTHLY_FUMIGATION_REPORT";

      req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
      req.INPUT_02 = this.monthly.month.value;
      req.INPUT_03 = this.monthly.Stack.value;
      req.INPUT_04 = this.monthly.year.value;
    }
    else if (this.MQC == "MCHR") {
      this.MonthlyMCHRDetails = [];
      req.DIRECTION_ID = "41";
      req.TYPEID = "MONTHLY_CHEMICAL_REPORT";

      if(this.monthly.WHtype.value == 'Region')
      {
      req.INPUT_01 =this.monthly.Region_Type.value;
      }
      else if(this.monthly.WHtype.value == 'H0001')
      {
      req.INPUT_01 =this.monthly.WHtype.value;
      }
      else{
        req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
      }
      req.INPUT_02 = this.monthly.month.value;
      
      req.INPUT_03 = this.monthly.year.value;
    }


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        debugger
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "MANDQC" + ".pdf";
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
  WH_R_Offices:any[];
  Load_WH_Regional_offices() {
    this.service.getData("GetWH_Regionalofficers").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_R_Offices = data.Details;
      } else
        Swal.fire('warning', data.StatusMessage, 'warning');



    },
      error => console.log(error));


  }


}
