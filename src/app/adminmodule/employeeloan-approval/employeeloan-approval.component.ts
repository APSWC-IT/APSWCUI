import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControlName } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { HttpEventType } from '@angular/common/http';
import { EmployeeSalaryInputRequest, InputRequest } from 'src/app/Interfaces/employee';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { OFFICERAPPREJBUTTONRendererComponent } from 'src/app/custome-directives/OfficerApproveRejectbutton-renderer.component';
import { swalProviderToken } from '@sweetalert2/ngx-sweetalert2/lib/di';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { analyzeAndValidateNgModules } from '@angular/compiler';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';
@Component({
  selector: 'app-employeeloan-approval',
  templateUrl: './employeeloan-approval.component.html',
  styleUrls: ['./employeeloan-approval.component.css']
})
export class EmployeeloanApprovalComponent implements OnInit {
  totalmonthsinterset: any;
  apprrejdiv:boolean=false;
  inst2button: any;
  othbtn: boolean = false;
  Installmentamount: boolean = false;
  inst1button: boolean = false;
  homeloan: boolean = false;
  otherloans: boolean = false;
  type: any;
  progress1: number = 0;
  apprtype: any;
  preview: string = "";
  seldocpath1: any;
  seldoctype1: string = "";
  seldoccat1: string = "";

  submitbutton: boolean = false;
  array2 = [];
  values = [];
  installmenttxtb: boolean = false;
  tokens: any;
  Loanmonth: any;
  frameworkComponents: any;
  NgbDateStruct: any;
  forwardeddivs: boolean = true;
  Loantype: any;
  frameworkComponents1: any;
  frameworkComponents2: any;
  frameworkComponents4: any;
  array = [];
  public components1;
  public components2;
  progressbar: boolean = false;
  progressbar2: boolean = false;
  message: string = "";
  message2: string = "";
  employeecode = "";
  emimonths = 0;
  UploadDocType: string = "";
  UploadDocPath: string = "";
  progress: number = 0;
  progress2: number = 0;

  submitted: boolean = false;
  showloader: boolean = false;
  gridColumnApi: any = [];
  message1: string = "";
  Loantypes: any;
  gridApi: any = [];
  gridApi4:any=[];
  gridApi1: any = [];
  gridApi2: any = [];
  gridColumnApi1: any = [];
  gridColumnApi4: any = [];
  gridColumnApi2: any = [];
  tokens1: any;
  tokens2:any;
  btntype: any;
  cl: any;
  requestcode: any;
  lastamount: any;
  istallmenttotal: any;
  empaddarray: any;
  installmentvalue = [];
  install: boolean = false;
  public rowseledted: object;
  
  public defaultColDef;




  loguseradmin: string = sessionStorage.getItem("logUserAdmin");

  logUserrole: string = sessionStorage.getItem("logUserrole");
  Worklocname = sessionStorage.getItem("logUserworkLocationName");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  SecCode: string = sessionStorage.getItem("logUserSectionID");
  
  Secname: string = sessionStorage.getItem("logUserSectionName");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  Worklocttype: string = sessionStorage.getItem("logUserworkLocationtype");  
  

  public components;
  public components4;
  @ViewChild('TaxPaymentModal') TaxPaymentModal: ModalDirective;
  @ViewChild('LoanApprovalModal') public LoanApprovalModal: ModalDirective;
  @ViewChild('LoanRejectModal') public LoanRejectModal: ModalDirective;
  @ViewChild('mrPreviewModal') public mrPreviewModal: ModalDirective;
  @ViewChild('historyempModal') public historyempModal: ModalDirective;

  @ViewChild('DsApprovalModal') public DsApprovalModal: ModalDirective;
  @ViewChild('viewempModal') public viewempModal: ModalDirective;
  @ViewChild('loansempModal') public loansempModal: ModalDirective;
  @ViewChild('viewPreviewModal') public viewPreviewModal: ModalDirective;
  
  @ViewChild('FilesList') public FilesList: ModalDirective;

  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('mrPreviewreqModal') public mrPreviewreqModal: ModalDirective;
  @ViewChild('apprModal') public apprModal: ModalDirective;
  @ViewChild('SendApprovalModal') public SendApprovalModal: ModalDirective;
  
  @ViewChild('apprModal1') public apprModal1: ModalDirective;
  @ViewChild('cancelapprModal') public cancelapprModal: ModalDirective;
  
  
  @ViewChild('name') inputName: ElementRef;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    { headerName: 'Request Id', maxWidth: 150, field: 'reQ_CODE', cellRenderer: 'actionrender' },

    // {
    //   headerName: 'Request Id',width:250,field: 'reQ_CODE',onCellClicked: this.makeCellClicked.bind(this),
    //   cellRenderer: function (params) {
    //     return '<u style="color:blue">' + params.value + '</u>'
    //   }
    { headerName: 'From Department', width: 250, field: 'department' },
    { headerName: 'Requested Date', width: 250, field: 'loaN_REQ_DATE' },
    { headerName: 'Payment Status', width: 250, field: 'paymenT_STATUS_TEXT' },
    { headerName: 'Status', width: 250, field: 'statuS_TEXT' },
    
    // {
    //   headerName: 'History', width: 250, floatingFilter: false, field: 'status', cellRenderer: 'buttonRenderer',
    //   //       cellRendererParams: {
    //   // //        editClick: this.EditEmployee.bind(this),
    //   //         historyClick: this.History.bind(this),
    //   //   //      viewClick: this.viewdata.bind(this),
    //   //       },
    // }

  ];
 
  approvalstatus: any; Uploadby: any; Sactamt: any; empcode: any; Loantpe: any; reqamount: any; month: any; Status: any; remarks: any;
  bankholname: any; accno: any; ifsc: any; bankbranch: any; bankname: any; reqid: any;
  LoanApprovalpreviewForm = this.formBuilder.group({
    photo: [''],
    checkbx: [''],
    instlno: [''],
    offloanamount: [''],
    Rateofinterest: [''],
    otherRegDoc: [''],
    offmonths: [''],
    offremarks: [''],
    totalamtwtinterest: [''],
    Monthamount: [''],
    intermonths: [''],
    monthlyamtflr: [''],
    interestmonthlycalC: [''],
    chkDate: [''],
    RegDoc: [''],
    insta1oanamount: [''],
    install1remarks: [''],
    instal2remarks: [''],
    inst2months: [''],
    inst2RegDoc: [''],
    chkinstall2Date: [''],
    inst2DocPath: [''],
    DocPath: [''],
    INSTDocPath: [''],
    insta2oanamount: [''],
    inst1button: [''],
    ttinstamount: [''],
    monthlyamtpaid: [''],
    totoanamount: [''],
    homeinstmonths: [''],
    hmeinterestmonthlycalC: [''],
    hmeinterestpaisacalC: [''],
    offname: [''],
    otherDocPath: [''],
    chkothrDate: [''],
    monthlyamtpaisa: [''],
    mdApproverej:[''],
    medWorkLocType:[''],
    medSectionName:[''],
    medDesigName:[''],
    demOffName:[''],
    medoffremarks:['']
  });

  LocationChange1() {


    this.LoadSections1();

}
hideviewModal(){
  this.viewPreviewModal.hide();
}

sectionchange1() {
  this.Designationlist = [];
  this.LoanApprovalpreviewForm.controls.medDesigName.setValue('');
  this.LoanApprovalpreviewForm.controls.demOffName.setValue('');
  this.getdesignations1();
  //this.nameslist();

}
ClosesendEditModal()
{
  this.sendApprovalform.reset();
this.SendApprovalModal.hide();
}
LoadSections1() 
{
  this.sections=[];
  const req=new InputRequest();
  req.INPUT_01=this.LoanApprovalpreviewForm.controls.medWorkLocType.value;
  this.service.postData(req, "Getregionsections").subscribe(data => {

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.sections = data.Details;

    }

  },
    error => console.log(error));
}

desigchange1()
{
  this.loadofficers1();
}

loadofficers1() {

  this.Offersli = []; 
  this.LoanApprovalpreviewForm.controls.demOffName.setValue('');
  this.showloader = true;
  const req = new InputRequest();  
  req.TYPEID = "DD_DESIGNATION";
  req.INPUT_01 = this.LoanApprovalpreviewForm.controls.medDesigName.value;
  req.INPUT_02=this.LoanApprovalpreviewForm.controls.medSectionName.value;
req.INPUT_03=this.LoanApprovalpreviewForm.controls.medWorkLocType.value;
  req.USER_NAME = this.logUsercode;
  this.service.postData(req, "GetFamilynames").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.Offersli = data.Details;
    }
    else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
      this.Offersli = null;
    }
  },
    error => console.log(error));
}

  loantpe: any; lonamount: any;PFADV:any; loanname:any;
  Previewfunction()
  {
          const req = new InputRequest();  
  
    this.submitted=true;
  
    if (this.EmployeeLoanrequestForm.invalid) 
    {
      return;
  }
  
  if(!this.reg.DocPath.value)
    {
      Swal.fire('info', "Please Upload Document", 'info');
      return false;
    }
    if (this.EmployeeLoanrequestForm.controls.check.value == "" || this.EmployeeLoanrequestForm.controls.check.value == null || this.EmployeeLoanrequestForm.controls.check.value == undefined) {
      Swal.fire("info", "Please Select the checkbox", "info");
      this.showloader = false;
      return false;
    }
    for(var i=0;i<=this.Loantypes.length-1;i++)
{
if(this.EmployeeLoanrequestForm.controls.Loantype.value==this.Loantypes[i].iteM_ID)
{
  this.loanname=this.Loantypes[i].iteM_NAME;

}

}
   this.loantpe= this.reg.Loantype.value;
   this.lonamount= this.reg.loanAmount.value;
   this.PFADV= this.EmployeeLoanrequestForm.controls.PFADVNC.value;
   this.remarks=  this.reg.LoanRemarks.value;
   this.mrPreviewreqModal.show();
}


