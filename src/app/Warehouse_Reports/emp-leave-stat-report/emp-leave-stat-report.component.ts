import { Component, OnInit } from '@angular/core';
import { ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { NgxSpinnerService } from 'ngx-spinner';


@Component({
  selector: 'app-emp-leave-stat-report',
  templateUrl: './emp-leave-stat-report.component.html',
  styleUrls: ['./emp-leave-stat-report.component.css']
})
export class EmpLeaveStatReportComponent implements OnInit {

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
  showloader: boolean = false;

  LeaveForm:FormGroup;
  
  LeaveList:any=[];
  istable: boolean = false;
  NgbDateStruct: any;

  WHTypelist: any[];
  whlist: any[];
  farmerlist: any[];
  
  isdiv: boolean = false;
  
  isSubmit: boolean = false;
  
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [ 

    //{ headerName: 'Sr No',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Sr No',width: 100, field:'sno' },
    { headerName: 'Employee Id', width: 200, field: 'emP_CODE'}, 
    { headerName: 'Name of the Employee', width: 200, field: 'emP_NAME'}, 
    { headerName: 'Employee Type', width: 200, field: 'emP_TYPE'}, 
    { headerName: 'Designation', width: 150, field: 'designation'},
    { headerName: 'Work Location HO/RO/WH', width: 200, field: 'worK_LOCATION_TYPE'},
    { headerName: 'No.of Working Days', width: 100, field: 'totaL_DAYS'},
    { headerName: 'No.of Days Present', width: 100, field: 'marK_IN'},
    { headerName: "Leave Status", width: 300,
    children:[
        { headerName: 'CL', width: 100, field: 'cl' },
        { headerName: 'CCL', width: 100, field: 'ccl' },
        { headerName: 'EL', width: 100, field: 'el' },
        { headerName: 'OD', width: 100, field: 'od' },
        { headerName: 'ML', width: 100, field: 'ml' },
        { headerName: 'Commuted Leave', width: 100, field: 'commuteD_LEAVE' },
        { headerName: 'OH', width: 100, field: 'oh' },
        { headerName: 'Late', width: 100, field: 'late' },
        { headerName: 'LOP', width: 100, field: 'lop' }, 
      ]
    },
    { headerName: 'Absent', width: 200, field: 'absent'},
    
];



  
  GridFillRowData: any[];


  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,

    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
    private spinnerService: NgxSpinnerService,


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
    
      
    this.LeaveForm = this.formBuilder.group({      
      year: [null, Validators.required],
      month: [null, Validators.required],   
      WLType: [null, Validators.required],
      WLName: [null, Validators.required],
      WL: [null, Validators.required],
      EMPId: [null, Validators.required],
      EmpType:[null, Validators.required]
    });


    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      

    }
    else {
      this.isdiv = false;
      this.LoadDetails();
    }
    this.LoadMonths();
    this.LoadYears();
    this.LoadEmpType();
  }

  get attNew() { return this.LeaveForm.controls; }  
  
  GetDetails() {  
    this.isSubmit = true;
    this.istable=true;
    this.pdfbtn=true;       
    if (!this.attNew.year.value) {
      Swal.fire("warning", "Please Select year", "warning");
      return false;
    }   
    if (!this.attNew.month.value) {
      Swal.fire("warning", "Please Select month", "warning");
      return false;
    }   
    if (this.LeaveForm.invalid) {
      return false;
    } 
    this.LoadDetails();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;      
    params.api.setRowData(this.LeaveList);  
  }

  
  LoadDetails() {  
    this.LeaveList = [];
    this.showloader = true;
    const req = new InputRequest(); 
    req.INPUT_03 = this.attNew.year.value;
    req.INPUT_02 = this.attNew.month.value;
    if((this.attNew.EMPId.value != null || this.attNew.EMPId.value != "") && this.attNew.EMPId.value != "All")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID = "EMPCODE_ALL_GET";
      if(this.attNew.WLType.value == "HEAD_OFFICE")
      {
        req.INPUT_01 = "Head Office";
      }
      else if(this.attNew.WLType.value == "RM_OFFICE")
      {
        req.INPUT_01 = "Regional";
      }
      else if(this.attNew.WLType.value == "WAREHOUSE")
      {
        req.INPUT_01 = "Warehouse";
      }
      req.INPUT_04 = this.attNew.EMPId.value;
    }
    else if(this.attNew.WLType.value == "WAREHOUSE" &&( ((this.attNew.WL.value != null || this.attNew.WL.value != "") && this.attNew.WL.value != "All") && (this.attNew.EMPId.value == "All")))
    {
      req.DIRECTION_ID = "53";
      req.TYPEID = "WAREHOUSE_WISE_GET";
      req.INPUT_01 = this.attNew.WL.value;
      req.INPUT_05 = this.attNew.EmpType.value;
    }
    else if(this.attNew.WLType.value == "WAREHOUSE" && this.attNew.WLName.value == "All")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID = "ALL_WAREHOUSE_GET";
      req.INPUT_05 = this.attNew.EmpType.value;
    }
    else if(this.attNew.WLType.value == "WAREHOUSE" && (this.attNew.WLName.value != "All" && (this.attNew.WLName.value != "" || this.attNew.WLName.value != null)))
    {
      req.DIRECTION_ID = "53";
      req.TYPEID = "WAREHOUSE_WISE_REGION_GET";
      req.INPUT_01 = this.attNew.WLName.value;
      req.INPUT_05 = this.attNew.EmpType.value;
    }
    else if(this.attNew.WLType.value == "RM_OFFICE" && this.attNew.WLName.value == "All")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="ALL_REGION_WISE_GET";
      req.INPUT_05 = this.attNew.EmpType.value;
    }
    else if(this.attNew.WLType.value == "RM_OFFICE" && (this.attNew.WLName.value != "All" && (this.attNew.WLName.value != "" || this.attNew.WLName.value != null)))
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="REGION_WISE_GET";
      req.INPUT_01 = this.attNew.WLName.value;
      req.INPUT_05 = this.attNew.EmpType.value;
    }
    else if(this.attNew.WLType.value == "HEAD_OFFICE" && this.attNew.WLName.value == "All")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="HEADOFFICE_WISE_GET";
      req.INPUT_05 = this.attNew.EmpType.value;
    }
    else if(this.attNew.WLType.value == "HEAD_OFFICE" && ((this.attNew.WLName.value != "All" && (this.attNew.WLName.value != "" || this.attNew.WLName.value != null))))
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="HEADOFFICE_SECTION_WISE_GET";
      req.INPUT_01 = this.attNew.WLName.value;
      req.INPUT_05 = this.attNew.EmpType.value;
    }
    else if(this.attNew.WLType.value == "0")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="ALL_EMPLOYEES_GET";
    }
    this.showloader=true;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.LeaveList = data.Details;
        this.gridApi.setRowData(this.LeaveList); 
      }
      else {
        this.pdfbtn = false;          
        this.gridApi.setRowData([]);
      }  
    },
      error => console.log(error));   
  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();    
  }  


  
  mothlist: any[];
  yearlist: any[];
  
 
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



  WLTypeList: any[];
  WLNameList: any[];
  WLList: any[];
  EmpIdList: any[];
  WLVis:boolean=false;
  LoadWLNameList() {
    debugger
    this.Clear(1);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "SECTION_GET";
    if(this.attNew.WLType.value == "All")
    {
      this.attNew.EMPId.setValue("All");
      this.attNew.WLName.setValue("All");
      this.attNew.WL.setValue("All");
    }
    else if(this.attNew.WLType.value == "HEAD_OFFICE")
    {
      this.WLVis = true;
    }
    else if(this.attNew.WLType.value == "RM_OFFICE")
    {
      this.WLVis = true;
    }
    else if(this.attNew.WLType.value == "WAREHOUSE")
    {
      this.WLVis = false;
    }
    req.INPUT_01 = this.attNew.WLType.value;
    //req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WLTypeList = data.Details;
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
      this.spinnerService.hide();
  }

  LoadWLList() {
    this.Clear(2);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "REGIONAL_OFFICE";
    if(this.attNew.WLType.value == "All")
    {
      this.attNew.EMPId.setValue("All");
      this.attNew.WL.setValue("All");
    }
    req.INPUT_01 = this.attNew.WLType.value;
    req.INPUT_02 = this.attNew.WLName.value;
    req.INPUT_03 = this.attNew.EmpType.value;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
      if (data.StatusCode == "100") {
        if(this.attNew.WLType.value == "RM_OFFICE" || this.attNew.WLType.value == "HEAD_OFFICE")
        {
          this.EmpIdList = data.Details;
        }
        else if(this.attNew.WLType.value == "WAREHOUSE")
        {
          this.WLList = data.Details;
        }
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
    
    this.spinnerService.hide();
  }
  LoadEmpIdList() {
    this.Clear(3);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "EMP_GET";
    req.INPUT_01 = this.attNew.WL.value;
    req.INPUT_02 = this.attNew.EmpType.value;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.EmpIdList = data.Details;
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
      this.spinnerService.hide();
  }
  Clear(i)
  {
    if(i == 0)
    {
      this.LeaveForm.reset();
    }
    else if(i == 1)
    {
      this.attNew.EmpType.reset();
      this.attNew.WLName.reset();
      this.attNew.WL.reset();
      this.attNew.EMPId.reset();
    }
    else if(i == 2)
    {
      this.attNew.WL.reset();
      this.attNew.EMPId.reset();
    }
    else if(i == 3)
    {
      this.attNew.EMPId.reset();
    }
    else if(i == 4)
    {
      this.attNew.WLName.reset();
      this.attNew.WL.reset();
      this.attNew.EMPId.reset();
    }
  }


  EmpTypeList:any[];
  LoadEmpType() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = '53';
    req.TYPEID = 'EMP_TYPE';
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.EmpTypeList = data.Details;
      }
    },
      error => console.log(error));
  }

  EmpTypeChange()
  {
    if(this.attNew.WLType.value == '0' && this.attNew.EmpType.value == '0')
    {
      this.attNew.WLName.patchValue('All');
      this.attNew.WL.patchValue('All');
      this.attNew.EMPId.patchValue('All');
    }
  }
}

