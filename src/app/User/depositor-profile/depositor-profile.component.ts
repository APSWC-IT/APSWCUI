import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { MustMatch } from 'src/app/custome-directives/must-match.validator';
import { InputRequest } from 'src/app/Interfaces/employee';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-depositor-profile',
  templateUrl: './depositor-profile.component.html',
  styleUrls: ['./depositor-profile.component.css']
})
export class DepositorProfileComponent implements OnInit {
  logUsertype: string = sessionStorage.getItem("logusertype");
  Regusertype: string = sessionStorage.getItem("Regusertype");

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

   title:string;
   title2:string;
   showloader = true;
   Imglist=[];
   Maindetails=[];
   formertype:any;
   aadharnumber:any;
   mobilenumber:any;
   state:any;
   District:any;
   Mandal:any;
   StreetName:any;
   FarmerEmail:any;
   Pancard:any;
   Pincode:any;
   Area:any;
   HouseNumber:any;
   LandMark:any;

  constructor(private service: CommonServices, private formBuilder: FormBuilder, private uidservice: AadharValidateService, private datef: CustomDateParserFormatter, private router: Router) 
  { 
   // this.getfunction();
    this.LoadMainDetails();
    this.NomineeDetails();
    this.CommunicationDetails();
    this.DocumentDetails();
  }

  ngOnInit(): void {
    if(this.Regusertype=='FAR')
    {
   this.title="Farmer";
   this.title2="Farmer";
    }
    else if(this.Regusertype=='CEN'||this.Regusertype=='STA'||this.Regusertype=='PSU')
    {
      this.title="Department/Corporation";
      this.title2="Official";
    
    }
    else{
      this.title='Company/Firm'
      this.title2="Official";
    }

  }
  imageUrl : string;
  certificates(id){
    
//    this.imageUrl = "";  
//   var fiename="/assets/img/default-image.png";
//   var f = fiename.split("/").pop();
// // = fiename.substr(0, fiename.lastIndexOf('.'));
//   //  alert(id);
//   //   alert(f);
  }
  getfunction()
  {
  //   this.Imglist.push({
  //     id:'1',name:'image'},
  //     {
  //       id:'2',name:'image'}
  //   )
 }
 LoadMainDetails() {
  const req = new InputRequest();  
  this.Maindetails = [];
  req.DIRECTION_ID = "12";
  req.TYPEID = "111";
 req.INPUT_01=this.logUsercode;
  this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.Maindetails = data.Details;
      this.formertype=data.Details[0].registratioN_TYPE_NAME;
      this.aadharnumber=data.Details[0].aadhaR_NUMBER;
      this.mobilenumber=data.Details[0].mobilE_NUMBER;
      this.state=data.Details[0].statE_NAME;
      this.District=data.Details[0].districT_NAME;
      this.Mandal=data.Details[0].mmC_NAME;
      this.StreetName=data.Details[0].streeT_NAME;
      this.FarmerEmail=data.Details[0].emaiL_ID;
      this.Pancard=data.Details[0].paN_NO;
      this.Pincode=data.Details[0].pincode;
      this.Area=data.Details[0].area;
      this.HouseNumber=data.Details[0].dooR_NO;
      this.LandMark=data.Details[0].landmark;
    }
    else{
      console.log( this.Maindetails);
    }
  },
    error => console.log(error));

}
  
Nomineedetails=[];nomArea:any;nomLandMark:any;nomHouseNumber:any;nomPincode:any;nomineemobilenumber:any;nominDistrict:any;nominMandal:any;nomStreetName:any;Nominname:any;nomineeaadharnumber:any;nmerel:any;nomstate:any;
NomineeDetails() {
  const req = new InputRequest();  
  this.Nomineedetails = [];
  req.DIRECTION_ID = "12";
  req.TYPEID = "113";
 req.INPUT_01=this.logUsercode;
  this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.Nomineedetails = data.Details;
      console.log(this.Nomineedetails);
      this.Nominname=data.Details[0].nomineE_NAME;
      this.nomineeaadharnumber=data.Details[0].nomineE_AADHAR;
      this.nmerel=data.Details[0].relation;

      this.nomineemobilenumber=data.Details[0].mobilE_NUMBER;
      this.nomstate=data.Details[0].statE_NAME;
      this.nominDistrict=data.Details[0].districT_NAME;
      this.nominMandal=data.Details[0].mmC_NAME;
      this.nomStreetName=data.Details[0].streeT_NAME;

      this.nomPincode=data.Details[0].pincode;
      this.nomArea=data.Details[0].area;
      this.nomHouseNumber=data.Details[0].dooR_NO;
      this.nomLandMark=data.Details[0].landmark;

    }

    else{
      console.log(this.Nomineedetails);
     }
  },
    error => console.log(error));

}
commudetails=[];
CommunicationDetails() {
  const req = new InputRequest();  
  this.commudetails = [];
  req.DIRECTION_ID = "12";
  req.TYPEID = "114";
 req.INPUT_01=this.logUsercode;
  this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.commudetails = data.Details;
      console.log(this.Nomineedetails);
     }
     else{
      console.log(this.Nomineedetails);
     }
  },
    error => console.log(error));

}

Documentdetails=[];
DocumentDetails() {
  const req = new InputRequest();  
  this.Documentdetails = [];
  req.DIRECTION_ID = "12";
  req.TYPEID = "112";
 req.INPUT_01=this.logUsercode;
  this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.Documentdetails = data.Details;
      console.log(this.Documentdetails); 
    }
    else{
      console.log(this.Documentdetails); 
    }
  },
    error => console.log(error));


}
certificateview(val) {
 
  this.decryptFile(val);
}
pdf:any;
decryptFile(imagepth: string) {
  if (imagepth) 
  {
    //this.pdf="wwwroot\\Farmer Registration\\13-08-2021\\Screenshot (8)_13_08_2021_04_42_06.png";
    this.service.decryptFile(imagepth, "DecryptFile")
      .subscribe(data => {
        var ext = imagepth.split('.').pop();
        var filename = imagepth.replace(/^.*[\\\/]/, '');

        if (ext == "pdf") {

          this.downloadPdf(data.docBase64, filename);
          // this.viewPDF(data.docBase64);
        }
        else {
          var newTab = window.open();
          newTab.document.body.innerHTML = '<img src=' + data.docBase64 + ' width="100%" height="100%">';

        }

      },
        error => {
          console.log(error);
        });
  }
  else {

  }
}
downloadPdf(base64String, fileName) {
  const source = base64String;//`data:application/pdf;base64,${base64String}`;
  const link = document.createElement("a");
  link.href = source;
  link.download = `${fileName}.pdf`
  link.click();
}


}
