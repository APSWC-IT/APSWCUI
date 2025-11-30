import { HttpEventType } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import * as $ from "jquery";
import { InputRequest } from 'src/app/Interfaces/employee';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import * as shajs from 'sha.js';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { timer } from 'rxjs';
import { RecaptchaModule, RecaptchaFormsModule } from 'ng-recaptcha';
import { Captcha, Login } from 'src/app/Interfaces/login';
import { AuthService } from 'src/app/Services/auth.service';
import { map, first } from 'rxjs/operators';
import { BehaviorSubject, from, Observable } from 'rxjs';
import * as EmployeeSalaryInputRequest from 'src/app/Interfaces/employee';
import { getRandomInt } from 'ng-chartjs';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
@Component({
  selector: 'app-farmer-registration',
  templateUrl: './farmer-registration.component.html',
  styleUrls: ['./farmer-registration.component.css']
})
export class FarmerRegistrationComponent implements OnInit {

  RUserType: string = sessionStorage.getItem("UserRType");
  public showloader: boolean = true;
  public regsub: boolean = false;
  public docsub: boolean = false;
  public commusubmi: boolean = false;
  public Emp_mob_isvalid: boolean = true;
  RegForm: FormGroup;
  DocForm: FormGroup;
  ComForm: FormGroup;
  PanPattern = "[A-Z]{5}[0-9]{4}[A-Z]{1}";
  states: any = [];
  districts: any = [];
  urlist: any = [];
  nmandals: any = [];
  nvillages: any = [];
  doculist: any = [];
  Userslist: any = [];
  currtab: string = "Reg";
  response: { dbPath: '' };
  userkeyword: string = "name";
  uidstatus: boolean = true;
  uid_isvalid: boolean = true;
  relations: any = [];
  Pincodedata: any[] = [];
  //recaptchaReactive:any;



  otpdiv: boolean = false;
  fieldsdiv: boolean = false;
  gb: boolean = false;
  bg: boolean = false;
  mro: boolean = false;
 //recaptchaReactive: FormGroup;
  captchvalue: string;
  imageBase64: string;
  captresponse: Observable<Captcha>;
  capres: Captcha;
  constructor(private encr: EncrDecrServiceService,private router: Router, private authService: AuthService, private http: HttpClient, private service: CommonServices, private formBuilder: FormBuilder, private uidservice: AadharValidateService) {
    if (!this.RUserType) {
      this.router.navigate(['/Registration']);
    }
  }

  ngOnInit(): void {

    this.RegForm = this.formBuilder.group({
      REGCODE: [''],
      FarType: [null, Validators.required],
      RegName: ['', Validators.required],
      FarAadhaar: ['', Validators.required],
      RegEmail: [''],
      RegMobile: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      userlogin: [''],
      PANNo: [''],
      OTP: [''],
      NState: [null, Validators.required],
      NDistrict: [null, Validators.required],
      NArea: [null, Validators.required],
      NMandal: [null, Validators.required],
      NVillage: [null],
      NHNO: [''],
      NStrName: [''],
      NLandmark: [''],
      NPincode: ['', [Validators.required, Validators.minLength(6)]],
      recaptchaReactive: [''],
     // recaptchaReactive: this.recaptchaReactive,

    });

    this.DocForm = this.formBuilder.group({
      Documents: new FormArray([
        this.formBuilder.group({
          DocID: ['', Validators.required],
          DocName: ['', Validators.required],
          DocType: ['', Validators.required],
          DocPath: ['', Validators.required],
          RegDoc: [''],
          progress: [0],
          message: [''],
        })
      ])
    });

    this.ComForm = this.formBuilder.group({
      NName: ['', Validators.required],
      FAadhaar: [''],
      NAadhaar: ['', Validators.required],
      NRelation: [null, Validators.required],
      NMobile: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      NState: [null, Validators.required],
      NDistrict: [null, Validators.required],
      NArea: [null, Validators.required],
      NMandal: [null, Validators.required],
      NVillage: [null],
      NHNO: [''],
      NStrName: [''],
      NLandmark: [''],
      NPincode: ['', Validators.required],
      recaptchaReactive1: [''],
      Communication: new FormArray([
        this.formBuilder.group({
          CName: ['', Validators.required],
          CDesignation: ['', Validators.required],
          CMobile: ['', [Validators.required, Validators.pattern('[6-9]\\d{9}')]],
          CEmail: [''],

        })
      ])
    });
    this.LoadCaptcha();
    this.LoadDocuList();
    this.LoadStates();
    this.LoadDistricts(); // load districts
    this.LoadurFlags(); // load areas
    this.loaduserlist();
    this.LoadRelations();
    this.getIPAddress();
    this.showloader = false;
  }

