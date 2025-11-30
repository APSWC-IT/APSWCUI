import { Component, OnInit } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { CommonServices } from 'src/app/Services/common.services';
import { Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-emp-img-report',
  templateUrl: './emp-img-report.component.html',
  styleUrls: ['./emp-img-report.component.css']
})

export class EmpImgReportComponent implements OnInit {
  logUserName: string = sessionStorage.getItem("logUserCode");
  LeaveForm: FormGroup;
  WLTypeList: any[];
  WLNameList: any[];
  WLList: any[];
  EmpIdList: any[];
  WLVis: boolean = false;
  isSubmit: boolean = false;
  constructor(private service: CommonServices, private router: Router, private spinnerService: NgxSpinnerService, private formBuilder: FormBuilder) { }

  ngOnInit(): void {
    debugger
    //this.LoadDetailsEmpPhoto();
    this.LeaveForm = this.formBuilder.group({
      WLType: [null, Validators.required],
      WLName: [null, Validators.required],
      WL: [null, Validators.required],
      Status: [null, Validators.required],
    });
  }
  get attNew() { return this.LeaveForm.controls; }
  showloader: boolean = false;
  EmpImgDetails: any[];
  LoadDetailsEmpPhoto() {
    debugger
    this.EmpImgDetails = [];
    const req = new InputRequest();
    this.showloader = true;
    if(this.attNew.WLType.value == "All")
    {
      req.DIRECTION_ID = "54";
      req.TYPEID = "EMP_PHOTO_PATH_REPORT";
      if(this.attNew.Status.value != "All")
      {
        req.INPUT_02 = this.attNew.Status.value;
      }
    }
    else if(this.attNew.WLType.value == "HEAD_OFFICE")
    {
      req.DIRECTION_ID = "54";
      if(this.attNew.WLName.value != "All")
      {
        req.TYPEID = "SECTION_WISE_EMP_PHOTO";
        req.INPUT_01 = this.attNew.WLName.value;  
      }
      else
      {
        req.TYPEID = "EMP_PHOTO_PATH_REPORT";
        req.INPUT_01 = "Head Office";
      }
      if(this.attNew.Status.value != "All")
      {
        req.INPUT_02 = this.attNew.Status.value;
      }
    }
    else if(this.attNew.WLType.value == "RM_OFFICE")
    {
      req.DIRECTION_ID = "54";
      if(this.attNew.WLName.value != "All")
      {
        req.TYPEID = "REGION_OFFICE_EMP_PHOTO";
        req.INPUT_01 = this.attNew.WLName.value;
      }
      else
      {
        req.TYPEID = "EMP_PHOTO_PATH_REPORT";
        req.INPUT_01 = "Regional";
      }
      if(this.attNew.Status.value != "All")
      {
        req.INPUT_02 = this.attNew.Status.value;
      }
    }
    else if(this.attNew.WLType.value == "WAREHOUSE")
    {
      req.DIRECTION_ID = "54";
      //req.TYPEID = "EMP_PHOTO_PATH_REPORT";
      //req.INPUT_01 = "";
      if(this.attNew.WLName.value != "All")
      {
        req.TYPEID = "REGION_WISE_EMP_PHOTO";
        req.INPUT_01 = this.attNew.WLName.value;
      }
      else
      {
        req.TYPEID = "EMP_PHOTO_PATH_REPORT";
        req.INPUT_01 = "Warehouse";
      }
      if(this.attNew.Status.value != "All")
      {
        req.INPUT_02 = this.attNew.Status.value;
      }
    }
    
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") {
        Swal.fire('warning', 'UnAuthorized User', 'warning');
      }
      if (data.StatusCode == "100") {
        this.EmpImgDetails = data.Details;
      }
      else {
        Swal.fire('No Data Found');
      }
    },
      error => console.log(error));
  }

  LoadWLNameList() {
    debugger
    this.Clear(1);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "SECTION_GET";
    if (this.attNew.WLType.value == "All") {
      this.attNew.WLName.setValue("All");
      this.attNew.WL.setValue("All");
    }
    else if (this.attNew.WLType.value == "HEAD_OFFICE") {
      this.WLVis = true;
    }
    else if (this.attNew.WLType.value == "RM_OFFICE") {
      this.WLVis = true;
    }
    else if (this.attNew.WLType.value == "WAREHOUSE") {
      this.WLVis = false;
    }
    req.INPUT_01 = this.attNew.WLType.value;
    //req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WLTypeList = data.Details;
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
    this.spinnerService.hide();
  }

  Clear(i) {
    if (i == 0) {
      this.LeaveForm.reset();
    }
    else if (i == 1) {
      this.attNew.WLName.reset();
      this.attNew.Status.reset();
      //this.attNew.WL.reset();
    }
    else if (i == 2) {
      //this.attNew.WL.reset();
      this.attNew.Status.reset();
    }
    // else if (i == 4) {
    //   this.attNew.WLName.reset();
    //   this.attNew.Status.reset();
    //   //this.attNew.WL.reset();
    // }
  }











  LeaveList: any = [];

  // LoadWLList() {
  //   this.Clear(2);
  //   this.spinnerService.show();
  //   this.showloader = true;
  //   const req = new InputRequest();
  //   req.DIRECTION_ID = "50";
  //   req.TYPEID = "REGIONAL_OFFICE";
  //   if (this.attNew.WLType.value == "All") {
  //     this.attNew.WL.setValue("All");
  //   }
  //   req.INPUT_01 = this.attNew.WLType.value;
  //   req.INPUT_02 = this.attNew.WLName.value;
  //   this.service.postData(req, "DepartmentReports").subscribe(data => {
  //     this.showloader = false;
  //     if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
  //     if (data.StatusCode == "100") {
  //       this.WLList = data.Details;
  //       this.spinnerService.hide();
  //     }
  //   },
  //     error => console.log(error));

  //   this.spinnerService.hide();
  // }


}