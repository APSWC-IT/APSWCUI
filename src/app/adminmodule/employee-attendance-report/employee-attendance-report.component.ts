import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-employee-attendance-report',
  templateUrl: './employee-attendance-report.component.html',
  styleUrls: ['./employee-attendance-report.component.css']
})
export class EmployeeAttendanceReportComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  showloader: boolean = false;
  public components;
  public defaultColDef;
  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [
    { headerName: 'Sr No',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Name', width: 350, field: 'emP_NAME'},
    { headerName: 'Designation', width: 250, field: 'designation'},
    { headerName: 'Emp Code', width: 150, field: 'emP_CODE'}, 
    { headerName: 'Work Location', width: 500, field: 'worK_LOCATION'},
    { headerName: 'Status', width: 165, field: 'status'},    
    
];
  AttendanceForm: any;
  AttendanceList: any[];
  NgbDateStruct: { year: number; month: number; day: number; };
  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private datef: CustomDateParserFormatter,
  ) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

    };


    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      minWidth: 60,
      filter: true,
      floatingFilter: true,
      wrapText: true,
      autoHeight: true,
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
  }


  get att() { return this.AttendanceForm.controls; }  
  isSubmit: boolean = false;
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
    req.INPUT_03 = this.workLocationCode;
    req.TYPEID="ATTENDANCE_REPORT"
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
  
