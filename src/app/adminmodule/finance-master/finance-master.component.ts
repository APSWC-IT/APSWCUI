import { Component, OnInit, ViewChild, Pipe, PipeTransform } from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormGroup, FormBuilder, FormArray, Validators, FormControlName } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import { swalProviderToken } from '@sweetalert2/ngx-sweetalert2/lib/di';
import Swal from 'sweetalert2';
import { analyzeAndValidateNgModules } from '@angular/compiler';

@Component({
  selector: 'app-finance-master',
  templateUrl: './finance-master.component.html',
  styleUrls: ['./finance-master.component.css']
})



export class FinanceMasterComponent implements OnInit {
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");

  desigdiv: boolean = false;
  emploanarray: any;
  LoanTYPE: any;
  unique: any;
  Empreldiv: boolean = false;
  uniquelocations = [];
  loc: {};
  locationvalidation: boolean = false;
  locval: any;
  loceditarray: any;

  Username: string;
  showloader: boolean = false;
  empleavearray: any;

  locationsTYPE: any;
  empaddarray: any;
  natltype: any;
  title = "";
  locedittype: any;
  empaeditarray: any;
  emptypes: any[];
  Desigtypes: any[];
  gendertype: any[];
  edutype: any; gendertpe: any; BGtype: any; MStype: any; rltype: any; reltype: any;
  editemptype: any;
  LEAVESTYPE: any;
  editempidandemptype: boolean = false;
  disableTextbox: boolean = false;
  MasterHistlist: any;
  locationdiv: boolean = false;
  empaddtype: any;
  locddl = "";
  LOANeditarray: any;
  locarry: any;
  //emptype
  EmpId: any;
  submitted = false;
  editsubmitted = false;
  empidedit: boolean = false;
  empid: boolean = false;
  empadd1: boolean = false;
  emptypes1: any[];
  Sectype: any;
  emphistcount = 0;
  desighistcount = 0;
  genhiscount = 0;
  eduhiscount = 0
  sechiscont = 0;
  nathiscont = 0;
  wlhiscount = 0;
  bghistcount = 0;
  mshistcount = 0;
  rlhistcount = 0;
  LEAVEeditarray: any;
  // Godownswarehsetype: any;
  // empeditremarks:any;
  //empedittype:any;
  empactive: any;
  @ViewChild('addempModal') addempModal: ModalDirective;
  @ViewChild('editempModal') editempModal: ModalDirective;
  @ViewChild('historyempModal') historyempModal: ModalDirective;

