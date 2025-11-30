import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl, ValidatorFn } from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { CommonServices } from 'src/app/Services/common.services';
import { leaveApprovegridbuttoncomponent } from 'src/app/custome-directives/LeaveApprovegridbutton-renderer.component';
import { AgGridAngular } from 'ag-grid-angular';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { Router } from '@angular/router';

@Component({
  selector: 'app-past-attendance-approve',
  templateUrl: './past-attendance-approve.component.html',
  styleUrls: ['./past-attendance-approve.component.css']
})
export class PastAttendanceApproveComponent implements OnInit {

  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('viewModal') public viewModal: ModalDirective;
  @ViewChild('historyempModal') historyempModal: ModalDirective;


  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  public defaultColDef;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 70, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Application ID', width: 180, field: 'applicatioN_ID' },
    { headerName: 'Name', width: 120, field: 'emP_NAME' },
    { headerName: 'From Date', width: 120, field: 'froM_DATE' },
    { headerName: 'To Date', width: 120, field: 'tO_DATE' },
    { headerName: 'In', width: 100, field: 'checK_IN_TIME' },
    { headerName: 'Out', width: 100, field: 'checK_OUT_TIME' },
    { headerName: 'Reason', width: 140, field: 'forgeT_REASON' },
    { headerName: 'Status', width: 120, field: 'status' },
    { headerName: 'A', width: 10, field: 'emP_CODE', hide: true },

