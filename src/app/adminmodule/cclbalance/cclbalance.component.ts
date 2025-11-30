import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl, ValidatorFn } from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { CommonServices } from 'src/app/Services/common.services';
import { gridbuttonrenderer } from 'src/app/custome-directives/gridbutton-renderer.component';
import { AgGridAngular } from 'ag-grid-angular';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { Router } from '@angular/router';



@Component({
  selector: 'app-cclbalance',
  templateUrl: './cclbalance.component.html',
  styleUrls: ['./cclbalance.component.css']
})
export class CclbalanceComponent implements OnInit {
  @ViewChild('editModal') public editModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 70, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Employee Code', width: 150, field: 'emP_CODE', cellRenderer: 'actionrender' },
    { headerName: 'Attended Date', width: 150, field: 'ccL_DATE' },
    { headerName: 'Applied On', width: 150, field: 'inserteD_ON' },
    { headerName: 'Expiry Date', width: 150, field: 'ccL_EXPIRE_DATE' },
    { headerName: 'No Of Days', width: 100, field: 'nO_OF_DAYS' },
    { headerName: 'Approval Status', width: 100, field: 'reportinG_OFFICER_STATUS' },
    { headerName: 'CCL Status', width: 100, field: 'ccL_STATUS' },
    { headerName: 'Remarks', width: 100, field: 'remarks' },
    //{ headerName: 'trX_ID', width: 100, field: 'trX_ID' },
  ];



  frameworkComponents: any;
  public components;
  showloader: boolean = true;


  consubmitted: boolean = true;
  

  NgbDateStruct: any;


  GridFill: any[];
  GridFillRowData: any[];

  gridApi: any = [];
  defaultColDef: any = [];
  gridColumnApi: any = [];

  currentyear: number;


  employeeAttendanceForm: FormGroup;
  
  showreasonerror: boolean = false;
  ondutyForm: FormGroup;

  get EmpAttendanceCtrl() { return this.employeeAttendanceForm.controls; }
  
  constructor(private formBuilder: FormBuilder, private service: CommonServices, private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig, private router: Router,) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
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
      buttonRenderer: gridbuttonrenderer,

    }


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        if (params.data.reportinG_OFFICER_STATUS == "Pending" && params.data.emP_CODE !=  sessionStorage.getItem("logUserCode")) {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center ApproveClick"><i class="fa fa-eye"></i> Approve</span>' +
            '<span class="dropdown-item text-center RejectClick"><i class="fa fa-eye"></i> Reject</span>'
          '</div>';
        }
        else
        {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
          '</div>';
        }
        return eSpan3;