  constructor(private service: CommonServices, private formBuilder: FormBuilder, private router: Router,) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }


    else {
      if (this.logUserrole == "101" || this.isPasswordChanged == "1") {


        this.Username = sessionStorage.getItem("logUserCode");

      }
      else {


        this.router.navigate(['/Login']);
      }
    }


  }

  ngOnInit(): void {
    this.uniquelocations = new Array<string>();
  }

  getemploylist() {
    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = "INCOME_CATEGORY";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.emptypes = data.Details;
        this.showloader = false;
        this.locationdiv = false;

        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.showloader = false;
        this.locationdiv = false;
        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }



  lon = 0 + 1; local = 0 + 1; i = 0 + 1; j = 0 + 1; k = 0 + 1; l = 0 + 1; m = 0 + 1;
   g = 0 + 1; bg = 0 + 1; ms = 0 + 1; rl = 0 + 1; wl = 0 + 1; fl = 0 + 1; nl = 0 + 1; 
   lev = 0 + 1; in=0+1;
  Employclick() {

    if (this.i == 1) {

      this.getemploylist();
      this.i++;
    }
    else {

      this.i = 0;

    }
  }

  
  



  employeeaddform = this.formBuilder.group({
    empremarks: ['', Validators.required],
    empaddtype: ['', Validators.required],
    locddl: [''],
    Emprelddl: [''],
    isinvoice: ['']
  });

  employeeeditForm = this.formBuilder.group({
    Godownswarehsetype: [''],
    editemptype: [''],
    empactive: ['', Validators.required],
    empeditremarks: ['', Validators.required],
    editlocddl: [''],
    isinvoice: ['']
  });



  addEmployee() {
    this.employeeaddform.reset();
    this.employeeeditForm.reset();
    this.submitted = false;
    this.title = "Finance";
    this.Empreldiv = true;
    this.locationdiv = false;
    this.employeeaddform.controls.Emprelddl.setValue('');
    this.addempModal.show();
    this.desigdiv = false;
  }



  hideaddempModal(): void {
    this.employeeeditForm.reset();
    this.employeeaddform.reset();
    this.locationvalidation = false;
    this.addempModal.hide();
    this.Empreldiv = false;
    this.desigdiv = false;
    //    this.submitted =false;
  }


  


  editEmp(editid: any, editname: any, actinact: any) {
    this.editsubmitted = false;
    this.locationdiv = false;
    this.Empreldiv = false;
    this.desigdiv = false;
    this.editempidandemptype = true;
    //
    const req = new InputRequest();  
    req.INPUT_01 = "INCOME_CATEGORY";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.title = "Finance";
        this.f.Godownswarehsetype.setValue(editid);
        this.f.editemptype.setValue(editname);
        this.f.empactive.setValue(actinact.toString());
        // alert(actinact);
        //alert(this.f.empactive.setValue(actinact));
      }

    },
      error => console.log(error));


    this.editempModal.show();


  }



  hideeditempModal(): void {
    this.editempModal.hide();
    this.employeeeditForm.reset();
    this.locationdiv = false;
    this.locationvalidation = false;
    this.employeeaddform.reset();
    // this.submitted =false;
  }

  historyEmployee(val) {
    //    this.locationdiv=false;

    const req = new InputRequest();  
    if (val == "finhistory") {

      req.INPUT_01 = "INCOME_CATEGORY";

    }
    else {
      this.employeeeditForm.reset();
      this.employeeaddform.reset();
      this.historyempModal.hide();
      return false;
    }
    req.INPUT_02 = "MASTERS";
    this.showloader = true;
    this.service.postData(req, "GetMastersHistory").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.MasterHistlist = data.Details;
        this.employeeaddform.reset();
        this.employeeeditForm.reset();
        this.historyempModal.show();
        this.showloader = false;
        this.locationdiv = false;

      }
      else {
        this.desigdiv = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.employeeaddform.reset();
        this.employeeeditForm.reset();
        this.historyempModal.hide();
        this.showloader = false;
        this.locationdiv = false;

      }
    },
      error => console.log(error));

  }



  hidehistoryempModal(): void {
    this.employeeaddform.reset();
    this.employeeeditForm.reset();
    this.historyempModal.hide();
    this.locationvalidation = false;

  }


  get f1() { return this.employeeaddform.controls; }

  get f() { return this.employeeeditForm.controls; }

  //get riceformval() { return this.riceForm.controls; }
  Regex:any;
  employaddclick() {
    var ccm = this.employeeaddform.controls.Emprelddl.value;
    this.locationvalidation = false;
    this.showloader = true;
    this.submitted = true;
    const req = new InputRequest();
    if (this.title == "Finance") 
    {
      if (this.employeeaddform.controls.Emprelddl.value == "" || this.employeeaddform.controls.Emprelddl.value == null || this.employeeaddform.controls.Emprelddl.value == undefined) {

        Swal.fire("info", "Please enter finance name ", "info");
        this.showloader = false;
        return false;
      }
      //req.INPUT_01 = this.employeeaddform.controls.Emprelddl.value;
      //req.INPUT_02 = this.employeeaddform.controls.empaddtype.value;
      //req.INPUT_03 = this.employeeaddform.controls.empremarks.value;
      //req.INPUT_04 = this.logUserrole;
      req.DIRECTION_ID = "51";
      req.TYPEID = "101";
      req.INPUT_01 = "INCOME_CATEGORY";
      req.INPUT_02 = this.employeeaddform.controls.Emprelddl.value;
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.empaddarray = data.result;
        if (this.empaddarray.StatusCode == "100") {
          if (this.empaddarray.Details[0].rtN_ID == "1") {
            debugger
            this.i = 0;
            this.employeeaddform.reset();
            //this.employeeeditForm.reset();
            this.addempModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            //this.getemploylist();
            this.locationdiv = false;
            this.showloader = false;
            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            this.showloader = false;
            this.employeeaddform.reset();
            this.employeeeditForm.reset();
            this.addempModal.hide();
            this.locationdiv = false;
            Swal.fire("info", "This Master IsAlready Registered", "info");
          }
        }
        else {
          this.showloader = false;
          Swal.fire("info", this.empaddarray.StatusMessage, "info");
          this.locationdiv = false;
        }
      },
        error => console.log(error));
    }
  }


  employeditclick() {
    this.showloader = true;
    this.editsubmitted = true;
    const req = new InputRequest();  
    if (this.employeeeditForm.invalid) {
      this.showloader = false;
      return;
    }

    if (this.title == "Finance") {
      req.INPUT_01 = "INCOME_CATEGORY";
      req.INPUT_02 = this.employeeeditForm.controls.Godownswarehsetype.value;
      req.INPUT_03 = this.employeeeditForm.controls.empactive.value;
      req.INPUT_04 = this.employeeeditForm.controls.empeditremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.empaeditarray = data.result;
        if (this.empaeditarray.StatusCode == "100") {
          if (this.empaeditarray.Details[0].rtN_ID == "1") {
            this.i = 0;
            this.employeeaddform.reset();
            this.employeeeditForm.reset();
            this.addempModal.hide();
            this.editempModal.hide();
            this.getemploylist();
            this.locationdiv = false;

            this.showloader = false;
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.employeeaddform.reset();
            this.employeeeditForm.reset();
            this.addempModal.hide();
            this.editempModal.hide();
            this.locationdiv = false;

            this.showloader = false;
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.empaeditarray.StatusMessage, "info");
          this.locationdiv = false;

          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
    }

  }

  




}
