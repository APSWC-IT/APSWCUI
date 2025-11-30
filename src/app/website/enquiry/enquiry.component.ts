import { Component, OnInit, ViewChild  } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
//import * as jsPDF from 'jspdf'; 
import 'jspdf-autotable';
import { getRandomInt } from 'ng-chartjs';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { HttpClient, HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-enquiry',
  templateUrl: './enquiry.component.html',
  styleUrls: ['./enquiry.component.css']
})
export class enquiryComponent implements OnInit {

  @ViewChild('ArchivedList') public ArchivedList: ModalDirective;
  ismodal: boolean = false;
  tenderlist: any = [];
  tendersarchivelist: any = [];
  constructor(private encr: EncrDecrServiceService,private router:Router,private service: CommonServices,private formBuilder: FormBuilder,private uidservice: AadharValidateService,private http: HttpClient) { }
  get Enq() { return this.Enqform.controls; }
  Enqform: FormGroup;
  ngOnInit(): void {
    this.Enqform = this.formBuilder.group({
      Name: ['', Validators.required],
      City: ['', Validators.required],
      Address: ['', Validators.required],
      Pincode:  ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      District: ['', Validators.required],
      State: ['', Validators.required],
      Country: ['', Validators.required],
      MobileNo: ['', [Validators.required,Validators.pattern('^[6-9]{1}[0-9]{9}$')]],
      AltMobileNo: [null, [Validators.pattern('^[6-9]{1}[0-9]{9}$')]],
      EmailId: [null, [Validators.email]],
      RequiredSpaceDetails: ['', Validators.required],
      RequestDescription: ['', Validators.required],
      OTP:[''],
      RegMobile:['']
    });
  }
  showloader: boolean = false;
  SubmitEnqForm() {

    const req = new InputRequest();
    req.DIRECTION_ID = "57";
    req.TYPEID = "109";
    if (this.Enqform.invalid) {
      Swal.fire("Please fill the form properly before submission..!");
      return false;
    }
    req.INPUT_01 = this.Enq.Name.value;
    req.INPUT_02 = this.Enq.City.value;
    req.INPUT_03 = this.Enq.Address.value;
    req.INPUT_04 = this.Enq.Pincode.value;
    req.INPUT_05 = this.Enq.District.value;
    req.INPUT_06 = this.Enq.State.value;
    req.INPUT_07 = this.Enq.Country.value;
    req.INPUT_08 = this.Enq.MobileNo.value;
    req.INPUT_09 = this.Enq.AltMobileNo.value;
    req.INPUT_10 = this.Enq.EmailId.value;
    req.INPUT_11 = this.Enq.RequiredSpaceDetails.value;
    req.INPUT_12 = this.Enq.RequestDescription.value;
    debugger
    req.INPUT_13 = this.Enq.OTP.value;
    if(this.otpsuccess != '1' && this.otpDivShow == true)
    {
      Swal.fire('warning', "Please verify otp.", 'warning');
      return;
    }
    this.showloader = true;
    this.service.postDataHome(req, "GetScrollNewMessage").subscribe(data => {
    this.showloader = false;
      if (data.statusCode == "401") { return; } 
      if (data.StatusCode == "100") {
        this.Enqform.reset();
        Swal.fire('success', 'Enquiry Submitted Successfully', 'success');
        this.otpsuccess = false;
        this.otpDivShow = false;
      }
    else {
        Swal.fire('warning', data.statuS_TEXT, 'warning');
    }
    });
  }

  otpDivShow:boolean=true;
  MChange() {
    this.otpsuccess = "0";
    this.gb = false;
    this.bg = false;
    this.otpDivShow = true;
    this.Enq.RegMobile.patchValue(this.Enq.MobileNo.value);
  }













  //START OTP VERIFICATION

public Emp_mob_isvalid: boolean = true;
// RegForm: FormGroup;
relations: any = [];
Pincodedata: any[] = [];
otpdiv: boolean = false;
fieldsdiv: boolean = false;
gb: boolean = false;
bg: boolean = false;
mro: boolean = false;

otpsuccess: any;
captchadiv: boolean = true;
refid: any;
timeLeft: number = 120;

  resend: boolean = false;
  resend1: boolean = false;
  rsenable: boolean = false;

