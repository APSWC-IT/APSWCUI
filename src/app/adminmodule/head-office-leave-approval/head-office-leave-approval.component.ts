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


@Component({
  selector: 'app-head-office-leave-approval',
  templateUrl: './head-office-leave-approval.component.html',
  styleUrls: ['./head-office-leave-approval.component.css']
})
export class HeadOfficeLeaveApprovalComponent implements OnInit {

 
  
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
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  Username: string = sessionStorage.getItem("logUserName");
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 70, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    { headerName: 'Application ID', width: 150, field: 'applicatioN_ID', cellRenderer: 'actionrender' },
    { headerName: 'Name', width: 150, field: 'emP_NAME' },
    { headerName: 'From Date', width: 120, field: 'froM_DATE' },
    { headerName: 'To Date', width: 120, field: 'tO_DATE' },
    { headerName: 'Leave Type', width: 150, field: 'leavE_TYPE' },
    { headerName: 'No.Of Days', width: 150, field: 'nO_OF_LEAVES' },
    { headerName: 'Status', width: 250, field: 'status' },
    { headerName: 'P&A GM Status', width: 120, field: 'pA_GM_STATUS' },
    // { headerName: 'Action',unSortIcon: false, width: 100, hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRenderer', }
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
  Encashment_VIEW: string;
  Approved_by: string;
  Designation: string;
  ApprovedDate_VIEW: string;
  currentdate = new Date();

  frameworkComponents: any;
  public components;
  showloader: boolean = true;
  radname: string = "0"

  employeeLeaveForm: FormGroup;
  employeeencashForm: FormGroup;

  consubmitted: boolean = true;
  encconsubmitted: boolean = true;

  encleavetypes: any = [];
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
  defaultColDef: any = [];
  gridColumnApi: any = [];

  currentyear: number;
  EmpLeaveDetails: any = [];
 
  year:any;

  get EmpLeaveCtrl() { return this.employeeLeaveForm.controls; }
  get EmpencashCtrl() { return this.employeeencashForm.controls; }

  constructor(private formBuilder: FormBuilder, private service: CommonServices, private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig, private router: Router,) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }

 let time=new Date();
 this.year=time.getFullYear();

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
      buttonRenderer: HistorybuttonRendererComponent,

    }
