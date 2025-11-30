
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import { EmployeeSalaryInputRequest } from 'src/app/Interfaces/employee';
import { MustMatch } from 'src/app/custome-directives/must-match.validator';
import Swal from 'sweetalert2';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { AgGridAngular } from 'ag-grid-angular';
import { EMPSALBUTTONRendererComponent } from 'src/app/custome-directives/Empsalbutton-renderer.component';
import { HttpEventType } from '@angular/common/http';
import { swalProviderToken } from '@sweetalert2/ngx-sweetalert2/lib/di';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@Component({
  selector: 'app-employee-pay-role',
  templateUrl: './employee-pay-role.component.html',
  styleUrls: ['./employee-pay-role.component.css']
})
export class EmployeePayRoleComponent implements OnInit {
  Datatype = "";
  Yeararry = [];
  btn1: boolean = false;
  btn2: boolean = false;
  empPayrol: [];
  empaddarray: any;
  istable: boolean = false;
  istablepayrole:boolean=false;
  pdfbtn:boolean = false;
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  Empcodedata: any;
  months: [];
  table: boolean = false;
  public defaultColDef;
  selempids: string = "";

  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('agGridpayrole') agGridpayrole: AgGridAngular;
  
  constructor(private formBuilder: FormBuilder, private service: CommonServices, private router: Router, private datef: CustomDateParserFormatter) {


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

      buttonRenderer: EMPSALBUTTONRendererComponent,

    }