  uid_isvalid: boolean = true;

GenerateOTP() {
  debugger
  this.otpdiv = false;
  this.gb = false;
  this.bg = false;

  this.refid = "";
  this.otpsuccess = "";

  this.fieldsdiv = false;
  this.Emp_mob_isvalid = false;
  this.mro = false;
  if (this.Enq.MobileNo.value.length < 10 || this.Enq.MobileNo.value.length > 10) {
    Swal.fire('warning', "Please enter valid Mobile Number", 'warning');
    return false;
  }
  this.mob_uid_validate(this.Enq.MobileNo.value);
  if (this.Enq.MobileNo.value.length == 10) {
    let first = this.Enq.MobileNo.value.substr(0, 1).toUpperCase();
    if (first != "6" && first != "7" && first != "8" && first != "9") {
      Swal.fire('warning', "Please Enter Valid Mobile Number", 'warning'); return;
    }
  }
  else {
    Swal.fire('warning', "Please Enter Valid Mobile Number", 'warning'); return;
  }
  if (!this.Emp_mob_isvalid) {
    Swal.fire('warning', "Please Enter Valid Mobile Number", 'warning'); return;
  }
debugger;
  this.showloader = true;
  let obj: any = {  "INPUT_02": this.Enq.MobileNo.value, "INPUT_05": this.ip, "INPUT_01": this.Enq.MobileNo.value,  "USER_NAME": this.Enq.MobileNo.value }
  this.service.postDataHome(obj, "GenerateOTP").subscribe(data => {
    this.showloader = false;

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      Swal.fire('success', data.StatusMessage, 'success');
      this.otpdiv = true;
      this.refid = data.RefernceID;
      this.fieldsdiv = false;
      this.gb = false;
      this.bg = true;
      this.otpsuccess = "";

      this.mro = true;
      this.timeLeft = 120;
      this.resend1 = true;
      this.resend = true;
      this.rsenable = false;
      this.captchadiv=false;
      
      this.startTimerOtp();
    }
    else {
      if(data.StatusMessage == "OTP Sending Failed,Please try again...")//"OTP Generation Failed,Please try again...")
      {
        //this.otpdiv = true;
        //this.OtpSendingFailed = true;
        //this.RandomOtp = getRandomInt(100000,999999);
        //Swal.fire('Otp generation failed due to a technical issue!\nPlease enter the temperory otp as "'+ this.RandomOtp +'"');
        Swal.fire('OTP Sending Failed,Please try again...');
        return false;
      }
      else
      {
        Swal.fire('warning', data.StatusMessage, 'warning');
        return;
      }
    }
  },
    error => console.log(error));
}
RandomOtp:any;
OtpSendingFailed:boolean=false;
startTimerOtp() {
  this.timeLeft = 120;

  this.interval = setInterval(() => {
    if (this.timeLeft > 0) {
      this.timeLeft--;
      this.rsenable = false;
    } else {
      this.timeLeft = 0;
      this.resend = true;
      this.rsenable = true;
      this.resend1 = false;

      return;
    }
  }, 1000);
}
mob_uid_validate(mobilephone) {
  if (mobilephone.length === 10)
  {
    this.Emp_mob_isvalid = this.uidservice.validatemob(mobilephone);
  }
  else
  {
    Swal.fire('warning', 'Invalid mobile number', 'warning');
  }
}

ip: any;
  getIPAddress() {
    this.http.get("https://jsonip.com/").subscribe((res: any) => {
      this.ip = res.ip;
    });
  }
VerifyOTP() {
//  const userlogin = this.insertForm.value;
  this.otpdiv = false;
  this.otpsuccess = "";
  this.showloader = true;
  this.fieldsdiv = false;
  let rno=getRandomInt(100000,999999);

  let enc1=this.encr.setOTP(rno);
  let obj: any = {  "INPUT_03": this.refid, "INPUT_02": this.Enq.OTP.value,"INPUT_06": enc1, "INPUT_05": this.ip, "INPUT_01": this.Enq.MobileNo.value, "USER_NAME": this.Enq.MobileNo.value }

  this.service.postDataHome(obj, "VerifyOTP").subscribe(data => {
    this.showloader = false;
    const stcode=data;
  
    if (data.EncryptID == rno) {
      //this.VerifyOTPServerSide();
       Swal.fire('success', "OTP Verified Successfully", 'success');
      this.otpdiv = false;
      this.fieldsdiv = true;
      this.gb = true;
      this.bg = true;
      this.otpsuccess = "1";
      this.resend = false;
      this.timeLeft = 120;
      this.pauseTimeLine();
    }
    else {
      if(this.OtpSendingFailed && this.Enq.OTP.value == this.RandomOtp)
      {
        this.otpdiv = false;
        this.fieldsdiv = true;
        this.gb = true;
        this.bg = true;
        this.otpsuccess = "1";
      }
      else
      {
        Swal.fire('warning','Invalid OTP', 'warning');
        this.otpdiv = true;
        this.otpsuccess = "";
        this.showloader = false;
        this.fieldsdiv = false;
        return;
      }
    }

  },

    error => console.log(error));
}
interval;
pauseTimeLine() {
  clearInterval(this.interval);
}
//END OTP VERIFICATION

}