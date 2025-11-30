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
  selector: 'app-ae-attendance',
  templateUrl: './ae-attendance.component.html',
  styleUrls: ['./ae-attendance.component.css']
})
export class AEAttendanceComponent implements OnInit {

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

  AttendanceForm:FormGroup;
  
  AttendanceList:any=[];
  istable: boolean = false;
  NgbDateStruct: any;

  WHTypelist: any[];
  whlist: any[];
  farmerlist: any[];
  
  isdiv: boolean = false;
  
  isSubmit: boolean = false;
  
  pdfbtn: boolean = true;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [

     { headerName: 'Sr No',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer',floatingFilter:false },
  { headerName: 'Emp Code', width: 80, field: 'emP_CODE'}, 
  { headerName: 'Name', width: 200, field: 'emP_NAME',cellStyle: { textAlign: 'left' }},
  { headerName: 'Designation', width: 100, field: 'designation',cellStyle: { textAlign: 'left' }},
  { headerName: 'Mobile NO', width: 100, field: 'mobilE_NUMBER'},
  { headerName: 'Location Type', width: 100, field: 'worK_LOCATION_TYPE',cellStyle: { textAlign: 'left' }},
  { headerName: 'Work Location', width: 300, field: 'worK_LOCATION',cellStyle: { textAlign: 'left' }},
  { headerName: 'Region', width: 300, field: 'region',cellStyle: { textAlign: 'left' }},
  { headerName: 'Date', width: 300, field: 'thedate'},
  { headerName: 'Mark IN Time', width: 100, field: 'marK_IN'},
  { headerName: 'Mark OUT Time', width: 100, field: 'marK_OUT'},
  { headerName: 'Status', width: 165, field: 'status'},    
  { headerName: 'Leave Type', width: 100, field: 'leavE_TYPE',cellStyle: { textAlign: 'left' }},
  { headerName: 'Reason for Leave', width: 150, field: 'reason',cellStyle: { textAlign: 'left' }},
  { headerName: 'Reporting Officer', width: 150, field: 'reportinG_OFFICER',cellStyle: { textAlign: 'left' }},
  { headerName: 'Leave Status', width: 200, field: 'leavE_STATUS'},
      
];
    // { headerName: 'Sr No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    // { headerName: 'Name', width: 150, field: 'emP_NAME'},
    // { headerName: 'Emp Code', width: 120, field: 'emP_CODE'}, 
    // { headerName: 'Designation', width: 120, field: 'designation'}, 
    


    // "thedate": "2025-04-12T00:00:00",
    //         "theday": "Saturday",
    //         "emP_CODE": "APSWC0230",
    //         "emP_NAME": "S SUBBA RAMAIAH",
    //         "designation": "Assistant Engineer",
    //         "marK_IN": "10:19:AM",
    //         "marK_OUT": "03:44:PM",
    //         "leavE_TYPE": null,
    //         "reason": null,
    //         "leavE_STATUS": null,
    //         "reportinG_OFFICER": "APSWC0544",
    //         "region": "Kadapa",
    //         "worK_LOCATION_TYPE": "Warehouse",
    //         "worK_LOCATION": "KADAPA(OWN)",
    //         "status": "ATTENDED"


    // { headerName: 'Region', width: 150, field: 'region'}, 
    // { headerName: 'Work Location', width: 300, field: 'worK_LOCATION'},
    // { headerName: 'Status', width: 130, field: 'status'},    
    // { headerName: 'Check in Time', width: 165, field: 'checK_IN'},    
    // { headerName: 'Check Out Time', width: 165, field: 'checK_OUT'},   







  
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

      
    this.AttendanceForm = this.formBuilder.group({      
      FromDate: [null, Validators.required],
      ToDate: [null, Validators.required],
      AttDdl: [null, Validators.required],  
    });


    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      

    }
    else {
      this.isdiv = false;
      this.LoadDetails();
    }
  }

  get att() { return this.AttendanceForm.controls; }  
  
  GetDetails() {  
    this.isSubmit = true;
    //this.istable=true;
    //this.pdfbtn=true;
    debugger       
    if (!this.att.FromDate.value) {
      Swal.fire("warning", "Please Select From Date", "warning");
      return false;
    }   
     if (!this.att.ToDate.value) {
      Swal.fire("warning", "Please Select To Date", "warning");
      return false;
    }   
    // if (this.AttendanceForm.invalid) {
    //   return false;
    // } 
    this.LoadDetails();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;      
    params.api.setRowData(this.AttendanceList);  
  }

  
  LoadDetails() {  


    // if(sessionStorage.getItem('logUserrole') != '4' || sessionStorage.getItem('logUserrole') != '41')
    // {
    //   Swal.fire('warning', 'You Does Not Have Permission For This Report', 'warning'); return;
    // }
    this.AttendanceList = [];
    const req = new InputRequest(); 
    // req.INPUT_01 = this.datef.format(this.att.FromDate.value);
    // req.INPUT_02 = this.att.AttDdl.value == 'ALL' ? null : this.att.AttDdl.value;
    // req.INPUT_03=this.workLocationCode;
    // req.INPUT_04=this.logUserName;
    req.INPUT_01 = this.datef.format(this.att.FromDate.value);
    req.INPUT_02 = this.datef.format(this.att.ToDate.value);
    
    req.DIRECTION_ID = "47"
    req.TYPEID="ATTENDANCE_REPORT"
    this.showloader=true;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.AttendanceList = data.Details;
        this.gridApi.setRowData(this.AttendanceList); 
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


  
 

}