4 
      },
    };



  }


  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-history") {
        this.ApproveClick(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center RejectClick" || params.event.target.classList.value == "fa fa-history") {
        this.RejectClick(params);
      }
    }
  }

  PreviousMonthTo: any;
  PreviousMonthFrom: any;
  PreviousMonthFromN: any;
  PreviousMonthToN: any;


  ngOnInit(): void {
    this.showloader = false;
    this.employeeAttendanceForm = this.formBuilder.group({
      Date: ['', Validators.required],
      Remarks: [''],
      RptManager: ['', Validators.required],
      RptManagerID: ['']

    });





    this.fillGriddata("own");
    this.GetEmployeeDetails();
//  this.GetEmployeeDetails();


  }
  


  GetEmployeeDetails() {


   

    const req = new InputRequest();  
    req.INPUT_01 = this.logUserName;
    this.service.postData(req, "GetEmployeeDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        const empdata = data.Details[0];
        if (empdata) {
          this.EmpAttendanceCtrl.RptManager.setValue(data.Details[0].reportinG_OFFICER_NAME);
          this.EmpAttendanceCtrl.RptManagerID.setValue(data.Details[0].reportinG_OFFICER);

          
        }
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }







  RejectClick(row: any) {
    const rowdata = row.data;
    
     // const temp = rowdata.forgeT_REASON;
     const temp = "CCL";
     Swal.fire({
        title: 'Are you sure?',
        text: "You want to Reject the " + temp + " " + rowdata.applicatioN_ID + " !",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: 'No',
        confirmButtonText: 'Yes'
      }).then((result) => {
        if (result.isConfirmed) {
          const req = new InputRequest();
          req.DIRECTION_ID = "53";
          req.TYPEID = "102";
          req.INPUT_01 = "Rejected";
          req.INPUT_02 = rowdata.emP_CODE;
          req.INPUT_03 = rowdata.trX_ID;
          req.INPUT_04 = "Rejected";
          req.CALL_SOURCE = "WEB";
          req.USER_NAME = this.logUserName;
          this.showloader = true;
          this.service.postData(req, "Reports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") 
            { 
              Swal.fire('warning', 'UnAuthorized User', 'warning'); 
              this.router.navigate(['/Login']); 
              return; 
            } 
            if (data.StatusCode == "100") 
            {
              let result = data.Details[0];
              if (result.rtN_ID === 1) {
                this.fillGriddata("own");
                Swal.fire('success', " " + temp + " has been Rejected Successfully !!!", 'success');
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
    debugger
    const rowdata = row.data;
    
     // const temp = rowdata.forgeT_REASON;
     const temp = "CCL";
     Swal.fire({
        title: 'Are you sure?',
        text: "You want to Approve the " + temp + " " + rowdata.applicatioN_ID + " !",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        cancelButtonText: 'No',
        confirmButtonText: 'Yes'
      }).then((result) => {
        if (result.isConfirmed) {
          const req = new InputRequest();
          req.DIRECTION_ID = "53";
          req.TYPEID = "102";
          req.INPUT_01 = "Approved";
          req.INPUT_02 = rowdata.emP_CODE;
          req.INPUT_03 = rowdata.trX_ID;
          req.INPUT_04 = "Active";
          req.CALL_SOURCE = "WEB";
          req.USER_NAME = this.logUserName;
          this.showloader = true;
          this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") 
            { 
              Swal.fire('warning', 'UnAuthorized User', 'warning'); 
              this.router.navigate(['/Login']); 
              return; 
            } 
            if (data.StatusCode == "100") 
            {
              let result = data.Details[0];
              if (result.rtN_ID === 1) {
                this.fillGriddata("own");
                Swal.fire('success', " " + temp + " has been Approved Successfully !!!", 'success');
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



  fillGriddata(x) {
    this.showloader = true;
    debugger
    const req = new InputRequest();  
    req.DIRECTION_ID = "53";
    req.TYPEID = "CCL_BALANCE";
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = x;
    this.showloader = true;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.GridFill = data.Details;
        this.GridFillRowData = data.Details;
        this.gridApi.setRowData(this.GridFillRowData);


      }
      else
      {
        Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;
      this.GridFillRowData = [];
      this.gridApi.setRowData(this.GridFillRowData);

      }

    },
      error => console.log(error));


  }
























AddCCLLeave() {

  this.editModal.show();
}
x:any;
radname:string="1";
  reqapp(val) {
    if (val == '1') {
      this.radname = "1";
      this.x = "Own";
      this.fillGriddata(this.x);
    }
    if (val == '2') {
      this.radname = "2";
      this.x = "Completed";
      this.fillGriddata(this.x);
      //   this.Loaddonedata();
      // //  this.router.navigate(['/ImprestApproval']);
    }
    if (val == '0') {


      this.x = "Pending";
      this.radname = "0";
      this.fillGriddata(this.x);
      //   this.LoadimprestList();
    }
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.GridFillRowData);
  }
  CloseEditModal() { this.editModal.hide(); }



  SubmitEmpLeave() {
    if(this.EmpAttendanceCtrl.Date.value == null || this.EmpAttendanceCtrl.Date.value == "")
    {
      Swal.fire("Please select date");
      return false;
    }
    if(this.EmpAttendanceCtrl.Remarks.value == null || this.EmpAttendanceCtrl.Remarks.value == "")
    {
      Swal.fire("Please enter remarks");
      return false;
    }
    this.showreasonerror = false;

    this.consubmitted = true;

    const req = new InputRequest();
    debugger
    req.DIRECTION_ID = "53";
    req.TYPEID = "101";  
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = this.EmpAttendanceCtrl.Date.value;
    req.INPUT_03 = "1";
    req.INPUT_04 = this.EmpAttendanceCtrl.Remarks.value;


    this.showloader = true;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          this.fillGriddata("own");

          this.editModal.hide();
          Swal.fire('success', "Employee CCL request Saved Successfully !!!", 'success');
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

  getCurrentDate(): string {
    const currentDate = new Date();
    return currentDate.toISOString().split('T')[0]; // Format to YYYY-MM-DD
  }


}


  