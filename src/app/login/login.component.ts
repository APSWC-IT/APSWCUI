import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FormControl, FormGroup, ReactiveFormsModule, FormBuilder, Validators } from '@angular//forms'
import { BehaviorSubject, from, Observable } from 'rxjs';
import { ThrowStmt } from '@angular/compiler';
import { Captcha, Login } from '../Interfaces/login';
import { map, first } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { ServicesCommonService } from '../services-common.service';
import { AuthService } from 'src/app/Services/auth.service';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { CommonServices } from 'src/app/Services/common.services';
import * as shajs from 'sha.js';
import { AadharValidateService } from '../Services/aadhar-validate.service';
import { getRandomInt } from 'ng-chartjs';
import { EncrDecrServiceService } from '../Services/encr-decr-service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  insertForm: FormGroup;
  loading = false;
  Username: FormControl;
  Password: FormControl;
  Wlocation:FormControl;
  RegMobile:FormControl;
  RegMobileView:FormControl;
  OTP:FormControl;
  recaptchaReactive: FormControl;
  loginModel: Login;
  InputModel: InputRequest;
  captchvalue: string;
  imageBase64: string;
  captresponse: Observable<Captcha>;
  capres: Captcha;
  showloader: boolean = false;
  mldiv:boolean=false;
  constructor(private encr: EncrDecrServiceService,private http: HttpClient, private fb: FormBuilder, private objservice: ServicesCommonService,
    private route: ActivatedRoute, private router: Router, private authService: AuthService, private service: CommonServices,
    private uidservice: AadharValidateService
    ) {this.pauseTimeLine();
      sessionStorage.removeItem('authToken');
      this.logoutstart();


    }


  lattitude: string;
  longitute: string;


  ngOnInit(): void {

    
    
    // Initialize FormGroup using FormBuilder
    this.insertForm = this.fb.group({
      Username: this.Username,
      Password: this.Password,
      Wlocation:this.Wlocation,
      recaptchaReactive: this.recaptchaReactive,
      RegMobile:this.RegMobile,
      OTP:this.OTP,
      RegMobileView:this.RegMobileView
    });

    this.LoadCaptcha();

    this.CheckLocation();
    this.mldiv=false;
    //this.pauseTimeLine();
  }

  Locataion() {

    this.service.getPosition().then(pos => {
      this.longitute = pos.lat;
      this.lattitude = pos.lng;
    });
  }
  Userlocations:any[];
  status:any;
  otpDivShow:boolean=true;
  UChange(event) {
    this.otpsuccess = "0";
    this.gb = false;
    this.bg = false;
    this.status="";
    let userlogin = this.insertForm.value;
    //userlogin.Username == "APSWC0002" || 
    if(userlogin.Username == "APSWC0462" || 
      userlogin.Username == "APSWC0586" ||  
      userlogin.Username == "APSWC0588" || 
      userlogin.Username == "APSWC0002" || 
      userlogin.Username == "APSWC0584" || 
      userlogin.Username == "APSWC0589" || 
      userlogin.Username == "APSWC0505" || 
      userlogin.Username == "APSWC0599")
    {
      this.otpDivShow = false;
    }
    else
    {
      this.otpDivShow = true;
    }
    this.userloginWlocation="";
    this.showloader = true;
    this.Userlocations=[];
    if(userlogin.Username.length >= 9)
    {
    let obj: any = {     "INPUT_01": userlogin.Username,"INPUT_02":shajs('sha256').update(userlogin.Password).digest('hex') }

    this.service.postDataHome(obj, "GetMultiplelocation").subscribe(data => {
      this.showloader = false;
         if (data.StatusCode == "100") {
         if(data.Details.length > 1)
         {
          this.status="1";
          this.Userlocations = data.Details;
          this.insertForm.controls.RegMobile.setValue(data.Details[0].mobilE_NUMBER);
          this.insertForm.controls.RegMobileView.setValue((data.Details[0].mobilE_NUMBER == null ? "" : data.Details[0].mobilE_NUMBER).replace(/(\d{1})(.*)(\d{3})/, '$1******$3'));
          //data.Details[0].mobilE_NUMBER
          this.mldiv=true;
         }
         else{
          this.Userlocations = data.Details;
          this.status="";
          this.insertForm.controls.RegMobile.setValue(data.Details[0].mobilE_NUMBER);
          this.insertForm.controls.RegMobileView.setValue((data.Details[0].mobilE_NUMBER == null ? "" : data.Details[0].mobilE_NUMBER).replace(/(\d{1})(.*)(\d{3})/, '$1******$3'));
          // if(data.Details[0].mobilE_NUMBER == null || data.Details[0].mobilE_NUMBER == "")
          // {

          // }
          // else
          // {
          //   this.insertForm.controls.RegMobile.setValue((data.Details[0].mobilE_NUMBER).replace(/(\d{1})(.*)(\d{3})/, '$1******$3'));
          // }
          //data.Details[0].mobilE_NUMBER
          this.mldiv=false;
          this.showloader = false;
          return;
         }
         
      }
      else{
        this.mldiv=false;
        this.status="";
      }
    }, 
      error => console.log(error));
  }
  else{
    this.mldiv=false;
    this.showloader = false;
    this.status="";
    return;
  }
  }

  CheckLocation() {
    if (navigator.geolocation) {
      this.service.CheckLocation().then(pos => {
        console.log(pos);
        if (pos.state == 'prompt') {
          this.Locataion();
          Swal.fire({
            title: 'APSWC need location access permission for Capturing Attendance...Please click Allow to access!',
            showDenyButton: false,
            showCancelButton: false,
            confirmButtonText: `OK`,

          }).then((result) => {
            if (result.isConfirmed) {
              //Swal.fire('Saved!', '', 'success')
            } else if (result.isDenied) {
              //Swal.fire('Changes are not saved', '', 'info')
            }
          })

          return false;
        }
        if (pos.state == 'denied') {

          this.Locataion();

          Swal.fire({
            title: 'This site has been blocked from accessing your location...!',
            showDenyButton: false,
            showCancelButton: false,
            confirmButtonText: `OK`,

          }).then((result) => {
            if (result.isConfirmed) {
              //Swal.fire('Saved!', '', 'success')
            } else if (result.isDenied) {
              //Swal.fire('Changes are not saved', '', 'info')
            }
          })

          return false;
        }
        if (pos.state == 'granted') {
          //Swal.fire('warning', "granted", 'warning');
          return true;
        }
      });
    }
    else {
      Swal.fire('Geolocation is not supported for this Browser/OS.');
    }

  }


  LoadCaptcha(): void {
    this.captresponse = this.authService.Getcaptchload("Captcha");
    this.captresponse.subscribe((res) => {
      this.capres = res;
      this.imageBase64 = this.capres.imgurl;

    });
  }

  userloginWlocation:any;
  usersectioncode:any;
  locationChange()
  {
    debugger
    let userlogin = this.insertForm.value;
    const selected = this.Userlocations[userlogin.Wlocation];
    this.usersectioncode = selected.sectioN_CODE;
    this.userloginWlocation = selected.worK_LOCATION_CODE;
  }
  onSubmit() {
    let userlogin = this.insertForm.value;

    this.CheckLocation();

    const req = new InputRequest();  
    if (!userlogin.Username) {
      Swal.fire('warning', "Please Enter Username", 'warning');
      return;
    }
    

    if (!userlogin.Password) {
      Swal.fire('warning', "Please Enter Password", 'warning');
      return false;
    }
    if(this.status == "1")
    {
      if(!this.userloginWlocation  || this.userloginWlocation == "0")
      {
        Swal.fire('warning', "Please Select Work Location", 'warning');
        return;
      }
    }
    else{
      this.userloginWlocation="";
    }

    if (!userlogin.recaptchaReactive) {
      Swal.fire('warning', "Please Enter Captcha", 'warning');
      return;
    }

    if(this.otpsuccess != '1' && this.otpDivShow == true)
    {
      Swal.fire('warning', "Please verify otp.", 'warning');
      return false;
    }

   
    req.INPUT_01 = userlogin.Username,
      //req.INPUT_02 = userlogin.Password,
      req.INPUT_02 = shajs('sha256').update(userlogin.Password).digest('hex');
      req.INPUT_03 = this.capres.idval,
     // req.INPUT_03 = shajs('sha256').update(this.capres.idval).digest('hex');
      req.INPUT_04 = userlogin.recaptchaReactive;
      
      req.INPUT_05 = "TEST";
      if(this.status == "1")
      {
      req.INPUT_06=this.userloginWlocation;
      }
      else
      {
        if(this.Userlocations.length == 0)
        {
        // return false;
        
        }
        else  
        {
          req.INPUT_06 = this.Userlocations[0].worK_LOCATION_CODE;
        }
      }
      debugger
      if(this.userloginWlocation == 'H0001')
      { 
        req.INPUT_26 = this.usersectioncode;
      }
      
      req.CALL_SOURCE = "WEB";     
      this.showloader = true;
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/';
    this.authService.login("Login", req)
      .pipe(first())
      .subscribe(
        (data) => {
          this.showloader = false;
          if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
           
           
            this.startTimer();
            console.log(data.Details[0]);
            var userdata = data.Details[0];
            

            // if (userdata.iS_ACTIVE == "1") {
            //   Swal.fire({
            //     title: 'Same User Already Logged In Do you wish to continuee!',
            //     showDenyButton: false,
            //     showCancelButton: false,
            //     confirmButtonText: `OK`,
    
            //   }).then((result) => {
            //     if (result.isConfirmed) {
            //       this.concourntlogin();
            //     } else if (result.isDenied) {
            //       this.loading = false;
            //       this.insertForm.reset();
            //       this.insertForm.setErrors({
            //         invalidLogin: true
            //       });
            //       this.LoadCaptcha();
      
            //     }
            //   })
    
            // }
            // else
            // {
              if (userdata.iS_PASSWORD_CHANGE == "0") {
                this.router.navigate(['/ChangePassword']);
              }
              else {
                if (userdata.logiN_TYPE == "WAREHOUSE") {
                  this.router.navigate(['/UserProfile']);

                }
                else {
                  //this.router.navigate(['/Depositorprofile']);
                  this.router.navigate(['/Login']);
                }
              }
            //}
              
          }
          else {
            this.showloader = false;
            Swal.fire('warning', data.StatusMessage, 'warning');
            this.loading = false;
            //this.insertForm.reset();
            this.insertForm.setErrors({
              invalidLogin: true
            });
            this.LoadCaptcha();

          }
        },
        (error) => {
          this.loading = false;
          this.showloader = false;
          //this.insertForm.reset();
          this.insertForm.setErrors({
            invalidLogin: true
          });
          this.LoadCaptcha();
        });
  }

  interval;
  startTimer() {        
    this.interval = setInterval(() => {
     const req = new InputRequest();  
     req.INPUT_01 = sessionStorage.getItem("logUserCode");    
     req.INPUT_03 = sessionStorage.getItem("Useractive");    
     req.INPUT_04 = sessionStorage.getItem("Captcharval");          
     req.INPUT_05 = "USER_CHECKING";      
     req.CALL_SOURCE = "WEB";      
  
   this.authService.login("Login", req)
     .pipe(first())
     .subscribe(
       (data) => {
         this.showloader = false;
         if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {           
           if (data.Details[0]["count"] == 1) {
             return;
           }
           else {
             debugger;
             Swal.fire('Duplicate Session', "Mutiple Logins Found ..!", 'warning');

             this.pauseTimeLine();
             this.authService.logout();

           }


         }
         else {            

             this.pauseTimeLine();
             this.authService.logout();
             

           }
         
       },
       (error) => {
         
       });


     
   }, 15000);
 }

 pauseTimeLine() {
  clearInterval(this.interval);
}