get reg() { return this.EmployeeLoanrequestForm.controls }


  doctype: any;
 uploadFile(event) {
    this.seldocpath1 = "";
    this.seldoctype1 = "";
    if (event.target.files && event.target.files[0]) {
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

      this.seldoccat1 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype1 = 'IMAGE';
      else
        this.seldoctype1 = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype1 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat1);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath1 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath1 = reader.result as string;
          this.preview = this.seldocpath1;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file123', fileToUpload, fileToUpload.name);
      formData.append('pagename', "Employeeloanapproval");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath1 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
          if (event.type === HttpEventType.UploadProgress)
            this.progress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.message = 'Upload success.'
            this.uploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }

        });
    }
  }
  public uploadFinished = (event) => {
    this.LoanApprovalpreviewForm.controls.DocPath.setValue(event.fullPath);
  }


  public uploadFinished1 = (event) => {

    this.LoanApprovalpreviewForm.controls.INSTDocPath.setValue(event.fullPath);


  }
  UploadFilesDD: any;
  EmployeepreviewrequestForm = this.formBuilder.group
  ({
    empWorkLocType:[''],
    empSectionName:[''],
    empDesigName:[''],
    empOffName:[''],
    LoanRemarks:[''],
    PROCEDING_DATE:[''],
    Priority:[''],
    action:[''],
  });

  Submitcchange() {

  }
  hideDetailList() {
    this.DetailList.hide();

  }
  Sumbitreqfun() {

    this.apprModal.show();
  }

  Taxclick()
  {
    this.submitted=false;
    this.EmployeeLoanrequestForm.reset();
    this.EmployeeLoanrequestForm.controls.PFADVNC.setValue('');
    this.EmployeeLoanrequestForm.controls.Loantype.setValue('');
    this.TaxPaymentModal.show();
    this.EmployeeLoanrequestForm.controls.LoanMonths.setValue('');
    this.Getbankaccountdetails();
    this.getloansdata(this.logUsercode);
  }
  Bankaccountdetails: any; bankholdername: any; accnumber: any; ifsccode: any;branchname:any;
  Getbankaccountdetails()
   {
     this.showloader = true;
    const req=new InputRequest();
  req.INPUT_01=this.logUsercode;
     this.service.postData(req, "GetBankdetails").subscribe(data => {
       this.showloader = false;
       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
         this.Bankaccountdetails = data.Details;
         this.bankholdername=this.Bankaccountdetails[0].accounT_HOLDER_NAME;
         this.EmployeeLoanrequestForm.controls. Bankholdername.setValue(this.bankholdername);
         this.accnumber=this.Bankaccountdetails[0].accounT_NUMBER;
         this.EmployeeLoanrequestForm.controls.Accno.setValue(this.accnumber);
         this.branchname=this.Bankaccountdetails[0].banK_BRANCH;
         this.EmployeeLoanrequestForm.controls.Branchname.setValue(this.accnumber);
         this.bankname=this.Bankaccountdetails[0].banK_NAME;
         this.EmployeeLoanrequestForm.controls.Bankname.setValue(this.bankname);
         this.ifsccode=this.Bankaccountdetails[0].ifsC_CODE;
         this.EmployeeLoanrequestForm.controls.Ifsccode.setValue(this.ifsccode);
         this.TaxPaymentModal.show();
         }
       else {
         this.showloader = false;
         this.Bankaccountdetails=[];
         Swal.fire("info","Please Update the bank Details in Employee Details Portal ","info");
         this.TaxPaymentModal.hide();
       }
     },
       error => console.log(error));
  }
   
    uploadFile1(event) {
    this.seldocpath1 = "";
    this.seldoctype1 = "";
     if(event.target.files && event.target.files[0]) {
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

      this.seldoccat1 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype1 = 'IMAGE';
      else
        this.seldoctype1 = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype1 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat1);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath1 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath1 = reader.result as string;
          this.preview = this.seldocpath1;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file2', fileToUpload, fileToUpload.name);
      formData.append('pagename', "Employeeloanapproval");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath1 = '';
            this.progressbar2 = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
          if (event.type === HttpEventType.UploadProgress)
            this.progress2 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.message2 = 'Upload success.'
            this.uploadFinished1(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar2 = true;
          }
        }

        });
    }
  }

  showDocpath: any;
  decryptFile1(filepath) {
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {
          const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
          const blobUrl = URL.createObjectURL(blob);
          this.hrefdata = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        },
          error => {
            console.log(error);
            this.showDocpath = "";
          });
    }
    else
      this.showDocpath = "";
  }
  uri: any;
  ShowFiles(val, mimer, num, name) {
    this.showloader = true;
    this.digiservice.ShowFiles(val, mimer, num, name, this.Accesstoken, (a, b) => {
      this.Docpath = a;
      this.decryptFile1(this.Docpath);
      this.uri = b;
      this.Authstatus = "1";
      this.viewbtnname = name.substring(0, 5);
      this.FilesList.hide();
      this.showloader = false;
    });
  }
  Cancelclick()
  {
  this.reloadCurrentRoute();
  }
  hidemesgModal()
  {
    this.apprModal.hide();
  }
  OKclick()
  {
    this.showloader = true;
      
    const req = new InputRequest();  
  
    req.INPUT_01 = this.logUsercode;//rowsleted.tokeN_ID this.dep.TokenNo.value;
    req.INPUT_02 = this.EmployeeLoanrequestForm.controls.Loantype.value;
    req.INPUT_03 = this.EmployeeLoanrequestForm.controls.LoanMonths.value;
    req.INPUT_04 = this.EmployeeLoanrequestForm.controls.loanAmount.value; //Receipt Out
    //  req.INPUT_05= this.EmployeeLoanrequestForm.controls.DocPath.value;
  if(this.Authstatus==0){
      req.INPUT_05=this.EmployeeLoanrequestForm.controls.DocPath.value;
    }
    if(this.Authstatus==1){
      req.INPUT_05=this.Docpath;
  
    }
    req.INPUT_06= this.EmployeeLoanrequestForm.controls.LoanRemarks.value;
    req.INPUT_07= this.logUserrole;
    req.INPUT_08=this.EmployeeLoanrequestForm.controls.Bankname.value;
    req.INPUT_09=this.EmployeeLoanrequestForm.controls.Branchname.value;
    req.INPUT_10=this.EmployeeLoanrequestForm.controls.Accno.value;
    req.INPUT_11=this.EmployeeLoanrequestForm.controls.Ifsccode.value;
    req.INPUT_12=this.EmployeeLoanrequestForm.controls.Bankholdername.value;
    req.INPUT_13=this.EmployeeLoanrequestForm.controls.PFADVNC.value;
    req.INPUT_14=this.Worklocttype;
    req.INPUT_15=this.SecCode;
    req.INPUT_16=this.logUsercode;
    req.INPUT_17=this.EmployeepreviewrequestForm.controls.empWorkLocType.value;
    req.INPUT_18=this.EmployeepreviewrequestForm.controls.empSectionName.value;
    req.INPUT_19=this.EmployeepreviewrequestForm.controls.empOffName.value;

    req.INPUT_20=this.datef.format(this.EmployeepreviewrequestForm.controls.PROCEDING_DATE.value);
    req.INPUT_21=this.EmployeepreviewrequestForm.controls.action.value;
    req.INPUT_22=this.EmployeepreviewrequestForm.controls.Priority.value;
    req.INPUT_23=this.EmployeepreviewrequestForm.controls.LoanRemarks.value;
    req.USER_NAME =this.logUsercode;

    req.CALL_SOURCE = "WEB";
  
    this.service.postData(req, "SaveEmployeeloanDetails").subscribe(data => {
      this.showloader = false;
     
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        //this.LoadloanData();
        this.reloadCurrentRoute();
        // this.TaxPaymentForm.reset();
        // this.TaxPaymentModal.hide(
        Swal.fire('success', "Tax Details Forwarded to "+data.Details[0].officeR_NAME+" and the ID is "+data.Details[0].reQ_CODE+"", 'success');
        
      }
      else{
      Swal.fire('warning', data.StatusMessage, 'warning');
      }
    },
      error => console.log(error));
  }

  otheruploadFile(event) {
    this.seldocpath1 = "";
    this.seldoctype1 = "";
    if (event.target.files && event.target.files[0]) {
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

      this.seldoccat1 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype1 = 'IMAGE';
      else
        this.seldoctype1 = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype1 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat1);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath1 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath1 = reader.result as string;
          this.preview = this.seldocpath1;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "Employeeloanapproval");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath1 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
          if (event.type === HttpEventType.UploadProgress)
            this.progress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.message = 'Upload success.'
            this.uploadFinishedother(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }

        });
    }
  }
  public uploadFinishedother = (event) => {

    this.LoanapprejApprovalform.controls.otherDocPath.setValue(event.fullPath);
  }




  hideFilesList() {
    this.FilesList.hide();
  }
  IssuedDocView: boolean = true;
  DocDivClick(val) {
    this.IssuedDocView = val;
  }
  FilesDD: any;
  Docpath: any;
  Authstatus: any;
  seldocpath: any;
  seldoctype: string = "";
  seldoccat: string = "";
  progressbar12: boolean = false;
  message12: string = "";

  progress12: number = 0;
  
  UploadFilesDD12: any;
  Accesstoken: any;
  FilesDD12: any;
  Authstatus12:any;
  hrefdata: any;
  CallDigilock12() {
    if (!this.FilesDD12 && !this.UploadFilesDD12) {
      this.showloader = true;
      var pagename = "Employeeloan";
      //this.digiservice.Digilock(pagename,(function(a) {
      this.digiservice.Digilock(pagename, (a, b) => {
        if(b!="101")
        {
        this.Accesstoken = b;
        this.FilesDD = a.UserFiles.items;
        if (a.UserUploadFiles)
          this.UploadFilesDD12 = a.UserUploadFiles.items;
        this.FilesList.show();
        this.showloader = false;
        }
        else
        {
          this.showloader = false;
        }
      });
    }
    else {
      this.FilesList.show();
    }
  }
  
  viewbtnname: any;
  name: any;
  dob: any;
  gender: any;

  
  GetDetails(uri) {
    this.showloader = true;
    this.digiservice.GetDetails(uri, this.Accesstoken, (a) => {
      console.log(a);
      if (a.Status == "Success") {

        //this.Details=a.CertIssuerData.Certificate.IssuedTo.Person;
        if (this.viewbtnname == "Aadha") {
          this.name = a.CertIssuerData.KycRes.UidData.Poi.name;
          this.gender = a.CertIssuerData.KycRes.UidData.Poi.gender;
          this.dob = a.CertIssuerData.KycRes.UidData.Poi.dob;
        }
        else {
          this.name = a.CertIssuerData.Certificate.IssuedTo.Person.name;
          this.gender = a.CertIssuerData.Certificate.IssuedTo.Person.gender;
          this.dob = a.CertIssuerData.Certificate.IssuedTo.Person.dob;
        }



        this.showloader = false;
        this.DetailList.show();

      }
      else {
        this.showloader = false;
      }
    });
  }
  requploadFile(event) {

    this.Authstatus = "";
    this.seldocpath = "";
    this.seldoctype = "";
    if (event.target.files && event.target.files[0]) {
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

      this.seldoccat = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype = 'IMAGE';
      else
        this.seldoctype = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath = reader.result as string;
          this.preview = this.seldocpath;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file1234', fileToUpload, fileToUpload.name);
      formData.append('pagename', "EmployeeLoanRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath = '';
            this.progressbar12 = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
          if (event.type === HttpEventType.UploadProgress)
            this.progress12 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.message12 = 'Upload success.'
            this.requploadFinished(event.body);
            this.progressbar12 = true;
          }
        }

        });
    }
  }
  public requploadFinished = (event) => {
    this.EmployeeLoanrequestForm.controls.DocPath.setValue(event.fullPath);
  }
  base64sstringpath: any;
  hideemppreviewTaxModal()
  {
    this.mrPreviewreqModal.hide();
    this.EmployeepreviewrequestForm.reset();
  }

  hidepreviewTaxModal() {
    this.mrPreviewModal.hide();
    this.LoanApprovalpreviewForm.reset();
  }
  requestid: any; historylist: any;
  History(ROW): void {

    this.requestid = ROW.data.reQ_CODE;
    this.showloader = true;
    // const data = row.rowData;
    const req = new InputRequest();  
    this.showloader = true;

    req.TYPEID = "EMP_LOAN_DETAILS";
    req.INPUT_02="HISTORY";
      req.INPUT_01 = this.requestid;
  
    this.service.postData(req, "GetFamilyrelation").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.historyempModal.show();
        this.historylist = data.Details;
      }
      else {
        this.historylist = "";
        this.showloader = false;
        Swal.fire("info", "No History Found", "info");
      }
    },
      error => console.log(error));
  }
  certificates() {

    this.base64sstringpath = this.LoanApprovalpreviewForm.controls.photo.value;


    this.decryptFile(this.base64sstringpath);
  }
  decryptFile(imagepth: string) {
    if (imagepth) {
      //this.pdf="wwwroot\\MedicalReimbursementRequest\\14-06-2021\\sample_14_06_2021_10_49_59.pdf";
      this.service.decryptFile(imagepth, "DecryptFile")
        .subscribe(data => {
          var ext = imagepth.split('.').pop();
          var filename = imagepth.replace(/^.*[\\\/]/, '');
          if (ext == "pdf") {
            this.downloadPdf(data.docBase64, filename);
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


  sectionchange() {
    this.Designationlist = [];
    this.LoanapprejApprovalform.controls.dsDesigName.setValue('');

    this.LoanapprejApprovalform.controls.dsOffName.setValue('');
    this.getdesignations();
    //this.nameslist();

  }


  SubmitApprovalDetails() 
  {
    //alert(this.LoanApprovalpreviewForm.controls.checkbx.value);
   
    this.installmentvalue = [];
    var val="";
    const req = new EmployeeSalaryInputRequest; 

  
    if (this.LoanApprovalpreviewForm.controls.mdApproverej.value == "" || this.LoanApprovalpreviewForm.controls.mdApproverej.value == null || this.LoanApprovalpreviewForm.controls.mdApproverej.value == undefined) {
      Swal.fire("info", "Please Select Approve/Reject", "info");
      this.showloader = false;
      return;
    }
    if (this.LoanApprovalpreviewForm.controls.mdApproverej.value == "1") 
    {
      this.forwardeddivs = true;
      if (this.LoanApprovalpreviewForm.controls.medSectionName.value == "" || this.LoanApprovalpreviewForm.controls.medSectionName.value == null || this.LoanApprovalpreviewForm.controls.medSectionName.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }

      if (this.LoanApprovalpreviewForm.controls.demOffName.value == "" || this.LoanApprovalpreviewForm.controls.demOffName.value == null || this.LoanApprovalpreviewForm.controls.demOffName.value == undefined) {
        Swal.fire("info", "Please Select OfficerName", "info");
        this.showloader = false;
        return;
      }

      if (this.LoanApprovalpreviewForm.controls.medDesigName.value == "" || this.LoanApprovalpreviewForm.controls.medDesigName.value == null || this.LoanApprovalpreviewForm.controls.medDesigName.value == undefined) {
        Swal.fire("info", "Please Select Designation", "info");
        this.showloader = false;
        return;
      }
      if (this.LoanApprovalpreviewForm.controls.medoffremarks.value == "" || this.LoanApprovalpreviewForm.controls.medoffremarks.value == null || this.LoanApprovalpreviewForm.controls.medoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }

if(this.loantype=="1")
{

  if(this.Sactamt==""||this.Sactamt==null)
  {
    this.otherloans=false;
    this.homeloan=true;

    if (this.LoanApprovalpreviewForm.controls.totoanamount.value == "" || this.LoanApprovalpreviewForm.controls.totoanamount.value == null || this.LoanApprovalpreviewForm.controls.totoanamount.value == undefined) {
      Swal.fire("info", "Please Enter Total Sanctioned Amount", "info");
      this.showloader = false;
      return;
    }
    if (this.LoanApprovalpreviewForm.controls.Rateofinterest.value == "" || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == null || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == undefined) {
      Swal.fire("info", "Please Enter Rate of Interest", "info");
      this.showloader = false;
      return;
    }
    if (this.LoanApprovalpreviewForm.controls.install1remarks.value == "" || this.LoanApprovalpreviewForm.controls.install1remarks.value == null || this.LoanApprovalpreviewForm.controls.install1remarks.value == undefined) {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return;
    }
    if (this.LoanApprovalpreviewForm.controls.checkbx.value==undefined||this.LoanApprovalpreviewForm.controls.checkbx.value==null||this.LoanApprovalpreviewForm.controls.checkbx.value=="") 
    {
      Swal.fire("info", "Please Enbale installment wise", "info");
      this.showloader = false;
      return;
    }
    if (this.LoanApprovalpreviewForm.controls.checkbx.value== true) 
    {
      if (this.LoanApprovalpreviewForm.controls.instlno.value == "" || this.LoanApprovalpreviewForm.controls.instlno.value == null || this.LoanApprovalpreviewForm.controls.instlno.value == undefined) {
        Swal.fire("info", "Please Enter No of Installments", "info");
        this.showloader = false;
        return false;
      }
      if (this.LoanApprovalpreviewForm.controls.instlno.value == "" || this.LoanApprovalpreviewForm.controls.instlno.value == null || this.LoanApprovalpreviewForm.controls.instlno.value == undefined) {
        Swal.fire("info", "Please Enter No of Installments and Amount", "info");
        this.showloader = false;
        return false;
      }
      if(this.array.length==0)
      {
        Swal.fire("info", "Please Enter Installment Amount", "info");
        this.showloader = false;
        return false;
      }
    
    }
}
else{
  this.homeloan=false;
  this.otherloans=false;

}

}
else{

  if(this.Sactamt==""||this.Sactamt==null)
  {
    this.homeloan=false;
    this.otherloans=true;
    if (this.LoanApprovalpreviewForm.controls.offloanamount.value == "" || this.LoanApprovalpreviewForm.controls.offloanamount.value == null || this.LoanApprovalpreviewForm.controls.offloanamount.value == undefined) {
      Swal.fire("info", "Please Enter Total Sanctioned Amount", "info");
      this.showloader = false;
      return;
    }
    if (this.LoanApprovalpreviewForm.controls.Rateofinterest.value == "" || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == null || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == undefined) {
      Swal.fire("info", "Please Enter Rate of Interest", "info");
      this.showloader = false;
      return;
    }
    if (this.LoanApprovalpreviewForm.controls.offremarks.value == "" || this.LoanApprovalpreviewForm.controls.offremarks.value == null || this.LoanApprovalpreviewForm.controls.offremarks.value == undefined) {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return;
    }
    // if (this.LoanApprovalpreviewForm.controls.offmonths.value == "" || this.LoanApprovalpreviewForm.controls.offmonths.value == null || this.LoanApprovalpreviewForm.controls.offmonths.value == undefined) {
    //   Swal.fire("info", "Please Enter Months", "info");
    //   this.showloader = false;
    //   return;
    // }

    // if (!this.datef.format(this.LoanApprovalpreviewForm.controls.chkothrDate.value)) {
    //   Swal.fire("info", "Please select Cheque release Date", "info");
    //   this.showloader = false;
    //   return;
    // }
    
    // if (!this.LoanApprovalpreviewForm.controls.otherDocPath.value) {
    //   Swal.fire("info", "Please Upload Document", "info");
    //   this.showloader = false;
    //   return;
    // }
  }
  else{
    this.homeloan=false;
    this.otherloans=false;
  }
}
                
  }
    if (this.LoanApprovalpreviewForm.controls.mdApproverej.value == "0") {
      this.forwardeddivs = false;
      if (this.LoanApprovalpreviewForm.controls.medoffremarks.value == "" || this.LoanApprovalpreviewForm.controls.medoffremarks.value == null || this.LoanApprovalpreviewForm.controls.medoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }
    }

    if (this.LoanApprovalpreviewForm.controls.mdApproverej.value == "0") {
      const req = new EmployeeSalaryInputRequest; 

      this.showloader = true;
      req.TYPEID = "203";
      req.INPUT_02 = this.reqid;
      req.INPUT_05 = this.SecCode;
      req.INPUT_04 = this.LoanApprovalpreviewForm.controls.medoffremarks.value;
      req.INPUT_08=this.Worklocttype;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";

      this.service.postData(req, "updateemployeeloanApproveDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;

          this.DsApprovalModal.hide();
          Swal.fire("success", "Rejected Successfully", "success");

          this.reloadCurrentRoute();
        }
        else {
          this.showloader = false;
          Swal.fire("info", data.StatusMessage, "info");

        }

      },
        error => console.log(error));


    }


    if(this.LoanApprovalpreviewForm.controls.mdApproverej.value == "1"){
    
      if(this.loantype=="1")
      {
        var istallmenttotal2 = 0;
        if (this.type == "checkboxchecked") {
    
          if (this.LoanApprovalpreviewForm.controls.instlno.value == "" || this.LoanApprovalpreviewForm.controls.instlno.value == null || this.LoanApprovalpreviewForm.controls.instlno.value == undefined) {
            Swal.fire("info", "Please Enter No of Installments", "info");
            this.showloader = false;
            return false;
          }
        
          var index = 0;
          for (var k = 0; k < this.array.length; k++) {
            index = index + 1;
            this.installmentvalue.push(this.array[k].id);
            this.array2.push(this.array[k].value);
            var install = parseFloat(this.array[k].value);
            istallmenttotal2 = istallmenttotal2 + install;
          }
          if (parseFloat(this.LoanApprovalpreviewForm.controls.totoanamount.value) == istallmenttotal2) {
    
          }
    
          else {
            Swal.fire("info", "Please Enter Valid installment amount", "info");
            this.showloader = false;
            this.values = [];
            this.array = [];
            this.installmentvalue = [];
            var index1 = this.LoanApprovalpreviewForm.controls.instlno.value;
            this.array2 = [];
            for (var i = 1; i <= index1; i++) {
              this.values.push({ value: "" });
            }
           istallmenttotal2 = 0;
            return false;
          }
          req.INPUT_13 = this.installmentvalue.join();
          req.INPUT_14 = this.array2.join();
        }
        req.TYPEID="202";
        req.INPUT_01 = this.empcode;
        req.INPUT_02 = this.reqid;
        req.INPUT_03 = this.LoanApprovalpreviewForm.controls.medSectionName.value;
        req.INPUT_04 = this.LoanApprovalpreviewForm.controls.medoffremarks.value;
        req.INPUT_05 = this.LoanApprovalpreviewForm.controls.demOffName.value;
        req.INPUT_08 = this.Worklocttype;
        req.INPUT_10 = this.LoanApprovalpreviewForm.controls.medWorkLocType.value;
        req.INPUT_11=this.LoanApprovalpreviewForm.controls.totoanamount.value;
        req.INPUT_12 = this.LoanApprovalpreviewForm.controls.Rateofinterest.value;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        this.service.postData(req, "SaveemployeeloanApproveDetails").subscribe(data => {
          this.empaddarray = data;
          if (this.empaddarray.StatusCode == "100") {
    
            this.showloader = false;
    
            this.LoanApprovalModal.hide();
            Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");
    
            this.reloadCurrentRoute();
          
          }
          else {
            this.showloader = false;
            Swal.fire("info", this.empaddarray.StatusMessage, "info");
           // this.reloadCurrentRoute();
          }
        },
    
          error => console.log(error)
        );
    
      }
    else{
      var istallmenttotal2 = 0;
      req.TYPEID="202";
      req.INPUT_01 = this.empcode;
      req.INPUT_02 = this.reqid;
      req.INPUT_03 = this.LoanApprovalpreviewForm.controls.medSectionName.value;
      req.INPUT_04 = this.LoanApprovalpreviewForm.controls.medoffremarks.value;
      req.INPUT_05 = this.LoanApprovalpreviewForm.controls.demOffName.value;
      req.INPUT_08 = this.Worklocttype;
      req.INPUT_10 = this.LoanApprovalpreviewForm.controls.medWorkLocType.value;
      req.INPUT_11=this.LoanApprovalpreviewForm.controls.offloanamount.value;
      req.INPUT_12 = this.LoanApprovalpreviewForm.controls.Rateofinterest.value;
      req.INPUT_13 = "1";
      req.INPUT_14 = this.LoanApprovalpreviewForm.controls.offloanamount.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "SaveemployeeloanApproveDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {
  
          this.showloader = false;
  
          this.LoanApprovalModal.hide();
          Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");  
          this.reloadCurrentRoute();
        }
        else {
          this.showloader = false;
          Swal.fire("info", this.empaddarray.StatusMessage, "info");
          this.reloadCurrentRoute();
        }
      },
  
        error => console.log(error)
      );
  
    }
      }
   

  }


  loanlisttypes:any;
  getLoanslist(empcode) {
    this.showloader = true;

    const req = new EmployeeSalaryInputRequest; 
    req.TYPEID = "PAYROLL_LOAN_DETAILS";
    req.INPUT_01 = empcode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.loanlisttypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;

        //Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

 }
