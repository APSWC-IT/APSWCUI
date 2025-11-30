import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl, ValidatorFn } from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { CommonServices } from 'src/app/Services/common.services';
//import { gridbuttonrenderer } from 'src/app/custome-directives/gridbutton-renderer.component';
import { AgGridAngular } from 'ag-grid-angular';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { Router } from '@angular/router';
import { HistorybuttonRendererComponent } from 'src/app/custome-directives/Historybutton-renderer.component';
import { Console } from 'console';
import { DatePipe } from '@angular/common';
import { toInteger } from '@ng-bootstrap/ng-bootstrap/util/util';



@Component({
  selector: 'app-employee-leave',
  templateUrl: './employee-leave.component.html',
  styleUrls: ['./employee-leave.component.css']
})
export class EmployeeLeaveComponent implements OnInit {

  @ViewChild('editModal') public editModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('viewModal') public viewModal: ModalDirective;
  @ViewChild('historyempModal') historyempModal: ModalDirective;
  @ViewChild('LeaveDetailsempModal') LeaveDetailsempModal: ModalDirective;
  @ViewChild('encashModal') encashModal: ModalDirective;
  @ViewChild('lateattendanceModal') lateattendanceModal : ModalDirective;
  @ViewChild('FFCLModal') FFCLModal: ModalDirective;
  @ViewChild('ApproveModal') ApproveModal: ModalDirective;




  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  Username: string = sessionStorage.getItem("logUserName");
  ContractType: string = sessionStorage.getItem("ContractType");
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 70, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    { headerName: 'Application ID', width: 150, field: 'applicatioN_ID', cellRenderer: 'actionrender' },
    { headerName: 'Employee Name', width: 150, field: 'emP_NAME' },
    { headerName: 'From Date', width: 120, field: 'froM_DATE' },
    { headerName: 'To Date', width: 120, field: 'tO_DATE' },
    { headerName: 'No of Days', width: 150, field: 'nO_OF_LEAVES' },
    { headerName: 'Leave Type', width: 150, field: 'leavE_TYPE' },
    { headerName: 'Available Leave Balance', width: 150, field: 'availablE_BALANCE' },
    { headerName: 'Status', width: 120, field: 'status' },
    { headerName: 'P&A GM Status', width: 120, field: 'pA_GM_STATUS' },
    // { headerName: 'Action',unSortIcon: false, width: 100, hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRenderer', }
  ];


  columnDefs1 = [
    { headerName: '#', unSortIcon: false, width: 70, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    
    //{ headerName: 'Employee Code', width: 150, field: 'emP_CODE', cellRenderer: 'actionrender' },
    { headerName: 'Employee Code', width: 150, field: 'emP_CODE', onCellClicked: this.ForfeitClick.bind(this),
    cellRenderer: function (params) {
      return '<u style="color:blue">'+ params.value + '</u>';

    },
    tooltipField: "Invoice Serial No", headerTooltip: "invoicE_SERIAL_NO"
    },

    { headerName: 'Employee Name', width: 150, field: 'emP_NAME' },
    { headerName: 'Work Location', width: 150, field: 'worK_LOCATION' },
    { headerName: 'Mobile No', width: 150, field: 'mobilE_NUMBER' },
    { headerName: 'Check In', width: 150, field: 'checK_IN' },
   ];

  Application_ID: string;
  LeaveType_View: string;
  Leave_Balance: string;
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
  Encashment_VIEW: string;
  Approved_by: string;
  HOAname: string;
  HOADate: string;
  Designation: string;
  ApprovedDate_VIEW: string;
  currentdate = new Date();

  frameworkComponents: any;
  public components;
  showloader: boolean = true;
  radname: string = "1"
  
  forfeitCLForm: FormGroup;
  employeeLeaveForm: FormGroup;
  employeeencashForm: FormGroup;
  AprForm: FormGroup;

  consubmitted: boolean = true;
  encconsubmitted: boolean = true;
  
  forfeitsubmitted: boolean = false;

  encleavetypes: any = [];
  leavetypes: any = [];
  isSubmit: boolean = false;


  NgbDateStruct: any;
  NgbDateStruct1: any;


  MasterHistlist: any[];

  EMP_CODE: string;
  EMP_NAME: string;
  REPORTING_MGR: string;
  EMR_NUM: string;

  GridFill: any[];
  GridFillRowData: any[];

  gridApi: any = [];
  defaultColDef: any = [];
  gridColumnApi: any = [];

  currentyear: number;
  EmpLeaveDetails: any = [];

  year: any;
  pdfbtn: boolean;
  gridApi1: any = [];
  gridColumnApi1: any= [];
  FFCLForm: FormGroup;
  get FFCL() { return this.FFCLForm.controls; }
  get forfeit() { return this.forfeitCLForm.controls; }
  get EmpLeaveCtrl() { return this.employeeLeaveForm.controls; }
  get EmpencashCtrl() { return this.employeeencashForm.controls; }
  get subf() { return this.AprForm.controls; }

  ForfeitBool:boolean = false;
  constructor(private formBuilder: FormBuilder, private service: CommonServices, private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig, private router: Router,) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }

    let time = new Date();
    this.year = time.getFullYear();

    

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

    this.frameworkComponents = {
      buttonRenderer: HistorybuttonRendererComponent,

    }
    this.pendingdetails();
    this.Approveddetails();

    let viewhtml = "";
    let Addhtml = "";
    let Approvehtml = "";
    let rocancelhtml = "";
    if (this.IsPerAdd == "1" || this.logUserAdmin == "1") {
      Addhtml =
        '<span class="dropdown-item text-center CancelClick"><i class="fa fa-close"></i> Cancel</span>';

      rocancelhtml=
        '<span class="dropdown-item text-center RoCancelClick"><i class="fa fa-ban"></i> Cancel</span>';
      Approvehtml =
        '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Approve</img></span>' +
        '<span class="dropdown-item text-center RejectClick"><i class="fa fa-times"></i> Reject</span>';
    }
    if (this.IsPerView == "1" || this.logUserAdmin == "1") {
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
        '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>';
    }



    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

      actionrender: function (params) {
debugger;
        var eSpan3 = document.createElement('div');

        if (params.data.geT_STATUS == "1") {

          if (params.data.status == "Pending") {

            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + Addhtml + viewhtml + '</div>'
              ;

          }
          else {

            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml
            '</div>';
          }
        }
        else if (params.data.geT_STATUS == "0") {

          if ((params.data.status == "Pending") || (params.data.status == "Approved" && params.data.pA_GM_STATUS == "Pending") ) {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
              Approvehtml + viewhtml +
              '</div>';

          }
          else {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml
            '</div>';

          }
        }
        else {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml + rocancelhtml +
          '</div>';

        }

        return eSpan3;

      },
    };

    this.LoadYears();

  }
  reqapp(val) {
    if (val == '1') {
      this.radname = "1";
      this.fillGriddata();
    }
    if (val == '2') {
      this.radname = "2";
      this.fillGriddata();
      //   this.Loaddonedata();
      // //  this.router.navigate(['/ImprestApproval']);
    }
    if (val == '0') {



      this.radname = "0";
      this.fillGriddata();
      //   this.LoadimprestList();
    }
  }
  yearlist: any[];
  LoadYears() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }

    },
      error => console.log(error));


  }



  RejectClick(row: any) {
    const rowdata = row.data;

    Swal.fire({
      title: 'Are you sure?',
      html: "You want to Reject the Leave Application " + rowdata.applicatioN_ID + "!" + "<br/><br/>" + "Reason",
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

        this.service.postData(req, "EmpLeave_Cancel").subscribe(data => {
          this.showloader = false;

          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            let result = data.Details[0];
            if (result.rtN_ID === 1) {

              this.fillGriddata();
              //this.editModal.hide();
              Swal.fire('success', "Leave Application has been Rejected Successfully !!!", 'success');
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
  leaveType:any;
  ApprovedStatus:any;
  ApplicationID: any;
  ApproveClick(row: any) {
    debugger;
    const rowdata = row.data;
    this.leaveType = rowdata.leavE_TYPE;
    this.ApprovedStatus = rowdata.status;
    this.ApplicationID = rowdata.applicatioN_ID;

    if (rowdata.warehousE_TAG == "1") {
      this.ApplicationID = "";
      this.subf.srWorkLocType.setValue(null);
      this.subf.srSectionName.setValue(null);
      this.subf.srDesigName.setValue(null);
      this.subf.srOffName.setValue(null);
      this.subf.Remarks.setValue('');
      this.ApplicationID = rowdata.applicatioN_ID;
      if (this.leaveType == "Earned Leave") {
        this.ApproveModal.show();
        this.EarnedLeaves = true;
      }
      else {
        this.EarnedLeaves = false;







        Swal.fire({
          title: 'Are you sure?',
          text: "You want to Approve the Leave Application " + rowdata.applicatioN_ID + " !",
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

            this.service.postData(req, "EmpLeave_Cancel").subscribe(data => {
              this.showloader = false;

              if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                let result = data.Details[0];
                if (result.rtN_ID === 1) {

                  this.fillGriddata();
                  //this.editModal.hide();
                  Swal.fire('success', "Leave Application has been Approved Successfully !!!", 'success');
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
    }
    else {
      if (this.leaveType == "Earned Leave") {
        this.ApproveModal.show();
        this.EarnedLeaves = true;
      }
      else {
        this.EarnedLeaves = false;



        Swal.fire({
          title: 'Are you sure?',
          text: "You want to Approve the Leave Application " + rowdata.applicatioN_ID + " !",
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

            this.service.postData(req, "EmpLeave_Cancel").subscribe(data => {
              this.showloader = false;

              if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                let result = data.Details[0];
                if (result.rtN_ID === 1) {

                  this.fillGriddata();
                  //this.editModal.hide();
                  Swal.fire('success', "Leave Application has been Approved Successfully !!!", 'success');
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


    }

  }
  PandAGM_ID:any;
  PandAGM_NAME:any;
  EarnedLeaves:boolean=false;
  LoadPandAGM() { 
    debugger 
    const req = new InputRequest(); 
    req.DIRECTION_ID="47";
    req.TYPEID="FORFEIT_REPORTING_OFFICER"
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   
      if (data.StatusCode == "100") {
        //this.GMList = data.Details;
        this.PandAGM_NAME = data.Details[0].emP_NAME;
        this.PandAGM_ID = data.Details[0].emP_CODE;
        
        //alert(this.ApproverId);
      }
    },
      error => console.log(error));  
  }

  ApproveSubmit() {
    debugger
    
    const req = new InputRequest();
    if(this.leaveType == "Earned Leave")
    {
      if (!this.ApplicationID) {
        Swal.fire('warning', "All Fields are Mandatory", 'warning'); return;
      }
      req.INPUT_01 = this.ApplicationID;
      req.INPUT_02 = "Approved";
      req.INPUT_05 = this.subf.Remarks.value;
      req.INPUT_06 = this.PandAGM_ID;
      if(this.ApprovedStatus == "Approved")
      {
        req.INPUT_07 = "Approved";
      }
      else
      {
        if(this.logUserName == "APSWC0002")
        {
          req.INPUT_07 = null;
        }
        else
        {
          req.INPUT_07 = "Pending";
        }
      }
      req.CALL_SOURCE = "WEB";
      req.USER_NAME = this.logUserName;
    }
    else
    {
      if (!this.subf.srOffName.value || !this.ApplicationID) {
        Swal.fire('warning', "All Fields are Mandatory", 'warning'); return;
      }
      req.INPUT_01 = this.ApplicationID;
      //req.INPUT_01 = "2021";
      req.INPUT_02 = "Approved";
      req.INPUT_04 = this.subf.srOffName.value;
      req.INPUT_05 = this.subf.Remarks.value;
      req.CALL_SOURCE = "WEB";
      req.USER_NAME = this.logUserName;
    }

    this.showloader = true;

    this.service.postData(req, "EmpLeave_Cancel").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          this.fillGriddata();
          this.ApproveModal.hide();
          Swal.fire('success', "Leave Application has been Approved Successfully !!!", 'success');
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

  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center CancelClick" || params.event.target.classList.value == "fa fa-close") {
        this.EditEmpLeaveMaster(params,"Cancelled");
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewEmpLeave(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center HistoryClick" || params.event.target.classList.value == "fa fa-history") {
        this.HistoryLeave(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center RoCancelClick" || params.event.target.classList.value == "fa fa-ban") {
        this.EditEmpLeaveMaster(params,"RO Cancelled");
      }

      


      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-check-square-o") {
        this.ApproveClick(params);
      }


      if (params.event.target.classList.value == "dropdown-item text-center RejectClick" || params.event.target.classList.value == "fa fa-times") {
        this.RejectClick(params);
      }

    }

  }
  ngOnInit(): void {
    this.LoadPandAGM();
    this.showloader = false;

    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
    this.NgbDateStruct1 = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() + 15 }
    
    this.currentyear = now.getFullYear();


    this.forfeitCLForm= this.formBuilder.group({
      date:[null],
    });
    

    this.FFCLForm = this.formBuilder.group({
      LeaveType: ['', Validators.required],
      LeaveTypeText: ['', Validators.required],
      LeaveDay: ['', Validators.required],
      FromDate: [null, Validators.required],
      ToDate: [null, Validators.required],
      NoOfdays: ['', Validators.required],
      RptManager: ['', Validators.required],
      Reason: ['', Validators.required],
      EmgNumber: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      RptManagerID: [''],
      leavebalance: [''],
      Haliday: [''],
      RB: [""],

    });

    this.employeeLeaveForm = this.formBuilder.group({
      LeaveType: ['', Validators.required],
      LeaveDay: ['', Validators.required],
      FromDate: [null, Validators.required],
      ToDate: [null, Validators.required],
      NoOfdays: ['', Validators.required],
      RptManager: ['', Validators.required],
      Reason: ['', Validators.required],
      EmgNumber: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      RptManagerID: [''],
      leavebalance: [''],
      Haliday: [''],

    });

    this.employeeencashForm = this.formBuilder.group({
      encashLeaveType: ['', Validators.required],
      encNoOfdays: ['', Validators.required],
      encbalance: ['', Validators.required],
      encRptManager: ['', Validators.required],
      encReason: ['', Validators.required],
      encEmgNumber: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      encRptManagerID: [''],
      FromDate: [null, Validators.required],
      ToDate: [null, Validators.required],

    });


    this.AprForm = this.formBuilder.group({
      srWorkLocType: [''],
      srSectionName: [''],
      srDesigName: [''],
      srOffName: [''],
      Remarks: [''],

    });
    this.LoadLocationTypes();




    this.fillGriddata();

    this.LoadLeaveTypes();

    //this.LoadLeaveTypes_enc();

    this.LeaveDetails();

    this.LoadGM();
    debugger
    

  }


  resetallforms() {

    //this.employeeLeaveForm.reset();

    this.EmpLeaveCtrl.LeaveDay.setValue("");
    this.EmpLeaveCtrl.LeaveType.setValue("");
    this.EmpLeaveCtrl.FromDate.setValue("");
    this.EmpLeaveCtrl.ToDate.setValue("");
    this.EmpLeaveCtrl.NoOfdays.setValue("");
    this.EmpLeaveCtrl.Reason.setValue("");

    this.EmpLeaveCtrl.leavebalance.setValue("");


    this.consubmitted = false;
  }
  resetallforms_encah() {

    this.EmpencashCtrl.encashLeaveType.setValue("");

    this.EmpencashCtrl.encNoOfdays.setValue("0");
    this.EmpencashCtrl.encbalance.setValue("0");

    this.EmpencashCtrl.encReason.setValue("");



    this.encconsubmitted = false;
  }
  CloseEditModal() { this.editModal.hide(); }

  LoadLeaveTypes() {

    const req = new InputRequest();
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = "0";

    this.showloader = true;
    //410
    this.service.postData(req, "EmpLeaveTypes_Get").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (data.Details[0] != null && data.Details.length > 0) {
          if(this.workLocationCode == "H0001")
          {
            this.leavetypes = data.Details;  
          }
          else
          {
            this.leavetypes = data.Details.filter(m => m.leaveS_TYPE != '19');
          }
          if (data.Details[0].reportinG_OFFICER != null && data.Details[0].reportinG_OFFICER != "") {
            this.EMP_NAME = data.Details[0].emP_NAME;
            this.EmpLeaveCtrl.RptManager.setValue(data.Details[0].reportinG_OFFICER_NAME);
            this.EmpLeaveCtrl.EmgNumber.setValue(data.Details[0].emergencY_CONTACT_NO);
            this.EmpLeaveCtrl.RptManagerID.setValue(data.Details[0].reportinG_OFFICER);

            this.EmpencashCtrl.encRptManager.setValue(data.Details[0].reportinG_OFFICER_NAME);
            this.EmpencashCtrl.encEmgNumber.setValue(data.Details[0].emergencY_CONTACT_NO);
            this.EmpencashCtrl.encRptManagerID.setValue(data.Details[0].reportinG_OFFICER);
          }
          else { Swal.fire('warning', "Reporting Manager Not Mapped..!", 'warning'); }
        }
        else { Swal.fire('warning', "Employee Type Not Mapped to Leave Type..! OR Reporting Manager Not Mapped..!", 'warning'); }

      }
    },
      error => console.log(error));
  }

  LoadLeaveTypes_enc() {

    const req = new InputRequest();
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = "true";

    this.showloader = true;
    //410
    this.service.postData(req, "EmpLeaveTypes_Get").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (data.Details[0] != null && data.Details.length > 0) {
          this.encleavetypes = data.Details;
          console.log(this.encleavetypes);
          
          if (data.Details[0].reportinG_OFFICER != null && data.Details[0].reportinG_OFFICER != "") {
            this.EMP_NAME = data.Details[0].emP_NAME;
            this.EmpencashCtrl.encRptManager.setValue(data.Details[0].reportinG_OFFICER_NAME);
            this.EmpencashCtrl.encEmgNumber.setValue(data.Details[0].emergencY_CONTACT_NO);
            this.EmpencashCtrl.encRptManagerID.setValue(data.Details[0].reportinG_OFFICER);
          }
          else { Swal.fire('warning', "Reporting Manager Not Mapped..!", 'warning'); }
        }
        else { Swal.fire('warning', "Employee Type Not Mapped to Leave Type..! OR Reporting Manager Not Mapped..!", 'warning'); }

      }
    },
      error => console.log(error));
  }

  EditEmpLeaveMaster(row: any,val) {
    const rowdata = row.data;

    Swal.fire({
      title: 'Are you sure?',
      text: "You want to cancel the Application " + rowdata.applicatioN_ID + "!",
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
        req.INPUT_02 = val;
        req.CALL_SOURCE = "WEB";
        req.USER_NAME = this.logUserName;

        this.showloader = true;

        this.service.postData(req, "EmpLeave_Cancel").subscribe(data => {
          this.showloader = false;

          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            let result = data.Details[0];
            if (result.rtN_ID === 1) {

              this.fillGriddata();
              this.editModal.hide();
              Swal.fire('success', "your Application has been Cancelled Successfully !!!", 'success');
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
  apr_status:any;ho_status:any;
  ViewEmpLeave(row: any) {
    this.showloader = true;
    const datarow = row.data;
    const req = new InputRequest();
    req.INPUT_01 = datarow.emP_CODE;
    req.INPUT_02 = "0";
    req.INPUT_03 = datarow.applicatioN_ID;
    req.INPUT_04 = this.radname == "1" ? "" : this.logUserName;

    req.INPUT_05 = "4";

    this.showloader = true;
    //408     
    this.service.postData(req, "GetEmpLeaves").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Application_ID = data.Details[0].applicatioN_ID;
        this.LeaveType_View = data.Details[0].leavE_TYPE;
        this.Leave_Balance = data.Details[0].availablE_BALANCE;
        this.FromDate_VIEW = data.Details[0].froM_DATE.toString();
        this.ToDate_VIEW = data.Details[0].tO_DATE.toString();
        this.NoOfDays_VIEW = data.Details[0].nO_OF_LEAVES;
        this.ReportingMgr_VIEW = data.Details[0].reportinG_OFFICER;
        this.ContactNo_VIEW = data.Details[0].emergencY_CONTACT_NO;


        //this.LeaveDuration_VIEW = "FromDate : " + data.Details[0].froM_DATE + "<br>" + "To Date" + data.Details[0].tO_DATE;
        this.EmpName_VIEW = data.Details[0].emP_NAME;
        this.Approved_by = data.Details[0].approveD_BY;
        this.Designation = data.Details[0].designation;
        this.status_VIEW = data.Details[0].status;
        this.Reason_VIEW = data.Details[0].reason;
        this.ApprovedDate_VIEW = data.Details[0].approveD_DATE.toString();
        this.Encashment_VIEW = data.Details[0].encashment;

        this.HOAname = data.Details[0].pA_GM_NAME;
        this.HOADate = data.Details[0].pA_GM_DATE;
        this.apr_status=data.Details[0].status;
        this.ho_status=data.Details[0].pA_GM_STATUS;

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


  ForFeit() {
    this.forfeitCLForm.reset();
    this.AttendanceList = [];
    this.gridApi1.setRowData(this.AttendanceList);
    this.lateattendanceModal.show();
  }

  AddEmpLeave() {

    //this.EditEmpLeaveMaster.res();

    this.resetallforms();
    this.editModal.show();
    this.leavetypebool = true;
  }

  AddEmpencashment() {

    //this.EditEmpLeaveMaster.res();

    this.resetallforms_encah();
    
    this.encashModal.show();
  }

  fillGriddata() {
    debugger
    this.showloader = true;
    //this.GridFillRowData=[];
    const req = new InputRequest();
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = "0";
    req.INPUT_03 = "0";
    req.INPUT_04 = this.logUserName;
    //1 0 2
    req.INPUT_05 = this.radname;
    this.showloader = true;
    this.service.postData(req, "GetEmpLeaves").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.GridFill = data.Details;
        this.GridFillRowData = data.Details;
        this.gridApi.setRowData(this.GridFillRowData);


      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.showloader = false;
        this.GridFillRowData = [];
        this.gridApi.setRowData(this.GridFillRowData);
      }

    },
      error => console.log(error));


  }


 


  carryforward = 0; credit = 0; leavebal = 0; leavelength: any;
  LeaveDetails() {
    const req = new InputRequest();
    this.EmpLeaveDetails = [];
    this.carryforward = 0;
    this.credit = 0;
    this.leavebal = 0;
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = this.year;
    this.showloader = true;
    this.service.postData(req, "GetEmpLeaveDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.EmpLeaveDetails = data.Details;
        this.leavelength = this.EmpLeaveDetails.length;
        for (var i = 0; i < this.EmpLeaveDetails.length; i++) {
          this.carryforward += this.EmpLeaveDetails[i].carrY_FORWARD;
          this.credit += this.EmpLeaveDetails[i].leaveS_CREDITED;
          this.leavebal += this.EmpLeaveDetails[i].leaveS_BALANCE;
        }
        //this.LeaveDetailsempModal.show();
        this.showloader = false;
      }
      else {

        //Swal.fire("info", data.StatusMessage, "info");
        this.carryforward = 0;
        this.credit = 0;
        this.leavelength = 0;
        this.leavebal = 0;
        this.appcount = 0;
        this.pendcnt = 0;
        this.Pending = [];
        this.Approve = [];
        ///this.LeaveDetailsempModal.hide();
        this.EmpLeaveDetails = [];
        this.showloader = false;
      }
    },
      error => console.log(error));

  }



  history_All() {
    const req = new InputRequest();

    req.INPUT_02 = "EMP_LEAVES";
    req.INPUT_01 = this.logUserName;

    this.showloader = true;
    this.service.postData(req, "GetMastersHistory").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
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
  Historyrow(data): void {
    this.showloader = true;
    //const data = row.rowData;
    const req = new InputRequest();

    req.INPUT_02 = "EMP_LEAVES";
    req.INPUT_01 = this.logUserName;
    req.INPUT_03 = data.applicatioN_ID;


    this.showloader = true;
    this.service.postData(req, "GetMastersHistory").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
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
  LeaveType:any;
  LeaveTypeValue:any;
  ContType:any;
  FoEmpId:any;
  FoEmpName:any;
  
  ForfeitClick(event)
  {
    debugger
    this.FoEmpId="";this.FoEmpName="";
    this.ContType="";  
      this.ContType = event.node.data.invoicE_SERIAL_NO;
      
    this.FoEmpId = event.node.data.emP_CODE; 
    this.FoEmpName = event.node.data.emP_NAME; 
    //this.FFCL.leavebalance.patchValue(event.node.data.);
    this.FFCLForm.reset();
    this.FFCL.EmgNumber.setValue(event.node.data.mobilE_NUMBER);

    this.ContractType = event.node.data.categorY_NAME;

    if(this.ContractType == "Regular" || this.ContractType == "Deputation")
    {
      this.FFCL.LeaveTypeText.setValue("Casual Leave");
      this.FFCL.LeaveType.setValue("10");
      this.FFCL.LeaveDay.setValue("Full Day");
      this.LeaveType = "Casual Leave (Regular)";
      this.LeaveTypeValue = "10";
    }
    else{
      this.FFCL.LeaveTypeText.setValue("Casual Leave");
      this.FFCL.LeaveType.setValue("11");
      this.FFCL.LeaveDay.setValue("Full Day");
      this.LeaveType = "Casual Leave (Contract/Outsourcing)";
      this.LeaveTypeValue = "11";
    }
    this.FFCLModal.show();
    
    this.LoadGM();
    
    this.LeaveTypeChange();  

  }

  GetDetails() {  
    this.isSubmit = true;
    //this.istable=true;
    //this.pdfbtn=true;       
    if (!this.forfeit.date.value) {
      Swal.fire("warning", "Please Select  Date", "warning");
      return false;
    }   
    if (this.forfeitCLForm.invalid) {
      return false;
    } 
    this.Loadforfeit();
  }
  AttendanceList:any[];

  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;      
    params.api.setRowData(this.AttendanceList);  
  }

  // submitforfeit () {
  //   this.isSubmit = true;

  //   let itemname: string;

  //   if (this.forfeitCLForm.invalid) {
  //     return false;
  //   }


  //   if (!this.forfeit.date.value) {
  //     Swal.fire('warning', "Plese Select Date", 'warning');
  //     return false;
  //   }


  Loadforfeit() {  
    this.AttendanceList = [];
    const req = new InputRequest(); 
    req.DIRECTION_ID="47";
    req.TYPEID="HO_EMP_ATTENDANCE"
    req.INPUT_01 = this.datef.format(this.forfeit.date.value);
    //req.INPUT_02 = (this.logUserAdmin == "1" ||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.datef.format(this.forfeit.date.value) : this.workLocationCode;

    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.AttendanceList = data.Details;
        this.gridApi1.setRowData(this.AttendanceList); 
      }
      else {
        this.pdfbtn = false;          
        this.gridApi1.setRowData(this.AttendanceList);
      } 
      
    },
      error => console.log(error));  
  }

   
   
    

   

  SubmitEmpLeave() {
    this.consubmitted = true;

    let itemname: string;

    var leavetypename = this.leavetypes.find(item => item.leaveS_TYPE === this.EmpLeaveCtrl.LeaveType.value);

    // itemname = this.leavetypes.map(
    //   (elem) =>{ elem.iteM_NAME = this.EmpLeaveCtrl.LeaveType.value == elem.leaveS_TYPE
    // return elem});

    if (this.employeeLeaveForm.invalid) {
      return false;
    }
    if ((this.datef.format(this.EmpLeaveCtrl.FromDate.value) != this.datef.format(this.EmpLeaveCtrl.ToDate.value)) && (leavetypename.iteM_NAME).toUpperCase() == "OPTIONAL") {
      Swal.fire('warning', "Optional Holiday From Date and To Date Should be Same", 'warning');
      return false;
    }

    if (this.leaveDays <= 0) {
      Swal.fire('warning', "To Date Shoud be greater than  From Date", 'warning');
      return false;
    }

    if (this.EmpLeaveCtrl.leavebalance.value <= 0 && this.EmpLeaveCtrl.LeaveType.value != 15) {
      Swal.fire('warning', "Your Leave Balance is exceeded", 'warning');
      return false;
    }

    if (this.EmpLeaveCtrl.leavebalance.value < parseFloat(this.EmpLeaveCtrl.NoOfdays.value) && this.EmpLeaveCtrl.LeaveType.value != 15) {
      Swal.fire('warning', "Your Leave Balance is exceeded", 'warning');
      return false;
    }
    if (this.EmpLeaveCtrl.NoOfdays.value <= 0) {
      Swal.fire('warning', "Error in Caluculating No.of Days...!", 'warning');
      return false;
    }
    const req = new InputRequest();
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = this.EMP_NAME;
    req.INPUT_03 = this.EmpLeaveCtrl.LeaveType.value;
    debugger
    if(this.EmpLeaveCtrl.LeaveType.value == "12")
    {
      //req.INPUT_07 = 
      var res = parseInt(this.EmpLeaveCtrl.NoOfdays.value)*parseInt("2");
      req.INPUT_07 = res.toString(); 
    }
    else
    {
      req.INPUT_07 = this.EmpLeaveCtrl.NoOfdays.value;
    }
    req.INPUT_04 = this.EmpLeaveCtrl.LeaveDay.value;
    req.INPUT_05 = this.datef.format(this.EmpLeaveCtrl.FromDate.value);
    req.INPUT_06 = this.datef.format(this.EmpLeaveCtrl.ToDate.value);
    req.INPUT_08 = this.EmpLeaveCtrl.RptManagerID.value;
    req.INPUT_09 = this.EmpLeaveCtrl.Reason.value;
    req.INPUT_10 = "Pending";
    req.INPUT_11 = this.EmpLeaveCtrl.EmgNumber.value;
    req.INPUT_12 = "false";
    req.INPUT_13 = sessionStorage.getItem("logUserworkLocationName");
    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;
    this.showloader = true;

    this.service.postData(req, "SaveEmpLeave").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          this.fillGriddata();

          this.editModal.hide();
          Swal.fire('success', "Employee Leave Application Saved Successfully !!!", 'success');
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

  // getbalance(value) {


  // }
  SubmitEncahment() {
    debugger
    this.encconsubmitted = true;

    let itemname: string;

    if (this.employeeencashForm.invalid) {
      return false;
    }


    if (this.EmpencashCtrl.encbalance.value <= 0) {
      Swal.fire('warning', "your Leave Balance is exceeded", 'warning');
      return false;
    }

    if (this.EmpencashCtrl.encNoOfdays.value <= 0) {
      Swal.fire('warning', "your Leave Balance is exceeded", 'warning');
      return false;
    }


    if (this.EmpencashCtrl.encbalance.value < this.EmpencashCtrl.encNoOfdays.value) {
      Swal.fire('warning', "your Leave Balance is exceeded", 'warning');
      return false;
    }





    const req = new InputRequest();
    req.DIRECTION_ID="40";
    req.TYPEID="103"
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = this.EMP_NAME;
    req.INPUT_03 = this.EmpencashCtrl.encashLeaveType.value;
    req.INPUT_04 = "Full Day";
    req.INPUT_05 = this.datef.format(this.EmpencashCtrl.FromDate.value);
    req.INPUT_06 = this.datef.format(this.EmpencashCtrl.ToDate.value);
    req.INPUT_07 = this.EmpencashCtrl.encNoOfdays.value;
    // if(this.EmpencashCtrl.encRptManagerID.value == "APSWC0002")
    // {
    //   req.INPUT_08 = "APSWC0037";
    // }
    // else
    // {
      req.INPUT_08 = this.EmpencashCtrl.encRptManagerID.value;
    //}
    req.INPUT_09 = this.EmpencashCtrl.encReason.value;
    req.INPUT_10 = "Pending";
    req.INPUT_11 = this.EmpencashCtrl.encEmgNumber.value;
    req.INPUT_12 = "true";

    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;


    this.showloader = true;

    this.service.postData(req, "CashReceipt40").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          this.fillGriddata();

          this.encashModal.hide();
          Swal.fire('success', "Employee Leave Encashment Saved Successfully !!!", 'success');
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

 leavetypebool:Boolean=true;
 LeaveTypeChangeLeave()
 {
  this.FoEmpId="";
  this.LeaveTypeChange();
 }
  LeaveTypeChange() {
    if(this.EmpLeaveCtrl.LeaveType.value == "10" || this.EmpLeaveCtrl.LeaveType.value == "11")
    {
      
      this.EmpLeaveCtrl.LeaveDay.setValue("");
    }
    else
    {
       
      this.EmpLeaveCtrl.LeaveDay.setValue("Full Day");
    }
    this.EmpLeaveCtrl.ToDate.setValue("");
    this.EmpLeaveCtrl.FromDate.setValue("");
    this.EmpLeaveCtrl.NoOfdays.setValue("");
    this.EmpLeaveCtrl.leavebalance.setValue('0');
    if (this.EmpLeaveCtrl.LeaveType.value == "18") {
      this.EmpLeaveCtrl.Haliday.setValue("");
      this.getFROMTODates();
    }
    if (this.EmpLeaveCtrl.LeaveType.value == "12") {
      this.CommutedBool = false;
      
    }
    else
    {
      this.CommutedBool = true;
    }
    if (this.EmpLeaveCtrl.LeaveType.value == "10") {
      this.leavetypebool = false;
      
    }
    else if (this.EmpLeaveCtrl.LeaveType.value == "11") {
      this.leavetypebool = false;
      
    }
    else{
      this.leavetypebool = true;
    }
if(this.FoEmpId)
{
  this.GetBalance("Forfeit");
}
else{
    this.GetBalance("leave");
}

  }
  DayTypeChange() {

    const req = new InputRequest();
    req.DIRECTION_ID = "40";
    req.TYPEID = "PREVIOUS_DATES";

    this.service.postData(req, "CashReceipt40").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning');
       this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        
       this.NgbDateStruct = { year: Number(data.Details[0].previouS_THIRTY.split('-')[2]), month: Number(data.Details[0].previouS_THIRTY.split('-')[1]), day: Number(data.Details[0].previouS_THIRTY.split('-')[0]) }
        
        console.log(data);
      }

    },
      error => console.log(error));


    if (this.EmpLeaveCtrl.LeaveType.value == "" && this.FFCL.LeaveType.value == "") {
      Swal.fire('warning', "Leave Type is required", 'warning');
      return false;
    }


    this.EmpLeaveCtrl.ToDate.setValue("");
    this.EmpLeaveCtrl.FromDate.setValue("");
    this.EmpLeaveCtrl.NoOfdays.setValue("");

  }
  FromDateChange() {
    if (this.EmpLeaveCtrl.LeaveType.value == "" && this.FFCL.LeaveType.value == "") {
      Swal.fire('warning', "Leave Type is required", 'warning');
      return false;
    }

debugger
    if (this.EmpLeaveCtrl.LeaveDay.value == "" && this.FFCL.LeaveDay.value == "") {
      Swal.fire('warning', "Day Type is required", 'warning');
      return false;
    }

    this.EmpLeaveCtrl.ToDate.setValue("");
    this.EmpLeaveCtrl.NoOfdays.setValue("");

    if (this.EmpLeaveCtrl.LeaveType.value == "18") {
      this.EmpLeaveCtrl.ToDate.setValue("");
      this.EmpLeaveCtrl.FromDate.setValue("");
      this.EmpLeaveCtrl.Haliday.setValue("");

    }
  }
  ToDateChange() {

    if (this.EmpLeaveCtrl.LeaveType.value == "" && this.FFCL.LeaveType.value == "") {
      Swal.fire('warning', "Leave Type is required", 'warning');
      return false;
    }


    if (this.EmpLeaveCtrl.LeaveDay.value == "" && this.FFCL.LeaveDay.value == "") {
      Swal.fire('warning', "Day Type is required", 'warning');
      return false;
    }


    if (this.EmpLeaveCtrl.FromDate.value == null || this.EmpLeaveCtrl.FromDate.value == "" && this.FFCL.FromDate.value == null || this.FFCL.FromDate.value == "" ) {
      Swal.fire('warning', "From Date is required", 'warning');
      return false;
    }

    if (this.EmpLeaveCtrl.ToDate.value == null || this.EmpLeaveCtrl.ToDate.value == "" && this.FFCL.ToDate.value == null || this.FFCL.ToDate.value == "") {
      Swal.fire('warning', "To Date is required", 'warning');
      return false;
    }

    this.leaveDays = this.datef.NoofDays(this.EmpLeaveCtrl.FromDate.value, this.EmpLeaveCtrl.ToDate.value) + 1;

    if (this.leaveDays <= 0) {
      Swal.fire('warning', "To Date Shoud be greater than  From Date", 'warning');
      return false;
    }

    this.GetNoOfdays();

  }


  GetBalanceOLD(value) {
debugger;
    const req = new InputRequest();
this.showloader=true;
    if (value == "encashment") {
      req.INPUT_01 = this.EmpencashCtrl.encashLeaveType.value;
      req.INPUT_02 = this.logUserName;

    }
    else if(value == "leave")
    {
      req.INPUT_01 = this.EmpLeaveCtrl.LeaveType.value;
      req.INPUT_02 = this.logUserName;
    }
    else {
      if(!this.EmpLeaveCtrl.LeaveType.value)
      {
        req.INPUT_01 = this.FFCL.LeaveType.value;
      }
      if(!this.FFCL.LeaveType.value)
      {
        req.INPUT_01 = this.EmpLeaveCtrl.LeaveType.value;
      }
      this.EmpLeaveCtrl.Haliday.setValue("");
      req.INPUT_02 = this.FoEmpId

    }
    req.CALL_SOURCE = "WEB";
    

    req.DIRECTION_ID = "2";
    req.TYPEID = "423";

    this.service.postData(req, "SERVICE_EVENTS_GET").subscribe(data => {
      this.showloader=false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (value == "encashment") {
          
          if(!this.EmpencashCtrl.encashLeaveType.value)
          {
            this.FFCL.encbalance.setValue(data.Details[0].leaveS_BALANCE);
          }
          if(!this.FFCL.LeaveType.value)
          { 
            this.EmpencashCtrl.encbalance.setValue(data.Details[0].leaveS_BALANCE);
          }
        }
        else { 
          if(!this.EmpLeaveCtrl.LeaveType.value)
          {
            
            this.FFCL.leavebalance.setValue(data.Details[0].leaveS_BALANCE);
          }
          if(!this.FFCL.LeaveType.value)
          {
            this.EmpLeaveCtrl.leavebalance.setValue(data.Details[0].leaveS_BALANCE); 
          }
        }
      }

    },
      error => console.log(error));
  }




  
  GetBalance(value) {
debugger;
    const req = new InputRequest();

    if (value == "encashment") {
      req.INPUT_01 = this.EmpencashCtrl.encashLeaveType.value;
      req.INPUT_02 = this.logUserName;

    }
    else if(value == "leave")
    {
      req.INPUT_01 = this.EmpLeaveCtrl.LeaveType.value;
      this.EmpLeaveCtrl.Haliday.setValue("");
      req.INPUT_02 = this.logUserName;
    }
    else {
      
      if(this.FFCL.LeaveType.value)
      {
        req.INPUT_01 = this.FFCL.LeaveType.value;
      } 
      req.INPUT_02 = this.FoEmpId

    }
    req.CALL_SOURCE = "WEB"; 

    req.DIRECTION_ID = "2";
    req.TYPEID = "423";

    this.service.postData(req, "SERVICE_EVENTS_GET").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
     
        if (value == "encashment") {
          this.EmpencashCtrl.encbalance.setValue(data.Details[0].leaveS_BALANCE);

        }

        else if (value == "leave")  { this.EmpLeaveCtrl.leavebalance.setValue(data.Details[0].leaveS_BALANCE); }
        else{
          this.FFCL.leavebalance.setValue(data.Details[0].leaveS_BALANCE);
        }
      }

    },
      error => console.log(error));
  }
  FromDateList:any[];NoOfDays:any;
  EncashFromDateChange()
  {
    debugger;
    
    this.FromDateList = [];
    const req = new InputRequest();
    req.DIRECTION_ID = "47";
    req.TYPEID = "ENCASHMENT_TO_DATE";
    
    //req.DIRECTION_ID = "40";
    //req.TYPEID = "ENCASHMENT_DAYS_GET";
    req.INPUT_01=this.datef.format(this.EmpencashCtrl.FromDate.value);
    req.INPUT_02=this.EmpencashCtrl.encNoOfdays.value;
    this.service.postData(req, "LWC47").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.FromDateList = data.Details; 

        this.EmpencashCtrl.ToDate.setValue(this.datef.parse((data.Details[0].tO_DATE ? data.Details[0].tO_DATE : "").replace("T00:00:00", "")))

        this.NoOfDays =data.Details[0].nO_OF_DAYS;
 
      }

    },
      error => console.log(error));
    
  }


  DDFromDateChange() {
    

    if (this.EmpLeaveCtrl.LeaveType.value == "18") {
      this.EmpLeaveCtrl.ToDate.setValue(this.datef.parse((this.EmpLeaveCtrl.Haliday.value.split('^')[1] ? this.EmpLeaveCtrl.Haliday.value.split('^')[1] : "").replace("T00:00:00", "")));
      this.EmpLeaveCtrl.FromDate.setValue(this.datef.parse((this.EmpLeaveCtrl.Haliday.value.split('^')[1] ? this.EmpLeaveCtrl.Haliday.value.split('^')[1] : "").replace("T00:00:00", "")));
     // this.GetNoOfdays();
      this.ToDateChange();
    }

  }
  OptionalDays: any[];
  holidaytag: boolean = false;
  getFROMTODates() {
    this.OptionalDays = [];
    const req = new InputRequest();
    req.DIRECTION_ID = "2";
    req.TYPEID = "OPTIONAL_HOLIDAY";

    this.service.postData(req, "SERVICE_EVENTS_GET").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.OptionalDays = data.Details;

        // this.EmpencashCtrl.encbalance.setValue(data.Details[0].holidaY_FROM_DATE);
        // this.EmpencashCtrl.encbalance.setValue(data.Details[0].holidaY_TO_DATE);

      }

    },
      error => console.log(error));
  }

  GetNoOfdays() {
    debugger
    const req = new InputRequest();
    if(!this.EmpLeaveCtrl.FromDate.value && !this.EmpLeaveCtrl.ToDate.value && !this.EmpLeaveCtrl.FromDate.value)
    {
      req.INPUT_01 = this.datef.format(this.FFCL.FromDate.value);
      req.INPUT_02 = this.datef.format(this.FFCL.ToDate.value);
      //req.INPUT_04 = this.EmpLeaveCtrl.LeaveType.value;
      req.INPUT_03 = this.FFCL.LeaveDay.value;
    }
    if(!this.FFCL.FromDate.value && !this.FFCL.ToDate.value && !this.FFCL.FromDate.value)
    {
      
      req.INPUT_01 = this.datef.format(this.EmpLeaveCtrl.FromDate.value);
      req.INPUT_02 = this.datef.format(this.EmpLeaveCtrl.ToDate.value);
      //req.INPUT_04 = this.EmpLeaveCtrl.LeaveType.value;
      req.INPUT_03 = this.EmpLeaveCtrl.LeaveDay.value;
    
    } 
    req.INPUT_04 = sessionStorage.getItem("logUserworkLocationName");

    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;

    this.showloader = true;

    this.service.postData(req, "GetNoOfDays").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.nO_OF_DAYS != null && result.nO_OF_DAYS != "" && result.nO_OF_DAYS > 0) {
          // if(this.EmpLeaveCtrl.LeaveType.value == "12")
          // {
          //   //this.CommutedBool = false;
          //   this.EmpLeaveCtrl.NoOfdays.setValue((result.nO_OF_DAYS*2).toString());
          //   //this.EmpLeaveCtrl.NoOfdays.setValue((result.nO_OF_DAYS).toString());
            
          // }
          // else
          // {
          //   this.EmpLeaveCtrl.NoOfdays.setValue(result.nO_OF_DAYS.toString());
          // }
          this.EmpLeaveCtrl.NoOfdays.setValue((result.nO_OF_DAYS).toString());
          this.FFCL.NoOfdays.setValue(result.nO_OF_DAYS.toString());
        
        }
        else {

          this.EmpLeaveCtrl.NoOfdays.setValue("");
          
          this.FFCL.NoOfdays.setValue("");

          Swal.fire('warning', "Error in Get NoDays...!", 'warning');
        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }

  leaveDays = 0;
  CommutedBool:boolean = true;
  onKeyUptoDate() {

    if (this.EmpLeaveCtrl.LeaveType.value == "") {
      Swal.fire('warning', "Leave Type is required", 'warning');
      return false;
    }


    if (this.EmpLeaveCtrl.LeaveDay.value == "") {
      Swal.fire('warning', "Day Type is required", 'warning');
      return false;
    }


    if (this.EmpLeaveCtrl.FromDate.value == null || this.EmpLeaveCtrl.FromDate.value == "") {//Swal.fire('warning', "From Date is required", 'warning');
      return false;
    }

    if (this.EmpLeaveCtrl.ToDate.value == null || this.EmpLeaveCtrl.ToDate.value == "") {//Swal.fire('warning', "To Date is required", 'warning');
      return false;
    }

    this.leaveDays = this.datef.NoofDays(this.EmpLeaveCtrl.FromDate.value, this.EmpLeaveCtrl.ToDate.value) + 1;

    if (this.leaveDays <= 0) {
      Swal.fire('warning', "To Date Shoud be greater than  From Date", 'warning');
      return false;
    }
    let dayscalu = this.EmpLeaveCtrl.LeaveDay.value == "Full Day" ? 1 : 2

    this.EmpLeaveCtrl.NoOfdays.setValue(((this.leaveDays) / dayscalu).toString());


  }
  Getyearleaves() {
    this.Approveddetails();
    this.pendingdetails();
    this.LeaveDetails();
    this.Pending = [];
    this.Approve = [];
    this.appcount = 0;
    this.pendcnt = 0;
  }

  Approve: any[]; Pending: any;
  appcount = 0; pendcnt = 0;
  Getleaves(val) {
    if (val == "Approve") {
      this.Approveddetails();
    }
    else {
      this.pendingdetails();
    }
  }
  Approveddetails() {
    const req = new InputRequest();
    req.DIRECTION_ID = "2";
    req.TYPEID = "718";
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = this.year;
    req.INPUT_03 = "APPROVED";
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SERVICE_EVENTS_GET").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Approve = data.Details;
        this.appcount = this.Approve.length;
      }
    },
      error => console.log(error));

  }
  pendingdetails() {
    const req = new InputRequest();
    req.CALL_SOURCE = "WEB";
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = this.year;
    req.INPUT_03 = "PENDING";
    req.DIRECTION_ID = "2";
    req.TYPEID = "718";
    this.service.postData(req, "SERVICE_EVENTS_GET").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Pending = data.Details;
        this.pendcnt = this.Pending.length;
      }
    },
      error => console.log(error));

  }













  Offersli: any;
  loadofficers(offval) {
    const req = new InputRequest();



    this.Offersli = [];
    this.subf.srOffName.setValue('');
    this.showloader = true;
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.subf.srDesigName.value;
    req.INPUT_02 = this.subf.srSectionName.value;
    req.INPUT_03 = this.subf.srWorkLocType.value;
    req.USER_NAME = this.logUserName;

    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Offersli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Offersli = null;
      }
    },
      error => console.log(error));
  }




  sections: [];
  LoadSections(diff) {
    const req = new InputRequest();


    this.sections = [];
    this.Offersli = [];
    this.Designationlist = [];
    this.subf.srSectionName.setValue('');
    this.subf.srDesigName.setValue('');
    this.subf.srOffName.setValue('');
    req.INPUT_01 = this.subf.srWorkLocType.value;


    this.service.postData(req, "Getregionsections").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }
  Designationlist: [];
  sectionchange(secval) {

    this.Designationlist = [];
    this.Offersli = [];
    this.subf.srDesigName.setValue('');
    this.subf.srOffName.setValue('');
    this.getdesignations(secval);


  }

  getdesignations(desigval) {
    const req = new InputRequest();
    req.TYPEID = "DD_OFFICER_NAME";
    req.USER_NAME = this.logUserName;
    this.showloader = true;

    req.INPUT_01 = this.subf.srWorkLocType.value;
    req.INPUT_02 = this.subf.srSectionName.value;


    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.Designationlist = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Designationlist = [];
      }
    },
      error => console.log(error));

  }


  worklocations: any;
  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.worklocations = data.Details;

      }

    },
      error => console.log(error));
  }
  LocationChange(gtval) {

    this.LoadSections(gtval);
  }
  desgchange(nameval) {



    this.loadofficers(nameval);
  }







  SubmitEmpLeaveForfeit() {
    this.forfeitsubmitted = true;

    let itemname: string;

    var leavetypename = this.leavetypes.find(item => item.leaveS_TYPE === this.EmpLeaveCtrl.LeaveType.value);

    
    // if ((this.datef.format(this.FFCL.FromDate.value) != this.datef.format(this.FFCL.ToDate.value)) && (leavetypename.iteM_NAME).toUpperCase() == "OPTIONAL") {
    //   Swal.fire('warning', "Optional Holiday From Date and To Date Should be Same", 'warning');
    //   return false;
    // }

    // if (this.leaveDays <= 0) {
    //   Swal.fire('warning', "To Date Shoud be greater than  From Date", 'warning');
    //   return false;
    // }

    // if (this.FFCL.leavebalance.value <= 0) {
    //   Swal.fire('warning', "Your Leave Balance is exceeded", 'warning');
    //   return false;
    // }

    // if (this.FFCL.leavebalance.value < parseFloat(this.FFCL.NoOfdays.value)) {
    //   Swal.fire('warning', "Your Leave Balance is exceeded", 'warning');
    //   return false;
    // }
    if (this.FFCL.NoOfdays.value <= 0) {
      Swal.fire('warning', "Please enter No.of Days", 'warning');
      return false;
    }
    const req = new InputRequest();
    req.INPUT_01 = this.FoEmpId;
    req.INPUT_02 = this.FoEmpName;
    req.INPUT_03 = this.FFCL.LeaveType.value;
    req.INPUT_04 = this.FFCL.LeaveDay.value;
    //req.INPUT_05 = this.datef.format(this.FFCL.FromDate.value);
    //req.INPUT_06 = this.datef.format(this.FFCL.ToDate.value);
    req.INPUT_07 = this.FFCL.NoOfdays.value;
    req.INPUT_08 = this.FFCL.RptManagerID.value;
    req.INPUT_09 = this.FFCL.Reason.value;
    req.INPUT_10 = "Pending";
    req.INPUT_11 = this.FFCL.EmgNumber.value;
    req.INPUT_12 = "false";
    req.INPUT_13 = sessionStorage.getItem("logUserworkLocationName");
    req.INPUT_14 = "FORFEIT";
    req.TYPEID = "107";
    req.DIRECTION_ID = "47";
    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;
    this.showloader = true;

    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          
          this.FFCLModal.hide();
          this.FFCLForm.reset();
          Swal.fire('success', "Employee Leave Application Saved Successfully !!!", 'success');
          this.lateattendanceModal.hide();
          this.fillGriddata();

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
  ApproverName:any;
  ApproverId:any;
  GMList:any[];
  LoadGM() { 
    debugger 
    this.GMList = [];
    const req = new InputRequest(); 
    req.DIRECTION_ID="47";
    req.TYPEID="FORFEIT_REPORTING_OFFICER"
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   
      if (data.StatusCode == "100") {
        //this.GMList = data.Details;
        this.ApproverName = data.Details[0].emP_NAME;
        this.ApproverId = data.Details[0].emP_CODE;
        this.FFCL.RptManager.setValue(data.Details[0].emP_NAME);
        this.FFCL.RptManagerID.setValue(data.Details[0].emP_CODE);
        if(this.logUserName == this.ApproverId) 
        {
          this.ForfeitBool = true;
        }
        //alert(this.ApproverId);
      }
    },
      error => console.log(error));  
    const approver = this.ApproverId;
  }
  DayDiffernce()
  {
    debugger
    if(Number(this.FFCL.NoOfdays.value) > Number(this.FFCL.leavebalance.value))
    {
      Swal.fire('Please enter no of days less than or equal to leave balance');
      this.FFCL.NoOfdays.setValue("");
      return;
    }
    this.FFCL.RB.setValue(Number(this.FFCL.leavebalance.value) - Number(this.FFCL.NoOfdays.value));
  }
}