    this.components = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      }
    }

    
    this.components1 = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      }
    }

    this.getemploylist();

    this.emptype = "1";

    this.LoadEmployeetypedata("");

    this.istable = true;
  }
  ngOnInit(): void {
  }
  frameworkComponents: any;
  NgbDateStruct: any;
  Taxtype: any;
  progressbar: boolean = false;
  message: string = "";
  UploadDocType: string = "";
  UploadDocPath: string = "";
  progress: number = 0;
  submitted: boolean = false;
  showloader: boolean = false;
  gridColumnApi: any = [];
  tokens: any = [];
  gridApi: any = [];
  
  gridColumnApi1: any = [];  
  gridApi1: any = [];
  emptype = "";
  public rowseledted: object;
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  public components;
  public components1;

  emptypes: any;
  employeecode: any;
  @ViewChild('TaxPaymentModal') TaxPaymentModal: ModalDirective;
  @ViewChild('RegularModal') public RegularModal: ModalDirective;
  @ViewChild('DeputationModal') public DeputationModal: ModalDirective;
  @ViewChild('ContractModal') public ContractModal: ModalDirective;
  @ViewChild('closeModal') public closeModal: ModalDirective;
  @ViewChild('PayroleModal') public PayroleModal: ModalDirective;
  @ViewChild('addWarehouseModal') public addWarehouseModal: ModalDirective;

  columnDefs = [
    {  headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },

    { headerName: 'Employee Code', width: 150, field: 'emP_CODE' },
    { headerName: 'Employee Name', width: 150, field: 'emP_NAME' },
    { headerName: 'Employee Type', width: 150, field: 'emP_TYPE_NAME' },
    { headerName: 'Designation', width: 150, field: 'designation' },

    { headerName: 'Warehouse Name', width: 150, field: 'wH_NAME' },
    { headerName: 'Region', width: 120, field: 'region' },
    {
      headerName: 'Action',unSortIcon: false, width: 100, hide: (this.IsPerUpdate != "1"), floatingFilter: false, cellRenderer: 'buttonRenderer',
      cellRendererParams: {
        editClick: this.EditEmployee.bind(this),

      },
    }

  ];


  
  columnDefspayrole = [
    {  headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },

    { headerName: 'Employee Code', width: 150, field: 'emP_CODE',
    checkboxSelection: function(params){
      if(params.data.payrolL_STATUS=="Not Generated"){
      return true;
      }
      else{
      return false;
      }
          }
    //checkboxSelection: true 
  },
    { headerName: 'Employee Name', width: 150, field: 'emP_NAME' },
    //{ headerName: 'Employee Type', width: 150, field: 'emP_TYPE_NAME' },
    { headerName: 'Payroll Status', width: 150, field: 'payrolL_STATUS' },
    { headerName: 'Designation', width: 150, field: 'designation' },
    { headerName: 'Total Working Days', width: 150, field: 'totaL_WORKING_DAYS' },
    { headerName: 'Attendance Marked', width: 150, field: 'markeD_IN' },
    { headerName: 'Leaves', width: 150, field: 'leaves' },
    { headerName: 'Attendance Not Marked', width: 200, field: 'noT_MARKED_IN' },

    
  ];

  getemploylist() {
    this.showloader = true;

    const req = new InputRequest();  

    this.service.postData(req, "Getemployeetypes").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.emptypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }



  GetempDetails() {
    if (this.emptype == "" || this.emptype == null || this.emptype == undefined) {
      Swal.fire("info", "Please Select Employee type", "info");
      this.istable = false;
      return false;
    }
    else {
      this.LoadEmployeetypedata("");
    }
  }


  
  GetempattandnDetails() {

    this.istablepayrole = false;
    if (!this.employeepayroleform.controls.payroleemptype.value) {
      Swal.fire("info", "Please Select Employee type", "info");      
      return false;
    }
    else if (!this.employeepayroleform.controls.payroleyear.value) {
      Swal.fire("info", "Please Select Year", "info");
      
      return false;
    }
    else if (!this.employeepayroleform.controls.payroleMonth.value) {
      Swal.fire("info", "Please Select Month", "info");      
      return false;
    }
    else {
      
      this.LoadEmployeetypedata("Attendance");
    }
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

  }

  BindDatapayrole(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    

  }


  Emptypechange1() {


  }

  LoadEmployeetypedata(val) {
    this.showloader = true;
    const req = new InputRequest();  
    if(val=="Attendance")
    {
      req.USER_NAME=sessionStorage.getItem("logUserCode");
      req.INPUT_01=this.employeepayroleform.controls.payroleemptype.value;
      req.INPUT_03=this.employeepayroleform.controls.payroleMonth.value;
      req.INPUT_02=this.employeepayroleform.controls.payroleyear.value;

    }
    else
    {
    
      req.USER_NAME=sessionStorage.getItem("logUserCode");
      req.INPUT_01=this.emptype;
    }

    this.service.postData(req, "GetEmptypeData").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        val=="Attendance"?this.empPayrol=data.Details:this.tokens = data.Details;        
        val=="Attendance"?this.gridApi1.setRowData(this.empPayrol):this.gridApi.setRowData(this.tokens);
        this.istable = true;
        val=="Attendance"?this.istablepayrole=true:this.istablepayrole=false;
      }
      else {
        this.istable = false;
        this.istablepayrole=false;
        Swal.fire("info", data.StatusMessage, "info");
        val=="Attendance"?this.gridApi1.setRowData(this.empPayrol):this.gridApi.setRowData(this.tokens);

      }
    },
      error => console.log(error));
  }
  onSelectionChanged(event) {
    var rowCount = event.api.getSelectedNodes().length;
  }
  otherdiv:boolean=false;
  employeedata(empcod) {
    this.showloader = true;
this.otherdiv=false;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": empcod }

    this.service.postData(obj, "CheckEmpCodeFound").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.Datatype = "Update";
        this.Empcodedata = data.Details;


        this.employeeRegularform.reset();
        this.employeepayroleform.reset();
        this.employeeOutsourcingform.reset();
        this.employeeContractform.reset();
        this.employeecode = this.Empcodedata[0].emP_CODE;
        if (this.emptype == "1") {
          this.employeeRegularform.controls.Basic.setValue(this.Empcodedata[0].basic);
          this.employeeRegularform.controls.BasicDA.setValue(this.Empcodedata[0].da);
          this.employeeRegularform.controls.BasicHRA.setValue(this.Empcodedata[0].hra);
          this.employeeRegularform.controls.BasicCCA.setValue(this.Empcodedata[0].cca);
          this.employeeRegularform.controls.BasicCA.setValue(this.Empcodedata[0].ca);
          this.employeeRegularform.controls.BasicMALL.setValue(this.Empcodedata[0].m_ALL);
          this.employeeRegularform.controls.BasicWALL.setValue(this.Empcodedata[0].w_ALL);
          this.employeeRegularform.controls.BasicSPPAY.setValue(this.Empcodedata[0].sP_PAY);
          this.employeeRegularform.controls.BasicELAMT.setValue(this.Empcodedata[0].eL_AMT);
          this.employeeRegularform.controls.BasicIR.setValue(this.Empcodedata[0].ir);
          this.employeeRegularform.controls.BasicPR.setValue(this.Empcodedata[0].pr);
          this.employeeRegularform.controls.BasicMISCEAR.setValue(this.Empcodedata[0].misC_EAR);
          this.employeeRegularform.controls.totear.setValue(this.Empcodedata[0].toT_EARN);
          this.employeeRegularform.controls.BasicPF.setValue(this.Empcodedata[0].pf);
          this.employeeRegularform.controls.BasicVPF.setValue(this.Empcodedata[0].vpf);
          this.employeeRegularform.controls.BasicLIC.setValue(this.Empcodedata[0].lic);
          this.employeeRegularform.controls.BasicIT.setValue(this.Empcodedata[0].it);
          this.employeeRegularform.controls.BasicPTAX.setValue(this.Empcodedata[0].p_TAX);
          this.employeeRegularform.controls.BasicGIS.setValue(this.Empcodedata[0].gis);
          this.employeeRegularform.controls.BasicPFIORI.setValue(this.Empcodedata[0].pF_IORI);
          this.employeeRegularform.controls.BasicPFBAL.setValue(this.Empcodedata[0].pF_BAL);
          this.employeeRegularform.controls.BasicVHIORI.setValue(this.Empcodedata[0].vH_IORI);
          this.employeeRegularform.controls.BasicVHBAL.setValue(this.Empcodedata[0].vH_BAL);
          this.employeeRegularform.controls.BasicMRIORI.setValue(this.Empcodedata[0].mR_IORI);
          this.employeeRegularform.controls.BasicMRBAL.setValue(this.Empcodedata[0].mR_BAL);
          this.employeeRegularform.controls.BasicHBAINST.setValue(this.Empcodedata[0].hbA_INST);
          this.employeeRegularform.controls.BasicHBABAL.setValue(this.Empcodedata[0].hbA_BAL);
          this.employeeRegularform.controls.BasicHBARIORI.setValue(this.Empcodedata[0].hbA_R_IORI);
          this.employeeRegularform.controls.BasicHBARBAL.setValue(this.Empcodedata[0].hbA_R_BAL);
          this.employeeRegularform.controls.BasicHBABANK.setValue(this.Empcodedata[0].hbA_BANK);
          this.employeeRegularform.controls.BasicCOMPINST.setValue(this.Empcodedata[0].comP_INST);
          this.employeeRegularform.controls.BasicCOMPBAL.setValue(this.Empcodedata[0].comP_BAL);
          this.employeeRegularform.controls.BasicPLI.setValue(this.Empcodedata[0].pli);
          this.employeeRegularform.controls.BasicCPS.setValue(this.Empcodedata[0].cps);
          this.employeeRegularform.controls.BasicMISCDED.setValue(this.Empcodedata[0].misC_DED);
          this.employeeRegularform.controls.totded.setValue(this.Empcodedata[0].toT_DED);//total ded
          this.employeeRegularform.controls.totnetpat.setValue(this.Empcodedata[0].neT_PAY);//net pay
          if(!this.Empcodedata[0].pli)
          {
            this.otherdiv=true;
          }
          this.getLoanslist(this.employeecode);
          this.RegularModal.show();

        }
        if (this.emptype == "2") {


          this.employeeOutsourcingform.controls.outsrcBasic.setValue(this.Empcodedata[0].basic);
          this.employeeOutsourcingform.controls.outsrcSDA.setValue(this.Empcodedata[0].da);
          this.employeeOutsourcingform.controls.OutsrcSHRA.setValue(this.Empcodedata[0].hra);
          this.employeeOutsourcingform.controls.OutsrcCCA.setValue(this.Empcodedata[0].cca);
          this.employeeOutsourcingform.controls.OutsrcMALLW.setValue(this.Empcodedata[0].m_ALL);
          this.employeeOutsourcingform.controls.OutsrcPP.setValue(this.Empcodedata[0].pp);
          this.employeeOutsourcingform.controls.outsrcIR.setValue(this.Empcodedata[0].ir);
          this.employeeOutsourcingform.controls.outsrcMISCEAR.setValue(this.Empcodedata[0].misC_EAR);
          this.employeeOutsourcingform.controls.OustsrcPTAX.setValue(this.Empcodedata[0].p_TAX);
          this.employeeOutsourcingform.controls.OustsrcIT.setValue(this.Empcodedata[0].it);
          this.employeeOutsourcingform.controls.OustsrcMISCDED.setValue(this.Empcodedata[0].misC_DED);
          this.employeeOutsourcingform.controls.totearoutsrc.setValue(this.Empcodedata[0].toT_EARN);
          this.employeeOutsourcingform.controls.totdedoutsrc.setValue(this.Empcodedata[0].toT_DED);//total ded
          this.employeeOutsourcingform.controls.totnetpayoutsrc.setValue(this.Empcodedata[0].neT_PAY);
          this.DeputationModal.show();
        }
        if (this.emptype == "3") {



          this.employeeContractform.controls.contrPAY.setValue(this.Empcodedata[0].basic);
          this.employeeContractform.controls.contrCA.setValue(this.Empcodedata[0].ca);
          this.employeeContractform.controls.CONTRmiscear.setValue(this.Empcodedata[0].misC_EAR);
          this.employeeContractform.controls.contrtotear.setValue(this.Empcodedata[0].toT_EARN);
          this.employeeContractform.controls.contrPF.setValue(this.Empcodedata[0].pf);
          this.employeeContractform.controls.contrit.setValue(this.Empcodedata[0].it);
          this.employeeContractform.controls.contrMISCDED.setValue(this.Empcodedata[0].misC_DED);
          this.employeeContractform.controls.contrtotded.setValue(this.Empcodedata[0].toT_DED);//total ded
          this.employeeContractform.controls.contrnetpay.setValue(this.Empcodedata[0].neT_PAY);


          this.ContractModal.show();
        }

      }
      else {
        this.Datatype = "Add";

        this.employeeRegularform.reset();
        this.employeepayroleform.reset();
        this.employeeOutsourcingform.reset();
        this.employeeContractform.reset();
        if (this.emptype == "1") {
          this.RegularModal.show();
        }
        if (this.emptype == "2") {
          this.DeputationModal.show();

        }
        if (this.emptype == "3") {

          this.ContractModal.show();
        }
        console.log(data.StatusMessage);
        this.Empcodedata = data.Details;

      }
    },
      error => console.log(error));







    // this.resetallforms();
    // this.modeltitle = "Edit";
    // this.showloader = true;
    // this.isEdit = true;
    // this.uid_isvalid = true;
    // this.uidstatus = true;v vcgfdfre5
    // this.contact.EMPCODE.setValue(data.emP_CODE);
    // this.contact.EmpAadhaar.setValue(data.emP_UID);
    // this.contact.EmpName.setValue(data.emP_NAME);
    // this.GetEmployeeDetails(data.emP_CODE,'edit');ed 

  }
  EditEmployee(row) {


    const data = row.rowData;
    this.employeecode = data.emP_CODE;
    this.employeedata(this.employeecode);
  }

  RegularModalpay() {

  }
  DeputationModalpay() {

  }
  ContractModalpay() {

  }

  CloseEditModal() {


    this.RegularModal.hide();
    this.DeputationModal.hide();
    this.ContractModal.hide();

  }


  finalSubmit() {
    const req = new EmployeeSalaryInputRequest;  

    if (this.Datatype == "Add") {
      //       this.employeeRegularform.controls.totnetpat.setValue (this.employeeRegularform.controls.totear.value-this.employeeRegularform.controls.totded.value);
      this.showloader = true;

      if (this.employeeRegularform.controls.Basic.value == "" || this.employeeRegularform.controls.Basic.value == null) {

        this.employeeRegularform.controls.Basic.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicDA.value == "" || this.employeeRegularform.controls.BasicDA.value == null) {
        this.employeeRegularform.controls.BasicDA.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicHRA.value == "" || this.employeeRegularform.controls.BasicHRA.value == null) {
        this.employeeRegularform.controls.BasicHRA.setValue(0);

      }
      if (this.employeeRegularform.controls.BasicCCA.value == "" || this.employeeRegularform.controls.BasicCCA.value == null) {
        this.employeeRegularform.controls.BasicCCA.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicCA.value == "" || this.employeeRegularform.controls.BasicCA.value == null) {
        this.employeeRegularform.controls.BasicCA.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicMALL.value == "" || this.employeeRegularform.controls.BasicMALL.value == null) {
        this.employeeRegularform.controls.BasicMALL.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicWALL.value == "" || this.employeeRegularform.controls.BasicWALL.value == null) {

        this.employeeRegularform.controls.BasicWALL.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicSPPAY.value == "" || this.employeeRegularform.controls.BasicSPPAY.value == null) {
        this.employeeRegularform.controls.BasicSPPAY.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicELAMT.value == "" || this.employeeRegularform.controls.BasicELAMT.value == null) {
        this.employeeRegularform.controls.BasicELAMT.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicIR.value == "" || this.employeeRegularform.controls.BasicIR.value == null) {

        this.employeeRegularform.controls.BasicIR.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicPR.value == "" || this.employeeRegularform.controls.BasicPR.value == null) {
        this.employeeRegularform.controls.BasicPR.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicMISCEAR.value == "" || this.employeeRegularform.controls.BasicMISCEAR.value == null) {
        this.employeeRegularform.controls.BasicMISCEAR.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicPF.value == "" || this.employeeRegularform.controls.BasicPF.value == null) {
        this.employeeRegularform.controls.BasicPF.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicVPF.value == "" || this.employeeRegularform.controls.BasicVPF.value == null) {
        this.employeeRegularform.controls.BasicVPF.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicLIC.value == "" || this.employeeRegularform.controls.BasicLIC.value == null) {
        this.employeeRegularform.controls.BasicLIC.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicIT.value == "" || this.employeeRegularform.controls.BasicIT.value == null) {
        this.employeeRegularform.controls.BasicIT.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicPTAX.value == "" || this.employeeRegularform.controls.BasicPTAX.value == null) {
        this.employeeRegularform.controls.BasicPTAX.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicGIS.value == "" || this.employeeRegularform.controls.BasicGIS.value == null) {
        this.employeeRegularform.controls.BasicGIS.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicPFIORI.value == "" || this.employeeRegularform.controls.BasicPFIORI.value == null) {
        this.employeeRegularform.controls.BasicPFIORI.setValue(0);

      }

      this.employeeRegularform.controls.totear.setValue(parseFloat(this.employeeRegularform.controls.Basic.value) + parseFloat(this.employeeRegularform.controls.BasicDA.value) + parseFloat(this.employeeRegularform.controls.BasicHRA.value) + parseFloat(this.employeeRegularform.controls.BasicCCA.value) + parseFloat(this.employeeRegularform.controls.BasicCA.value) + parseFloat(this.employeeRegularform.controls.BasicMALL.value) + parseFloat(this.employeeRegularform.controls.BasicWALL.value) + parseFloat(this.employeeRegularform.controls.BasicSPPAY.value) + parseFloat(this.employeeRegularform.controls.BasicELAMT.value) + parseFloat(this.employeeRegularform.controls.BasicIR.value) + parseFloat(this.employeeRegularform.controls.BasicPR.value) + parseFloat(this.employeeRegularform.controls.BasicMISCEAR.value));

      this.employeeRegularform.controls.totded.setValue(parseFloat(this.employeeRegularform.controls.BasicPF.value) + parseFloat(this.employeeRegularform.controls.BasicVPF.value) + parseFloat(this.employeeRegularform.controls.BasicLIC.value) + parseFloat(this.employeeRegularform.controls.BasicIT.value) + parseFloat(this.employeeRegularform.controls.BasicPTAX.value) + parseFloat(this.employeeRegularform.controls.BasicGIS.value) + parseFloat(this.employeeRegularform.controls.BasicPFIORI.value));

      this.employeeRegularform.controls.totnetpat.setValue(this.employeeRegularform.controls.totear.value - this.employeeRegularform.controls.totded.value);


      if (this.employeeRegularform.controls.BasicPFBAL.value == "" || this.employeeRegularform.controls.BasicPFBAL.value == null) {
        this.employeeRegularform.controls.BasicPFBAL.setValue(0);

      }
      if (this.employeeRegularform.controls.BasicVHIORI.value == "" || this.employeeRegularform.controls.BasicVHIORI.value == null) {
        this.employeeRegularform.controls.BasicVHIORI.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicVHBAL.value == "" || this.employeeRegularform.controls.BasicVHBAL.value == null) {
        this.employeeRegularform.controls.BasicVHBAL.setValue(0);
      }
      if (this.employeeRegularform.controls.BasicMRIORI.value == "" || this.employeeRegularform.controls.BasicMRIORI.value == null) {
        this.employeeRegularform.controls.BasicMRIORI.setValue(0);
      }

      if (this.employeeRegularform.controls.BasicMRBAL.value == "" || this.employeeRegularform.controls.BasicMRBAL.value == null) {
        this.employeeRegularform.controls.BasicMRBAL.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicHBAINST.value == "" || this.employeeRegularform.controls.BasicHBAINST.value == null) {
        this.employeeRegularform.controls.BasicHBAINST.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicHBABAL.value == "" || this.employeeRegularform.controls.BasicHBABAL.value == null) {
        this.employeeRegularform.controls.BasicHBABAL.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicHBARIORI.value == null || this.employeeRegularform.controls.BasicHBARIORI.value == "") {
        this.employeeRegularform.controls.BasicHBARIORI.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicHBARBAL.value == "" || this.employeeRegularform.controls.BasicHBARBAL.value == null) {
        this.employeeRegularform.controls.BasicHBARBAL.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicHBABANK.value == "" || this.employeeRegularform.controls.BasicHBABANK.value == null) {
        this.employeeRegularform.controls.BasicHBABANK.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicCOMPINST.value == "" || this.employeeRegularform.controls.BasicCOMPINST.value == null) {
        this.employeeRegularform.controls.BasicCOMPINST.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicCOMPBAL.value == "" || this.employeeRegularform.controls.BasicCOMPBAL.value == null) {
        this.employeeRegularform.controls.BasicCOMPBAL.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicPLI.value == "" || this.employeeRegularform.controls.BasicPLI.value == null) {
        this.employeeRegularform.controls.BasicPLI.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicCPS.value == "" || this.employeeRegularform.controls.BasicCPS.value == null) {
        this.employeeRegularform.controls.BasicCPS.setValue(0);

      }

      if (this.employeeRegularform.controls.BasicMISCDED.value == "" || this.employeeRegularform.controls.BasicMISCDED.value == null) {
        this.employeeRegularform.controls.BasicMISCDED.setValue(0);

      }

      req.INPUT_01 = this.employeecode;
      req.INPUT_03 = this.employeeRegularform.controls.Basic.value;
      req.INPUT_04 = this.employeeRegularform.controls.BasicDA.value;
      req.INPUT_05 = this.employeeRegularform.controls.BasicHRA.value;
      req.INPUT_06 = this.employeeRegularform.controls.BasicCCA.value;
      req.INPUT_07 = this.employeeRegularform.controls.BasicCA.value;
      req.INPUT_08 = this.employeeRegularform.controls.BasicMALL.value;
      req.INPUT_09 = this.employeeRegularform.controls.BasicWALL.value;
      req.INPUT_10 = this.employeeRegularform.controls.BasicSPPAY.value;
      req.INPUT_11 = this.employeeRegularform.controls.BasicELAMT.value;
      req.INPUT_12 = this.employeeRegularform.controls.BasicIR.value;
      req.INPUT_13 = this.employeeRegularform.controls.BasicPR.value;
      req.INPUT_14 = this.employeeRegularform.controls.BasicMISCEAR.value;

      req.INPUT_15 = this.employeeRegularform.controls.totear.value;

      req.INPUT_16 = this.employeeRegularform.controls.BasicPF.value;
      req.INPUT_17 = this.employeeRegularform.controls.BasicVPF.value;
      req.INPUT_18 = this.employeeRegularform.controls.BasicLIC.value;
      req.INPUT_19 = this.employeeRegularform.controls.BasicIT.value;
      req.INPUT_20 = this.employeeRegularform.controls.BasicPTAX.value;
      req.INPUT_21 = this.employeeRegularform.controls.BasicGIS.value;
      req.INPUT_22 = this.employeeRegularform.controls.BasicPFIORI.value;


      req.INPUT_23 = this.employeeRegularform.controls.BasicPFBAL.value;
      req.INPUT_24 = this.employeeRegularform.controls.BasicVHIORI.value;
      req.INPUT_25 = this.employeeRegularform.controls.BasicVHBAL.value;
      req.INPUT_26 = this.employeeRegularform.controls.BasicMRIORI.value;
      req.INPUT_27 = this.employeeRegularform.controls.BasicMRBAL.value;
      req.INPUT_28 = this.employeeRegularform.controls.BasicHBAINST.value;
      req.INPUT_29 = this.employeeRegularform.controls.BasicHBABAL.value;
      req.INPUT_30 = this.employeeRegularform.controls.BasicHBARIORI.value;
      req.INPUT_31 = this.employeeRegularform.controls.BasicHBARBAL.value;
      req.INPUT_32 = this.employeeRegularform.controls.BasicHBABANK.value;
      req.INPUT_33 = this.employeeRegularform.controls.BasicCOMPINST.value;
      req.INPUT_34 = this.employeeRegularform.controls.BasicCOMPBAL.value;
      req.INPUT_35 = this.employeeRegularform.controls.BasicPLI.value;
      req.INPUT_36 = this.employeeRegularform.controls.BasicCPS.value;
      req.INPUT_37 = this.employeeRegularform.controls.BasicMISCDED.value;

      req.INPUT_38 = this.employeeRegularform.controls.totded.value;//total ded
      req.INPUT_39 = this.employeeRegularform.controls.totnetpat.value;//net pay
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
      var yyyy = today.getFullYear();
      req.INPUT_41 = yyyy.toString();
      req.INPUT_42 = mm.toString();
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "SaveEmpSalDetails").subscribe(data => {
        this.empaddarray = data;
        // this.empaddarray=data.result;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;

          this.RegularModal.hide();
          Swal.fire("success", "Data Submitted Successfully", "success");
        }
        else {
          this.showloader = false;
          Swal.fire("info", this.empaddarray.StatusMessage, "info");
        }
      },

        error => console.log(error));
      this.showloader = false;

    }
    if (this.Datatype == "Update") {
      const req = new EmployeeSalaryInputRequest; 

      req.INPUT_01 = this.employeecode;
      req.INPUT_03 = this.employeeRegularform.controls.Basic.value;
      req.INPUT_04 = this.employeeRegularform.controls.BasicDA.value;
      req.INPUT_05 = this.employeeRegularform.controls.BasicHRA.value;
      req.INPUT_06 = this.employeeRegularform.controls.BasicCCA.value;
      req.INPUT_07 = this.employeeRegularform.controls.BasicCA.value;
      req.INPUT_08 = this.employeeRegularform.controls.BasicMALL.value;
      req.INPUT_09 = this.employeeRegularform.controls.BasicWALL.value;
      req.INPUT_10 = this.employeeRegularform.controls.BasicSPPAY.value;
      req.INPUT_11 = this.employeeRegularform.controls.BasicELAMT.value;
      req.INPUT_12 = this.employeeRegularform.controls.BasicIR.value;
      req.INPUT_13 = this.employeeRegularform.controls.BasicPR.value;
      req.INPUT_14 = this.employeeRegularform.controls.BasicMISCEAR.value;
      req.INPUT_15 = this.employeeRegularform.controls.totear.value;
      req.INPUT_16 = this.employeeRegularform.controls.BasicPF.value;
      req.INPUT_17 = this.employeeRegularform.controls.BasicVPF.value;
      req.INPUT_18 = this.employeeRegularform.controls.BasicLIC.value;
      req.INPUT_19 = this.employeeRegularform.controls.BasicIT.value;
      req.INPUT_20 = this.employeeRegularform.controls.BasicPTAX.value;
      req.INPUT_21 = this.employeeRegularform.controls.BasicGIS.value;
      req.INPUT_22 = this.employeeRegularform.controls.BasicPFIORI.value;


      req.INPUT_23 = this.employeeRegularform.controls.BasicPFBAL.value;
      req.INPUT_24 = this.employeeRegularform.controls.BasicVHIORI.value;
      req.INPUT_25 = this.employeeRegularform.controls.BasicVHBAL.value;
      req.INPUT_26 = this.employeeRegularform.controls.BasicMRIORI.value;
      req.INPUT_27 = this.employeeRegularform.controls.BasicMRBAL.value;
      req.INPUT_28 = this.employeeRegularform.controls.BasicHBAINST.value;
      req.INPUT_29 = this.employeeRegularform.controls.BasicHBABAL.value;
      req.INPUT_30 = this.employeeRegularform.controls.BasicHBARIORI.value;
      req.INPUT_31 = this.employeeRegularform.controls.BasicHBARBAL.value;
      req.INPUT_32 = this.employeeRegularform.controls.BasicHBABANK.value;
      req.INPUT_33 = this.employeeRegularform.controls.BasicCOMPINST.value;
      req.INPUT_34 = this.employeeRegularform.controls.BasicCOMPBAL.value;
      req.INPUT_35 = this.employeeRegularform.controls.BasicPLI.value;
      req.INPUT_36 = this.employeeRegularform.controls.BasicCPS.value;
      req.INPUT_37 = this.employeeRegularform.controls.BasicMISCDED.value;
      req.INPUT_38 = this.employeeRegularform.controls.totded.value;//total ded
      req.INPUT_39 = this.employeeRegularform.controls.totnetpat.value;//net pay
      req.CALL_SOURCE = "WEB";
      req.USER_NAME = this.logUserrole;
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
      var yyyy = today.getFullYear();
      req.INPUT_42 = yyyy.toString();
      req.INPUT_43 = mm.toString();

      this.service.postData(req, "UpdateEmpSalDetails").subscribe(data => {
        this.empaddarray = data;
        // this.empaddarray=data.result;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;

          this.RegularModal.hide();
          Swal.fire("success", "Data Updated Successfully", "success");
        }
        else {
          this.showloader = false;
          Swal.fire("info", this.empaddarray.StatusMessage, "info");
        }
      },

        error => console.log(error));
      this.showloader = false;


    }
  }


  Outsrcfinalsubmit() {

    const req = new EmployeeSalaryInputRequest; 
    this.showloader = true;

    if (this.Datatype == "Add") {

      if (this.employeeOutsourcingform.controls.outsrcBasic.value == "" || this.employeeOutsourcingform.controls.outsrcBasic.value == null) {

        this.employeeOutsourcingform.controls.outsrcBasic.setValue(0);
      }

      if (this.employeeOutsourcingform.controls.outsrcSDA.value == "" || this.employeeOutsourcingform.controls.outsrcSDA.value == null) {
        this.employeeOutsourcingform.controls.outsrcSDA.setValue(0);
      }

      if (this.employeeOutsourcingform.controls.OutsrcSHRA.value == "" || this.employeeOutsourcingform.controls.OutsrcSHRA.value == null) {
        this.employeeOutsourcingform.controls.OutsrcSHRA.setValue(0);

      }

      if (this.employeeOutsourcingform.controls.OutsrcCCA.value == "" || this.employeeOutsourcingform.controls.OutsrcCCA.value == null) {
        this.employeeOutsourcingform.controls.OutsrcCCA.setValue(0);
      }

      if (this.employeeOutsourcingform.controls.OutsrcMALLW.value == "" || this.employeeOutsourcingform.controls.OutsrcMALLW.value == null) {
        this.employeeOutsourcingform.controls.OutsrcMALLW.setValue(0);
      }

      if (this.employeeOutsourcingform.controls.OutsrcPP.value == "" || this.employeeOutsourcingform.controls.OutsrcPP.value == null) {
        this.employeeOutsourcingform.controls.OutsrcPP.setValue(0);
      }

      if (this.employeeOutsourcingform.controls.outsrcIR.value == "" || this.employeeOutsourcingform.controls.outsrcIR.value == null) {

        this.employeeOutsourcingform.controls.outsrcIR.setValue(0);
      }

      if (this.employeeOutsourcingform.controls.outsrcMISCEAR.value == "" || this.employeeOutsourcingform.controls.outsrcMISCEAR.value == null) {
        this.employeeOutsourcingform.controls.outsrcMISCEAR.setValue(0);
      }
      if (this.employeeOutsourcingform.controls.OustsrcPTAX.value == "" || this.employeeOutsourcingform.controls.OustsrcPTAX.value == null) {
        this.employeeOutsourcingform.controls.OustsrcPTAX.setValue(0);
      }
      if (this.employeeOutsourcingform.controls.OustsrcIT.value == "" || this.employeeOutsourcingform.controls.OustsrcIT.value == null) {

        this.employeeOutsourcingform.controls.OustsrcIT.setValue(0);
      }
      if (this.employeeOutsourcingform.controls.OustsrcMISCDED.value == "" || this.employeeOutsourcingform.controls.OustsrcMISCDED.value == null) {
        this.employeeOutsourcingform.controls.OustsrcMISCDED.setValue(0);
      }

      this.employeeOutsourcingform.controls.totearoutsrc.setValue(parseFloat(this.employeeOutsourcingform.controls.outsrcBasic.value) + parseFloat(this.employeeOutsourcingform.controls.outsrcSDA.value) + parseFloat(this.employeeOutsourcingform.controls.OutsrcSHRA.value) + parseFloat(this.employeeOutsourcingform.controls.OutsrcCCA.value) + parseFloat(this.employeeOutsourcingform.controls.OutsrcMALLW.value) + parseFloat(this.employeeOutsourcingform.controls.OutsrcPP.value) + parseFloat(this.employeeOutsourcingform.controls.outsrcIR.value) + parseFloat(this.employeeOutsourcingform.controls.outsrcMISCEAR.value));

      this.employeeOutsourcingform.controls.totdedoutsrc.setValue(parseFloat(this.employeeOutsourcingform.controls.OustsrcPTAX.value) + parseFloat(this.employeeOutsourcingform.controls.OustsrcIT.value) + parseFloat(this.employeeOutsourcingform.controls.OustsrcMISCDED.value));

      this.employeeOutsourcingform.controls.totnetpayoutsrc.setValue(this.employeeOutsourcingform.controls.totearoutsrc.value - this.employeeOutsourcingform.controls.totdedoutsrc.value);



      req.INPUT_01 = this.employeecode;
      req.INPUT_03 = this.employeeOutsourcingform.controls.outsrcBasic.value;
      req.INPUT_04 = this.employeeOutsourcingform.controls.outsrcSDA.value;
      req.INPUT_05 = this.employeeOutsourcingform.controls.OutsrcSHRA.value;
      req.INPUT_06 = this.employeeOutsourcingform.controls.OutsrcCCA.value;
      req.INPUT_08 = this.employeeOutsourcingform.controls.OutsrcMALLW.value;
      req.INPUT_40 = this.employeeOutsourcingform.controls.OutsrcPP.value;
      req.INPUT_12 = this.employeeOutsourcingform.controls.outsrcIR.value;
      req.INPUT_14 = this.employeeOutsourcingform.controls.outsrcMISCEAR.value;
      req.INPUT_19 = this.employeeOutsourcingform.controls.OustsrcPTAX.value;
      req.INPUT_20 = this.employeeOutsourcingform.controls.OustsrcIT.value;
      req.INPUT_37 = this.employeeOutsourcingform.controls.OustsrcMISCDED.value;
      req.INPUT_15 = this.employeeOutsourcingform.controls.totearoutsrc.value;
      req.INPUT_38 = this.employeeOutsourcingform.controls.totdedoutsrc.value;//total ded
      req.INPUT_39 = this.employeeOutsourcingform.controls.totnetpayoutsrc.value;
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
      var yyyy = today.getFullYear();
      req.INPUT_41 = yyyy.toString();
      req.INPUT_42 = mm.toString();
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "SaveEmpSalDetails").subscribe(data => {
        this.empaddarray = data;
        // this.empaddarray=data.result;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;

          this.RegularModal.hide();
          this.DeputationModal.hide();
          Swal.fire("success", "Data Submitted Successfully", "success");
        }
        else {
          this.showloader = false;
          Swal.fire("info", this.empaddarray.StatusMessage, "info");
        }
      },

        error => console.log(error));
      this.showloader = false;

    }

    if (this.Datatype == "Update") {
      const req = new EmployeeSalaryInputRequest; 

      req.INPUT_01 = this.employeecode;
      req.INPUT_03 = this.employeeOutsourcingform.controls.outsrcBasic.value;
      req.INPUT_04 = this.employeeOutsourcingform.controls.outsrcSDA.value;
      req.INPUT_05 = this.employeeOutsourcingform.controls.OutsrcSHRA.value;
      req.INPUT_06 = this.employeeOutsourcingform.controls.OutsrcCCA.value;
      req.INPUT_08 = this.employeeOutsourcingform.controls.OutsrcMALLW.value;
      req.INPUT_40 = this.employeeOutsourcingform.controls.OutsrcPP.value;
      req.INPUT_12 = this.employeeOutsourcingform.controls.outsrcIR.value;
      req.INPUT_14 = this.employeeOutsourcingform.controls.outsrcMISCEAR.value;
      req.INPUT_19 = this.employeeOutsourcingform.controls.OustsrcPTAX.value;
      req.INPUT_20 = this.employeeOutsourcingform.controls.OustsrcIT.value;
      req.INPUT_37 = this.employeeOutsourcingform.controls.OustsrcMISCDED.value;
      req.INPUT_15 = this.employeeOutsourcingform.controls.totearoutsrc.value;
      req.INPUT_38 = this.employeeOutsourcingform.controls.totdedoutsrc.value;//total ded
      req.INPUT_39 = this.employeeOutsourcingform.controls.totnetpayoutsrc.value;
      req.CALL_SOURCE = "WEB";
      req.USER_NAME = this.logUserrole;
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
      var yyyy = today.getFullYear();
      req.INPUT_42 = yyyy.toString();
      req.INPUT_43 = mm.toString();

      this.service.postData(req, "UpdateEmpSalDetails").subscribe(data => {
        this.empaddarray = data;
        // this.empaddarray=data.result;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;

          this.RegularModal.hide();
          this.DeputationModal.hide();
          Swal.fire("success", "Data Updated Successfully", "success");
        }
        else {
          this.showloader = false;
          this.DeputationModal.hide();
          Swal.fire("info", this.empaddarray.StatusMessage, "info");
        }
      },

        error => console.log(error));
      this.showloader = false;


    }


  }


  contractfinalsubmit() {

    const req = new EmployeeSalaryInputRequest; 
    this.showloader = true;

    if (this.Datatype == "Add") {

      if (this.employeeContractform.controls.contrPAY.value == "" || this.employeeContractform.controls.contrPAY.value == null) {
        this.employeeContractform.controls.contrPAY.setValue(0);
      }
      if (this.employeeContractform.controls.contrCA.value == "" || this.employeeContractform.controls.contrCA.value == null) {
        this.employeeContractform.controls.contrCA.setValue(0);
      }
      if (this.employeeContractform.controls.CONTRmiscear.value == "" || this.employeeContractform.controls.CONTRmiscear.value == null) {
        this.employeeContractform.controls.CONTRmiscear.setValue(0);
      }
      if (this.employeeContractform.controls.contrPF.value == "" || this.employeeContractform.controls.contrPF.value == null) {
        this.employeeContractform.controls.contrPF.setValue(0);
      }
      if (this.employeeContractform.controls.contrit.value == "" || this.employeeContractform.controls.contrit.value == null) {
        this.employeeContractform.controls.contrit.setValue(0);
      }
      if (this.employeeContractform.controls.contrMISCDED.value == "" || this.employeeContractform.controls.contrMISCDED.value == null) {
        this.employeeContractform.controls.contrMISCDED.setValue(0);
      }


      this.employeeContractform.controls.contrtotear.setValue(parseFloat(this.employeeContractform.controls.contrPAY.value) + parseFloat(this.employeeContractform.controls.contrCA.value) + parseFloat(this.employeeContractform.controls.CONTRmiscear.value));

      this.employeeContractform.controls.contrtotded.setValue(parseFloat(this.employeeContractform.controls.contrPF.value) + parseFloat(this.employeeContractform.controls.contrit.value) + parseFloat(this.employeeContractform.controls.contrMISCDED.value));

      this.employeeContractform.controls.contrnetpay.setValue(this.employeeContractform.controls.contrtotear.value - this.employeeContractform.controls.contrtotded.value);



      req.INPUT_01 = this.employeecode;
      req.INPUT_03 = this.employeeContractform.controls.contrPAY.value;
      req.INPUT_07 = this.employeeContractform.controls.contrCA.value;
      req.INPUT_14 = this.employeeContractform.controls.CONTRmiscear.value;
      req.INPUT_15 = this.employeeContractform.controls.contrtotear.value;
      req.INPUT_16 = this.employeeContractform.controls.contrPF.value;
      req.INPUT_19 = this.employeeContractform.controls.contrit.value;
      req.INPUT_37 = this.employeeContractform.controls.contrMISCDED.value;
      req.INPUT_38 = this.employeeContractform.controls.contrtotded.value;//total ded
      req.INPUT_39 = this.employeeContractform.controls.contrnetpay.value;
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
      var yyyy = today.getFullYear();
      req.INPUT_41 = yyyy.toString();
      req.INPUT_42 = mm.toString();
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "SaveEmpSalDetails").subscribe(data => {
        this.empaddarray = data;
        // this.empaddarray=data.result;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;

          this.RegularModal.hide();
          this.ContractModal.hide();
          Swal.fire("success", "Data Submitted Successfully", "success");
        }
        else {
          this.showloader = false;
          Swal.fire("info", this.empaddarray.StatusMessage, "info");
        }
      },

        error => console.log(error));
      this.showloader = false;

    }

    if (this.Datatype == "Update") {
      const req = new EmployeeSalaryInputRequest; 

      req.INPUT_01 = this.employeecode;
      req.INPUT_03 = this.employeeContractform.controls.contrPAY.value;
      req.INPUT_07 = this.employeeContractform.controls.contrCA.value;
      req.INPUT_14 = this.employeeContractform.controls.CONTRmiscear.value;
      req.INPUT_15 = this.employeeContractform.controls.contrtotear.value;
      req.INPUT_16 = this.employeeContractform.controls.contrPF.value;
      req.INPUT_19 = this.employeeContractform.controls.contrit.value;
      req.INPUT_37 = this.employeeContractform.controls.contrMISCDED.value;
      req.INPUT_38 = this.employeeContractform.controls.contrtotded.value;//total ded
      req.INPUT_39 = this.employeeContractform.controls.contrnetpay.value;
      req.CALL_SOURCE = "WEB";
      req.USER_NAME = this.logUserrole;
      var today = new Date();
      var dd = String(today.getDate()).padStart(2, '0');
      var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
      var yyyy = today.getFullYear();
      req.INPUT_42 = yyyy.toString();
      req.INPUT_43 = mm.toString();

      this.service.postData(req, "UpdateEmpSalDetails").subscribe(data => {
        this.empaddarray = data;
        // this.empaddarray=data.result;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;
          this.ContractModal.hide();
          this.RegularModal.hide();
          Swal.fire("success", "Data Updated Successfully", "success");
        }
        else {
          this.showloader = false;
          Swal.fire("info", this.empaddarray.StatusMessage, "info");
        }
      },

        error => console.log(error));
      this.showloader = false;


    }

  }


  employeeRegularform = this.formBuilder.group({
    Basic: [''],
    BasicDA: [''],
    BasicHRA: [''],
    BasicCCA: [''],
    BasicCA: [''],
    BasicMALL: [''],
    BasicWALL: [''],
    BasicSPPAY: [''],
    BasicELAMT: [''],
    BasicMISCEAR: [''],
    BasicIR: [''],
    BasicPR: [''],
    MISCEAR: [''],
    BasicPF: [''],
    BasicVPF: [''],
    BasicLIC: [''],
    BasicIT: [''],
    BasicPTAX: [''],
    BasicGIS: [''],
    BasicPFIORI: [''],
    BasicPFBAL: [''],
    BasicVHIORI: [''],
    BasicVHBAL: [''],
    BasicMRIORI: [''],
    BasicMRBAL: [''],
    BasicHBAINST: [''],
    BasicHBABAL: [''],
    BasicHBARIORI: [''],
    BasicHBARBAL: [''],
    BasicHBABANK: [''],
    BasicCOMPINST: [''],
    BasicCOMPBAL: [''],
    BasicPLI: [''],
    BasicCPS: [''],
    BasicMISCDED: [''],
    totear: [''],
    totded: [''],
    totnetpat: ['']
  });
  employeeOutsourcingform = this.formBuilder.group({

    outsrcBasic: [''],
    outsrcSDA: [''],
    OutsrcSHRA: [''],
    OutsrcCCA: [''],
    OutsrcMALLW: [''],
    OutsrcPP: [''],
    outsrcIR: [''],
    outsrcMISCEAR: [''],
    OustsrcPTAX: [''],
    OustsrcIT: [''],
    OustsrcMISCDED: [''],
    totearoutsrc: [''],
    totdedoutsrc: [''],
    totnetpayoutsrc: ['']
  });

  employeeContractform = this.formBuilder.group({

    contrPAY: [''],
    contrCA: [''],
    CONTRmiscear: [''],
    contrPF: [''],
    contrit: [''],
    contrMISCDED: [''],
    contrtotear: [''],
    contrtotded: [''],
    contrnetpay: ['']

  });
  TotalcontractSubmit() {

    if (this.employeeContractform.controls.contrPAY.value == "" || this.employeeContractform.controls.contrPAY.value == null) {
      this.employeeContractform.controls.contrPAY.setValue(0);
    }
    if (this.employeeContractform.controls.contrCA.value == "" || this.employeeContractform.controls.contrCA.value == null) {
      this.employeeContractform.controls.contrCA.setValue(0);
    }
    if (this.employeeContractform.controls.CONTRmiscear.value == "" || this.employeeContractform.controls.CONTRmiscear.value == null) {
      this.employeeContractform.controls.CONTRmiscear.setValue(0);
    }
    if (this.employeeContractform.controls.contrPF.value == "" || this.employeeContractform.controls.contrPF.value == null) {
      this.employeeContractform.controls.contrPF.setValue(0);
    }
    if (this.employeeContractform.controls.contrit.value == "" || this.employeeContractform.controls.contrit.value == null) {
      this.employeeContractform.controls.contrit.setValue(0);
    }
    if (this.employeeContractform.controls.contrMISCDED.value == "" || this.employeeContractform.controls.contrMISCDED.value == null) {
      this.employeeContractform.controls.contrMISCDED.setValue(0);
    }


    this.employeeContractform.controls.contrtotear.setValue(parseFloat(this.employeeContractform.controls.contrPAY.value) + parseFloat(this.employeeContractform.controls.contrCA.value) + parseFloat(this.employeeContractform.controls.CONTRmiscear.value));

    this.employeeContractform.controls.contrtotded.setValue(parseFloat(this.employeeContractform.controls.contrPF.value) + parseFloat(this.employeeContractform.controls.contrit.value) + parseFloat(this.employeeContractform.controls.contrMISCDED.value));

    this.employeeContractform.controls.contrnetpay.setValue(this.employeeContractform.controls.contrtotear.value - this.employeeContractform.controls.contrtotded.value);

  }
  contrbasicchange() {

    this.TotalcontractSubmit();
  }
  contrcachange() {
    this.TotalcontractSubmit();
  }

  contrmiscearchange() {
    this.TotalcontractSubmit();
  }

  contrpfchange() {
    this.TotalcontractSubmit();
  }
  contritchange() {

    this.TotalcontractSubmit();
  }
  contrmiscchangeded() {
    this.TotalcontractSubmit();
  }
  get dep2() { return this.employeeContractform.controls; }


  TotaloutsrcSubmit() {

    if (this.employeeOutsourcingform.controls.outsrcBasic.value == "" || this.employeeOutsourcingform.controls.outsrcBasic.value == null) {

      this.employeeOutsourcingform.controls.outsrcBasic.setValue(0);
    }

    if (this.employeeOutsourcingform.controls.outsrcSDA.value == "" || this.employeeOutsourcingform.controls.outsrcSDA.value == null) {
      this.employeeOutsourcingform.controls.outsrcSDA.setValue(0);
    }

    if (this.employeeOutsourcingform.controls.OutsrcSHRA.value == "" || this.employeeOutsourcingform.controls.OutsrcSHRA.value == null) {
      this.employeeOutsourcingform.controls.OutsrcSHRA.setValue(0);

    }

    if (this.employeeOutsourcingform.controls.OutsrcCCA.value == "" || this.employeeOutsourcingform.controls.OutsrcCCA.value == null) {
      this.employeeOutsourcingform.controls.OutsrcCCA.setValue(0);
    }

    if (this.employeeOutsourcingform.controls.OutsrcMALLW.value == "" || this.employeeOutsourcingform.controls.OutsrcMALLW.value == null) {
      this.employeeOutsourcingform.controls.OutsrcMALLW.setValue(0);
    }

    if (this.employeeOutsourcingform.controls.OutsrcPP.value == "" || this.employeeOutsourcingform.controls.OutsrcPP.value == null) {
      this.employeeOutsourcingform.controls.OutsrcPP.setValue(0);
    }

    if (this.employeeOutsourcingform.controls.outsrcIR.value == "" || this.employeeOutsourcingform.controls.outsrcIR.value == null) {

      this.employeeOutsourcingform.controls.outsrcIR.setValue(0);
    }

    if (this.employeeOutsourcingform.controls.outsrcMISCEAR.value == "" || this.employeeOutsourcingform.controls.outsrcMISCEAR.value == null) {
      this.employeeOutsourcingform.controls.outsrcMISCEAR.setValue(0);
    }
    if (this.employeeOutsourcingform.controls.OustsrcPTAX.value == "" || this.employeeOutsourcingform.controls.OustsrcPTAX.value == null) {
      this.employeeOutsourcingform.controls.OustsrcPTAX.setValue(0);
    }
    if (this.employeeOutsourcingform.controls.OustsrcIT.value == "" || this.employeeOutsourcingform.controls.OustsrcIT.value == null) {

      this.employeeOutsourcingform.controls.OustsrcIT.setValue(0);
    }
    if (this.employeeOutsourcingform.controls.OustsrcMISCDED.value == "" || this.employeeOutsourcingform.controls.OustsrcMISCDED.value == null) {
      this.employeeOutsourcingform.controls.OustsrcMISCDED.setValue(0);
    }

    this.employeeOutsourcingform.controls.totearoutsrc.setValue(parseFloat(this.employeeOutsourcingform.controls.outsrcBasic.value) + parseFloat(this.employeeOutsourcingform.controls.outsrcSDA.value) + parseFloat(this.employeeOutsourcingform.controls.OutsrcSHRA.value) + parseFloat(this.employeeOutsourcingform.controls.OutsrcCCA.value) + parseFloat(this.employeeOutsourcingform.controls.OutsrcMALLW.value) + parseFloat(this.employeeOutsourcingform.controls.OutsrcPP.value) + parseFloat(this.employeeOutsourcingform.controls.outsrcIR.value) + parseFloat(this.employeeOutsourcingform.controls.outsrcMISCEAR.value));

    this.employeeOutsourcingform.controls.totdedoutsrc.setValue(parseFloat(this.employeeOutsourcingform.controls.OustsrcPTAX.value) + parseFloat(this.employeeOutsourcingform.controls.OustsrcIT.value) + parseFloat(this.employeeOutsourcingform.controls.OustsrcMISCDED.value));

    this.employeeOutsourcingform.controls.totnetpayoutsrc.setValue(this.employeeOutsourcingform.controls.totearoutsrc.value - this.employeeOutsourcingform.controls.totdedoutsrc.value);

  }

  outbasicchange() {

    this.TotaloutsrcSubmit();
  }
  outsrcsdachange() {

    this.TotaloutsrcSubmit();
  }
  OutsrcSHRAchange() {
    this.TotaloutsrcSubmit();
  }
  ouccachange() {
    this.TotaloutsrcSubmit();
  }
  outMAllwchange() {
    this.TotaloutsrcSubmit();
  }
  outppchange() {
    this.TotaloutsrcSubmit();
  }
  outirchange() {
    this.TotaloutsrcSubmit();
  }
  outmiscchange() {
    this.TotaloutsrcSubmit();
  }
  outptaxchange() {
    this.TotaloutsrcSubmit();
  }
  outitchnage() {
    this.TotaloutsrcSubmit();
  }
  OustsrcMISCDEDchange() {
    this.TotaloutsrcSubmit();
  }

  get dep1() { return this.employeeOutsourcingform.controls; }

  get dep() { return this.employeeRegularform.controls; }

  Calculatenetpay() {

    if (this.employeeRegularform.controls.Basic.value == "" || this.employeeRegularform.controls.Basic.value == null) {

      this.employeeRegularform.controls.Basic.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicDA.value == "" || this.employeeRegularform.controls.BasicDA.value == null) {
      this.employeeRegularform.controls.BasicDA.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicHRA.value == "" || this.employeeRegularform.controls.BasicHRA.value == null) {
      this.employeeRegularform.controls.BasicHRA.setValue(0);

    }
    if (this.employeeRegularform.controls.BasicCCA.value == "" || this.employeeRegularform.controls.BasicCCA.value == null) {
      this.employeeRegularform.controls.BasicCCA.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicCA.value == "" || this.employeeRegularform.controls.BasicCA.value == null) {
      this.employeeRegularform.controls.BasicCA.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicMALL.value == "" || this.employeeRegularform.controls.BasicMALL.value == null) {
      this.employeeRegularform.controls.BasicMALL.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicWALL.value == "" || this.employeeRegularform.controls.BasicWALL.value == null) {

      this.employeeRegularform.controls.BasicWALL.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicSPPAY.value == "" || this.employeeRegularform.controls.BasicSPPAY.value == null) {
      this.employeeRegularform.controls.BasicSPPAY.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicELAMT.value == "" || this.employeeRegularform.controls.BasicELAMT.value == null) {
      this.employeeRegularform.controls.BasicELAMT.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicIR.value == "" || this.employeeRegularform.controls.BasicIR.value == null) {

      this.employeeRegularform.controls.BasicIR.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicPR.value == "" || this.employeeRegularform.controls.BasicPR.value == null) {
      this.employeeRegularform.controls.BasicPR.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicMISCEAR.value == "" || this.employeeRegularform.controls.BasicMISCEAR.value == null) {
      this.employeeRegularform.controls.BasicMISCEAR.setValue(0);

    }

    if (this.employeeRegularform.controls.BasicPF.value == "" || this.employeeRegularform.controls.BasicPF.value == null) {
      this.employeeRegularform.controls.BasicPF.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicVPF.value == "" || this.employeeRegularform.controls.BasicVPF.value == null) {
      this.employeeRegularform.controls.BasicVPF.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicLIC.value == "" || this.employeeRegularform.controls.BasicLIC.value == null) {
      this.employeeRegularform.controls.BasicLIC.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicIT.value == "" || this.employeeRegularform.controls.BasicIT.value == null) {
      this.employeeRegularform.controls.BasicIT.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicPTAX.value == "" || this.employeeRegularform.controls.BasicPTAX.value == null) {
      this.employeeRegularform.controls.BasicPTAX.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicGIS.value == "" || this.employeeRegularform.controls.BasicGIS.value == null) {
      this.employeeRegularform.controls.BasicGIS.setValue(0);
    }
    if (this.employeeRegularform.controls.BasicPFIORI.value == "" || this.employeeRegularform.controls.BasicPFIORI.value == null) {
      this.employeeRegularform.controls.BasicPFIORI.setValue(0);

    }

    this.employeeRegularform.controls.totear.setValue(parseFloat(this.employeeRegularform.controls.Basic.value) + parseFloat(this.employeeRegularform.controls.BasicDA.value) + parseFloat(this.employeeRegularform.controls.BasicHRA.value) + parseFloat(this.employeeRegularform.controls.BasicCCA.value) + parseFloat(this.employeeRegularform.controls.BasicCA.value) + parseFloat(this.employeeRegularform.controls.BasicMALL.value) + parseFloat(this.employeeRegularform.controls.BasicWALL.value) + parseFloat(this.employeeRegularform.controls.BasicSPPAY.value) + parseFloat(this.employeeRegularform.controls.BasicELAMT.value) + parseFloat(this.employeeRegularform.controls.BasicIR.value) + parseFloat(this.employeeRegularform.controls.BasicPR.value) + parseFloat(this.employeeRegularform.controls.BasicMISCEAR.value));

    this.employeeRegularform.controls.totded.setValue(parseFloat(this.employeeRegularform.controls.BasicPF.value) + parseFloat(this.employeeRegularform.controls.BasicVPF.value) + parseFloat(this.employeeRegularform.controls.BasicLIC.value) + parseFloat(this.employeeRegularform.controls.BasicIT.value) + parseFloat(this.employeeRegularform.controls.BasicPTAX.value) + parseFloat(this.employeeRegularform.controls.BasicGIS.value) + parseFloat(this.employeeRegularform.controls.BasicPFIORI.value));

    this.employeeRegularform.controls.totnetpat.setValue(this.employeeRegularform.controls.totear.value - this.employeeRegularform.controls.totded.value);

  }
  Basicchange() {
    this.Calculatenetpay();
  }
  DAchange() {
    this.Calculatenetpay();
  }
  HRAchange() {
    this.Calculatenetpay();
  }
  CCAchange() {

    this.Calculatenetpay();
  }
  CAchange() {

    this.Calculatenetpay();
  }
  WALLchange() {

    this.Calculatenetpay();
  }
  MALLchange() {
    this.Calculatenetpay();
  }
  SPAPAYchange() {
    this.Calculatenetpay();

  }
  ELAMTchange() {
    this.Calculatenetpay();
  }
  IRchange() {
    this.Calculatenetpay();

  }
  PRchange() {
    this.Calculatenetpay();
  }
  MISCEARchange() {
    this.Calculatenetpay();

  }
  PFchange() {
    this.Calculatenetpay();
  }
  VPFchange() {
    this.Calculatenetpay();
  }
  LICchange() {

    this.Calculatenetpay();
  }
  ITchange() {
    this.Calculatenetpay();
  }
  BasicPTAXchange() {
    this.Calculatenetpay();
  }
  GISchange() {
    this.Calculatenetpay();
  }
  PFIORIchange() {
    this.Calculatenetpay();
  }

  Generatepayroleforemp() {
    this.employeepayroleform.reset();
    this.PayroleModal.show();
    this.employeepayroleform.controls.payroleyear.setValue('');
    this.employeepayroleform.controls.payroleMonth.setValue('');
    this.employeepayroleform.controls.payroleemptype.setValue('');
    this.gridApi1.setRowData(this.empPayrol);

    this.months = [];
    this.istablepayrole = false;

  }

  Yearchange() {
    this.showloader = true;

    const req = new EmployeeSalaryInputRequest; 
    req.INPUT_01 = this.employeepayroleform.controls.payroleyear.value;
    this.service.postData(req, "GetMonths").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.months = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));


  }
  employeepayroleform = this.formBuilder.group({
    payroleyear: [''],
    payroleMonth: [''],
    payroleemptype: ['']
  });


  intesretamountdiv1: boolean = false;
  intesretamountdiv2: boolean = false;
  intesretamountdiv3: boolean = false;
  monthlyintesretamountdiv: boolean = false;


  getSelectedRows(): void {
    const selectedNodes = this.agGridpayrole.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.selempids = selectedData.map(node => `${node.emP_CODE}`).join(',');
  //   this.seldepids = selectedData.map(node => `${node.registereD_ID}`).join(',');
  //   this.selregtypes = selectedData.map(node => `${node.registratioN_TYPE}`).join(',');
  //  this.selcomids = selectedData.map(node => `${node.commoditY_ID}`).join(',');
  //  this.selwarehse = selectedData.map(node => `${node.warehousE_CODE}`).join(',');
 
  }

  PayroleFinalsubmit() {   

    this.getSelectedRows();
    debugger;
    if (!this.selempids) {
      Swal.fire('warning', "Please Select at least One Employee", 'warning');
      return false;
    }
    if (this.employeepayroleform.controls.payroleyear.value == "" || this.employeepayroleform.controls.payroleyear.value == null || this.employeepayroleform.controls.payroleyear.value == undefined) {
      Swal.fire("info", "Please Select Year", "info");
      this.showloader = false;
      return false;
    }
    if (this.employeepayroleform.controls.payroleMonth.value == "" || this.employeepayroleform.controls.payroleMonth.value == null || this.employeepayroleform.controls.payroleMonth.value == undefined) {
      Swal.fire("info", "Please Select month", "info");
      this.showloader = false;
      return false;
    }

    if (!this.employeepayroleform.controls.payroleemptype.value) {
      Swal.fire("info", "Please Select Employee type And click on GetDetails", "info");
      this.showloader = false;
      return false;
    }
    
    
    
    const req = new EmployeeSalaryInputRequest; 
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    req.INPUT_01 = this.employeepayroleform.controls.payroleyear.value;
    req.INPUT_02 = this.employeepayroleform.controls.payroleMonth.value;
    req.INPUT_03 = this.employeepayroleform.controls.payroleemptype.value;
    req.INPUT_04 = this.selempids;    
    this.showloader = true;
    this.service.postData(req, "SavePayroleDetails").subscribe(data => {
      this.empaddarray = data;
      // this.empaddarray=data.result;
      if (this.empaddarray.StatusCode == "100") {

        this.showloader = false;
        this.pdfbtn = true;
        this.RegularModal.hide();
        this.ContractModal.hide();
        this.employeepayroleform.reset();
        this.months = [];

        this.PayroleModal.hide();
        this.selempids="";
        Swal.fire("success", "Payroll Generated Successfully", "success");
      }
      else {
        this.pdfbtn = true;
        this.showloader = false;
        this.PayroleModal.hide();
        Swal.fire("info", data.StatusMessage, "info");
      }
    },

      error => console.log(error));
  }

  ClosepayroleModal() {
    this.employeepayroleform.reset();

    this.table = false;
    this.PayroleModal.hide();
  }
  loantypes: any; status: any;
  getLoanslist(empcode) {
    this.showloader = true;

    const req = new EmployeeSalaryInputRequest; 
    req.TYPEID = "PAYROLL_LOAN_DETAILS";
    req.INPUT_01 = empcode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.loantypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;

        //Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

  monthlydeduction(loanobj) {
    this.Warehouseaddform.reset();

    this.Warehouseaddform.controls.SacAMOUNT.setValue(loanobj.apR_AMOUNT);
    this.Warehouseaddform.controls.balancEAMT.setValue(loanobj.balancE_AMT);
    this.Warehouseaddform.controls.checKRELEASEDATE.setValue(loanobj.checK_RELEASE_DATE);
    this.Warehouseaddform.controls.emPCODE.setValue(loanobj.emP_CODE);
    this.Warehouseaddform.controls.inTSTATUS.setValue(loanobj.inT_STATUS);
    var stat = this.Warehouseaddform.controls.inTSTATUS.value;
    if (stat == "0") {
      this.btn1 = true;
      this.btn2 = false;
      this.monthlyintesretamountdiv = true;

      this.intesretamountdiv = false;
      this.intesretamountdiv1 = false;
      this.intesretamountdiv2 = false;
      this.intesretamountdiv3 = false;

    }
    else {
      this.btn1 = false;
      this.btn2 = true;


      this.monthlyintesretamountdiv = false;
      this.intesretamountdiv = false;
      this.intesretamountdiv1 = false;
      this.intesretamountdiv2 = false;
      this.intesretamountdiv3 = true;

    }
    this.Warehouseaddform.controls.loaNNAME.setValue(loanobj.loaN_NAME);
    this.Warehouseaddform.controls.loaNSTATUSNUM.setValue(loanobj.loaN_STATUS_NUM);
    this.Warehouseaddform.controls.loaNTYPE.setValue(loanobj.loaN_TYPE);
    this.Warehouseaddform.controls.monemi.setValue(loanobj.monthlY_EMI);
    this.Warehouseaddform.controls.months.setValue(loanobj.months);
    this.Warehouseaddform.controls.principaLSTATUS.setValue(loanobj.principaL_STATUS);
    this.Warehouseaddform.controls.reqcode.setValue(loanobj.reQ_CODE);
    this.Warehouseaddform.controls.remaininGMONTHS.setValue(loanobj.remaininG_MONTHS);
    this.Warehouseaddform.controls.intrate.setValue(loanobj.inT_RATE);
    this.Warehouseaddform.controls.lasPAIDDATE.setValue(loanobj.lasT_PAID_DATE);
    this.Warehouseaddform.controls.intamout.setValue(loanobj.totaL_INT_AMOUNT);
    this.Warehouseaddform.controls.inTAMOUNT.setValue(loanobj.inT_AMOUNT);
    this.addWarehouseModal.show();
  }

  hideWarehouseModal() {
    this.Warehouseaddform.reset();
    this.addWarehouseModal.hide();
  }


  Warehouseaddform = this.formBuilder.group({
    monemi: [''],
    EMIAmount: [''],
    remarks: [''],
    reqcode: [''],
    SacAMOUNT: [''],
    balancEAMT: [''],
    checKRELEASEDATE: [''],
    emPCODE: [''],
    inTSTATUS: [''],
    lasPAIDDATE: [''],
    loaNNAME: [''],
    loaNSTATUSNUM: [''],
    loaNTYPE: [''],
    months: [''],
    principaLSTATUS: [''],
    remaininGMONTHS: [''],
    intamout: [''],
    intmonthsr: [''],
    Monthamountinteresr: [''],
    monthlyamtpaisa: [''],
    inTAMOUNT: [''],
    intrate: [''],
    loancompstat: [''],
    Monthamountinteresrtobepaid: [''],
    STAT: ['']
  })
  intesretamountdiv: boolean = false;
  monthlyamountchange() {
    if (parseFloat(this.Warehouseaddform.controls.EMIAmount.value) < parseFloat(this.Warehouseaddform.controls.monemi.value)) {
      if (parseFloat(this.Warehouseaddform.controls.EMIAmount.value) == parseFloat(this.Warehouseaddform.controls.balancEAMT.value)) {
      
      }
      else{
      Swal.fire('info', "Please Enter Valid Amount", 'info');
      this.Warehouseaddform.controls.EMIAmount.setValue('');
      this.intesretamountdiv = false;
      return false;
    }
  }
    var BALzero = parseFloat(this.Warehouseaddform.controls.balancEAMT.value) - parseFloat(this.Warehouseaddform.controls.EMIAmount.value);
    if (BALzero == 0) {
      Swal.fire('info', "Principle Amount  Installments are Completed", "info");

      this.monthlyintesretamountdiv = true;
      this.intesretamountdiv = true;
      this.intesretamountdiv1 = true;
      this.intesretamountdiv2 = true;
      this.intesretamountdiv3 = true;
      this.Warehouseaddform.controls.inTSTATUS.setValue('1');
      this.Warehouseaddform.controls.STAT.setValue('1');
      this.Warehouseaddform.controls['intamout'].disable();
      this.Warehouseaddform.controls['intmonthsr'].enable();
      this.Warehouseaddform.controls['Monthamountinteresr'].enable();
    }
    if (BALzero > 0) {
      this.monthlyintesretamountdiv = false;
      this.intesretamountdiv = false;
      this.intesretamountdiv1 = false;
      this.intesretamountdiv2 = false;
      this.intesretamountdiv3 = false;
      this.Warehouseaddform.controls.inTSTATUS.setValue('0');
      this.Warehouseaddform.controls.STAT.setValue('0');
    }
    if (BALzero < 0) {

      this.monthlyintesretamountdiv = true;
      this.intesretamountdiv = false;
      this.intesretamountdiv1 = false;
      this.intesretamountdiv2 = false;
      this.intesretamountdiv3 = false;
      Swal.fire('info', "Please Enter Valid Amount", 'info');
      this.Warehouseaddform.controls.EMIAmount.setValue('');
      this.intesretamountdiv = false;
      return false;
    }

  }

  Warehouseaddclick() {

    this.showloader = true;
    const req = new EmployeeSalaryInputRequest; 


    if (this.Warehouseaddform.controls.inTSTATUS.value == '0') {
      if (this.Warehouseaddform.controls.EMIAmount.value == "" || this.Warehouseaddform.controls.EMIAmount.value == undefined || this.Warehouseaddform.controls.EMIAmount.value == null) {
        Swal.fire('info', "Please enter Monthly Amount", 'info');
        this.showloader = false;
        return false;
      }
    }
    if (this.Warehouseaddform.controls.inTSTATUS.value == '1') {

      if (this.Warehouseaddform.controls.intamout.value) {
        Swal.fire('info', "Please enter total Interest Amount", 'info');
        this.showloader = false;
        return false;
      }
      if (this.Warehouseaddform.controls.intmonthsr.value == "" || this.Warehouseaddform.controls.intmonthsr.value == undefined || this.Warehouseaddform.controls.intmonthsr.value == null) {
        Swal.fire('info', "Please enter tenure Months", 'info');
        this.showloader = false;
        return false;
      }
      if (this.Warehouseaddform.controls.Monthamountinteresr.value == "" || this.Warehouseaddform.controls.Monthamountinteresr.value == undefined || this.Warehouseaddform.controls.Monthamountinteresr.value == null) {
        Swal.fire('info', "Please enter Monthly Interest Amount", 'info');
        this.showloader = false;
        return false;
      }
      if (this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value != "" || this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value != null) {

        if (parseFloat(this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value) > parseFloat(this.Warehouseaddform.controls.intamout.value)) {
          Swal.fire('info', "Please enter Valid Monthly Interest Amount", 'info');
          this.showloader = false;
          return false;
        }


        if (parseFloat(this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value) == parseFloat(this.Warehouseaddform.controls.intamout.value)) {
          this.Warehouseaddform.controls.inTSTATUS.setValue('2');
          this.Warehouseaddform.controls.intmonthsr.setValue('0');
          this.Warehouseaddform.controls['intmonthsr'].disable();
          this.Warehouseaddform.controls.Monthamountinteresr.setValue('0');
          this.Warehouseaddform.controls['Monthamountinteresr'].disable();


        }
      }

    }

    //var balamt= parseFloat(this.Warehouseaddform.controls.balancEAMT.value)-parseFloat(this.Warehouseaddform.controls.EMIAmount.value);    
    req.INPUT_01 = this.Warehouseaddform.controls.emPCODE.value;
    req.INPUT_02 = this.Warehouseaddform.controls.reqcode.value;
    req.INPUT_03 = this.Warehouseaddform.controls.loaNTYPE.value;
    req.INPUT_04 = this.Warehouseaddform.controls.checKRELEASEDATE.value;
    req.INPUT_07 = this.Warehouseaddform.controls.monemi.value;
    req.INPUT_08 = this.Warehouseaddform.controls.SacAMOUNT.value;
    req.INPUT_09 = this.Warehouseaddform.controls.balancEAMT.value;
    req.INPUT_10 = this.Warehouseaddform.controls.months.value;
    req.INPUT_11 = this.Warehouseaddform.controls.remaininGMONTHS.value;
    req.INPUT_12 = this.Warehouseaddform.controls.principaLSTATUS.value;
    req.INPUT_13 = this.Warehouseaddform.controls.inTSTATUS.value;
    req.INPUT_14 = this.Warehouseaddform.controls.remarks.value;
    req.INPUT_15 = this.Warehouseaddform.controls.EMIAmount.value;
    req.INPUT_16 = this.Warehouseaddform.controls.STAT.value;
    req.INPUT_17 = this.Warehouseaddform.controls.intmonthsr.value;
    req.INPUT_18 = this.Warehouseaddform.controls.intamout.value;
    req.INPUT_19 = this.Warehouseaddform.controls.Monthamountinteresr.value;
    req.INPUT_20 = this.Warehouseaddform.controls.monthlyamtpaisa.value;
    req.INPUT_21 = this.Warehouseaddform.controls.intrate.value;
    req.INPUT_22 = this.Warehouseaddform.controls.lasPAIDDATE.value;
    req.INPUT_23 = this.Warehouseaddform.controls.loancompstat.value;
    req.INPUT_24 = this.Warehouseaddform.controls.inTAMOUNT.value;
    req.INPUT_25 = this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value;
    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "SaveemployeeloanSDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {

        this.showloader = false;

        this.addWarehouseModal.hide();
        Swal.fire("success", "Details Submitted Successfully", "success");
        this.Warehouseaddform.controls['intmonthsr'].enable();
        this.Warehouseaddform.controls['Monthamountinteresr'].enable();
        this.getLoanslist(this.Warehouseaddform.controls.emPCODE.value);
        this.employeedata(this.Warehouseaddform.controls.emPCODE.value);
        //this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", this.empaddarray.StatusMessage, "info");
        //this.reloadCurrentRoute();
      }
    },

      error => console.log(error)
    );

  }
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  intamountchange() {
    if (this.Warehouseaddform.controls.intmonthsr.value == "0") {
      this.Warehouseaddform.controls.intamout.setValue(this.Warehouseaddform.controls.Monthamountinteresr.value);

      this.Warehouseaddform.controls['intamout'].disable();
      this.Warehouseaddform.controls.loancompstat.setValue('1');
      this.Warehouseaddform.controls['Monthamountinteresr'].disable();
    }
  }

  MonthlyAmount: any;
  intesrtmonthchange() {
    if (this.Warehouseaddform.controls.intmonthsr.value == "0") {
      this.Warehouseaddform.controls.Monthamountinteresrtobepaid.setValue(this.Warehouseaddform.controls.intamout.value);

      this.Warehouseaddform.controls['intamout'].disable();
      this.Warehouseaddform.controls.loancompstat.setValue('1');
      this.Warehouseaddform.controls.Monthamountinteresr.setValue('0');
      this.Warehouseaddform.controls['Monthamountinteresr'].disable();

    }
    // this.Warehouseaddform.controls.intamout.setValue('');
    // this.Warehouseaddform.controls.intmonthsr.setValue('');
    else {

      this.Warehouseaddform.controls.Monthamountinteresr.setValue('')
      this.Warehouseaddform.controls.loancompstat.setValue('0');
      this.Warehouseaddform.controls['intamout'].disable();
      this.Warehouseaddform.controls['Monthamountinteresr'].disable();
      var totalpaisa = 0;
      var totalinterestpaisa = 0;
      this.MonthlyAmount = parseFloat(this.Warehouseaddform.controls.intamout.value) / parseFloat(this.Warehouseaddform.controls.intmonthsr.value);
      var paisa = parseFloat(this.MonthlyAmount) - Math.floor(parseFloat(this.MonthlyAmount));
      var totalpaisa = paisa * parseFloat(this.Warehouseaddform.controls.intmonthsr.value);
      totalpaisa = Math.ceil(totalpaisa);
      this.MonthlyAmount = Math.floor(this.MonthlyAmount);
      this.Warehouseaddform.controls.Monthamountinteresr.setValue(this.MonthlyAmount);
      this.Warehouseaddform.controls.monthlyamtpaisa.setValue(totalpaisa);

    }
  }
  get f() { return this.Warehouseaddform.controls; }


  Warehouseaddclick1() {

    this.showloader = true;
    const req = new EmployeeSalaryInputRequest; 


    if (this.Warehouseaddform.controls.inTSTATUS.value == '1') {
      if (this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value == "" || this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value == undefined || this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value == null) {
        Swal.fire('info', "Please enter Monthly Amount", 'info');
        this.showloader = false;
        return false;
      }
      if (parseFloat(this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value) > parseFloat(this.Warehouseaddform.controls.balancEAMT.value)) {
        Swal.fire('info', "Please enter Valid Monthly Interest Amount", 'info');
        this.showloader = false;
        return false;
      }
      if (parseFloat(this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value) == parseFloat(this.Warehouseaddform.controls.balancEAMT.value)) {
        this.Warehouseaddform.controls.inTSTATUS.setValue('2');
        this.Warehouseaddform.controls.intmonthsr.setValue('0');
        this.Warehouseaddform.controls['intmonthsr'].disable();
        this.Warehouseaddform.controls.Monthamountinteresr.setValue('0');
        this.Warehouseaddform.controls['Monthamountinteresr'].disable();


      }
    }

    //var balamt= parseFloat(this.Warehouseaddform.controls.balancEAMT.value)-parseFloat(this.Warehouseaddform.controls.EMIAmount.value);    
    req.INPUT_01 = this.Warehouseaddform.controls.emPCODE.value;
    req.INPUT_02 = this.Warehouseaddform.controls.reqcode.value;
    req.INPUT_03 = this.Warehouseaddform.controls.loaNTYPE.value;
    req.INPUT_04 = this.Warehouseaddform.controls.checKRELEASEDATE.value;
    req.INPUT_07 = this.Warehouseaddform.controls.monemi.value;
    req.INPUT_08 = this.Warehouseaddform.controls.SacAMOUNT.value;
    req.INPUT_09 = this.Warehouseaddform.controls.balancEAMT.value;
    req.INPUT_10 = this.Warehouseaddform.controls.months.value;
    req.INPUT_11 = this.Warehouseaddform.controls.remaininGMONTHS.value;
    req.INPUT_12 = this.Warehouseaddform.controls.principaLSTATUS.value;
    req.INPUT_13 = this.Warehouseaddform.controls.inTSTATUS.value;
    req.INPUT_14 = this.Warehouseaddform.controls.remarks.value;
    req.INPUT_15 = this.Warehouseaddform.controls.EMIAmount.value;
    req.INPUT_16 = this.Warehouseaddform.controls.inTSTATUS.value;
    req.INPUT_17 = this.Warehouseaddform.controls.intmonthsr.value;
    req.INPUT_18 = this.Warehouseaddform.controls.intamout.value;
    req.INPUT_19 = this.Warehouseaddform.controls.Monthamountinteresr.value;
    req.INPUT_20 = this.Warehouseaddform.controls.monthlyamtpaisa.value;
    req.INPUT_21 = this.Warehouseaddform.controls.intrate.value;
    req.INPUT_22 = this.Warehouseaddform.controls.lasPAIDDATE.value;
    req.INPUT_23 = this.Warehouseaddform.controls.loancompstat.value;
    req.INPUT_24 = this.Warehouseaddform.controls.inTAMOUNT.value;
    req.INPUT_25 = this.Warehouseaddform.controls.Monthamountinteresrtobepaid.value;
    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "SaveemployeeloanSDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {

        this.showloader = false;

        this.addWarehouseModal.hide();
        this.Warehouseaddform.controls['intmonthsr'].enable();
        this.Warehouseaddform.controls['Monthamountinteresr'].enable();
        //if(this.Warehouseaddform.controls.inTSTATUS.setValue('2');)      
        Swal.fire("success", "Details Submitted Successfully", "success");
        this.getLoanslist(this.Warehouseaddform.controls.emPCODE.value);
        this.employeedata(this.Warehouseaddform.controls.emPCODE.value);
        //this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", this.empaddarray.StatusMessage, "info");
        //this.reloadCurrentRoute();
      }
    },

      error => console.log(error)
    );

  }

  ExportToExcel() {
    this.gridApi1.exportDataAsCsv();
  }
}