// viewdata(row) {

//     const data = row.data;
//     this.employeecode = data.emP_CODE;
   
   
//     // this.getdata(this.employeecode);

//   }
mnthamtpaid:any;rmmonths:any;
  viewdata(event)
  {
    this.rmmonths=event.node.data.remaininG_MONTHS;
    this.mnthamtpaid=event.node.data.monthlY_EMI;
    this.loantype=event.node.data.loaN_TYPE;
    this.Sactamt = event.node.data.apR_AMOUNT;
    this.reqid = event.node.data.reQ_CODE;
    
    this.Loantpe = event.node.data.loaN_TYPE_NAME;
  this.appstat= event.node.data.approvE_STATUS;
   
   this.fromdept=  event.node.data.department;
  this.desig=event.node.data.officeR_DESIGNATION;
  this.offname=event.node.data.officeR_NAME;
    var installmentamount=[]; //for approval doc sec
    this.LoanApprovalpreviewForm.controls.Rateofinterest.setValue(event.node.data.inT_RATE);
    this.approvalstatus = event.node.data.status;
    this.loanstat = event.node.data.installmenT_STATUS;
    this.Uploadby = event.node.data.section;
    this.rowseledted = {};
    this.totalamount = event.node.data.totaL_INSTALLMENT_AMT
   
    this.basesl = event.node.data.basic;
    this.netpy = event.node.data.neT_PAY;
    this.statname = event.node.data.loaN_STATUS;
    this.installtype = event.node.data.installmenT_TYPE
    this.rowseledted = event.data;
    this.empcode = event.node.data.emP_CODE;
    
    this.reqamount = event.node.data.reQ_AMOUNT;
    this.month = event.node.data.months;
    this.LoanApprovalpreviewForm.controls.offmonths.setValue(this.month);
    this.Status = event.node.data.loaN_STATUS;
    this.remarks = event.node.data.remarks;
    this.LoanApprovalpreviewForm.controls.photo.setValue(event.node.data.emP_DOC);
    this.bankholname = event.node.data.banK_HOLDER_NAME;
    this.accno = event.node.data.accounT_NO_MASK;
    this.ifsc = event.node.data.ifsC_CODE;
    this.bankbranch = event.node.data.brancH_NAME;
    this.bankname = event.node.data.banK_NAME;
    this.interestMonthlycal = event.node.data.monthlY_EMI;
    this.LoanApprovalpreviewForm.controls.monthlyamtflr.setValue(this.interestMonthlycal);
    this.viewPreviewModal.show();
   
  }
 hideviewmodal() {
    this.viewempModal.hide();
  }
  BindData1(params) {
    this.tokens1 = [];
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    this.gridApi1.setRowData(this.tokens1);
  }


  loanBindData(params) {
    this.tokens2 = [];
    this.gridApi2 = params.api;
    this.gridColumnApi2 = params.columnApi;
    this.gridApi2.setRowData(this.tokens2);
  }


  loansview: any;
  getloansdata(empcd) {
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "LOAN_VIEW";
    req.INPUT_01 =empcd;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tokens2 = data.Details;
        this.gridApi2.setRowData(this.tokens2);

        //this.loansempModal.show();
      }
      else {

        console.log(data.StatusMessage);
        this.gridApi2.setRowData(this.tokens2);
        //this.loansempModal.show();
      }
    },
      error => console.log(error));

  }

  CloseEditModal() {

  }

  statname: any; basesl: any; netpy: any; installtype: any;
  installmen = []; amt: any; totalamount: any; perbasedondesig: any; MonthlyAmount: any; interestMonthlycal: any;

  HMEinterestMonthlycal: any;

  homeinterstmonthlycal() {

    this.HMEinterestMonthlycal = parseFloat(this.LoanApprovalpreviewForm.controls.ttinstamount.value) / parseFloat(this.LoanApprovalpreviewForm.controls.homeinstmonths.value);

    var hmeintlpaisa = parseFloat(this.HMEinterestMonthlycal) - Math.floor(parseFloat(this.HMEinterestMonthlycal));
    var totalintlastpaisa = hmeintlpaisa * parseFloat(this.LoanApprovalpreviewForm.controls.homeinstmonths.value);
    totalintlastpaisa = Math.ceil(totalintlastpaisa);
    this.LoanApprovalpreviewForm.controls.hmeinterestmonthlycalC.setValue(Math.floor(parseFloat(this.HMEinterestMonthlycal)));

    this.LoanApprovalpreviewForm.controls.hmeinterestpaisacalC.setValue(totalintlastpaisa);

  }





  interstmonthlycal() {


    this.interestMonthlycal = parseFloat(this.LoanApprovalpreviewForm.controls.Monthamount.value) / parseFloat(this.LoanApprovalpreviewForm.controls.intermonths.value);

    var intlpaisa = parseFloat(this.interestMonthlycal) - Math.floor(parseFloat(this.interestMonthlycal));
    var totalintlastpaisa = intlpaisa * parseFloat(this.LoanApprovalpreviewForm.controls.intermonths.value);
    totalintlastpaisa = Math.floor(totalintlastpaisa);
    this.LoanApprovalpreviewForm.controls.interestmonthlycalC.setValue(Math.floor(parseFloat(this.interestMonthlycal)));
  }

  hideTaxModal() {
    this.progressbar = false;
    this.submitted = false;
    this.EmployeeLoanrequestForm.reset();
    this.TaxPaymentModal.hide();
  }


  daysInMonth(month, year) {

  }
  Loanchange()
  {

this.EmployeeLoanrequestForm.controls.loanAmount.setValue('');
this.Loanmonth=[];
this.EmployeeLoanrequestForm.controls.LoanMonths.setValue('');
this.EmployeeLoanrequestForm.controls.DocPath.setValue('');
this.EmployeeLoanrequestForm.controls.RegDoc.setValue('');
this.EmployeeLoanrequestForm.controls.PFADVNC.setValue('');
this.worklocations=[];
this.sections=[];
this.Designationlist=[];
this.Offersli=[];
this.EmployeepreviewrequestForm.controls.empWorkLocType.setValue('');
this.EmployeepreviewrequestForm.controls.empSectionName.setValue('');
this.EmployeepreviewrequestForm.controls.empDesigName.setValue('');
this.EmployeepreviewrequestForm.controls.empOffName.setValue('');
this.progressbar12=false;
this.LoadLocationTypes();
}

  EmployeeLoanrequestForm = this.formBuilder.group({
    Loantype: ['', Validators.required],
    loanAmount: ['', Validators.required],
    LoanMonths: [''],
    DocPath: [''],
    LoanRemarks: ['',Validators.required],
    RegDoc: [''],
    Bankholdername: [''],
    Accno: [''],
    Ifsccode: [''],
    Bankname: [''],
    Branchname: [''],
    check: [''],
    PFADVNC:['',Validators.required],
 
  });

  monthlyamount: any; principleamount: any;
  per: any; month1: any
  totint: any;

  MonthlyinstallmentAmount: any;
  sections: any;
  fromdept:any;desig:any;offname:any;
  getdesignations1() {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.INPUT_01 = this.LoanApprovalpreviewForm.controls.medWorkLocType.value;
    req.INPUT_02 = this.LoanApprovalpreviewForm.controls.medSectionName.value;
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.Designationlist = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Designationlist = [];
      }
    },
      error => console.log(error));

  } 

  reqgetdesignations(desigval) {
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.USER_NAME=this.logUsercode;
    this.showloader = true;
if(desigval=='Approve')
{
  req.INPUT_01 = this.EmployeepreviewrequestForm.controls.empWorkLocType.value;
  req.INPUT_02 = this.EmployeepreviewrequestForm.controls.empSectionName.value;
}
else
{
  req.INPUT_01 = this.sendApprovalform.controls.sdWorkLocType.value;
  req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
}

    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.Designationlist = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Designationlist = [];
      }
    },
      error => console.log(error));

  }
  radname:string="1"
  reqapp(val) {
    if (val == '1') {
      this.radname = "1";
      this.LoadofficerapprovalData();
    }
    if (val == '2') {
      this.radname = "2";
      this.LoadofficerapprovalData();
      //   this.Loaddonedata();
      // //  this.router.navigate(['/ImprestApproval']);
    }
    if (val == '0') {
      this.radname = "0";
      this.LoadofficerapprovalData();
      //   this.LoadimprestList();
    }
  }
  hidepushbackmodal(){

  }