  get reg() { return this.RegForm.controls; }
  get doc() { return this.DocForm.controls; }
  get com() { return this.ComForm.controls; }

  get d() { return this.doc.Documents as FormArray; }
  get c() { return this.com.Communication as FormArray; }

  mob_uid_validate(mobilephone) {
    if (mobilephone.length === 10)
      this.Emp_mob_isvalid = this.uidservice.validatemob(mobilephone);
    else if (mobilephone.length === 12)
      this.uid_isvalid = this.uidservice.validatemob(this.reg.FarAadhaar.value);
  }



  uidvalidate(FarAadhaar) {
    debugger;
    if (FarAadhaar.length == 12) {
      this.mob_uid_validate(FarAadhaar);
      this.uidstatus = this.uidservice.validate(this.reg.FarAadhaar.value);
    }
  }

  PincodeDetails() {
    this.Pincodedata = [];
    if (this.reg.NPincode.value.length == "6") {

      this.districts = [];
      this.urlist = [];
      this.nmandals = [];
      this.nvillages = [];
      this.reg.NDistrict.setValue(null);
      this.reg.NArea.setValue(null);
      this.reg.NMandal.setValue(null);
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = this.reg.NPincode.value;
      this.service.postDataHome(req, "GetPincodeDetails").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.Pincodedata = data.Details;

          if (data.Details.length == 1) {
            this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
            this.urlist = data.Details;
            this.nmandals = data.Details;
            this.reg.NDistrict.setValue(data.Details[0].districT_CODE);
            this.reg.NArea.setValue(data.Details[0].id);
            this.reg.NMandal.setValue(data.Details[0].mmC_CODE);
            this.MandalChange('N');

          }
          else {

            const distinctThings = data.Details.filter(
              (thing, i, arr) => arr.findIndex(t => t.districT_CODE === thing.districT_CODE) === i
            );
            for (let i = 0; i < distinctThings.length; i++) {
              distinctThings[i].districT_NAME_ENG = distinctThings[i]['districT_NAME'];
              delete distinctThings[i].districT_NAME;
            }
            const distinctRU = data.Details.filter(
              (thing, i, arr) => arr.findIndex(t => t.id === thing.id) === i
            );

            this.districts = distinctThings;
            this.urlist = distinctRU;
          }

        }
        else {

          this.LoadDistricts();
          this.LoadurFlags();
        }


      },
        error => console.log(error));
    }


  }

  NPincodeDetails() {
    this.Pincodedata = [];
    if (this.com.NPincode.value.length == "6") {

      this.districts = [];
      this.urlist = [];
      this.nmandals = [];
      this.nvillages = [];
      this.com.NDistrict.setValue(null);
      this.com.NArea.setValue(null);
      this.com.NMandal.setValue(null);
      this.showloader = true;
      const req = new InputRequest(); 
      req.INPUT_01 = this.com.NPincode.value;
      this.service.postDataHome(req, "GetPincodeDetails").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.Pincodedata = data.Details;

          if (data.Details.length == 1) {
            this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
            this.urlist = data.Details;
            this.nmandals = data.Details;
            this.com.NDistrict.setValue(data.Details[0].districT_CODE);
            this.com.NArea.setValue(data.Details[0].id);
            this.com.NMandal.setValue(data.Details[0].mmC_CODE);
            this.NMandalChange('N');

          }
          else {

            const distinctThings = data.Details.filter(
              (thing, i, arr) => arr.findIndex(t => t.districT_CODE === thing.districT_CODE) === i
            );
            for (let i = 0; i < distinctThings.length; i++) {
              distinctThings[i].districT_NAME_ENG = distinctThings[i]['districT_NAME'];
              delete distinctThings[i].districT_NAME;
            }

            const distinctRU = data.Details.filter(
              (thing, i, arr) => arr.findIndex(t => t.id === thing.id) === i
            );
            this.districts = distinctThings;
            this.urlist = distinctRU;
          }

        }
        else {

          this.LoadDistricts();
          this.LoadurFlags();
        }


      },
        error => console.log(error));
    }


  }

  FarmerTypeChange(ftype) {
    this.d.reset();
    this.d.clear();
    if (ftype == "1") {
      let fardoclist = this.doculist.filter(doc => doc.iteM_ID != '4')
      this.FillDocDetails(fardoclist);
    }
    else if (ftype == "2") {
      let fardoclist = this.doculist.filter(doc => doc.iteM_ID != '5')
      this.FillDocDetails(fardoclist);
    }

  }
  LoadCaptcha(): void {
    this.captresponse = this.authService.Getcaptchload("Captcha");
    this.captresponse.subscribe((res) => {
      this.capres = res;
      this.imageBase64 = this.capres.imgurl;

    });
  }
  loaduserlist(): void {
    this.showloader = true;
    const req = new InputRequest(); 
    this.service.postDataHome(req, "GetExistingUser_Details").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Userslist = data.Details;
      }
    },
      error => console.log(error));
  }

  UserSelect(event): void {
    this.reg.RegName.setValue("");
  }

  AddCommu() {
    this.c.push(this.formBuilder.group({
      CName: ['', Validators.required],
      CDesignation: ['', Validators.required],
      CMobile: ['', [Validators.required, Validators.pattern('[6-9]\\d{9}')]],
      CEmail: [''],

    }));
  }

  RemoveCommu(index) {
    this.c.removeAt(index);
  }


  UserRegistration() {
debugger;
    this.regsub = true;

    if (this.otpsuccess != "1") {
      Swal.fire('warning', "Please Verify Mobile Number", 'warning');
      return false;
    }

    // stop here if form is invalid
     if (this.RegForm.invalid || !this.Emp_mob_isvalid || !this.uidstatus) {
       return false;
     }

    if (this.reg.NArea.value == 'R' && !this.reg.NVillage.value) {
      Swal.fire('warning', "Please Select Village", 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest(); 
    req.INPUT_01 = this.RUserType;
    req.INPUT_02 = this.reg.RegName.value;
    req.INPUT_03 = this.reg.RegEmail.value;
    req.INPUT_04 = this.reg.RegMobile.value;
    req.INPUT_05 = this.reg.PANNo.value;
    req.INPUT_06 = this.reg.NState.value;
    req.INPUT_07 = this.reg.NDistrict.value;
    req.INPUT_08 = this.reg.NMandal.value;
    req.INPUT_09 = this.reg.NVillage.value;
    req.INPUT_10 = this.reg.NArea.value;
    req.INPUT_11 = this.reg.NHNO.value;
    req.INPUT_12 = this.reg.NStrName.value;
    req.INPUT_13 = this.reg.NLandmark.value;
    req.INPUT_14 = this.reg.NPincode.value;
    req.INPUT_15 = this.reg.FarType.value;
    req.INPUT_16 = this.reg.FarAadhaar.value;
    req.INPUT_17 = shajs('sha256').update("APSWC@123").digest('hex');

    req.USER_NAME = this.reg.RegMobile.value;
    req.CALL_SOURCE = "WEB";

    this.service.postDataHome(req, "SaveRegistrationDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.reg.REGCODE.setValue(result.registratioN_ID);
          Swal.fire('success', "Registration Details Saved Successfully !!! , Registration ID :" + result.registratioN_ID, 'success');
          this.currtab = "Doc";
          $("#doctab").addClass("active");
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

  SaveDocDetails() {
    this.docsub = true;
    for (let i = 0; i < this.d.length; i++) {
      if (!this.d.value[i].DocPath) {
        Swal.fire('warning', "Please Upload all Required Documents", 'warning');
        return false;
      }
    }
    if (this.DocForm.invalid) {
      return false;
    }

    if (!this.reg.REGCODE.value) {
      Swal.fire('warning', "Please submit registration first", 'warning');
      return false;
    }

    let idslist: string[] = [];
    let pathlist: string[] = [];
    let typelist: string[] = [];

    for (let i = 0; i < this.d.length; i++) {
      if (!this.d.value[i].DocPath) {
        Swal.fire('warning', "Please Upload all Required Documents", 'warning');
        return false;
      }
      idslist.push(this.d.value[i].DocID);
      pathlist.push(this.d.value[i].DocPath);
      typelist.push(this.d.value[i].DocType);
    }

    const req = new InputRequest(); 
    req.INPUT_01 = this.reg.REGCODE.value;
    req.INPUT_02 = idslist.join(',');
    req.INPUT_03 = pathlist.join(',');
    req.INPUT_04 = typelist.join(',');

    req.USER_NAME = this.reg.REGCODE.value;
    req.CALL_SOURCE = "WEB";

    this.service.postDataHome(req, "SaveRegDocDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Document Upload Details Saved Successfully !!!", 'success');
          this.currtab = "Com";
          this.uidstatus = true;
          this.Emp_mob_isvalid = true;
          this.captchadiv=true;
          this.LoadCaptcha();
          $("#commtab").addClass("active");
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

  SaveCommDetails() {
    this.commusubmi = true;

    if (this.ComForm.invalid) {
      return false;
    }

    if (!this.reg.REGCODE.value) {
      Swal.fire('warning', "Please submit registration first", 'warning');
      return false;
    }

    if (!this.Emp_mob_isvalid) {
      return false;
    }

    if (this.com.NArea.value == 'R' && !this.com.NVillage.value) {
      Swal.fire('warning', "Please Select Village", 'warning');
      return false;
    }

    if (this.reg.FarAadhaar.value == this.com.NAadhaar.value) {
      Swal.fire('warning', "Farmer Aadhaar No & Nominee Aadhaar No Should not be Equal.", 'warning');
      return false;
    }

    let namelist: string[] = [];
    let desilist: string[] = [];
    let moblist: string[] = [];
    let mailist: string[] = [];

    for (let i = 0; i < this.c.length; i++) {
      namelist.push(this.c.value[i].CName);
      desilist.push(this.c.value[i].CDesignation);
      moblist.push(this.c.value[i].CMobile);
      mailist.push(this.c.value[i].CEmail);
    }

    const req = new InputRequest(); 
    req.INPUT_01 = this.reg.REGCODE.value;
    req.INPUT_02 = namelist.join(',');
    req.INPUT_03 = desilist.join(',');
    req.INPUT_04 = moblist.join(',');
    req.INPUT_05 = mailist.join(',');

    req.INPUT_06 = this.com.NName.value;
    req.INPUT_07 = this.com.NAadhaar.value;
    req.INPUT_08 = this.com.NRelation.value;
    req.INPUT_09 = this.com.NMobile.value;
    req.INPUT_10 = this.com.NState.value;
    req.INPUT_11 = this.com.NDistrict.value;
    req.INPUT_12 = this.com.NMandal.value;
    req.INPUT_13 = this.com.NVillage.value;
    req.INPUT_14 = this.com.NHNO.value;
    req.INPUT_15 = this.com.NArea.value;
    req.INPUT_16 = this.com.NStrName.value;
    req.INPUT_17 = this.com.NLandmark.value;
    req.INPUT_18 = this.com.NPincode.value;
    req.INPUT_20 =  this.capres.idval;
    req.INPUT_21 =  this.com.recaptchaReactive1.value;

    req.USER_NAME = this.reg.REGCODE.value;
    req.CALL_SOURCE = "WEB";

    this.service.postDataHome(req, "SaveFarCommuDetails").subscribe((data) => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Communication Details Saved Successfully !!!", 'success');
          this.captchadiv=false;
          this.com.recaptchaReactive1.value.setValue('');
          this.router.navigate(['/Registration'])

        }
        else {
          this.LoadCaptcha();
          this.com.recaptchaReactive1.value.setValue('');
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }

      }
      else
      this.LoadCaptcha();
      this.com.recaptchaReactive1.setValue('');
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  LoadDocuList() {
    this.showloader = true;
    let obj: any = {  "INPUT_01": this.RUserType }

    this.service.postDataHome(obj, "GetReqDocByReg").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.doculist = data.Details;
        //this.FillDocDetails(this.doculist);
        //this.FarmerTypeChange("2");
      }

    },
      error => console.log(error));
  }

  FillDocDetails(docdata: any) {
    this.d.reset();
    this.d.clear();
    for (let i = 0; i < docdata.length; i++) {
      //if (i != 0) {
      this.d.push(this.formBuilder.group({
        DocID: ['', Validators.required],
        DocName: ['', Validators.required],
        DocType: ['', Validators.required],
        DocPath: ['', Validators.required],
        RegDoc: [''],
        progress: [0],
        message: [''],
      }));
      //}

      this.d.controls[i].patchValue({
        DocID: docdata[i].iteM_ID,
        DocName: docdata[i].iteM_NAME
      });

    }
  }

  uploadFile(event, index: number) {

    if (event.target.files && event.target.files[0]) {
      let indx: number = index;
      this.d.controls[indx].patchValue({ progress: 0, message: '', DocType: '' });
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;
      let doctype = "";
      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF' && filetype != 'image/jpeg' && filetype != 'image/png') {
        Swal.fire('info', 'Please upload jpeg,jpg,png,pdf files only', 'info');
        return false;
      }

      if (filetype != 'image/jpeg' || filetype != 'image/png')
        doctype = 'IMAGE';
      else
        doctype = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "Farmer Registration");
      formData.append('category', this.d.value[indx].DocName);

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.type === HttpEventType.UploadProgress)
            this.d.controls[indx].patchValue({ progress: Math.round(100 * event.loaded / event.total) });
          else if (event.type === HttpEventType.Response) {
            this.d.controls[indx].patchValue({ message: 'Upload success.' });
            this.d.controls[indx].patchValue({ DocType: doctype });
            this.uploadFinished(event.body, indx);
          }

        });
    }
  }

  public createImgPath = (serverPath: string) => {
    return `${this.service.filebaseUrl.replace("api/FilesUpload", "")}${serverPath}`;
  }

  public uploadFinished = (event, indx) => {
    //alert(event.dbPath);
    this.d.controls[indx].patchValue({ DocPath: event.fullPath });
    //this.response = event.dbPath;
    //alert(this.response.dbPath)
  }

  LoadStates() {
    this.service.getDataHome("GetStates").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.states = data.Details;
      }

    },
      error => console.log(error));
  }

  LoadDistricts() {
    this.service.getDataHome("GetDistricts").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.districts = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadurFlags() {
    this.service.getDataHome("GetAreaTypes").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.urlist = data.Details;

      }

    },
      error => console.log(error));
  }

  DistrictChange(type: string) {
    this.nmandals = [];
    this.nvillages = [];
    this.reg.NMandal.setValue(null);
    this.reg.NVillage.setValue(null);
    if (this.reg.NDistrict.value && this.reg.NArea.value) {
      this.LoadMandals(this.reg.NDistrict.value, this.reg.NArea.value)
    }
  }

  NDistrictChange(type: string) {
    this.nmandals = [];
    this.nvillages = [];
    this.com.NMandal.setValue(null);
    this.com.NVillage.setValue(null);
    if (this.com.NDistrict.value && this.com.NArea.value) {
      this.NLoadMandals(this.com.NDistrict.value, this.com.NArea.value)
    }
  }

  LoadMandals(distval: string, areaval: string) {
    this.showloader = true;

    const req = new InputRequest(); 
    req.INPUT_01 = areaval;
    req.INPUT_02 = distval;

    this.service.postDataHome(req, "GetMandlas").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.nmandals = data.Details;
      }

    },
      error => console.log(error));
  }

  NLoadMandals(distval: string, areaval: string) {
    this.showloader = true;

    const req = new InputRequest(); 
    req.INPUT_01 = areaval;
    req.INPUT_02 = distval;

    this.service.postDataHome(req, "GetMandlas").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.nmandals = data.Details;
      }

    },
      error => console.log(error));
  }

  MandalChange(type: string) {
    this.nvillages = [];
    this.reg.NVillage.setValue(null);
    if (this.reg.NDistrict.value && this.reg.NMandal.value) {
      this.LoadVillages(this.reg.NDistrict.value, this.reg.NMandal.value)
    }
  }

  NMandalChange(type: string) {
    this.nvillages = [];
    this.com.NVillage.setValue(null);
    if (this.com.NDistrict.value && this.com.NMandal.value) {
      this.LoadVillages(this.com.NDistrict.value, this.com.NMandal.value)
    }
  }

  LoadVillages(distval: string, manval: string) {
    this.showloader = true;
    let obj: any = { "INPUT_02": distval, "INPUT_03": manval }

    this.service.postDataHome(obj, "GetVillages").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.nvillages = data.Details;
      }

    },
      error => console.log(error));
  }

  captchadiv: boolean = true;
  refid: any;
  GenerateCaptcha() {
    this.otpdiv = false;
    this.showloader = false;
    this.LoadCaptcha();
    Swal.fire('success', "Captcha Verified Successfully", 'success');
  }

  GenerateOTP() {
    this.otpdiv = false;
    this.gb = false;
    this.bg = false;

    this.refid = "";
    this.otpsuccess = "";

    this.fieldsdiv = false;
    this.Emp_mob_isvalid = false;
    this.mro = false;
    if (this.reg.RegMobile.value.length < 10 || this.reg.RegMobile.value.length > 10) {
      Swal.fire('warning', "Please enter valid Mobile Number", 'warning');
      return false;
    }
    this.mob_uid_validate(this.reg.RegMobile.value);
    if (this.reg.RegMobile.value.length == 10) {
      let first = this.reg.RegMobile.value.substr(0, 1).toUpperCase();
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
    let obj: any = {  "INPUT_02": this.reg.RegMobile.value, "INPUT_05": this.ip, "INPUT_01": this.reg.RegMobile.value,  "USER_NAME": this.reg.RegMobile.value }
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
        
        this.startTimer();
      }
      else {
        
        Swal.fire('warning', data.StatusMessage, 'warning');
        
        
        
        
         return;
      }

    },
      error => console.log(error));
  }
  ip: any;
  getIPAddress() {
    this.http.get("https://jsonip.com/").subscribe((res: any) => {
      this.ip = res.ip;
    });
  }
  otpsuccess: any;

  VerifyOTP() {
    this.otpdiv = false;
    this.otpsuccess = "";
    this.showloader = true;
    this.fieldsdiv = false;
    let rno=getRandomInt(100000,999999);

    let enc1=this.encr.setOTP(rno);
    let obj: any = {  "INPUT_03": this.refid, "INPUT_02": this.reg.OTP.value,"INPUT_06": enc1, "INPUT_05": this.ip, "INPUT_01": this.reg.RegMobile.value, "USER_NAME": this.reg.RegMobile.value }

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
        Swal.fire('warning','Invalid OTP', 'warning');
        this.otpdiv = true;
        this.otpsuccess = "";
        this.showloader = false;
        this.fieldsdiv = false;
        return;
      }

    },

      error => console.log(error));
  }

  LoadRelations() {
    this.service.getDataHome("GetRelations").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.relations = data.Details;

      }

    },
      error => console.log(error));
  }
  VerifyOTPServerSide() {
    let obj: any = {  "INPUT_03": this.refid, "INPUT_02": this.reg.OTP.value, "INPUT_05": this.ip, "INPUT_01": this.reg.RegMobile.value, "USER_NAME": this.reg.RegMobile.value }


    this.service.postDataHome(obj, "OTPVerServerV0VC").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.otpdiv = true;
        this.otpsuccess = "";
        this.showloader = false;
        this.fieldsdiv = false;
        return;
      }

    },

      error => console.log(error));

  }
  timeLeft: number = 120;

  resend: boolean = false;
  resend1: boolean = false;
  rsenable: boolean = false;
  interval;

  pauseTimeLine() {
    clearInterval(this.interval);
  }
  startTimer() {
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



}