    {
      headerName: 'Action',unSortIcon: false, width: 350, cellRenderer: 'buttonRenderer', hide: (this.IsPerAdd != "1"),
      cellRendererParams: {


        btnEdit: 'Approve',
        btnReject: 'Reject',
        btnView: 'View',
        btnHistory: 'History',
        ApproveClick: this.ApproveClick.bind(this),
        RejectClick: this.RejectClick.bind(this),
        ViewClick: this.ViewEmpLeave.bind(this),
        historyClick: this.HistoryLeave.bind(this)

      },
    }
  ];
  Application_ID: string;
  LeaveType_View: string;
  FromDate_VIEW: string;
  ToDate_VIEW: string;
  NoOfDays_VIEW: string;
  ReportingMgr_VIEW: string;
  ContactNo_VIEW: string;
  status_VIEW: string;
  Reason_VIEW: string;
  EmpName_VIEW: string;
  Designation_VIEW: string;
  LeaveDuration_VIEW: string;
  ApprovedDate_VIEW: string;
  Approved_by: string;
  Designation: string;
  currentdate = new Date();
  frameworkComponents: any;
  public components;
  showloader: boolean = true;

  employeeLeaveForm: FormGroup;

  consubmitted: boolean = true;

  leavetypes: any = [];
  NgbDateStruct: any;


  MasterHistlist: any[];

  EMP_CODE: string;
  EMP_NAME: string;
  REPORTING_MGR: string;
  EMR_NUM: string;

  GridFill: any[];
  GridFillRowData: any[];

  gridApi: any = [];
  gridColumnApi: any = [];

  In_VIEW: string;
  Out_VIEW: string;

  currentyear: number;
  get EmpLeaveCtrl() { return this.employeeLeaveForm.controls; }

  constructor(private formBuilder: FormBuilder, private service: CommonServices, private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig, private router: Router) {

    if (!this.logUserrole) {
      this.router.navigate(['/Login']);
      return;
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

    this.frameworkComponents = {
      buttonRenderer: leaveApprovegridbuttoncomponent,

    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };



  }
  ngOnInit(): void {

    this.showloader = false;

    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }


    this.currentyear = now.getFullYear();





    this.fillGriddata();


    //this.LoadLeaveTypes();


  }



  resetallforms() {

    //this.employeeLeaveForm.reset();

    //this.EmpLeaveCtrl.LeaveDay.setValue("");
    //this.EmpLeaveCtrl.LeaveType.setValue("");

    //this.EmpLeaveCtrl.FromDate.setValue("");
    //this.EmpLeaveCtrl.ToDate.setValue("");
    //this.EmpLeaveCtrl.NoofDays.setValue("");
    //this.EmpLeaveCtrl.Reason.setValue("");

    //this.consubmitted = false;
  }



  RejectClick(row: any) {
    const rowdata = row.rowData;

    Swal.fire({
      title: 'Are you sure?',
      html: "You want to Reject the Past Attendance " + rowdata.applicatioN_ID + "!" + "<br/><br/>" + "Reason",
      //type:input,
      input: 'text',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No',
      confirmButtonText: 'Yes',
      allowOutsideClick: false,
      inputValidator: value => value.trim() == "" && 'Reason is Required !'
    }).then((result) => {

      if (result.isConfirmed) {
        const req = new InputRequest();  
        req.INPUT_01 = rowdata.applicatioN_ID;
        req.INPUT_02 = "Rejected";
        req.INPUT_03 = result.value.trim();
        req.CALL_SOURCE = "WEB";
        req.USER_NAME = this.logUserName;

        this.service.postData(req, "PastAttendance_Update").subscribe(data => {
          this.showloader = false;

          if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
            let result = data.Details[0];
            if (result.rtN_ID === 1) {

              this.fillGriddata();
              //this.editModal.hide();
              Swal.fire('success', "Past Attendance has been Rejected Successfully !!!", 'success');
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
    })

  }
  ApproveClick(row: any) {
    const rowdata = row.rowData;

    Swal.fire({
      title: 'Are you sure?',
      text: "You want to Approve the Past Attendance " + rowdata.applicatioN_ID + " !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No',
      confirmButtonText: 'Yes'
    }).then((result) => {
      if (result.isConfirmed) {

        const req = new InputRequest();  
        req.INPUT_01 = rowdata.applicatioN_ID;
        //req.INPUT_01 = "2021";
        req.INPUT_02 = "Approved";
        req.CALL_SOURCE = "WEB";
        req.USER_NAME = this.logUserName;

        this.showloader = true;

        this.service.postData(req, "PastAttendance_Update").subscribe(data => {
          this.showloader = false;

          if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
            let result = data.Details[0];
            if (result.rtN_ID === 1) {

              this.fillGriddata();
              //this.editModal.hide();
              Swal.fire('success', "Past Attendance has been Approved Successfully !!!", 'success');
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
    })
  }

  ViewEmpLeave(row: any) {
    this.showloader = true;
    const datarow = row.rowData;
    const req = new InputRequest();  
    req.INPUT_01 = "0";
    req.INPUT_02 = datarow.applicatioN_ID;
    req.INPUT_03 = "0";

    this.service.postData(req, "PastAttendance_Get").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Application_ID = data.Details[0].applicatioN_ID;
        this.EmpName_VIEW = data.Details[0].emP_NAME;
        this.Designation = data.Details[0].designation;
        this.FromDate_VIEW = data.Details[0].froM_DATE.replace("T00:00:00", "");
        this.ToDate_VIEW = data.Details[0].tO_DATE.replace("T00:00:00", "");
        this.Out_VIEW = data.Details[0].checK_OUT_TIME;
        this.In_VIEW = data.Details[0].checK_IN_TIME;
        this.Reason_VIEW = data.Details[0].forgeT_REASON;
        this.Approved_by = data.Details[0].approveD_BY;
        this.ApprovedDate_VIEW = data.Details[0].approveD_DATE.replace("T00:00:00", "");

        this.viewModal.show();

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;

    },
      error => console.log(error));


  }
  HistoryLeave(row: any) { this.Historyrow(row); }
  HistoryAll() { this.history_All(); }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.GridFillRowData);

  }



  fillGriddata() {

    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = "0";
    req.INPUT_02 = "0";
    req.INPUT_03 = this.logUserName;

    this.service.postData(req, "PastAttendance_Get").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.GridFill = data.Details;
        this.GridFillRowData = data.Details;
        this.gridApi.setRowData(this.GridFillRowData);


      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;

    },
      error => console.log(error));


  }
  history_All() {
    const req = new InputRequest();  

    req.INPUT_02 = "FORGET_ATTENDANCE";

    this.showloader = true;
    this.service.postData(req, "GetMastersHistory").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.MasterHistlist = data.Details;
        this.historyempModal.show();
        this.showloader = false;
      }
      else {

        Swal.fire("info", data.StatusMessage, "info");
        this.historyempModal.hide();
        this.showloader = false;
      }
    },
      error => console.log(error));

  }

  Historyrow(row): void {
    this.showloader = true;
    const data = row.rowData;
    const req = new InputRequest();  

    req.INPUT_02 = "FORGET_ATTENDANCE";
    req.INPUT_01 = "0";
    req.INPUT_03 = data.applicatioN_ID;


    this.service.postData(req, "GetMastersHistory").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.MasterHistlist = data.Details;
        this.historyempModal.show();
        this.showloader = false;
      }
      else {

        Swal.fire("info", data.StatusMessage, "info");
        this.historyempModal.hide();
        this.showloader = false;
      }
    },
      error => console.log(error));

  }

}