cancelmesgModal(){

}
Cancelreqclick(){

}
  reqsectionchange(secval) {
    
    
    if(secval=="Approve"){
      this.Designationlist = [];
      this.EmployeepreviewrequestForm.controls.empDesigName.setValue('');
      this.EmployeepreviewrequestForm.controls.empOffName.setValue('');
      this.reqgetdesignations(secval);
     
    }
    else
    {
      this.Designationlist = [];
      this.sendApprovalform.controls.sdDesigName.setValue('');
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.reqgetdesignations(secval);
    }
    //this.nameslist();

  }

  Offersli:any;
  loadofficers(offval) {
    const req = new InputRequest();  

    if (offval == 'send') {
      this.Offersli = [];
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.showloader = true;

      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.sendApprovalform.controls.sdDesigName.value;
      req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
      req.INPUT_03 = this.sendApprovalform.controls.sdWorkLocType.value;
      req.USER_NAME = this.logUsercode;
    }
    else {

      this.Offersli = [];
      this.EmployeepreviewrequestForm.controls.empOffName.setValue('');
      this.showloader = true;
      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.EmployeepreviewrequestForm.controls.empDesigName.value;
      req.INPUT_02 = this.EmployeepreviewrequestForm.controls.empSectionName.value;
      req.INPUT_03 = this.EmployeepreviewrequestForm.controls.empWorkLocType.value;
      req.USER_NAME = this.logUsercode;
    }
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Offersli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Offersli = null;
      }
    },
      error => console.log(error));
  }

  
  desgchange(nameval) {



    this.loadofficers(nameval);
  }
  MonthlyinstallAmountCal() {

    
    this.Installmentamount=true;
      this.MonthlyinstallmentAmount=(parseFloat(this.LoanApprovalpreviewForm.controls.insta2oanamount.value)+parseFloat(this.totalamount))/parseFloat(this.LoanApprovalpreviewForm.controls.inst2months.value);
      var paisa= parseFloat(this.MonthlyinstallmentAmount) - Math.floor(parseFloat(this.MonthlyinstallmentAmount));
       var totalpaisa=paisa*parseFloat(this.LoanApprovalpreviewForm.controls.inst2months.value);
      totalpaisa=Math.floor(totalpaisa);


    this.MonthlyinstallmentAmount = Math.floor(parseFloat(this.MonthlyinstallmentAmount));
    this.LoanApprovalpreviewForm.controls.monthlyamtflr.setValue(this.MonthlyinstallmentAmount);

    this.LoanApprovalpreviewForm.controls.monthlyamtpaisa.setValue(totalpaisa);
  }






  MonthlyAmountCal() {

    this.LoanApprovalpreviewForm.controls.Monthamount.setValue('');
    this.LoanApprovalpreviewForm.controls.intermonths.setValue('');
    this.f.interestmonthlycalC.setValue('');
    var intp = 12;
    var totalintcal = 0;
    var totalinterestpaisa = 0;
    this.MonthlyAmount = parseFloat(this.LoanApprovalpreviewForm.controls.offloanamount.value) / parseFloat(this.LoanApprovalpreviewForm.controls.offmonths.value);
    //  for(var gk1=0;gk1<=parseFloat(this.LoanApprovalpreviewForm.controls.offmonths.value)-1;gk1++)
    //  {
    //    var calmonths=this.LoanApprovalpreviewForm.controls.offmonths.value;

    //    if(gk1==0)
    //    {
    //     this.principleamount=this.LoanApprovalpreviewForm.controls.offloanamount.value;
    //     this.monthlyamount=parseFloat(this.principleamount)/parseFloat(calmonths);

    //     var intestper = parseFloat(this.LoanApprovalpreviewForm.controls.Rateofinterest.value) / intp;
    //     var value = parseFloat(this.principleamount) * intestper;
    //     totalintcal = value / 100;
    //     var interestpaisa=totalintcal- Math.floor(totalintcal);
    //     var paisa1=interestpaisa;
    //     //calmonths=calmonths-1;

    //   }
    //   else
    //   {
    //   this.principleamount=parseFloat(this.principleamount)-parseFloat(this.monthlyamount);
    //   this.per=parseFloat(this.principleamount)*intestper;
    //   this.totint= parseFloat(this.per)/100
    //   totalintcal= parseFloat(this.totint)+totalintcal;


    //   var interestpaisa=parseFloat(this.totint)- Math.floor(this.totint);
    //   totalinterestpaisa=interestpaisa+totalinterestpaisa;
    //   }

    //  }

    //sactioned paisa

    //  totalinterestpaisa=totalinterestpaisa+paisa1;
    var paisa = parseFloat(this.MonthlyAmount) - Math.floor(parseFloat(this.MonthlyAmount));
    var totalpaisa = paisa * parseFloat(this.LoanApprovalpreviewForm.controls.offmonths.value);
    totalpaisa = Math.floor(totalpaisa);


    //intesrest paisa
    // var interestpaisa= totalintcal- Math.floor(totalintcal);
    // var totalinterestpaisa=interestpaisa*parseFloat(this.LoanApprovalpreviewForm.controls.offmonths.value);
    totalinterestpaisa = Math.ceil(totalinterestpaisa);

    this.MonthlyAmount = Math.floor(parseFloat(this.MonthlyAmount));
    this.LoanApprovalpreviewForm.controls.monthlyamtflr.setValue(this.MonthlyAmount);

    this.LoanApprovalpreviewForm.controls.monthlyamtpaisa.setValue(totalpaisa);


  }



  sanctionedamtchange() {
    if (this.LoanApprovalpreviewForm.controls.totoanamount.value == "" || this.LoanApprovalpreviewForm.controls.totoanamount.value == undefined || this.LoanApprovalpreviewForm.controls.totoanamount.value == null) {
      Swal.fire('info', "Please Enter Sanctioned Amount", 'info');

      return false;
    }

    if (parseFloat(this.LoanApprovalpreviewForm.controls.totoanamount.value) > parseFloat(this.reqamount)) {
      Swal.fire('info', "you have Entered Morethan Requested Amount,Please Enter Valid Amount", 'info');
      this.LoanApprovalpreviewForm.controls.totoanamount.setValue('');
      return false;
    }
  }

  Installment1change() {

    if (this.LoanApprovalpreviewForm.controls.totoanamount.value == "" || this.LoanApprovalpreviewForm.controls.totoanamount.value == undefined || this.LoanApprovalpreviewForm.controls.totoanamount.value == null) {
      Swal.fire('info', "Please Enter Sanctioned Amount", 'info');
      this.LoanApprovalpreviewForm.controls.insta1oanamount.setValue('');
      return false;
    }


    if (this.LoanApprovalpreviewForm.controls.insta1oanamount.value == "" || this.LoanApprovalpreviewForm.controls.insta1oanamount.value == undefined || this.LoanApprovalpreviewForm.controls.insta1oanamount.value == null) {
      Swal.fire('info', "Please Enter Installment Amount", 'info');
      this.LoanApprovalpreviewForm.controls.insta1oanamount.setValue('');
      return false;
    }


    if (parseFloat(this.LoanApprovalpreviewForm.controls.insta1oanamount.value) > parseFloat(this.LoanApprovalpreviewForm.controls.totoanamount.value)) {
      Swal.fire('info', "you have Entered Morethan Requested Amount,Please Enter Valid Amount", 'info');
      this.LoanApprovalpreviewForm.controls.insta1oanamount.setValue('');
      return false;
    }
  }

  installment2change() {
    if (this.LoanApprovalpreviewForm.controls.insta2oanamount.value == "" || this.LoanApprovalpreviewForm.controls.insta2oanamount.value == undefined || this.LoanApprovalpreviewForm.controls.insta2oanamount.value == null) {
      Swal.fire('info', "Please Enter Installment Amount", 'info');
      return false;
    }
    var addinstallment2 = parseFloat(this.LoanApprovalpreviewForm.controls.insta1oanamount.value) + parseFloat(this.LoanApprovalpreviewForm.controls.insta2oanamount.value);
    if (addinstallment2 > parseFloat(this.LoanApprovalpreviewForm.controls.totoanamount.value)) {
      Swal.fire('info', "you have Entered Morethan Sanctioned Amount,Please Enter Valid Amount", 'info');
      this.LoanApprovalpreviewForm.controls.insta2oanamount.setValue('');
      return false;
    }
    if (addinstallment2 < parseFloat(this.LoanApprovalpreviewForm.controls.totoanamount.value)) {
      Swal.fire('info', "you have Entered Lessthan Sanctioned Amount,Please Enter Valid Amount", 'info');
      this.LoanApprovalpreviewForm.controls.insta2oanamount.setValue('');
      return false;
    }

}
get f(){return this.LoanApprovalpreviewForm.controls}
rembal:any;remaingintrst:any;remaingintrmonths:any;remaingmonths:any;loanstat:any;





  loantype:any;appstat:any;