logoutstart() {
  sessionStorage.removeItem('authToken');
  sessionStorage.removeItem("logUserName");
  sessionStorage.removeItem("logUserfirstName");
  sessionStorage.removeItem("isLoggedIn");
  sessionStorage.removeItem("logUserrole");
  sessionStorage.removeItem("logUserCode");
  sessionStorage.removeItem("logUserisChangePassword");
  sessionStorage.removeItem("logintime");
  sessionStorage.removeItem("logUserSectionID");
  sessionStorage.removeItem("logUserSectionName");
  sessionStorage.removeItem("logUserworkLocationCode");
  sessionStorage.removeItem("logUserworkLocationName");
  sessionStorage.removeItem("UserPermissions");
  sessionStorage.removeItem("logUserAdmin");
  sessionStorage.removeItem("IsPerAdd");
  sessionStorage.removeItem("IsPerUpdate");
  sessionStorage.removeItem("IsPerView");
  sessionStorage.removeItem("logusertype");
  sessionStorage.removeItem("Useractive");
  sessionStorage.removeItem("Captcharval");
  sessionStorage.removeItem("Lastlogin");
  sessionStorage.clear();
 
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
  let userlogin = this.insertForm.value;
  this.otpdiv = false;
  this.gb = false;
  this.bg = false;

  this.refid = "";
  this.otpsuccess = "";

  this.fieldsdiv = false;
  this.Emp_mob_isvalid = false;
  this.mro = false;
  if (userlogin.RegMobile.length < 10 || userlogin.RegMobile.length > 10) {
    Swal.fire('warning', "Please enter valid Mobile Number", 'warning');
    return false;
  }
  this.mob_uid_validate(userlogin.RegMobile);
  if (userlogin.RegMobile.length == 10) {
    let first = userlogin.RegMobile.substr(0, 1).toUpperCase();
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
  let obj: any = {  "INPUT_02": userlogin.RegMobile, "INPUT_05": this.ip, "INPUT_01": userlogin.RegMobile,  "USER_NAME": userlogin.RegMobile }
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
        this.otpdiv = true;
        this.OtpSendingFailed = true;
        this.RandomOtp = getRandomInt(100000,999999);
        Swal.fire('Otp generation failed due to a technical issue!\nPlease enter the temperory otp as "'+ this.RandomOtp +'"');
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
  const userlogin = this.insertForm.value;
  this.otpdiv = false;
  this.otpsuccess = "";
  this.showloader = true;
  this.fieldsdiv = false;
  let rno=getRandomInt(100000,999999);

  let enc1=this.encr.setOTP(rno);
  let obj: any = {  "INPUT_03": this.refid, "INPUT_02": userlogin.OTP,"INPUT_06": enc1, "INPUT_05": this.ip, "INPUT_01": userlogin.RegMobile, "USER_NAME": userlogin.RegMobile }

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
      if(this.OtpSendingFailed && userlogin.OTP == this.RandomOtp)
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
//END OTP VERIFICATION

}
