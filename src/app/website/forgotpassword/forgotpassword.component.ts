import { Component, OnInit, ViewChild } from '@angular/core';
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
import * as shajs from 'sha.js';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/Services/auth.service';
import { Captcha } from 'src/app/Interfaces/login'

@Component({
  selector: 'app-forgotpassword',
  templateUrl: './forgotpassword.component.html',
  styleUrls: ['./forgotpassword.component.css']
})
export class forgotpasswordComponent implements OnInit {
  disableEvent(event: ClipboardEvent) {
    event.preventDefault();
  }
  passwordFieldType: string = 'password';
  eyeIcon: string = 'fa fa-eye';
  togglePasswordVisibility() {
    this.passwordFieldType = this.passwordFieldType === 'password' ? 'text' : 'password';
    this.eyeIcon = this.passwordFieldType === 'password' ? 'fa fa-eye' : 'fa fa-eye-slash';
  }
  passwordFieldType1: string = 'password';
  eyeIcon1: string = 'fa fa-eye';

  togglePasswordVisibility1() {
    this.passwordFieldType1 = this.passwordFieldType1 === 'password' ? 'text' : 'password';
    this.eyeIcon1 = this.passwordFieldType1 === 'password' ? 'fa fa-eye' : 'fa fa-eye-slash';
  }
  constructor(private encr: EncrDecrServiceService, private router: Router, private service: CommonServices, private formBuilder: FormBuilder, private uidservice: AadharValidateService, private http: HttpClient,private authService: AuthService) { }
  get PR() { return this.PwdResetform.controls; }
  PwdResetform: FormGroup;
  otpDivShow: boolean = false;
  ngOnInit(): void {
    this.PwdResetform = this.formBuilder.group({
      EmployeeId: [''],
      MobileNo: [''],
      MobileNoMsk: [''],
      RegMobile: [''],
      OTP: [''],
      NewPassword: ['',[Validators.required,Validators.minLength(8),Validators.maxLength(20),Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,20})/)]],
      CnfPassword: ['',[Validators.required,Validators.minLength(8),Validators.maxLength(20),Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,20})/)]],
      RegMobileView: [''],
      recaptchaReactive:['']
    });
    this.LoadCaptcha();
  }
  showloader: boolean = false;
  LoadMobileNumber() {
    debugger
    if (this.PR.EmployeeId.value.length >= 9) {
      let obj: any = { "INPUT_01": this.PR.EmployeeId.value }
      this.showloader = true;
      this.service.postDataHome(obj, "GetMultiplelocation").subscribe(data => {
        this.showloader = false;
        if (data.StatusCode == "100") {
          this.PR.MobileNo.patchValue(data.Details[0].mobilE_NUMBER);
          this.PR.RegMobile.patchValue(data.Details[0].mobilE_NUMBER);
          this.PR.MobileNoMsk.patchValue((data.Details[0].mobilE_NUMBER == null ? "" : data.Details[0].mobilE_NUMBER).replace(/(\d{1})(.*)(\d{3})/, '$1******$3'));
          this.PR.RegMobileView.patchValue((data.Details[0].mobilE_NUMBER == null ? "" : data.Details[0].mobilE_NUMBER).replace(/(\d{1})(.*)(\d{3})/, '$1******$3'));
          this.otpDivShow = true;
        }
        else {
          this.PR.MobileNo.patchValue("");
          this.PR.MobileNoMsk.patchValue("");
          this.otpDivShow = false;
        }
      },
        error => console.log(error));
    }
    else {
      return;
    }
  }

  ChangePassword() {
    debugger
    if (this.PR.CnfPassword.value != this.PR.NewPassword.value) {
      Swal.fire('warning', "New Password and Confirm Password Must Be Same!", 'warning');
      return;
    }
    const req = new InputRequest();
    req.DIRECTION_ID = "60";
    req.TYPEID = "101";
    req.INPUT_01 = this.PR.EmployeeId.value;
    req.INPUT_02 = shajs('sha256').update(this.PR.NewPassword.value).digest('hex');
    
    req.INPUT_03 = this.capres.idval;
    req.INPUT_04 = this.PR.recaptchaReactive.value;


    if (this.otpsuccess != '1' && this.otpDivShow == true) {
      Swal.fire('warning', "Please verify otp.", 'warning');
      return;
    }
    this.showloader = true;
    this.service.postDataHome(req, "GetScrollNewMessage").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { return; }
      if (data.StatusCode == "100") {
        Swal.fire('success', 'Password Updated Successfully', 'success');
        this.otpsuccess = false;
        this.otpDivShow = false;
        window.location.href = this.service.sidemenuurl + '/Login';
      }
      else {
        if(data.StatusMessage == "Captcha Not allowed!!!Please try Again")
        {
          Swal.fire('warning', data.StatusMessage, 'warning');
        }
        else
        {
          Swal.fire('warning', data.statuS_TEXT, 'warning');
        }
      }
    });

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
    if (this.PR.MobileNo.value.length < 10 || this.PR.MobileNo.value.length > 10) {
      Swal.fire('warning', "Please enter valid Mobile Number", 'warning');
      return false;
    }
    this.mob_uid_validate(this.PR.MobileNo.value);
    if (this.PR.MobileNo.value.length == 10) {
      let first = this.PR.MobileNo.value.substr(0, 1).toUpperCase();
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
    let obj: any = { "INPUT_02": this.PR.MobileNo.value, "INPUT_05": this.ip, "INPUT_01": this.PR.MobileNo.value, "USER_NAME": this.PR.MobileNo.value }
    this.service.postDataHome(obj, "GenerateOTP").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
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
        this.captchadiv = false;

        this.startTimerOtp();
      }
      else {
        if (data.StatusMessage == "OTP Sending Failed,Please try again...")//"OTP Generation Failed,Please try again...")
        {
          this.otpdiv = true;
          this.OtpSendingFailed = true;
          this.RandomOtp = getRandomInt(100000, 999999);
          Swal.fire('Otp generation failed due to a technical issue!\nPlease enter the temperory otp as "' + this.RandomOtp + '"');
        }
        else {
          Swal.fire('warning', data.StatusMessage, 'warning');
          return;
        }
      }
    },
      error => console.log(error));
  }
  RandomOtp: any;
  OtpSendingFailed: boolean = false;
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
    if (mobilephone.length === 10) {
      this.Emp_mob_isvalid = this.uidservice.validatemob(mobilephone);
    }
    else {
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
    let rno = getRandomInt(100000, 999999);
    let enc1 = this.encr.setOTP(rno);
    let obj: any = { "INPUT_03": this.refid, "INPUT_02": this.PR.OTP.value, "INPUT_06": enc1, "INPUT_05": this.ip, "INPUT_01": this.PR.MobileNo.value, "USER_NAME": this.PR.MobileNo.value }
    this.service.postDataHome(obj, "VerifyOTP").subscribe(data => {
      this.showloader = false;
      const stcode = data;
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
        if (this.OtpSendingFailed && this.PR.OTP.value == this.RandomOtp) {
          this.otpdiv = false;
          this.fieldsdiv = true;
          this.gb = true;
          this.bg = true;
          this.otpsuccess = "1";
        }
        else {
          Swal.fire('warning', 'Invalid OTP', 'warning');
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



  capres: Captcha;
  captresponse: Observable<Captcha>;
  imageBase64: string;
  LoadCaptcha(): void {
    this.captresponse = this.authService.Getcaptchload("Captcha");
    this.captresponse.subscribe((res) => {
      this.capres = res;
      this.imageBase64 = this.capres.imgurl;

    });
  }
}