makeCellClicked(event)
  {
    this.LoanApprovalpreviewForm.reset();
    this.loantype=event.node.data.loaN_TYPE;
    this.Sactamt = event.node.data.apR_AMOUNT;
    this.reqid = event.node.data.reQ_CODE;
    
    this.Loantpe = event.node.data.loaN_TYPE_NAME;
  this.appstat= event.node.data.approvE_STATUS;
    this.LoadPAYMENTapprovalData();
 
  if(this.appstat=="1"||this.appstat=="0"){
    this.apprrejdiv=true;

    if(this.loantype=="1")
    {
     this.apprrejdiv=true;
    
      if(this.Sactamt==""||this.Sactamt==null)
      {
        this.otherloans=false;
        this.homeloan=true;
      }
      else{

        this.otherloans=false;
        this.homeloan=false;
      }
     
    }


    else{
      this.apprrejdiv=true;
    if(this.Sactamt=="" || this.Sactamt==null){
      this.otherloans=true;
      this.homeloan=false;
    }
    else{
      this.otherloans=false;
      this.homeloan=false;
    }
  }
}
else{
  this.apprrejdiv=false;
  this.otherloans=false;
  this.homeloan=false;
}

    
  this.fromdept=  event.node.data.department;
  this.desig=event.node.data.officeR_DESIGNATION;
  this.offname=event.node.data.officeR_NAME;
    var installmentamount=[]; //for approval doc sec
    this.LoanApprovalpreviewForm.controls.Rateofinterest.setValue(event.node.data.inT_RATE);
    this.approvalstatus = event.node.data.status;
    this.loanstat = event.node.data.installmenT_STATUS;
    this.Uploadby = event.node.data.section;
    this.rowseledted = {};
    this.totalamount = event.node.data.totaL_INSTALLMENT_AMT
   
    this.basesl = event.node.data.basic;
    this.netpy = event.node.data.neT_PAY;
    this.statname = event.node.data.loaN_STATUS;
    this.installtype = event.node.data.installmenT_TYPE
    this.rowseledted = event.data;
    this.empcode = event.node.data.emP_CODE;
    
    this.reqamount = event.node.data.reQ_AMOUNT;
    this.month = event.node.data.months;
    this.LoanApprovalpreviewForm.controls.offmonths.setValue(this.month);
    this.Status = event.node.data.loaN_STATUS;
    this.remarks = event.node.data.remarks;
    this.LoanApprovalpreviewForm.controls.photo.setValue(event.node.data.emP_DOC);
    this.bankholname = event.node.data.banK_HOLDER_NAME;
    this.accno = event.node.data.accounT_NO_MASK;
    this.ifsc = event.node.data.ifsC_CODE;
    this.bankbranch = event.node.data.brancH_NAME;
    this.bankname = event.node.data.banK_NAME;
    this.interestMonthlycal = event.node.data.monthlY_EMI;
    this.LoanApprovalpreviewForm.controls.monthlyamtflr.setValue(this.interestMonthlycal);
    this.mrPreviewModal.show();
    // if (event.node.data.loaN_TYPE == 1) 
    // {
    //   this.homeloan = true;
    //   this.otherloans = false;
    //   this.inst1button = true;
    //   this.mrPreviewModal.show();
    //   //if (this.SecCode == "6") {
    //     // if (this.approvalstatus == "0" || this.approvalstatus == "1") {
    //     //   if (this.loanstat == "1") {
    //     //     this.LoanApprovalpreviewForm.controls['install1remarks'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['totoanamount'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['insta1oanamount'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['chkDate'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['RegDoc'].disable();
    //     //     this.inst1button = false;
    //     //     this.LoanApprovalpreviewForm.controls['totoanamount'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['insta2oanamount'].enable();
    //     //     this.LoanApprovalpreviewForm.controls['chkinstall2Date'].enable();
    //     //     this.LoanApprovalpreviewForm.controls['inst2RegDoc'].enable();
    //     //     this.LoanApprovalpreviewForm.controls['inst2months'].enable();
    //     //     this.inst2button = true;
    //     //     this.LoanApprovalpreviewForm.controls.totoanamount.setValue(this.Sactamt);
    //     //     this.LoanApprovalpreviewForm.controls.insta1oanamount.setValue(event.node.data.installmenT_AMOUNT);
    //     //     this.LoanApprovalpreviewForm.controls.chkDate.setValue(event.node.data.checK_RELEASE_DATE1);
    //     //     this.interestMonthlycal = event.node.data.monthlY_EMI;
    //     //   }
    //     //   else if (this.loanstat == "2") {


    //     //     this.LoanApprovalpreviewForm.controls.totoanamount.setValue(this.Sactamt);
    //     //     this.LoanApprovalpreviewForm.controls['totoanamount'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['insta1oanamount'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['chkDate'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['RegDoc'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['instal2remarks'].disable();
            
    //     //     this.inst1button = false;
    //     //     this.LoanApprovalpreviewForm.controls['totoanamount'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['insta2oanamount'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['chkinstall2Date'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['inst2RegDoc'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['inst2months'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['install1remarks'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['install1remarks'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['homeinstmonths'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['hmeinterestmonthlycalC'].disable();
    //     //     this.inst2button = false;
    //     //     this.interestMonthlycal = event.node.data.monthlY_EMI;
    //     //     var myInstance: string[] = event.node.data.installmenT_AMOUNT.split(',');
    //     //     this.LoanApprovalpreviewForm.controls.insta1oanamount.setValue(myInstance[0]);
    //     //     this.LoanApprovalpreviewForm.controls.insta2oanamount.setValue(myInstance[1]);
    //     //     this.LoanApprovalpreviewForm.controls.homeinstmonths.setValue(event.node.data.inT_MONTHS);
    //     //     this.LoanApprovalpreviewForm.controls.hmeinterestmonthlycalC.setValue(event.node.data.monthlY_INT_DEDUCTION);

    //     //     this.LoanApprovalpreviewForm.controls.inst2months.setValue(event.node.data.months);
    //     //     this.installmen = [];
    //     //     for (var i = 0; i <= myInstance.length - 1; i++) {
    //     //       var obj = { amt: myInstance[i] }
    //     //       this.installmen.push(obj);
    //     //     }
    //     //     this.install = true;
    //     //     this.LoanApprovalpreviewForm.controls.ttinstamount.setValue(event.node.data.inT_AMOUNT);
    //     //     this.LoanApprovalpreviewForm.controls.monthlyamtpaid.setValue(event.node.data.monthlY_EMI);

    //     //     this.Installmentamount = true;
    //     //   }
    //     //   else {
    //     //     this.LoanApprovalpreviewForm.controls['Rateofinterest'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['insta2oanamount'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['chkinstall2Date'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['inst2RegDoc'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['inst2months'].disable();
    //     //     this.LoanApprovalpreviewForm.controls['instal2remarks'].disable();
    //     //     this.inst1button = true;
    //     //     this.inst2button = false;
    //     //   }
    //     // }
    //     // else {

    //     //   this.LoanApprovalpreviewForm.controls['totoanamount'].disable();
    //     //   this.LoanApprovalpreviewForm.controls['insta1oanamount'].disable();
    //     //   this.LoanApprovalpreviewForm.controls['chkDate'].disable();
    //     //   this.LoanApprovalpreviewForm.controls['RegDoc'].disable();
    //     //   this.LoanApprovalpreviewForm.controls['instal2remarks'].disable();
    //     //   this.inst1button = false;
    //     //   this.LoanApprovalpreviewForm.controls['totoanamount'].disable();
    //     //   this.LoanApprovalpreviewForm.controls['insta2oanamount'].disable();
    //     //   this.LoanApprovalpreviewForm.controls['chkinstall2Date'].disable();
    //     //   this.LoanApprovalpreviewForm.controls['inst2RegDoc'].disable();
    //     //   this.LoanApprovalpreviewForm.controls['inst2months'].disable();
    //     //   this.LoanApprovalpreviewForm.controls['install1remarks'].disable();
    //     //   this.inst2button = false;

    //     // }
    //   //}
    //   // else {
    //   //   this.otherloans = false;
    //   //   this.homeloan = false;
    //   // }
    // }

    // else {
    //   this.Installmentamount = false;
    //   this.homeloan = false;
    //   this.otherloans = true;
    //   this.mrPreviewModal.show();
    //   this.install=false;
    // //  if (this.SecCode == "6") {

    //     if (this.approvalstatus == 1 || this.approvalstatus == 2) {
    //       this.mrPreviewModal.show();
    //       this.othbtn = false;
    //       this.LoanApprovalpreviewForm.controls.offloanamount.setValue(event.node.data.apR_AMOUNT);
    //       this.LoanApprovalpreviewForm.controls['offloanamount'].disable();

    //       this.LoanApprovalpreviewForm.controls.offmonths.setValue(event.node.data.months);

    //       this.LoanApprovalpreviewForm.controls['offmonths'].disable();
    //       this.MonthlyAmount = event.node.data.monthlY_EMI;
    //       this.LoanApprovalpreviewForm.controls.Monthamount.setValue(event.node.data.inT_AMOUNT);
    //       this.LoanApprovalpreviewForm.controls['Monthamount'].disable();

    //       this.rembal = event.node.data.balancE_AMT;

    //       this.LoanApprovalpreviewForm.controls.intermonths.setValue(event.node.data.inT_MONTHS);
    //       //this.LoanApprovalpreviewForm.controls['intermonths'].disable();
    //       this.remaingmonths = event.node.data.remaininG_MONTHS;
    //       this.remaingintrmonths = event.node.data.remaininG_INT_MONTHS;
    //       this.remaingintrst = event.node.data.inT_BALANCE;

    //       this.interestMonthlycal = event.node.data.monthlY_INT_DEDUCTION

    //       this.LoanApprovalpreviewForm.controls['Rateofinterest'].disable();
    //       this.LoanApprovalpreviewForm.controls['checkbx'].disable();



    //       this.LoanApprovalpreviewForm.controls['chkothrDate'].disable();
    //       this.LoanApprovalpreviewForm.controls['otherRegDoc'].disable();
    //       this.LoanApprovalpreviewForm.controls['offremarks'].disable();

    //       return false;
    //     }
    //     else {

    //       this.mrPreviewModal.show();
    //       this.submitbutton = true;
    //       this.LoanApprovalpreviewForm.controls.offloanamount.setValue(this.reqamount);
    //       this.submitbutton = true;
    //       this.othbtn = true;
    //       return false;
    //     }

    //   //}
    // //   else {
    // //     this.othbtn = false;
    // //     this.submitbutton = false;
    // //     this.otherloans = false;
    // //     this.homeloan = false;
    // //     this.showloader = false;
    // //     this.mrPreviewModal.show();
    // //     this.Installmentamount = false;
    // //     return false;
    // //   }
    // }

  }

  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 70, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    { headerName: 'Employee Code', width: 250, field: 'emP_CODE' },
    { headerName: 'Request Code', width: 250, field: 'reQ_CODE' },
    { headerName: 'Principle Amount', width: 250, field: 'principaL_AMOUNT' },
    { headerName: 'Balance Amount', width: 250, field: 'balancE_AMOUNT' },
    { headerName: 'Paid Amount', width: 250, field: 'reQ_AMOUNT' },
    { headerName: 'Paid Date', width: 250, field: 'paiD_DATE' },
  ];


  loancolumnDefs = [
    { headerName: '#',unSortIcon: false, width: 70, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    { headerName: 'Employee Code', width: 250, field: 'emP_CODE' },
    { headerName: 'Request Code', width: 250, field: 'reQ_CODE' },
    { headerName: 'Principle Amount', width: 250, field: 'principaL_AMOUNT' },
    { headerName: 'Balance Amount', width: 250, field: 'balancE_AMOUNT' },
    { headerName: 'Paid Amount', width: 250, field: 'reQ_AMOUNT' },
    { headerName: 'Paid Date', width: 250, field: 'paiD_DATE' },
  ];




  columnDefs4 = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    // { headerName: 'Request Id', maxWidth: 150, field: 'reQ_CODE', cellRenderer: 'actionrender' },
    { headerName: 'Request Id', maxWidth: 150, field: 'reQ_CODE', cellRenderer: 'actionrender' },
    { headerName: 'Sanctioned Amount', width: 250, field: 'apR_AMOUNT' },
    { headerName: 'Installments', width: 250, field: 'installmenT_TYPE' },
    
    { headerName: 'Installment Amount', width: 250, field: 'installmenT_AMOUNT' },
    { headerName: 'Cheque Release Date', width: 250, field: 'checK_RELEASE_DATE1' },
    { headerName: 'Tenure no of Months', width: 250, field: 'months' }
  
  ];

  getinterestlist: any;

  GetinstallmentDetails() {
    this.showloader = true;

    const req = new EmployeeSalaryInputRequest; 



    if (this.LoanApprovalpreviewForm.controls.insta2oanamount.value == "" || this.LoanApprovalpreviewForm.controls.insta2oanamount.value == undefined || this.LoanApprovalpreviewForm.controls.insta2oanamount.value == null) {
      Swal.fire('info', "Please enter Sanctioned Amount", 'info');
      this.showloader = false;
      return false;
    }

    

    if (this.LoanApprovalpreviewForm.controls.chkinstall2Date.value == "" || this.LoanApprovalpreviewForm.controls.chkinstall2Date.value == undefined || this.LoanApprovalpreviewForm.controls.chkinstall2Date.value == null) {
      Swal.fire('info', "Please Select  Installment Date", 'info');
      this.showloader = false;
      return false;
    }

   if(!this.LoanApprovalpreviewForm.controls.INSTDocPath.value){
    Swal.fire('info',"Please Upload Document",'info');
    this.showloader=false;
    return false;
   }
   if(this.LoanApprovalpreviewForm.controls.inst2months.value==""||this.LoanApprovalpreviewForm.controls.inst2months.value==undefined||this.LoanApprovalpreviewForm.controls.inst2months.value==null){
    Swal.fire('info',"Please Enter Months",'info');
    this.showloader=false;
    return false;
  }
  req.INPUT_08="2";
  req.INPUT_09=this.LoanApprovalpreviewForm.controls.insta2oanamount.value;
  req.INPUT_25=this.datef.format(this.LoanApprovalpreviewForm.controls.chkinstall2Date.value);
  req.INPUT_24=this.LoanApprovalpreviewForm.controls.INSTDocPath.value;
  req.INPUT_04=this.LoanApprovalpreviewForm.controls.inst2months.value;
  req.INPUT_11 = this.LoanApprovalpreviewForm.controls.instal2remarks.value;
  req.TYPEID="210";
  req.INPUT_01 = this.empcode;
  req.INPUT_02 = this.reqid;
  req.INPUT_03=this.LoanApprovalpreviewForm.controls.totoanamount.value;
  req.INPUT_05 = this.LoanApprovalpreviewForm.controls.Rateofinterest.value;
  req.USER_NAME = this.logUsercode;
  req.INPUT_12 = this.logUserrole;
  req.INPUT_15=this.SecCode;
  
  req.INPUT_19=this.LoanApprovalpreviewForm.controls.monthlyamtpaisa.value;
  req.INPUT_16=this.LoanApprovalpreviewForm.controls.monthlyamtflr.value;
   
  req.INPUT_21="2";
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "SaveemployeeofficerloanDetails").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

      this.getinterestlist = data.Details;
      Swal.fire("success","Installment 2 Submitted Successfully","success");
      this.reloadCurrentRoute();
      this.Installmentamount = true;
    }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.getinterestlist = "";
        this.Installmentamount = false;
      }
    },
      error => console.log(error));


  
}
  SubmitinstallmentDetails() {
var val="";
    const req = new EmployeeSalaryInputRequest; 

  
    if (this.LoanApprovalpreviewForm.controls.mdApproverej.value == "" || this.LoanApprovalpreviewForm.controls.mdApproverej.value == null || this.LoanApprovalpreviewForm.controls.mdApproverej.value == undefined) {
      Swal.fire("info", "Please Select Approve/Reject", "info");
      this.showloader = false;
      return;
    }
    if (this.LoanApprovalpreviewForm.controls.mdApproverej.value == "1") 
    {
      this.forwardeddivs = true;
      if (this.LoanApprovalpreviewForm.controls.medSectionName.value == "" || this.LoanApprovalpreviewForm.controls.medSectionName.value == null || this.LoanApprovalpreviewForm.controls.medSectionName.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }

      if (this.LoanApprovalpreviewForm.controls.demOffName.value == "" || this.LoanApprovalpreviewForm.controls.demOffName.value == null || this.LoanApprovalpreviewForm.controls.demOffName.value == undefined) {
        Swal.fire("info", "Please Select OfficerName", "info");
        this.showloader = false;
        return;
      }

      if (this.LoanApprovalpreviewForm.controls.medDesigName.value == "" || this.LoanApprovalpreviewForm.controls.medDesigName.value == null || this.LoanApprovalpreviewForm.controls.medDesigName.value == undefined) {
        Swal.fire("info", "Please Select Designation", "info");
        this.showloader = false;
        return;
      }
      if (this.LoanApprovalpreviewForm.controls.medoffremarks.value == "" || this.LoanApprovalpreviewForm.controls.medoffremarks.value == null || this.LoanApprovalpreviewForm.controls.medoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }
                if(this.loanstat=="0")
                {

                  if (this.LoanApprovalpreviewForm.controls.totoanamount.value == "" || this.LoanApprovalpreviewForm.controls.totoanamount.value == null || this.LoanApprovalpreviewForm.controls.totoanamount.value == undefined) {
                    Swal.fire("info", "Please Enter Total Sanctioned Amount", "info");
                    this.showloader = false;
                    return;
                  }
            
                  if (this.LoanApprovalpreviewForm.controls.insta1oanamount.value == "" || this.LoanApprovalpreviewForm.controls.insta1oanamount.value == null || this.LoanApprovalpreviewForm.controls.insta1oanamount.value == undefined) {
                    Swal.fire("info", "Please enter 1ST Installment Amount", "info");
                    this.showloader = false;
                    return;
                  }
                  if (this.LoanApprovalpreviewForm.controls.Rateofinterest.value == "" || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == null || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == undefined) {
                    Swal.fire("info", "Please enter Rate of interest", "info");
                    this.showloader = false;
                    return;
                  }
                  if (this.LoanApprovalpreviewForm.controls.chkDate.value == "" || this.LoanApprovalpreviewForm.controls.chkDate.value == null || this.LoanApprovalpreviewForm.controls.chkDate.value == undefined) {
                    Swal.fire("info", "Please Select Check release date", "info");
                    this.showloader = false;
                    return;
                  }
                  if(!this.LoanApprovalpreviewForm.controls.DocPath.value){
                    Swal.fire("info", "Please Upload Document", "info");
                    this.showloader = false;
                    return;
                  }
                  

                 }


                 if(this.loanstat=="1")
                 {
 
                 
             
                   if (this.LoanApprovalpreviewForm.controls.insta2oanamount.value == "" || this.LoanApprovalpreviewForm.controls.insta2oanamount.value == null || this.LoanApprovalpreviewForm.controls.insta2oanamount.value == undefined) {
                     Swal.fire("info", "Please enter 2nd Installment Amount", "info");
                     this.showloader = false;
                     return;
                   }
                   if (this.LoanApprovalpreviewForm.controls.Rateofinterest.value == "" || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == null || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == undefined) {
                     Swal.fire("info", "Please enter Rate of interest", "info");
                     this.showloader = false;
                     return;
                   }
                   if (this.LoanApprovalpreviewForm.controls.chkinstall2Date.value == "" || this.LoanApprovalpreviewForm.controls.chkinstall2Date.value == null || this.LoanApprovalpreviewForm.controls.chkinstall2Date.value == undefined) {
                     Swal.fire("info", "Please Select Check release date", "info");
                     this.showloader = false;
                     return;
                   }
                   if(!this.LoanApprovalpreviewForm.controls.INSTDocPath.value){
                     Swal.fire("info", "Please Upload Document", "info");
                     this.showloader = false;
                     return;
                   }
                   if(!this.LoanApprovalpreviewForm.controls.inst2months.value){
                    Swal.fire("info", "Please Enter Months", "info");
                    this.showloader = false;
                    return;
                  }
                   
 
                  }
     
    if(this.loanstat=="2")
    {
      this.inst1button=false;
      this.inst2button=false;
    }
                
  }
    if (this.LoanApprovalpreviewForm.controls.mdApproverej.value == "0") {
      this.forwardeddivs = false;
      if (this.LoanApprovalpreviewForm.controls.medoffremarks.value == "" || this.LoanApprovalpreviewForm.controls.medoffremarks.value == null || this.LoanApprovalpreviewForm.controls.medoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }
    }

    if (this.LoanapprejApprovalform.controls.mdApproverej.value == "0") {
      const req = new EmployeeSalaryInputRequest; 

      this.showloader = true;
      req.TYPEID = "203";
      req.INPUT_02 = this.reqid;
      req.INPUT_05 = this.SecCode;
      req.INPUT_04 = this.LoanApprovalpreviewForm.controls.medoffremarks.value;
      req.INPUT_08=this.Worklocttype;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";

      this.service.postData(req, "updateemployeeloanApproveDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;

          this.DsApprovalModal.hide();
          Swal.fire("success", "Rejected Successfully", "success");

          this.reloadCurrentRoute();
        }
        else {
          this.showloader = false;
          Swal.fire("info", data.StatusMessage, "info");

        }

      },
        error => console.log(error));


    }





  if(this.LoanapprejApprovalform.controls.mdApproverej.value == "1"){
    req.INPUT_01 = this.empcode;
    req.INPUT_02 = this.reqid;
    req.INPUT_03 = this.reqamount;//this.LoanApprovalpreviewForm.controls.totoanamount.value;
    req.INPUT_04=this.LoanApprovalpreviewForm.controls.inst2months.value;
    req.INPUT_05 = this.LoanApprovalpreviewForm.controls.Rateofinterest.value;
    req.INPUT_08 = val;
    if(val=="1"){
      req.INPUT_09 = this.LoanApprovalpreviewForm.controls.insta1oanamount.value;
    }
   else{
    req.INPUT_09 = this.LoanApprovalpreviewForm.controls.insta2oanamount.value;
     
   }
    req.INPUT_11 = this.LoanApprovalpreviewForm.controls.install1remarks.value;
    req.INPUT_12 = this.logUserrole;
    req.INPUT_14 = this.secname;
    req.INPUT_15 = this.SecCode;
    req.INPUT_16=this.f.monthlyamtflr.value;
    req.INPUT_19=this.LoanApprovalpreviewForm.controls.monthlyamtpaisa.value;
    req.INPUT_21=val;
    req.INPUT_23 = this.datef.format(this.LoanApprovalpreviewForm.controls.chkDate.value);
    req.INPUT_22 = this.LoanApprovalpreviewForm.controls.DocPath.value;
   
    req.INPUT_24=this.LoanApprovalpreviewForm.controls.INSTDocPath.value;
    req.INPUT_25 = this.datef.format(this.LoanApprovalpreviewForm.controls.chkinstall2Date.value);
    req.INPUT_26=this.LoanApprovalpreviewForm.controls.medSectionName.value;
    req.INPUT_27=this.LoanApprovalpreviewForm.controls.demOffName.value;
    req.INPUT_28=this.LoanApprovalpreviewForm.controls.medWorkLocType.value;

    req.INPUT_29=this.Worklocttype;
    req.INPUT_30=
    req.TYPEID = "210";
  
    req.USER_NAME = this.logUsercode;
    
    req.INPUT_21 = val;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveemployeeofficerloanDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {

        this.showloader = false;

        this.LoanApprovalModal.hide();
        Swal.fire("success", "Installment 1 Submitted Successfully", "success");

        this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", this.empaddarray.StatusMessage, "info");
        this.reloadCurrentRoute();
      }
    },

      error => console.log(error)
    );
  }
  }



  EditEmployee(row) {

    this.btntype = row.bttype;
    const data = row.data;
    this.employeecode = data.emP_CODE;
    this.emimonths = data.months;
    this.requestcode = data.reQ_CODE;
    this.DsApprovalModal.show();

  }

  constructor(private digiservice: DigiServices,private formBuilder: FormBuilder, private sanitizer: DomSanitizer, private service: CommonServices, private router: Router, private datef: CustomDateParserFormatter) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {

      this.router.navigate(['/Login']);
      return;
    }
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
    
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

    let edithtml = "";
    let viewhtml = "";
    let payhtml = "";
    let hilevpayhtml="";
    let sendhtml="";
    let cancelhtml="";
    let pushbackhtml="";
    let donehtml="";
    if (this.IsPerUpdate == "1"){
      edithtml = '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20">Approve/Reject</span>';
      sendhtml= '<span class="dropdown-item text-center SendClicked"><i class="fa fa-paper-plane"></i> Send</span>';
      cancelhtml=  '<span class="dropdown-item text-center Cancelclicked"><i class="fa fa-times"></i> Cancel</span>';
      pushbackhtml='<span class="dropdown-item text-center PushbackClicked"><img src="assets/app-assets/images/push-back.svg" width="16"> Pushback</span>';
    }
    if (this.IsPerView == "1") {
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
        '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
      payhtml = '<span class="dropdown-item text-center ApproveClick"><i class="fa fa-money"></i> Pay</span>';
      hilevpayhtml='<span class="dropdown-item text-center paymentclicked"><i class="fa fa-money"></i> Pay</span>';
      donehtml= '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
    }

    this.components = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      },


      actionrender: function (params) {

        var eSpan3 = document.createElement('div');




        if (params.data.geT_STATUS == "REQUEST")
         {
           if (params.data.reversE_STATUS == "1")
           {
            
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">'+sendhtml+cancelhtml+viewhtml+
            // '<span class="dropdown-item text-center SendClicked"><i class="fa fa-paper-plane"></i> Send</span>' +
            // '<span class="dropdown-item text-center Cancelclicked"><i class="fa fa-times"></i> Cancel</span>'+
            // '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
            // '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>' 
            '</div>';
        
        }
          else
          {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+
            // '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
            // '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>' 
            '</div>';
          }
        }
        if (params.data.geT_STATUS == "APPROVAL")
        {
       
        if (params.data.approvE_STATUS == "0"||params.data.approvE_STATUS == "1") 
        {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +edithtml+ viewhtml+pushbackhtml
            +
            // '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Approve/Reject</span>' +
            // '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
            // '<span class="dropdown-item text-center PushbackClicked"><img src="assets/app-assets/images/push-back.svg" width="16"> Pushback</span>' 
          // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Uploa0d GGH/Aarogyasri</span>'
            '</div>';
        }

        if (params.data.approvE_STATUS == "3") 
        {
          if (params.data.paymenT_STATUS == "0") 
          {

            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +payhtml+viewhtml+
            // '<span class="dropdown-item text-center ApproveClick"><i class="fa fa-money"></i> Pay</span>' +
            // '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' 
          // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
            '</div>';
         }
         else{
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+
          // '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>'+
          // '<span class="dropdown-item text-center Historyclick"><i class="fa fa-history"></i> History</span>'+ 
        // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
          '</div>';
         }

        }
}
       
        if (params.data.geT_STATUS == "DONE")
        {
         eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
           '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
           donehtml+
           //  '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>' 
         // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
           '</div>';

       }




        // if (params.data.status == "0") {

        //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + viewhtml +
        //     '</div>';

        // }

        // if (params.data.status == "2") {
        //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml +
        //     '</div>';
        // }

        // if (params.data.status == "3") {
        //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + payhtml + viewhtml +
        //     '</div>';
        // }
        
        // if (params.data.status == "1") {
        //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
        //     '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
        //     '<span class="dropdown-item text-center PreviewClick"><i class="fa fa-eye"></i> Preview</span>'
        //   '</div>';
        // }

        // if (params.data.status == "4") {
        //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml +
        //     '</div>';
        // }
        return eSpan3;

      },
    }
    this.components4 = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      },


      actionrender: function (params) {

        var eSpan3 = document.createElement('div');
      
      
      if(params.data.approvE_STATUS=="3")
      {
        if (params.data.releasE_STATUS == "2") 
        {
           eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
             '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
             hilevpayhtml+viewhtml+
            // //  '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>'+
            //  '<span class="dropdown-item text-center paymentclicked"><i class="fa fa-money"></i> Pay</span>' 
             '</div>';
        } 
        else{
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
             '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml+
            //  '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>'+
            //  '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>' 
             '</div>';
        }

       
      }
      else{
          eSpan3.innerHTML = '<u aria-expanded="false">' + params.value + '</u>' 
      }
      
        return eSpan3;

      },
    }

    this.frameworkComponents = {

      buttonRenderer: OFFICERAPPREJBUTTONRendererComponent,

    }

    this.frameworkComponents4 = {

      buttonRenderer: OFFICERAPPREJBUTTONRendererComponent,

    }
    this.components1 = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      }
    }


    this.components2 = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      }
    }
    //this.LoadSections();
    this.LoadLocationTypes();
 this.GetLoantypes();

  }

  GetLoantypes() {
    this.showloader = true;
    const req = new EmployeeSalaryInputRequest; 

    this.service.postData(req, "GetEmployeeLoanData").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Loantypes = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");

      }
    },
      error => console.log(error));

  }
  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-close") {
        this.EditEmployee(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.viewdata(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-history") {
        this.History(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-history") {
        this.makeCellClicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center payclick" || params.event.target.classList.value == "fa fa-history") {
        this.payClicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center SendClicked" || params.event.target.classList.value == "fa fa-history") {
        this.sendclicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center PushbackClicked" || params.event.target.classList.value == "fa fa-history") {
        this.pushbackClicked1(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center Cancelclicked" || params.event.target.classList.value == "fa fa-history") {
        this.cancelclicked(params);
      }
    }
   
  }

  dataclicked4(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-close") {
        this.EditEmployee(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.viewdata(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-history") {
        this.History(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-history") {
        this.makeCellClicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center paymentclicked" || params.event.target.classList.value == "fa fa-history") {
        this.payClicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center SendClicked" || params.event.target.classList.value == "fa fa-history") {
        this.sendclicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center PushbackClicked" || params.event.target.classList.value == "fa fa-history") {
        this.pushbackClicked1(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center Cancelclicked" || params.event.target.classList.value == "fa fa-history") {
        this.cancelclicked(params);
      }
    }
   
  }
  canfromdeptid:any;


  cancelclicked(event)
  {


    this.cancelapprModal.show();
    this.requestid = event.data.reQ_CODE;
        this.whid=event.data.warehousE_ID;
    this.cansecname=event.data.department;
       
        this.canreq=event.data.reQ_ID;
        this.candesig=event.data.officeR_DESIGNATION;
        this.canoffname=event.data.officeR_NAME;
        this.canfromworkloc=event.data.froM_DEPT_TYPE;
        this.canfromdeptid=event.data.froM_DEPT_ID
  }

  cancelsubmit()
{
 const req = new InputRequest();  

  this.showloader = true;

    req.INPUT_02 = this.requestid;
    req.INPUT_08=this.Worklocttype;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
  this.service.postData(req, "SubmitloanCancelDetails").subscribe(data => {
    this.empaddarray = data;
    if (this.empaddarray.StatusCode == "100") 
    {
      Swal.fire("success", "Your Request was Cancelled Successfully", "success");
      this.SendApprovalModal.hide();
      this.showloader = false;
       this.reloadCurrentRoute();
    }
    else {

      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
  }
  },
    error => console.log(error));
}
reqpaym:boolean=false;whid:any;samt:any;fromworkloc:any;canreq: any; cansecname: any; candesig: any; canoffname: any; canfromworkloc: any; 
  



  ngOnInit(): void {
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.LoadofficerapprovalData();
  }
  BindData4(params) {
    this.gridApi4 = params.api;
    this.gridColumnApi4 = params.columnApi;
    this.LoadPAYMENTapprovalData();
  }
  taxamount:any;taxname:any; warehsename:any; approvedstat:any;statsu:any;paysta:any;fundstat:any;sactstatus:any;stats:any;recstatus:any;
  paytext:any;reqtpe:any;releseoff:any;relesesec:any;
  whname: any; Itemtype: any; noofunits: any; amount: any; ttamount: any;
  sec:any;desg:any;offnme:any;loctype:any;locname:any;officernme:any;whd:any;req:any;
  

  sereqid: any; wheid: any;
  
  
  eid:any;reid:any;
  sendclicked(event)
  {
    this.eid=event.data.emP_CODE;
    this.sereqid=event.data.medicaL_REIM_ID;
    this.secname= event.data.department;
    this.desig= event.data.officeR_DESIGNATION;
    this.offname= event.data.officeR_NAME;
    this.reid=event.data.reQ_CODE;
    this.SendApprovalModal.show();
}


Sendsubmit() 
{
  if (this.sendApprovalform.controls.sdWorkLocType.value == "" || this.sendApprovalform.controls.sdWorkLocType.value == null || this.sendApprovalform.controls.sdWorkLocType.value == undefined) {
    Swal.fire("info", "Please select Worklocationtype Name", "info");
    this.showloader = false;
    return;
  }
  if (this.sendApprovalform.controls.sdSectionName.value == "" || this.sendApprovalform.controls.sdSectionName.value == null || this.sendApprovalform.controls.sdSectionName.value == undefined) {
    Swal.fire("info", "Please select Section", "info");
    this.showloader = false;
    return;
  }


  if (this.sendApprovalform.controls.sdDesigName.value == "" || this.sendApprovalform.controls.sdDesigName.value == null || this.sendApprovalform.controls.sdDesigName.value == undefined) {
    Swal.fire("info", "Please Select Designation", "info");
    this.showloader = false;
    return;
  }

  if (this.sendApprovalform.controls.sdOffName.value == "" || this.sendApprovalform.controls.sdOffName.value == null || this.sendApprovalform.controls.sdOffName.value == undefined) {
    Swal.fire("info", "Please Select Officername", "info");
    this.showloader = false;
    return;
  }

  if (this.sendApprovalform.controls.sdoffremarks.value == "" || this.sendApprovalform.controls.sdoffremarks.value == null || this.sendApprovalform.controls.sdoffremarks.value == undefined) {
    Swal.fire("info", "Please enter Remarks", "info");
    this.showloader = false;
    return;
  }
  const req = new InputRequest();  

  this.showloader = true;
  req.INPUT_01=this.eid;//warehouse id
  req.INPUT_02=this.reid;
  req.INPUT_03 =this.sendApprovalform.controls.sdSectionName.value;
  req.INPUT_04 = this.sendApprovalform.controls.sdoffremarks.value;
  req.INPUT_05 =this.sendApprovalform.controls.sdOffName.value; 
  req.INPUT_08 =this.Worklocttype;
  req.INPUT_10 = this.sendApprovalform.controls.sdWorkLocType.value;
  req.USER_NAME = this.logUsercode;
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "SaveloanSendDetails").subscribe(data => {
    this.empaddarray = data;
    if (this.empaddarray.StatusCode == "100") 
    {
      Swal.fire("success", "Request Sent to " + this.empaddarray.Details[0].officeR_NAME, "success");
      this.SendApprovalModal.hide();
      this.showloader = false;
       this.reloadCurrentRoute();
    }
    else {

      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
  }
  },
    error => console.log(error));

}
empcode1:any;
pushbackClicked1(event)
  {


    this.sec=event.data.section;
    this.req=event.data.reQ_CODE;
    this.desg=event.data.officeR_DESIGNATION;
    this.offnme=event.data.officeR_CODE;
    this.loctype=event.data.froM_DEPT_ID;
    this.locname=event.data.froM_DEPT_TYPE;
    this.officernme=event.data.officeR_CODE;
   
  this.empcode1=event.data.emP_CODE;
  this.apprModal1.show();
  }

  pushbackokclick()
  {
    const req = new InputRequest();  
    this.showloader = true;
    req.INPUT_01=this.empcode1;
    req.INPUT_02 =this.req;
    req.INPUT_03=this.loctype;
    req.INPUT_05 = this.officernme;
    req.INPUT_08= this.Worklocttype; 
    req.INPUT_10 = this.locname;
    req.USER_NAME = this.logUsercode; 
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveloanPushbackDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") 
      {
        Swal.fire("success", "Record was pushback to " + this.officernme, "success");
        this.apprModal1.hide();
        this.showloader = false;
        //this.addModal.hide();
         this.reloadCurrentRoute();
      }
    //}
      else {
     this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
  
    }
    },
      error => console.log(error));
  
  }
  LoanapprejApprovalform = this.formBuilder.group({
    dsApproverej: [''],
    dsSectionName: [''],
    dsDesigName: [''],
    dsOffName: [''],
    dsoffremarks: [''],
    chkothrDate:[''],
    otherRegDoc:[''],
    otherDocPath:[''],
    payffremarks:[''],
    payMonths:['']

  });
  tokens4:any;
