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
  selector: 'app-attendance-report',
  templateUrl: './attendance-report.component.html',
  styleUrls: ['./attendance-report.component.css']
}) 


export class AttendanceReportComponent implements OnInit {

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
  
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [
    // { headerName: 'Sr No',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    // { headerName: 'Name', width: 150, field: 'emP_NAME'},
    // { headerName: 'Emp Code', width: 150, field: 'emP_CODE'}, 
    // { headerName: 'Designation', width: 150, field: 'designation'}, 
    
    // { headerName: 'Region', width: 150, field: 'region'}, 
    // { headerName: 'Work Location', width: 200, field: 'worK_LOCATION'},
    // { headerName: 'Status', width: 100, field: 'status'},    

    { headerName: 'Sr No',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Emp Code', width: 80, field: 'emP_CODE'}, 
    { headerName: 'Name', width: 200, field: 'emP_NAME'},
    { headerName: 'Designation', width: 100, field: 'designation'},
    { headerName: 'Mobile NO', width: 100, field: 'mobilE_NO'},
    { headerName: 'Location Type', width: 100, field: 'locatioN_TYPE'},
    { headerName: 'Work Location', width: 300, field: 'worK_LOCATION'},
    { headerName: 'Region', width: 300, field: 'regioN_NAME'},
    { headerName: 'Mark IN Time', width: 100, field: 'marK_IN'},
    { headerName: 'Mark OUT Time', width: 100, field: 'marK_OUT'},
    { headerName: 'Status', width: 165, field: 'status'},    
    { headerName: 'Leave Type', width: 100, field: 'leavE_TYPE'},
    { headerName: 'Reason for Leave', width: 150, field: 'reasoN_LEAVE'},
    { headerName: 'Reporting Officer', width: 150, field: 'reportinG_OFFICER'},
    { headerName: 'Leave Status', width: 200, field: 'leavE_SATUS'},
    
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

      
    this.AttendanceForm = this.formBuilder.group({      
      FromDate: [null, Validators.required],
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
    if (!this.att.FromDate.value) {
      Swal.fire("warning", "Please Select  Date", "warning");
      return false;
    }   
    if (this.AttendanceForm.invalid) {
      return false;
    } 
    this.LoadDetails();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;      
    params.api.setRowData(this.AttendanceList);  
  }

  
  LoadDetails() {  
    this.AttendanceList = [];
    const req = new InputRequest(); 
    req.INPUT_01 = this.datef.format(this.att.FromDate.value);
    req.INPUT_02 = this.att.AttDdl.value;
    req.INPUT_03=this.workLocationCode;
    req.INPUT_04=this.logUserName;
    req.TYPEID="ATTENDANCE_REPORT"
    this.showloader=true;
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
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
