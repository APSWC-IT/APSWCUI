import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControlName } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-performance-appraisal-report',
  templateUrl: './performance-appraisal-report.component.html',
  styleUrls: ['./performance-appraisal-report.component.css']
})
export class PerformanceAppraisalReportComponent implements OnInit {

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
  emptypes: any = [];
  desinations: any = [];
  consubmitted: boolean =false;
  WHTypelist: any[];
  whlist: any[];
  farmerlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('PerformanceAppraisal') PerformanceAppraisal: ModalDirective;
  @ViewChild('viewModal') viewModal: ModalDirective;

  
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name Of The Employee', width: 200, field: 'accepteD_DATE' },
    { headerName: 'Employee Code', width: 200, field: 'namE_OF_THE_SUPPLIER' },
    { headerName: 'Desigination', width: 100, field: 'acK_NUMBER' },
    { headerName: 'Date', width: 200, field: 'nO_OF_BAGS' },
    { headerName: 'Status', width: 100, field: 'quantity' }, 
   
  ];


  
  GridFillRowData: any[];
  PerformanceAppraisalForm: FormGroup;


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

    this.PerformanceAppraisalForm = this.formBuilder.group({
      empname: ['', Validators.required],
      EmpType: ['', Validators.required],
      EmpDesign: ['', Validators.required],
      scalepay: ['', Validators.required],
      persentwork: ['', Validators.required],
      periodreport: ['', Validators.required],
      jobdis: ['', Validators.required],
      pastservice: ['', Validators.required],
      volumework: ['', Validators.required],
      jobknow: ['', Validators.required],
      depend: ['', Validators.required],
      attendancep: ['', Validators.required],
      teamwork: ['', Validators.required],
      communicate: ['', Validators.required],
      trainingpu: ['', Validators.required],
      knowledgearea: ['', Validators.required],
      leaveyear: ['', Validators.required],
      capacity: ['', Validators.required],
      health: ['', Validators.required],
      knowledgecomputer: ['', Validators.required],
      abnormalstorageloss: ['', Validators.required],
      anyadverseremarks: ['', Validators.required],
      maintenancerecord: ['', Validators.required],
      warehousemaintenance: ['', Validators.required],
      cleanlinessapper: ['', Validators.required],
      supervision: ['', Validators.required],
      anyinformation: ['', Validators.required],
      generalremarks: ['', Validators.required],
      officerremarks: ['', Validators.required],
      

    });


   
    this.LoadEmployeeTypes();
    this.LoadDesignations();
  }

  get contact() { return this.PerformanceAppraisalForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.GridFillRowData);

  }

  LoadEmployeeTypes() {
    this.service.getData("GetEmployeeTypes").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.emptypes = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadDesignations() {
    this.service.getData("GetDesignations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.desinations = data.Details;

      }

    },
      error => console.log(error));
  }

  Performanceclick(){
    this.PerformanceAppraisal.show();
  }


  Performancelist() {
    this.consubmitted = true;
 

    // stop here if form is invalid
    if (this.PerformanceAppraisalForm.invalid) {
      return false;
    }
   
    if (this.PerformanceAppraisalForm.controls.empname.value == "" || this.PerformanceAppraisalForm.controls.empname.value == undefined || this.PerformanceAppraisalForm.controls.empname.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Employee Name", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.EmpType.value == "" || this.PerformanceAppraisalForm.controls.EmpType.value == undefined || this.PerformanceAppraisalForm.controls.EmpType.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select Employeev Type", 'info');
      return false;
    }
  if (this.PerformanceAppraisalForm.controls.EmpDesign.value == "" || this.PerformanceAppraisalForm.controls.EmpDesign.value == undefined || this.PerformanceAppraisalForm.controls.EmpDesign.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please enter Employee Designation", 'info');
      return false;
    }
    // if (this.PerformanceAppraisalForm.controls.Caseyear.value.length<4) {
    //   this.showloader = false;
    //   Swal.fire('info', "Please enter valid Year", 'info');
    //   return false;
    // }

    if (this.PerformanceAppraisalForm.controls.scalepay.value == "" || this.PerformanceAppraisalForm.controls.scalepay.value == undefined || this.PerformanceAppraisalForm.controls.scalepay.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please enter Scale Of Pay/Consolidted Pay", 'info');
      return false;

    }
   if (this.PerformanceAppraisalForm.controls.persentwork.value == "" || this.PerformanceAppraisalForm.controls.persentwork.value == undefined || this.PerformanceAppraisalForm.controls.persentwork.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Present Place Of Work", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.periodreport.value == "" || this.PerformanceAppraisalForm.controls.periodreport.value == undefined || this.PerformanceAppraisalForm.controls.periodreport.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Period Under Report", 'info');
      return false;
    }
    
    if (this.PerformanceAppraisalForm.controls.jobdis.value == "" || this.PerformanceAppraisalForm.controls.jobdis.value == undefined || this.PerformanceAppraisalForm.controls.jobdis.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Job Description", 'info');
      return false;
    }
   
    if (this.PerformanceAppraisalForm.controls.pastservice.value == "" ||this.PerformanceAppraisalForm.controls.pastservice.value == undefined ||this.PerformanceAppraisalForm.controls.pastservice.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Past Service Record", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.volumework.value == "" || this.PerformanceAppraisalForm.controls.volumework.value == undefined || this.PerformanceAppraisalForm.controls.volumework.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Volume of work", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.jobknow.value == "" || this.PerformanceAppraisalForm.controls.jobknow.value == undefined || this.PerformanceAppraisalForm.controls.jobknow.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Job knowledge", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.depend.value == "" || this.PerformanceAppraisalForm.controls.depend.value == undefined || this.PerformanceAppraisalForm.controls.depend.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Dependability", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.attendancep.value == "" || this.PerformanceAppraisalForm.controls.attendancep.value == undefined || this.PerformanceAppraisalForm.controls.attendancep.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Attendance/ Punctuality", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.teamwork.value == "" ||this.PerformanceAppraisalForm.controls.teamwork.value == undefined ||this.PerformanceAppraisalForm.controls.teamwork.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Team work ", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.communicate.value == "" || this.PerformanceAppraisalForm.controls.communicate.value == undefined || this.PerformanceAppraisalForm.controls.communicate.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Communication", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.trainingpu.value == "" || this.PerformanceAppraisalForm.controls.trainingpu.value == undefined || this.PerformanceAppraisalForm.controls.trainingpu.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Training programmes undergone ", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.knowledgearea.value == "" || this.PerformanceAppraisalForm.controls.knowledgearea.value == undefined || this.PerformanceAppraisalForm.controls.knowledgearea.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please select  Knowledge on other areas of job description", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.leaveyear.value == "" || this.PerformanceAppraisalForm.controls.leaveyear.value == undefined || this.PerformanceAppraisalForm.controls.leaveyear.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Leave availed during the year", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.capacity.value == "" ||this.PerformanceAppraisalForm.controls.capacity.value == undefined ||this.PerformanceAppraisalForm.controls.capacity.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Capacity to note and draft", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.health.value == "" || this.PerformanceAppraisalForm.controls.health.value == undefined || this.PerformanceAppraisalForm.controls.health.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Health", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.knowledgecomputer.value == "" || this.PerformanceAppraisalForm.controls.knowledgecomputer.value == undefined || this.PerformanceAppraisalForm.controls.knowledgecomputer.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Knowledge on computer applications and programming ", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.abnormalstorageloss.value == "" || this.PerformanceAppraisalForm.controls.abnormalstorageloss.value == undefined || this.PerformanceAppraisalForm.controls.abnormalstorageloss.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter  Abnormal storage losses of CSC/ FCI/other Depositors stocks during the period under report and any recovery made", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.anyadverseremarks.value == "" || this.PerformanceAppraisalForm.controls.anyadverseremarks.value == undefined || this.PerformanceAppraisalForm.controls.anyadverseremarks.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Any adverse remarks reported on quality of stocks during MIR/other by CSC/FCI/ Other Depositors Officials", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.maintenancerecord.value == "" ||this.PerformanceAppraisalForm.controls.maintenancerecord.value == undefined ||this.PerformanceAppraisalForm.controls.maintenancerecord.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter  Maintenance of Office records ", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.warehousemaintenance.value == "" || this.PerformanceAppraisalForm.controls.warehousemaintenance.value == undefined || this.PerformanceAppraisalForm.controls.warehousemaintenance.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Warehouse Maintenance", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.cleanlinessapper.value == "" || this.PerformanceAppraisalForm.controls.cleanlinessapper.value == undefined || this.PerformanceAppraisalForm.controls.cleanlinessapper.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter  Cleanliness and appearance of food grains stocks and godowns  ", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.supervision.value == "" || this.PerformanceAppraisalForm.controls.supervision.value == undefined || this.PerformanceAppraisalForm.controls.supervision.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter  A Supervision of cleaning, sweeping, brushing and cleaning of Cobwebs", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.anyinformation.value == "" || this.PerformanceAppraisalForm.controls.anyinformation.value == undefined || this.PerformanceAppraisalForm.controls.anyinformation.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter  Any other information", 'info');
      return false;

    }
    if (this.PerformanceAppraisalForm.controls.generalremarks.value == "" ||this.PerformanceAppraisalForm.controls.generalremarks.value == undefined ||this.PerformanceAppraisalForm.controls.generalremarks.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter General remarks", 'info');
      return false;
    }
    if (this.PerformanceAppraisalForm.controls.officerremarks.value == "" || this.PerformanceAppraisalForm.controls.officerremarks.value == undefined || this.PerformanceAppraisalForm.controls.officerremarks.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Remarks of the countersigning Officer", 'info');
      return false;
    }
   
    
    

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.PerformanceAppraisalForm.controls.empname.value;//rowsleted.tokeN_ID this.dep.TokenNo.value;
    req.INPUT_02 = this.PerformanceAppraisalForm.controls.EmpType.value;
    req.INPUT_03 =this.PerformanceAppraisalForm.controls.EmpDesign.value;
    req.INPUT_04 = this.PerformanceAppraisalForm.controls.scalepay.value; //Receipt Out
    req.INPUT_05 = this.PerformanceAppraisalForm.controls.persentwork.value;
    req.INPUT_06 = this.PerformanceAppraisalForm.controls.periodreport.value;
    req.INPUT_07 =this.PerformanceAppraisalForm.controls.jobdis.value;
    req.INPUT_08 =this.PerformanceAppraisalForm.controls.pastservice.value;
    req.INPUT_09=this.PerformanceAppraisalForm.controls.volumework.value;
    req.INPUT_10 =this.PerformanceAppraisalForm.controls.jobknow.value; 
    req.INPUT_11=this.PerformanceAppraisalForm.controls.depend.value;
    req.INPUT_12 = this.PerformanceAppraisalForm.controls.attendancep.value;
    req.INPUT_13 = this.PerformanceAppraisalForm.controls.teamwork.value;
   req.INPUT_14=this.PerformanceAppraisalForm.controls.communicate.value;
    req.INPUT_15=this.PerformanceAppraisalForm.controls.trainingpu.value;
    req.INPUT_16=this.PerformanceAppraisalForm.controls.knowledgearea.value;
    req.INPUT_17=this.PerformanceAppraisalForm.controls.leaveyear.value;
    req.INPUT_18=this.PerformanceAppraisalForm.controls.capacity.value;
    req.INPUT_19= this.PerformanceAppraisalForm.controls.health.value;
    req.INPUT_20=this.PerformanceAppraisalForm.controls.knowledgecomputer.value;
    req.INPUT_21=this.PerformanceAppraisalForm.controls.abnormalstorageloss.value;
  
    req.INPUT_22= this.PerformanceAppraisalForm.controls.anyadverseremarks.value;
    req.INPUT_23=this.PerformanceAppraisalForm.controls.maintenancerecord.value;
    req.INPUT_24=this.PerformanceAppraisalForm.controls.warehousemaintenance.value;
    req.INPUT_25 = this.PerformanceAppraisalForm.controls.cleanlinessapper.value;
    req.INPUT_26 = this.PerformanceAppraisalForm.controls.supervision.value;
    req.INPUT_27 = this.PerformanceAppraisalForm.controls.anyinformation.value;
    req.INPUT_28 = this.PerformanceAppraisalForm.controls.generalremarks.value;
    req.INPUT_29 = this.PerformanceAppraisalForm.controls.officerremarks.value;

    
   // req.USER_NAME=this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        
        Swal.fire('success', "Request Forwarded to "+data.Details[0].officeR_NAME+" and your ID is "+data.Details[0].lT_ID+"", 'success');

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.showloader = false;
      }
    },
      error => console.log(error));


  }
  
  Preview()
  {
    this.viewModal.show();
    this.PerformanceAppraisalForm.controls.empname.value
  }
}