appramt:any;lstinstallment:any;
  payClicked(event)
  {
    this.lstinstallment=event.node.data.lasT_INSTALLMENT

    //this.LoanApprovalpreviewForm.reset();
    var installmentamount=[]; //for approval doc sec
    this.LoanApprovalpreviewForm.controls.Rateofinterest.setValue(event.node.data.inT_RATE);
    this.approvalstatus = event.node.data.loaN_STATUS_NUM;
    this.loanstat = event.node.data.installmenT_STATUS;
    this.Uploadby = event.node.data.section;
    this.rowseledted = {};
    this.appramt = event.node.data.apR_AMOUNT;
    
    this.totalamount = event.node.data.totaL_INSTALLMENT_AMT
    this.Sactamt = event.node.data.apR_AMOUNT;
    this.basesl = event.node.data.basic;
    this.netpy = event.node.data.neT_PAY;
    this.statname = event.node.data.loaN_STATUS;
    this.installtype = event.node.data.installmenT_TYPE
    this.rowseledted = event.data;
    this.empcode = event.node.data.emP_CODE;
    this.Loantpe = event.node.data.loaN_TYPE_NAME;
    this.reqamount = event.node.data.reQ_AMOUNT;
    this.month = event.node.data.months;
    this.LoanApprovalpreviewForm.controls.offmonths.setValue(this.month);
    this.Status = event.node.data.loaN_STATUS;
    this.remarks = event.node.data.remarks;
    this.LoanApprovalpreviewForm.controls.photo.setValue(event.node.data.emP_DOC);
    this.bankholname = event.node.data.banK_HOLDER_NAME;
    this.accno = event.node.data.accounT_NO_MASK;
    this.ifsc = event.node.data.ifsC_CODE;
    this.bankbranch = event.node.data.brancH_NAME;
    this.bankname = event.node.data.banK_NAME;
    this.reqid = event.node.data.reQ_CODE;
    this.interestMonthlycal = event.node.data.monthlY_EMI;
    this.loantype=event.node.data.loaN_TYPE;
    this.DsApprovalModal.show();
  
   
    }
  Update()
  {

if(this.loantype=="1")
{
  if(!this.datef.format(this.LoanapprejApprovalform.controls.chkothrDate.value)){
    Swal.fire('info',"please Select cheque release Date",'info');
    this.showloader=false;
    return;
    }

    if(!this.LoanapprejApprovalform.controls.otherDocPath.value){
      Swal.fire('info',"please Upload Document",'info');
      this.showloader=false;
      return;
      }
      if(this.lstinstallment=="1")
      {
        if(this.LoanapprejApprovalform.controls.payMonths.value==null||this.LoanapprejApprovalform.controls.payMonths.value==""||this.LoanapprejApprovalform.controls.payMonths.value==undefined){
          Swal.fire('info',"please select Months",'info');
          this.showloader=false;
          return;
          }
          else{
            
          }
      }
      if(this.lstinstallment=="0")
      {
        this.LoanapprejApprovalform.controls.payMonths.setValue('0');
      }
}
    
else{
   if(!this.datef.format(this.LoanapprejApprovalform.controls.chkothrDate.value)){
    Swal.fire('info',"please Select cheque release Date",'info');
    this.showloader=false;
    return;
    }

    if(!this.LoanapprejApprovalform.controls.otherDocPath.value){
      Swal.fire('info',"please Upload Document",'info');
      this.showloader=false;
      return;
      }
     
        if(this.LoanapprejApprovalform.controls.payMonths.value==null||this.LoanapprejApprovalform.controls.payMonths.value==""||this.LoanapprejApprovalform.controls.payMonths.value==undefined){
          Swal.fire('info',"please enter Months",'info');
          this.showloader=false;
          return;
          }
}
   
  const req = new EmployeeSalaryInputRequest; 
    this.showloader = true;
    req.INPUT_01=this.installtype;
    req.INPUT_02 = this.reqid;
    req.INPUT_03 =this.datef.format(this.LoanapprejApprovalform.controls.chkothrDate.value);
    req.INPUT_04 =this.LoanapprejApprovalform.controls.payMonths.value;

    req.INPUT_05=this.appramt;
    req.INPUT_06 = this.LoanapprejApprovalform.controls.otherDocPath.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "UpdateSactionDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {

        this.showloader = false;

        this.DsApprovalModal.hide();
        Swal.fire("success", "Payment Completed Successfully", "success");

        this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");

      }

    },
      error => console.log(error));


  };

  LoadPAYMENTapprovalData() {
    this.tokens4=[];
    this.showloader = true;
    const req = new EmployeeSalaryInputRequest; 
    // let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.logUsercode };
      req.INPUT_01= this.reqid;
    this.service.postData(req, "SactionDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tokens4 = data.Details;
        this.gridApi4.setRowData(this.tokens4);
      }
      else {
        this.tokens4=[];
        console.log(data.StatusMessage);
        this.gridApi4.setRowData(this.tokens4);

      }
    },
      error => console.log(error));

  }

  VAL;any;
  LoadofficerapprovalData() {
    if(this.radname=="1"){
      this.VAL="REQUEST";
    }
    if(this.radname=="0"){
      this.VAL="APPROVAL";
    }
    if(this.radname=="2"){
      this.VAL="DONE";
    }
    this.showloader = true;
    const req = new EmployeeSalaryInputRequest; 
    // "TYPEID":'EMP_LOAN_REQUEST'
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.logUsercode, "INPUT_02":  this.VAL }

    this.service.postData(obj, "GetEmployeeData").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tokens = data.Details;
        this.gridApi.setRowData(this.tokens);
      
        // if (this.Secname == "High Level Management") {
        //   this.forwardeddivs = false;
        // }
        // else {
        //   this.forwardeddivs = true;
        // }
      }
      else {
       this.tokens=[];
        console.log(data.StatusMessage);
        this.gridApi.setRowData(this.tokens);
        

      }
    },
      error => console.log(error));

  }

  loc:boolean=true;
  submitbutton1:boolean=false;
  approverejectfun1(apprejval) 
   {
    if (apprejval == "1") {
      this.sections = [];
      this.Designationlist = [];
      this.LoanApprovalpreviewForm.controls.medSectionName.setValue('');
      this.LoanApprovalpreviewForm.controls.medDesigName.setValue('');
      this.LoanApprovalpreviewForm.controls.demOffName.setValue('');
      this.LoadSections1();
      this.loc = true;
      //this.submitbutton1=true;
    }
    if (apprejval == "0") {

      this.sections = [];
      this.Designationlist = [];
      this.LoanApprovalpreviewForm.controls.medSectionName.setValue('');
      this.LoanApprovalpreviewForm.controls.medDesigName.setValue('');
      this.LoanApprovalpreviewForm.controls.demOffName.setValue('');
      //this.LoadSections();
      this.loc = false;
      this.submitbutton1=false;
    }
} 




  onSelectionChanged(event) {
    var rowCount = event.api.getSelectedNodes().length;
  }

  onSelectionChanged1(event) {
    var rowCount = event.api.getSelectedNodes().length;
  }
  loanonSelectionChanged(event) {
    var rowCount = event.api.getSelectedNodes().length;
  }
  onSelectionChanged4(event) {
    var rowCount = event.api.getSelectedNodes().length;
  }

  interestratecalculation() {
    // if (this.LoanApprovalpreviewForm.controls.Rateofinterest.value == "" || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == null || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == undefined) {

    //   Swal.fire("info", "Please Enter interest Amount", "info");
    //   this.showloader = false;
    //   return false;
    // }
    // else {
    //   var intp = 12;
    //   var intestper = parseFloat(this.LoanApprovalpreviewForm.controls.Rateofinterest.value) / intp;
    //   var value = parseFloat(this.LoanApprovalpreviewForm.controls.offloanamount.value) * intestper;
    //   var month = value / 100;
    //   var totalamountinterest = month * this.month;
    //   this.totalmonthsinterset = totalamountinterest;
    //   this.LoanApprovalpreviewForm.controls.totalamtwtinterest.setValue(parseFloat(this.LoanApprovalpreviewForm.controls.offloanamount.value) + totalamountinterest);
    //   this.lastamount = this.LoanApprovalpreviewForm.controls.totalamtwtinterest.value;
    // }
  }
  loanamountchnage() {
    if (parseFloat(this.LoanApprovalpreviewForm.controls.offloanamount.value) > parseFloat(this.reqamount)) {
      Swal.fire("info", "You have entered morethan Requested amount,Please enter Valid Amount", "info");
      this.LoanApprovalpreviewForm.controls.offloanamount.setValue('');
      this.LoanApprovalpreviewForm.controls.offmonths.setValue('');
      this.MonthlyAmount = "";
      this.showloader = false;
      return false;
    }


    else {
      //   if (this.LoanApprovalpreviewForm.controls.Rateofinterest.value == "" || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == null || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == undefined) {

      //     Swal.fire("info", "Please Enter Interest Rate", "info");
      //     this.showloader = false;
      //     return false;
      //   }

      //   var intp = 12;
      //   var intestper = parseFloat(this.LoanApprovalpreviewForm.controls.Rateofinterest.value) / intp;
      //   var value = parseFloat(this.LoanApprovalpreviewForm.controls.offloanamount.value) * intestper;
      //   var month = value / 100;
      //   var totalamountinterest = month * this.month;
      //   this.totalmonthsinterset = totalamountinterest;
      //   this.LoanApprovalpreviewForm.controls.totalamtwtinterest.setValue(parseFloat(this.LoanApprovalpreviewForm.controls.offloanamount.value) + totalamountinterest);
      //   this.lastamount = this.LoanApprovalpreviewForm.controls.totalamtwtinterest.value;
      // }

    }
  }
  textboxchange(event, index) {
    var obj = { id: index, value: event }
    //alert(index);
    if (this.array.length > 0) {
      for (var gk = 1; gk <= this.array.length; gk++) {
        var arrindex = gk;
        if (arrindex == index) {
          this.array = this.array.filter(m => m.id != obj.id);
          this.array.push(obj);
          return;
        }
        else {

          this.array.push(obj);
}
      }
    }
    
    else {
if(this.array.length > 0){

}
else{
     this.array.push(obj);
}
    }


  }

  Rejectsubmit() {


    const req = new EmployeeSalaryInputRequest; 
    this.showloader = true;

    if (this.officerRejectform.controls.offrejremarks.value == "" || this.officerRejectform.controls.offrejremarks.value == null || this.officerRejectform.controls.offrejremarks.value == undefined) {
      Swal.fire("info", "Please Enter Remarks For Rejection", "info");
      this.showloader = false;
      return false;
    }
    req.INPUT_01 = this.employeecode;
    req.INPUT_02 = this.requestcode;
    req.INPUT_10 = this.btntype;
    req.INPUT_11 = this.officerRejectform.controls.offrejremarks.value;
    req.USER_NAME = this.logUsercode;
    req.INPUT_12 = this.logUserrole;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveemployeeofficerloanDetails").subscribe(data => {
      this.empaddarray = data;
      // this.empaddarray=data.result;
      if (this.empaddarray.StatusCode == "100") {

        this.showloader = false;

        this.LoanRejectModal.hide();
        Swal.fire("success", "Rejected Successfully", "success");
        this.LoadofficerapprovalData();
        this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", this.empaddarray.StatusMessage, "info");
        this.reloadCurrentRoute();
      }
    },

      error => console.log(error));

  }

  officerRejectform = this.formBuilder.group({

    offrejremarks: [''],
  });
  officerApprovalform = this.formBuilder.group({

    checkbx: [''],
    instlno: [''],
    offloanamount: [''],
    Rateofinterest: [''],
    offmonths: [''],
    offremarks: [''],
    totalamtwtinterest: [''],
    homeinstmonths: ['']
  });





  SubmithomeDetails() {


    const req = new EmployeeSalaryInputRequest; 
    this.showloader = true;

    if (this.LoanApprovalpreviewForm.controls.homeinstmonths.value == "" || this.LoanApprovalpreviewForm.controls.homeinstmonths.value == null || this.LoanApprovalpreviewForm.controls.homeinstmonths.value == undefined) {
      Swal.fire("info", "Please Enter Months", "info");
      this.showloader = false;
      return false;
    }
    req.TYPEID = "211";
    req.INPUT_01 = this.empcode;
    req.INPUT_02 = this.reqid;
    req.INPUT_03 = this.Sactamt;
    req.INPUT_04 = this.LoanApprovalpreviewForm.controls.inst2months.value;
    req.INPUT_05 = this.LoanApprovalpreviewForm.controls.Rateofinterest.value;

    req.INPUT_06 = this.LoanApprovalpreviewForm.controls.ttinstamount.value;
    req.INPUT_08 = "2";
    req.INPUT_09 = this.LoanApprovalpreviewForm.controls.insta2oanamount.value;

    req.INPUT_11 = this.LoanApprovalpreviewForm.controls.instal2remarks.value;
    req.INPUT_12 = this.logUserrole;
    req.INPUT_16 = this.LoanApprovalpreviewForm.controls.monthlyamtpaid.value;

    req.INPUT_17 = this.LoanApprovalpreviewForm.controls.homeinstmonths.value;
    req.INPUT_18 = this.f.hmeinterestmonthlycalC.value;
    req.INPUT_20 = this.f.hmeinterestpaisacalC.value;
    req.INPUT_21 = "2";

    req.INPUT_24 = this.LoanApprovalpreviewForm.controls.INSTDocPath.value;
    req.INPUT_25 = this.datef.format(this.LoanApprovalpreviewForm.controls.chkinstall2Date.value);
    req.INPUT_26 = this.LoanApprovalpreviewForm.controls.offname.value;
    req.USER_NAME = this.logUsercode;

    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveemployeeloanApproveDetails").subscribe(data => {
      this.empaddarray = data;
      // this.empaddarray=data.result;
      if (this.empaddarray.StatusCode == "100") {

        this.showloader = false;

        this.LoanApprovalModal.hide();
        Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");

        this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", this.empaddarray.StatusMessage, "info");
        this.reloadCurrentRoute();
      }
    },

      error => console.log(error)
    );

  }




  submit() {
    this.showloader = true;
    // if (this.Secname == "High Level Management") {
    //   this.forwardeddivs = false;
    //   if (this.LoanapprejApprovalform.controls.dsApproverej.value == "" || this.LoanapprejApprovalform.controls.dsApproverej.value == null || this.LoanapprejApprovalform.controls.dsApproverej.value == undefined) {
    //     Swal.fire("info", "Please Select Approve/Reject", "info");
    //     this.showloader = false;
    //     return;
    //   }
    //   if (this.LoanapprejApprovalform.controls.dsoffremarks.value == "" || this.LoanapprejApprovalform.controls.dsoffremarks.value == null || this.LoanapprejApprovalform.controls.dsoffremarks.value == undefined) {
    //     Swal.fire("info", "Please Enter Remarks", "info");
    //     this.showloader = false;
    //     return;
    //   }


    // }
//    else {
      if (this.LoanapprejApprovalform.controls.dsApproverej.value == "" || this.LoanapprejApprovalform.controls.dsApproverej.value == null || this.LoanapprejApprovalform.controls.dsApproverej.value == undefined) {
        Swal.fire("info", "Please Select Approve/Reject", "info");
        this.showloader = false;
        return;
      }
      if (this.LoanapprejApprovalform.controls.dsApproverej.value == "1") 
      {
        this.forwardeddivs = true;
        if (this.LoanapprejApprovalform.controls.dsSectionName.value == "" || this.LoanapprejApprovalform.controls.dsSectionName.value == null || this.LoanapprejApprovalform.controls.dsSectionName.value == undefined) {
          Swal.fire("info", "Please select Section Name", "info");
          this.showloader = false;
          return;
        }
        if (this.LoanapprejApprovalform.controls.dsoffremarks.value == "" || this.LoanapprejApprovalform.controls.dsoffremarks.value == null || this.LoanapprejApprovalform.controls.dsoffremarks.value == undefined) {
          Swal.fire("info", "Please Enter Remarks", "info");
          this.showloader = false;
          return;
        }


        if (this.LoanapprejApprovalform.controls.dsOffName.value == "" || this.LoanapprejApprovalform.controls.dsOffName.value == null || this.LoanapprejApprovalform.controls.dsOffName.value == undefined) {
          Swal.fire("info", "Please Select OfficerName", "info");
          this.showloader = false;
          return;
        }

        if (this.LoanapprejApprovalform.controls.dsDesigName.value == "" || this.LoanapprejApprovalform.controls.dsDesigName.value == null || this.LoanapprejApprovalform.controls.dsDesigName.value == undefined) {
          Swal.fire("info", "Please Select Designation", "info");
          this.showloader = false;
          return;
        }
      }
      if (this.LoanapprejApprovalform.controls.dsApproverej.value == "0") {
        this.forwardeddivs = false;
        if (this.LoanapprejApprovalform.controls.dsoffremarks.value == "" || this.LoanapprejApprovalform.controls.dsoffremarks.value == null || this.LoanapprejApprovalform.controls.dsoffremarks.value == undefined) {
          Swal.fire("info", "Please Enter Remarks", "info");
          this.showloader = false;
          return;
        }
      }

    //}
    if (this.LoanapprejApprovalform.controls.dsApproverej.value == "1") {
      const req = new EmployeeSalaryInputRequest; 

      this.showloader = true;

      req.TYPEID = "202";
      req.INPUT_01 = this.LoanapprejApprovalform.controls.dsOffName.value;
      req.INPUT_02 = this.requestcode;
      req.INPUT_03 = this.LoanapprejApprovalform.controls.dsSectionName.value;
      req.INPUT_04 = this.LoanapprejApprovalform.controls.dsoffremarks.value;
      req.INPUT_05 = this.LoanapprejApprovalform.controls.dsDesigName.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";

      this.service.postData(req, "SaveemployeeloanApproveDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {
          // if (this.Secname == "High Level Management") {
          //   this.showloader = false;

          //   this.DsApprovalModal.hide();
          //   this.reloadCurrentRoute();
          //   Swal.fire("success", "Approved Successfully", "success");

          // }
          //else {
            this.showloader = false;

            this.DsApprovalModal.hide();
            Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");
            //this.addModal.hide();

            this.reloadCurrentRoute();
          }
        //}
        else {

          // if (this.Secname == "High Level Management") {
          this.showloader = false;
          this.DsApprovalModal.hide();
            Swal.fire("info", data.StatusMessage, "info");

  //        }
        //   else {
        //     this.showloader = false;
        //     Swal.fire("info", data.StatusMessage, "info");
        //   }
         }
      },
        error => console.log(error));
    }
    if (this.LoanapprejApprovalform.controls.dsApproverej.value == "0") {
      const req = new EmployeeSalaryInputRequest; 

      this.showloader = true;
      req.TYPEID = "203";
      req.INPUT_02 = this.requestcode;
      req.INPUT_05 = this.SecCode;
      req.INPUT_04 = this.LoanapprejApprovalform.controls.dsoffremarks.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";

      this.service.postData(req, "updateemployeeloanApproveDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;

          this.DsApprovalModal.hide();
          Swal.fire("success", "Rejected Successfully", "success");

          this.reloadCurrentRoute();
        }
        else {
          this.showloader = false;
          Swal.fire("info", data.StatusMessage, "info");

        }

      },
        error => console.log(error));


    }
  }
  checkboxfun(event) {

    // if (this.LoanApprovalpreviewForm.controls.offloanamount.value == "" || this.LoanApprovalpreviewForm.controls.offloanamount.value == null || this.LoanApprovalpreviewForm.controls.offloanamount.value == undefined) {
    //   Swal.fire("info", "Please Enter Loan amount", "info");
    //   this.LoanApprovalpreviewForm.controls.checkbx.setValue('');
    //   return false;
    // }
    // if (this.LoanApprovalpreviewForm.controls.Rateofinterest.value == "" || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == null || this.LoanApprovalpreviewForm.controls.Rateofinterest.value == undefined) {
    //   Swal.fire("info", "Please Enter Rateof Interest", "info");
    //   this.LoanApprovalpreviewForm.controls.checkbx.setValue('');
    //   return false;
    // }

    var checkvalue = this.LoanApprovalpreviewForm.controls.checkbx.value;
    if (checkvalue == true) {
      this.installmenttxtb = true;
      this.type = "checkboxchecked";
      this.LoanApprovalpreviewForm.controls['offloanamount'].disable();
      //disable
    }
    else {
      this.LoanApprovalpreviewForm.controls['offloanamount'].enable();
      this.type = "";
      this.installmenttxtb = false;
      // this.officerApprovalform.controls.checkbx.setValue('');
      this.LoanApprovalpreviewForm.controls.instlno.setValue('');
      this.values = [];
      this.array = [];
      this.array2 = [];
    }

  }


  Installmentclick() {

    if (this.LoanApprovalpreviewForm.controls.instlno.value == "" || this.LoanApprovalpreviewForm.controls.instlno.value == null || this.LoanApprovalpreviewForm.controls.instlno.value == undefined) {
      Swal.fire("info", "Please Enter No of Installments", "info");
      this.showloader = false;
      return false;
    }

    this.values = [];
    this.array = [];
    var index = this.LoanApprovalpreviewForm.controls.instlno.value;
    for (var i = 1; i <= index; i++) {
      this.values.push({ value: "" });
    }

  }

  installmentchange(event) {
    this.values = [];
    this.array = [];
    var index = this.LoanApprovalpreviewForm.controls.instlno.value;
    for (var i = 1; i <= index; i++) {
      this.values.push({ value: "" });
    }
  }




  
  Designationlist: any;
  getdesignations() {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.LoanapprejApprovalform.controls.dsSectionName.value;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.Designationlist = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Designationlist = [];
      }
    },
      error => console.log(error));

  }

  approverejectfun(apprejval) 
  {
   
    if (apprejval == "1")
       {
           this.sections = [];
        this.Designationlist = [];
        this.LoanapprejApprovalform.controls.dsSectionName.setValue('');
        this.LoanapprejApprovalform.controls.dsDesigName.setValue('');
        this.LoanapprejApprovalform.controls.dsOffName.setValue('');
       // this.LoadSections();
        this.forwardeddivs = true;

      }
      else {

        this.sections = [];
        this.Designationlist = [];
        this.LoanapprejApprovalform.controls.dsSectionName.setValue('');
        this.LoanapprejApprovalform.controls.dsDesigName.setValue('');
        this.LoanapprejApprovalform.controls.dsOffName.setValue('');
        //this.LoadSections();
        this.forwardeddivs = false;

      }
    }
  
  CloseDsApprovalModal() {

    this.LoanapprejApprovalform.reset();
    this.DsApprovalModal.hide();
    this.progressbar = false;
    this.reloadCurrentRoute();
  }
  LocationChange(gtval) {


    this.reqLoadSections(gtval);

  }

  sendApprovalform=this.formBuilder.group({
    sdWorkLocType:[''],
    sdSectionName:[''],
    sdDesigName:[''],
    sdOffName:[''],
    sdoffremarks:['']
  });


 


  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
  hidehistorymasterModal() {
    this.historyempModal.hide();
  }
  Designationpercentage: any;


  worklocations:any;secname:any;
   LoadLocationTypes() {
   this.service.getData("GetWorkLocations").subscribe(data => {
  
     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
       this.worklocations = data.Details;
  
     }
  
   },
     error => console.log(error));
  }



  reqLoadSections(diff) {
    const req = new InputRequest();  
    if (diff == "send") {
      this.sections = [];

      req.INPUT_01 = this.sendApprovalform.controls.sdWorkLocType.value;
    }
    else {

      this.sections = [];

      req.INPUT_01 = this.EmployeepreviewrequestForm.controls.empWorkLocType.value;

    }
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }
}