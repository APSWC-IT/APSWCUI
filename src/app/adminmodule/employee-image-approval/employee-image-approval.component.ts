import { Component, OnInit } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';

import { CommonServices } from 'src/app/Services/common.services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-image-approval',
  templateUrl: './employee-image-approval.component.html',
  styleUrls: ['./employee-image-approval.component.css']
})
export class EmployeeImageApprovalComponent implements OnInit {
  logUserName: string = sessionStorage.getItem("logUserCode");
  constructor(private service: CommonServices,private router: Router) { }

  ngOnInit(): void {
    this.LoadDetailsEmpPhoto("PENDING");
  }
  
  showloader: boolean = false;
  EmpImgDetails:any[];
  LoadDetailsEmpPhoto(i) {
    this.EmpImgDetails = [];
    const req = new InputRequest();  
    this.showloader = true;
    req.DIRECTION_ID="50";
    req.TYPEID="EMP_PHOTO_PATH";
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = i;
    // req.DIRECTION_ID="50";
    // req.TYPEID="EMP_PHOTO_PATH_REPORT";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401")
      { 
        Swal.fire('warning', 'UnAuthorized User', 'warning');
      }   
      if (data.StatusCode == "100") 
      {
        this.EmpImgDetails = data.Details; 
      }
    },
      error => console.log(error));
  }
  radname = "1";
  reqapp(val) {
    if (val == '1') {
      this.radname = "1";
      this.LoadDetailsEmpPhoto("PENDING");
    }
    if (val == '2') {
      this.radname = "2";
      this.LoadDetailsEmpPhoto("APPROVED");
    }
    if (val == '3') {
      this.radname = "3";
      this.LoadDetailsEmpPhoto("REJECTED");
    }
  }
  EmpImageApprove(i,ApStatus) {
    this.EmpImgDetails = [];
    const req = new InputRequest();  
    this.showloader = true;
    req.DIRECTION_ID="50";
    req.TYPEID="102";
    //req.INPUT_01 = this.logUserName;
    req.INPUT_02 = ApStatus;
    req.INPUT_03 = i;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401")
      { 
        Swal.fire('warning', 'UnAuthorized User', 'warning');
      }   
      if (data.StatusCode == "100") 
      {
        this.EmpImgDetails = data.Details; 
        
        
        if(ApStatus == "APPROVED")
        {
          Swal.fire('Image Approved successfully.');
          this.radname = "2";
        }
        else if(ApStatus == "REJECTED")
        {
          Swal.fire('Image Rejected successfully.');
          this.radname = "3";
        }
        //this.router.navigate(['/EmployeeImageApproval']);
        window.location.href = this.service.sidemenuurl + '/EmployeeImageApproval';
        this.LoadDetailsEmpPhoto("PENDING");
        
      }
    },
      error => console.log(error));
  }
}