this.pendingdetails();
this.Approveddetails();

    let viewhtml = "";
    let Addhtml = "";
    let Approvehtml = "";
    if (this.IsPerAdd == "1" || this.logUserAdmin=="1"){
      Addhtml =
        '<span class="dropdown-item text-center CancelClick"><i class="fa fa-close"></i> Cancel</span>' ;
        Approvehtml =
        '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Approve</img></span>'+
        '<span class="dropdown-item text-center RejectClick"><i class="fa fa-times"></i> Reject</span>';
    }
    if (this.IsPerView == "1" || this.logUserAdmin=="1"){
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
        '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>';
    }
    


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        if (params.data.geT_STATUS == "1") {

          if (params.data.pA_GM_STATUS == "Pending") {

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
       else  if (params.data.geT_STATUS == "0") {

          if (params.data.pA_GM_STATUS == "Pending") {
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
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml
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
  yearlist:any[];
  LoadYears() {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;
req.USER_NAME=this.logUserName;
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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
        req.INPUT_04 = this.logUserName;
        req.CALL_SOURCE = "WEB";
        req.USER_NAME = this.logUserName;
        req.DIRECTION_ID="37";
        req.TYPEID="103";

        this.service.postData(req, "SFSP37").subscribe(data => {
          this.showloader = false;

          if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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


  ApproveClick(row: any) {
    const rowdata = row.data;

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
        req.INPUT_04 = this.logUserName;
        req.USER_NAME = this.logUserName;
        req.DIRECTION_ID="37";
        req.TYPEID="103";

        this.showloader = true;

        this.service.postData(req, "SFSP37").subscribe(data => {
          this.showloader = false;

          if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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


  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      // if (params.event.target.classList.value == "dropdown-item text-center CancelClick" || params.event.target.classList.value == "fa fa-close") {
      //   this.EditEmpLeaveMaster(params);
      // }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewEmpLeave(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center HistoryClick" || params.event.target.classList.value == "fa fa-history") {
        this.HistoryLeave(params);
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

    this.showloader = false;

    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }


    this.currentyear = now.getFullYear();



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
      encRptManagerID: ['']

    });


    this.fillGriddata();

    this.LoadLeaveTypes();

    this.LoadLeaveTypes_enc();

    this.LeaveDetails();


  }
 
  
  

  LoadLeaveTypes() {

    const req = new InputRequest();  
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = "0";

    this.showloader = true;
    //410
    this.service.postData(req, "EmpLeaveTypes_Get").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (data.Details[0] != null && data.Details.length > 0) {
          this.leavetypes = data.Details;
          if (data.Details[0].reportinG_OFFICER != null && data.Details[0].reportinG_OFFICER != "") {
            this.EMP_NAME = data.Details[0].emP_NAME;
            this.EmpLeaveCtrl.RptManager.setValue(data.Details[0].reportinG_OFFICER_NAME);
            this.EmpLeaveCtrl.EmgNumber.setValue(data.Details[0].emergencY_CONTACT_NO);
            this.EmpLeaveCtrl.RptManagerID.setValue(data.Details[0].reportinG_OFFICER);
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
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (data.Details[0] != null && data.Details.length > 0) {
          this.encleavetypes = data.Details;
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
 
  ViewEmpLeave(row: any) {
    this.showloader = true;
    const datarow = row.data;
    const req = new InputRequest();  
    req.INPUT_01 = datarow.emP_CODE;
    req.INPUT_02 = "0";
    req.INPUT_03 = datarow.applicatioN_ID;
    req.INPUT_04 = this.radname == "1" ? "": this.logUserName;
    
    req.INPUT_05 = "4";
   
    this.showloader = true;
    //408     
    this.service.postData(req, "GetEmpLeaves").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Application_ID = data.Details[0].applicatioN_ID;
        this.LeaveType_View = data.Details[0].leavE_TYPE;

        this.FromDate_VIEW = data.Details[0].froM_DATE;
        this.ToDate_VIEW = data.Details[0].tO_DATE;
        this.NoOfDays_VIEW = data.Details[0].nO_OF_LEAVES;
        this.ReportingMgr_VIEW = data.Details[0].reportinG_OFFICER;
        this.ContactNo_VIEW = data.Details[0].emergencY_CONTACT_NO;


        //this.LeaveDuration_VIEW = "FromDate : " + data.Details[0].froM_DATE + "<br>" + "To Date" + data.Details[0].tO_DATE;
        this.EmpName_VIEW = data.Details[0].emP_NAME;
        this.Approved_by = data.Details[0].approveD_BY;
        this.Designation = data.Details[0].designation;
        this.status_VIEW = data.Details[0].status;
        this.Reason_VIEW = data.Details[0].reason;
        this.ApprovedDate_VIEW = data.Details[0].approveD_DATE;
        this.Encashment_VIEW = data.Details[0].encashment;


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
    //this.GridFillRowData=[];
    const req = new InputRequest();  
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = "0";
    req.INPUT_03 = "0";
    req.INPUT_04 = this.logUserName;
    //1 0 2
    req.INPUT_05 = this.radname;
    req.DIRECTION_ID="37";
    req.TYPEID="EMP_LEAVES_GET";
    this.showloader = true;
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.GridFill = data.Details;
        this.GridFillRowData = data.Details;
        this.gridApi.setRowData(this.GridFillRowData);


      }
      else{
        Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;
      this.GridFillRowData=[];
      this.gridApi.setRowData(this.GridFillRowData);
      }

    },
      error => console.log(error));


  }


carryforward=0;credit=0;leavebal=0;leavelength:any;
  LeaveDetails() {
    const req = new InputRequest();  
    this.EmpLeaveDetails=[];
    this.carryforward=0;
    this.credit=0;
    this.leavebal=0;
    req.INPUT_01 = this.logUserName;
    req.INPUT_02=this.year;
    this.showloader = true;
    this.service.postData(req, "GetEmpLeaveDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.EmpLeaveDetails = data.Details;
        this.leavelength=this.EmpLeaveDetails.length;
        for(var i=0;i<this.EmpLeaveDetails.length;i++){
        this.carryforward+=this.EmpLeaveDetails[i].carrY_FORWARD;
        this.credit+=this.EmpLeaveDetails[i].leaveS_CREDITED;
        this.leavebal+=this.EmpLeaveDetails[i].leaveS_BALANCE;
        }
        //this.LeaveDetailsempModal.show();
        this.showloader = false;
      }
      else {

        //Swal.fire("info", data.StatusMessage, "info");
        this.carryforward=0;
        this.credit=0;
        this.leavelength=0;
        this.leavebal=0;
      this.appcount=0;
      this.pendcnt=0;
      this.Pending=[];
      this.Approve=[];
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

 
 


  LeaveTypeChange() {
    this.EmpLeaveCtrl.LeaveDay.setValue("");
    this.EmpLeaveCtrl.ToDate.setValue("");
    this.EmpLeaveCtrl.FromDate.setValue("");
    this.EmpLeaveCtrl.NoOfdays.setValue("");
    this.EmpLeaveCtrl.leavebalance.setValue('0');
    if( this.EmpLeaveCtrl.LeaveType.value == "18")
    {
      this.EmpLeaveCtrl.Haliday.setValue("");
      this.getFROMTODates();
    }
   
    this.GetBalance("leave");

  }
  DayTypeChange() {
    if (this.EmpLeaveCtrl.LeaveType.value == "") {
      Swal.fire('warning', "Leave Type is required", 'warning');
      return false;
    }


    this.EmpLeaveCtrl.ToDate.setValue("");
    this.EmpLeaveCtrl.FromDate.setValue("");
    this.EmpLeaveCtrl.NoOfdays.setValue("");

  }
  FromDateChange() {
    if (this.EmpLeaveCtrl.LeaveType.value == "") {
      Swal.fire('warning', "Leave Type is required", 'warning');
      return false;
    }


    if (this.EmpLeaveCtrl.LeaveDay.value == "") {
      Swal.fire('warning', "Day Type is required", 'warning');
      return false;
    }

    this.EmpLeaveCtrl.ToDate.setValue("");
    this.EmpLeaveCtrl.NoOfdays.setValue("");

    if( this.EmpLeaveCtrl.LeaveType.value == "18")
    {
      this.EmpLeaveCtrl.ToDate.setValue("");
      this.EmpLeaveCtrl.FromDate.setValue("");
      this.EmpLeaveCtrl.Haliday.setValue("");
       
    }
  }
  ToDateChange() {

    if (this.EmpLeaveCtrl.LeaveType.value == "") {
      Swal.fire('warning', "Leave Type is required", 'warning');
      return false;
    }


    if (this.EmpLeaveCtrl.LeaveDay.value == "") {
      Swal.fire('warning', "Day Type is required", 'warning');
      return false;
    }


    if (this.EmpLeaveCtrl.FromDate.value == null || this.EmpLeaveCtrl.FromDate.value == "") {
      Swal.fire('warning', "From Date is required", 'warning');
      return false;
    }

    if (this.EmpLeaveCtrl.ToDate.value == null || this.EmpLeaveCtrl.ToDate.value == "") {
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


  GetBalance(value) {

    const req = new InputRequest(); 
    
    if (value == "encashment") {
      req.INPUT_01 = this.EmpencashCtrl.encashLeaveType.value;

     
    }
    else {
      req.INPUT_01 = this.EmpLeaveCtrl.LeaveType.value;
      this.EmpLeaveCtrl.Haliday.setValue("");
     

    }
    req.CALL_SOURCE = "WEB";
    req.INPUT_02 = this.logUserName;

    req.DIRECTION_ID = "2";
    req.TYPEID = "423";

    this.service.postData(req, "SERVICE_EVENTS_GET").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (value == "encashment") {
          this.EmpencashCtrl.encbalance.setValue(data.Details[0].leaveS_BALANCE);

        }
        else { this.EmpLeaveCtrl.leavebalance.setValue(data.Details[0].leaveS_BALANCE); }
      }

    },
      error => console.log(error));
  }
  DDFromDateChange()
  {
    if( this.EmpLeaveCtrl.LeaveType.value == "18")
    {
      this.EmpLeaveCtrl.ToDate.setValue(this.datef.parse((this.EmpLeaveCtrl.Haliday.value.split('^')[1] ? this.EmpLeaveCtrl.Haliday.value.split('^')[1] : "").replace("T00:00:00", "")));
      this.EmpLeaveCtrl.FromDate.setValue(this.datef.parse((this.EmpLeaveCtrl.Haliday.value.split('^')[1] ? this.EmpLeaveCtrl.Haliday.value.split('^')[1] : "").replace("T00:00:00", "")));
      this.GetNoOfdays();
      this.ToDateChange();
    }
   
  }
OptionalDays:any[];
holidaytag:boolean=false;
  getFROMTODates()
  {
    this.OptionalDays=[];
    const req = new InputRequest(); 
    req.DIRECTION_ID = "2";
    req.TYPEID = "OPTIONAL_HOLIDAY";

    this.service.postData(req, "SERVICE_EVENTS_GET").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        
this.OptionalDays=data.Details;

          // this.EmpencashCtrl.encbalance.setValue(data.Details[0].holidaY_FROM_DATE);
          // this.EmpencashCtrl.encbalance.setValue(data.Details[0].holidaY_TO_DATE);
 
      }

    },
      error => console.log(error));
  }

  GetNoOfdays() {

    const req = new InputRequest();  
    req.INPUT_01 = this.datef.format(this.EmpLeaveCtrl.FromDate.value);
    req.INPUT_02 = this.datef.format(this.EmpLeaveCtrl.ToDate.value);
    //req.INPUT_04 = this.EmpLeaveCtrl.LeaveType.value;
    req.INPUT_03 = this.EmpLeaveCtrl.LeaveDay.value;
    req.INPUT_04=sessionStorage.getItem("logUserworkLocationName");

    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;

    this.showloader = true;

    this.service.postData(req, "GetNoOfDays").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.nO_OF_DAYS != null && result.nO_OF_DAYS != "" && result.nO_OF_DAYS > 0) {
          this.EmpLeaveCtrl.NoOfdays.setValue(result.nO_OF_DAYS.toString());
        }
        else {

          this.EmpLeaveCtrl.NoOfdays.setValue("");

          Swal.fire('warning', "Error in Get NoDays...!", 'warning');
        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }

  leaveDays = 0;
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
  Getyearleaves()
  {
    this.Approveddetails();
    this.pendingdetails();
this.LeaveDetails();
this.Pending=[];
this.Approve=[];
this.appcount=0;
this.pendcnt=0;
}

Approve:any[];Pending:any;
appcount=0;pendcnt=0;
Getleaves(val)
  {
if(val=="Approve"){
this.Approveddetails(); 
}
else{
  this.pendingdetails();
  }
  }
Approveddetails(){
  const req = new InputRequest();  
  req.DIRECTION_ID = "2";
  req.TYPEID = "718";
  req.INPUT_01 = this.logUserName;
  req.INPUT_02=this.year;
  req.INPUT_03="APPROVED";
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "SERVICE_EVENTS_GET").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
     this.Approve=data.Details;
     this.appcount=this.Approve.length;
    }
},
    error => console.log(error));

}
  pendingdetails(){
    const req = new InputRequest();  
    req.CALL_SOURCE = "WEB";
    req.INPUT_01 = this.logUserName;
   req.INPUT_02=this.year;
   req.INPUT_03="PENDING";
    req.DIRECTION_ID = "2";
    req.TYPEID = "718";
    this.service.postData(req, "SERVICE_EVENTS_GET").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
       this.Pending=data.Details;
        this.pendcnt=this.Pending.length;
      }
    },
      error => console.log(error));
  
  }
  
//   Getleaves(leaves){
// alert(leaves);
//   }
}
