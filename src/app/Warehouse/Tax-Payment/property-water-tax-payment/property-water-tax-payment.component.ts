import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControlName } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { HttpEventType } from '@angular/common/http';
import { InputRequest } from 'src/app/Interfaces/employee';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { DSAPPButtonRendererComponent } from 'src/app/custome-directives/DSAPPbutton-renderer.component';
import { TOUCH_BUFFER_MS } from '@angular/cdk/a11y';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
//import { timeStamp } from 'node:console';
@Component({
  selector: 'app-property-water-tax-payment',
  templateUrl: './property-water-tax-payment.component.html',
  styleUrls: ['./property-water-tax-payment.component.css']
})
export class PropertyWaterTaxPaymentComponent implements OnInit {
  frameworkComponents: any;
  submitbutton1: boolean = false;
  NgbDateStruct: any;
  previewdetails: boolean = true;
  radname = "0";
  // HeadAccount: any;
  imagepthdoc: boolean = true;
  forwardeddivs: any;
  progressbar: boolean = false;
  message: string = "";
  UploadDocType: string = "";
  UploadDocPath: string = "";
  progress: number = 0;
  submitted: boolean = false;
  showloader: boolean = false;
  gridColumnApi: any = [];
  tokens: any = [];
  tokens2: any = [];
  gridApi: any = [];
  loc: boolean = false;
  public rowseledted: object;
  imprestlist: any = [];
  TaxPaymentForm: FormGroup;
  DepositorForm: FormGroup;
  preview: string = "";
  seldocpath: any;
  public components;
  public components2;
  frameworkComponents2: any;
  seldoctype: string = "";
  seldoccat: string = "";

  SectionID: any;
  code: any;
  Accesstoken: any;
  FilesDD: any;
  Docpath: any;
  Authstatus: any;
  UploadFilesDD: any;
  UploadFilesDD1: any;
  IssuedDocView: boolean = true;
  viewbtnname: any;
  uri: any;
  DigiDetails: any[];
  showDocpath: any;
  hrefdata: any;
  Details: any;
  name: any;
  dob: any;
  gender: any;
  GetForm:FormGroup;
  frameworkComponents1: any;
  public components1;
  gridApi1: any;
  submitbutton: boolean = false;
  gridColumnApi1: any;
  loadimpresList: any[];

  Formaddarray: any[];
  progressbar1: boolean = false;
  message1: string = "";
  progress1: number = 0;
  submittedrsn: boolean = false;
  cancelrcd: any;
  Image: any;
  Document: any;
  forwardeddivs1: boolean = true;

  public defaultColDef;

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  Worklocname: string = sessionStorage.getItem("logUserworkLocationName");
  Workloctype: string = sessionStorage.getItem("logUserworkLocationtype");

  SecCode: string = sessionStorage.getItem("logUserSectionID");
  Secname: string = sessionStorage.getItem("logUserSectionName");

  Worklocttype: string = sessionStorage.getItem("logUserworkLocationtype");
 
  @ViewChild('TaxPaymentModal') TaxPaymentModal: ModalDirective; 
  @ViewChild('previewModal') previewModal: ModalDirective; 
  @ViewChild('ImprestFrwd') ImprestFrwd: ModalDirective; 
  
  isSubmit:boolean=true;
  
  sections: any;
  Designationlist: any;


  IssuedDocView1: boolean = true;


  columnDefs = [

    { headerName: '#', unSortIcon: false, width: 70, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
 

    { headerName: 'Cash Book Transaction ID', maxWidth: 150, field: 'casH_BOOK_TRANS_ID'},
     { headerName: 'Voucher Number', width: 200, field: 'voucheR_NUMBER' },
     { headerName: 'CBF Number', width: 200, field: 'cbF_NUMBER' },
     { headerName: 'Invoice Number', width: 200, field: 'invoicE_NUMBER' },
    { headerName: 'Amount', width: 200, field: 'amount' },
    { headerName: 'Particulars', width: 200, field: 'perticulars' },
    { headerName: 'General Ledger Name', width: 200, field: 'gL_NAME' },
    { headerName: 'General Ledger Primary Name', width: 200, field: 'gL_PRIMARY_NAME' },
    { headerName: 'Sub Ledger Name', width: 200, field: 'suB_LEDGER_NAME' },
   
  
    
    
    // { headerName: 'Requested Date', width: 200, field: 'requesT_DATE' },
    // { headerName: 'Payment Status', width: 200, field: 'paymenT_STATUS_TEXT' },
    // //{ headerName: 'Request/Payment', width: 200, field: 'requesT_PAYMENT' },
    // { headerName: 'Status', width: 200, field: 'statuS_TEXT' },


  ];  
 


  constructor(private formBuilder: FormBuilder,
    private service: CommonServices,
    private router: Router,
    private datef: CustomDateParserFormatter,
    private sanitizer: DomSanitizer,
    private digiservice: DigiServices) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {

      this.router.navigate(['/Login']);
      return;
    }
    this.radname = "1";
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
 

 
    this.frameworkComponents1 = {
      buttonRenderer: DSAPPButtonRendererComponent,
    }

    this.frameworkComponents2 = {
      buttonRenderer: DSAPPButtonRendererComponent,
    }
  
 
  }
  minDate: any;
  ngOnInit(): void {

    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.TaxPaymentForm = this.formBuilder.group({
      Vouchernumber: ['', Validators.required],
      trxtype: ['', Validators.required],
      Invoicenumber: [''],
      HeadAccount: [''],
      EndDate: ['', Validators.required],
      TaxAmount: ['', Validators.required],
      GLPC: [null, Validators.required],
      SL: [null],
      GL: [null],
      FY: [null, Validators.required],
      CBFNumber: [''],
      DocPath: [''],
      taxRemarks: [''],
      taxParticulars: [''],
      RegDoc: [''],
      //reqpay:[''],
      REQSectionName: [''],
      Bankholdername: [''],
      Accno: [''],
      Ifsccode: [''],
      Bankname: [''],
      Branchname: [''],
      check: [''],
      DesigName: [''],
      OffName: [''],
      REQWorkLocType: [''],
      PROCEDING_DATE: [''],
      Action: [''],
      prioroty: [''],
      LoanRemarks: ['']
    });

 this.GetForm= this.formBuilder.group({

  month: [null, Validators.required],
  year: [null, Validators.required],
  trxtype: [null, Validators.required],


});
    this.DepositorForm = this.formBuilder.group({

      month: [null],
      year: [null],

      TIB: [''],
      CIH: [''],
      BB: [''],
      HL: [''],
      TSI: [''], 
      dsApproverej: [''],
    dsSectionName: [''],
    dsDesigName: [''],
    dsOffName: [''],
    dsoffremarks: [''],
    reid: [''],
    WorkLocType: [''],


    });
    const current = new Date();
    this.minDate = {
      year: current.getFullYear(),
      month: current.getMonth() + 1,
      day: current.getDate()
    };
this.LoadMonths();
this.LoadYears();
 this.LoadFinancialYears();
  }
  get reg() { return this.TaxPaymentForm.controls }
  get imp() { return this.DepositorForm.controls }
  get asset() { return this.GetForm.controls }

  fdDtl: boolean = false; edDtl: boolean = false; bankdetails: boolean = true;
  Taxclick() {
    this.edDtl = true;
    this.fdDtl = false;
    this.ftag = false;
    this.damount = "";
    this.datefull = "";
    this.mamount = "";
    this.fbudget = "";
    this.submitted = false;
    this.TaxPaymentForm.reset();
    this.TaxPaymentForm.controls.HeadAccount.setValue('');
    this.Authstatus == "";
    this.TaxPaymentModal.show();
    this.forwardeddivs = false;
  }
   
  ChangeTot() {
    this.imp.TSI.setValue(Number(this.imp.CIH.value) + Number(this.imp.BB.value) + Number(this.imp.HL.value) + Number(this.imp.TIB.value) + Number(this.imp.TSI.value))
  }
 

  fyearlist: any[];

  LoadFinancialYears() {
    this.fyearlist = [];
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = 'F_YEAR';


    this.service.postData(req, "IncomeExpenditureCodes").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.fyearlist = data.Details;

      }

    },
      error => console.log(error));


  }

  glpclist: any[];
  LoadGLPC() {
    this.glpclist = [];
    this.sllist = [];
    this.gllist = [];
    this.damount = "";
    this.datefull = "";
    this.mamount = "";
    this.fbudget = "";
    this.reg.GLPC.setValue(null);
    this.reg.SL.setValue(null);
    this.reg.GL.setValue(null);
    if (!this.reg.FY.value) {
      Swal.fire('info', "Please Select Financial Year ", 'info');
      return false;
    }
    else if (!this.reg.trxtype.value) {
      Swal.fire('info', "Please Select Transaction Type ", 'info');
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = 'FAC_PRIMARY_CODES';
    if(this.reg.trxtype.value == "Payment")
    {
      req.INPUT_01 = "EXPENDITURE";
    }
    else{
      req.INPUT_01 = "INCOME";
    }
    
    req.INPUT_02 = this.reg.FY.value;

    this.service.postData(req, "IncomeExpenditureCodes").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.glpclist = data.Details;

      }

    },
      error => console.log(error));


  }


  sllist: any[];
  LoadSubLedger() {
    this.sllist = [];
    this.gllist = [];
    this.damount = "";
    this.datefull = "";
    this.mamount = "";
    this.fbudget = "";
    this.reg.SL.setValue(null);
    this.reg.GL.setValue(null);
    const req = new InputRequest();
    if (!this.reg.GLPC.value) {
      Swal.fire('info', "Please Select General Ledger ", 'info');
      return false;
    }

    else if (!this.reg.FY.value) {
      Swal.fire('info', "Please Select Financial Year ", 'info');
      return false;
    }
    else if (!this.reg.trxtype.value) {
      Swal.fire('info', "Please Select Transaction Type ", 'info');
      return false;
    }
    this.showloader = true;
    req.TYPEID = 'LEDGER_GET_CODE';
    req.INPUT_01 = this.reg.GLPC.value;

    if(this.reg.trxtype.value == "Payment")
    {
      req.INPUT_02 = "EXPENDITURE";
    }
    else{
      req.INPUT_02 = "INCOME";
    }
    
    req.INPUT_03 = this.reg.FY.value;

    this.service.postData(req, "IncomeExpenditureCodes").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.sllist = data.Details;

      }

    },
      error => console.log(error));


  }


  gllist: any[];
  LoadGeneralSubLedger() {
    this.gllist = [];
    this.reg.GL.setValue(null);
    this.damount = "";
    this.datefull = "";
    this.mamount = "";
    this.fbudget = "";
    if (!this.reg.GLPC.value) {
      Swal.fire('info', "Please Select General Ledger ", 'info');
      return false;
    }
    else if (!this.reg.SL.value) {
      Swal.fire('info', "Please Select subject Ledger ", 'info');
      return false;
    }

    else if (!this.reg.SL.value) {
      Swal.fire('info', "Please Select subject Ledger ", 'info');
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = 'SUB_LEDGER_GET_CODE';
    req.INPUT_01 = this.reg.GLPC.value;
    req.INPUT_02 = this.reg.SL.value;
    req.INPUT_03 = this.reg.FY.value;

    this.service.postData(req, "IncomeExpenditureCodes").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.gllist = data.Details;


      }

    },
      error => console.log(error));


  }
  fbudget: any; damount: any;



  monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  datefull: any; mamount: any;
  AmountChange() {
    

    this.damount = Number(this.mamount) - Number(this.reg.TaxAmount.value);
    if (Number(this.damount) < 0) {
      this.ftag = true;
    }
    else
      this.ftag = false;
  }

  ftag: boolean = false;
  GeneralLedgerChange() {
    this.mamount = "";
    this.fbudget = "0";
    this.fbudget = this.reg.GL.value.split(':')[1];
    this.damount = "0";

    this.reg.EndDate.value.month;
    this.datefull = (this.monthNames[Number(this.reg.EndDate.value.month) - 1]).toUpperCase();

    var result = this.gllist.find(obj => {
      return obj.g_CODE === this.reg.GL.value.split(':')[0];
    })

    this.damount = Number(this.mamount) - Number(this.reg.TaxAmount.value)

    if (!this.reg.GLPC.value) {
      Swal.fire('info', "Please Select General Ledger ", 'info');
      return false;
    }
    else if (!this.reg.SL.value) {
      Swal.fire('info', "Please Select subject Ledger ", 'info');
      return false;
    }

    else if (!this.reg.SL.value) {
      Swal.fire('info', "Please Select subject Ledger ", 'info');
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = 'FIN_AMT_CODE';
    req.INPUT_03 = this.datefull;
    req.INPUT_02 = this.reg.GL.value.split(':')[0];
    req.INPUT_01 = this.reg.FY.value;

    this.service.postData(req, "IncomeExpenditureCodes").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.mamount = data.Details[0].rS_PER_MONTH;

        this.damount = Number(this.mamount) - Number(this.reg.TaxAmount.value);
      }

    },
      error => console.log(error));


  }

  
  uploadFile(event) {


    this.imagepthdoc = true;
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

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      this.seldoccat = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype = 'IMAGE';
      else
        this.seldoctype = 'PDF';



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

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "PropertyTax");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldoctype = '';
            this.progress = 0;
            this.progressbar = false;
            // this.Rdoc_change1=false;

            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {

            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.message = 'Upload success.'
              this.uploadFinished(event.body);
              this.progressbar = true;
            }
          }
        });
    }
  }
  
  public uploadFinished = (event) => {
    this.TaxPaymentForm.controls.DocPath.setValue(event.fullPath);
  }
  
  Docpriview(val) {
 
    this.previewModal.show();

  }
  
  OKclick() {


    this.submitted = true;
    if (this.TaxPaymentForm.invalid) {
      return false;
    }

    if (this.reg.Vouchernumber.value == "" || this.reg.Vouchernumber.value == null || this.reg.Vouchernumber.value == undefined) {
      this.showloader = false;
      Swal.fire('info', "Please select Voucher Number", 'info');
      return false;
    } 
    if (this.reg.EndDate.value == "" || this.reg.EndDate.value == null || this.reg.EndDate.value == undefined) {
      this.showloader = false;
      Swal.fire('info', "Please select Payment Date", 'info');
      return false;
    }
    if (this.reg.CBFNumber.value == "" || this.reg.CBFNumber.value == null || this.reg.CBFNumber.value == undefined) {
      this.showloader = false;
      Swal.fire('info', "Please select CBF Number", 'info');
      return false;
    }


    if (this.reg.TaxAmount.value == "" || this.reg.TaxAmount.value == null || this.reg.TaxAmount.value == undefined) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Amount", 'info');
      return false;
    }

    if (this.reg.taxRemarks.value == "" || this.reg.taxRemarks.value == null || this.reg.taxRemarks.value == undefined) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Remarks", 'info');

      return false;
    }
    if (this.reg.taxParticulars.value == "" || this.reg.taxParticulars.value == null || this.reg.taxParticulars.value == undefined) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Particulars", 'info');

      return false;
    }

    if (!this.reg.DocPath.value && this.Authstatus != 1) {
      this.showloader = false;
      Swal.fire('info', "Please Upload Document", 'info');
      return false;
    }
 
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01=this.reg.trxtype.value;
   
    req.INPUT_02 = this.reg.Invoicenumber.value;
    req.INPUT_03 =  this.reg.Vouchernumber.value;
    req.INPUT_04 = this.datef.format(this.TaxPaymentForm.controls.EndDate.value);  
    req.INPUT_05 = this.TaxPaymentForm.controls.FY.value;
    req.INPUT_06 = this.TaxPaymentForm.controls.GLPC.value;
    req.INPUT_07 = this.TaxPaymentForm.controls.SL.value;
    if(this.TaxPaymentForm.controls.GL.value)
    {
    req.INPUT_08 = this.TaxPaymentForm.controls.GL.value.split(':')[0];
    }
    req.INPUT_09 = this.fbudget;
    req.INPUT_10 = this.mamount;
    req.INPUT_11 = this.TaxPaymentForm.controls.CBFNumber.value;
    req.INPUT_12 = this.TaxPaymentForm.controls.TaxAmount.value;
    req.INPUT_13 = this.damount;
    req.INPUT_14 =this.TaxPaymentForm.controls.taxParticulars.value;
    req.INPUT_15 =this.TaxPaymentForm.controls.taxRemarks.value;
    req.INPUT_16 = (this.Authstatus == 1 ? this.Docpath : this.TaxPaymentForm.controls.DocPath.value);
    req.INPUT_17 = this.workLocationCode;
    
    req.USER_NAME = this.logUsercode;
    req.TYPEID="101";
    req.DIRECTION_ID="36";
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "FAFunds36").subscribe(data => {
      this.showloader = false;
      this.taxarray = data;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
       if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
        this.reloadCurrentRoute();
        Swal.fire('success', "Cash Book Record Inserted Successfully", 'success');
        }
        else
        Swal.fire('warning', 'Insertion Failed', 'warning');
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;
    },
      error => console.log(error));


  }

  taxarray: any; payarray: any; rejloc: boolean = false;

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.gridApi.setRowData(this.tokens);
    //this.LoadTaxData();
  }
  
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
   
  TotAmount:any;
  TransIDList:any[];
  btntf:boolean=false;
  LoadTaxData() {
    this.tokens = [];
    this.TransIDList=[];
    this.TotAmount=0;
    this.btntf=false;
    if (this.GetForm.invalid) {
    Swal.fire('warning', 'All Fields are Mandatory', 'warning'); return false;
    }
    this.showloader = true;

    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.asset.month.value, "INPUT_02": this.asset.year.value,"INPUT_03": this.workLocationCode,"INPUT_04": this.asset.trxtype.value,"DIRECTION_ID":"36","TYPEID":"CASH_TRANS_GET" }
 
     

    this.service.postData(obj, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.tokens = data.Details;
       
        for(let i=0; i<this.tokens.length;i++)
        {
          this.btntf=true;
          this.TransIDList.push(this.tokens[i].casH_BOOK_TRANS_ID);
          this.TotAmount=this.TotAmount+Number(this.tokens[i].amount);

        }
       
        
console.log(this.TransIDList);

        this.gridApi.setRowData(this.tokens);
      }
      else {
        this.tokens = [];
        this.btntf=false;
        console.log(data.StatusMessage);
        this.gridApi.setRowData(this.tokens);

      }
    },
      error => console.log(error));
  }
  changetrxtype()
  {
    this.reg.FY.setValue(null);
    this.reg.GLPC.setValue(null);
    this.reg.SL.setValue(null);
    this.reg.GL.setValue(null);
    this.damount = "";
    this.datefull = "";
    this.mamount = "";
    this.fbudget = "";
  }


  mothlist: any[];
  yearlist: any[];
  LoadMonths() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.mothlist = data.Details;

      }

    },
      error => console.log(error));

  }

  LoadYears() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;

      }

    },
      error => console.log(error));


  }
  SubmitTransData()
  {
    this.DepositorForm.reset();
        this.imp.TIB.setValue(this.TotAmount);
    this.ImprestFrwd.show();
this.LoadLocationTypes();

  }

  SubmitImprestToRM() {
    this.showloader = true;
    const req = new InputRequest();
    // req.INPUT_01=this.workLocationCode;
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_03 = this.imp.CIH.value;
    req.INPUT_04 = this.imp.BB.value;
    req.INPUT_05 = this.imp.HL.value;
    req.INPUT_06 = this.imp.TIB.value;
    req.INPUT_07 = this.imp.TSI.value;
    //req.INPUT_08 =this.imp.CIH.value;

    req.INPUT_08 = this.asset.month.value;
    req.INPUT_09 = this.asset.year.value; 
    req.INPUT_10 =   sessionStorage.getItem("logusertype");
   
    req.INPUT_12 =   sessionStorage.getItem("logUserCode");

    if (sessionStorage.getItem("logusertype") == "Head Office") {
      req.INPUT_11 =   sessionStorage.getItem("logUserSectionID");
    }
    else {
      req.INPUT_11 =   sessionStorage.getItem("logUserworkLocationCode");
    }

    req.INPUT_13 = this.imp.WorkLocType.value;
    req.INPUT_14 =  this.imp.dsSectionName.value;
   // req.INPUT_15 =  this.imp.dsDesigName.value;
    req.INPUT_15 = this.imp.dsOffName.value;
    req.INPUT_16 = this.TransIDList.join(',');
    req.INPUT_17 =  this.imp.dsoffremarks.value;


    req.TYPEID = "108";
    req.DIRECTION_ID="10"
     
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
       if (data.StatusCode == "100") {
      
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
         
        Swal.fire('success', " Record Inserted Successfully", 'success');
        this.reloadCurrentRoute();
        }
        else
        Swal.fire('warning', 'Insertion Failed', 'warning');
      }
      else{
        Swal.fire('warning', 'Insertion Failed', 'warning');
       
      }
      // }
      // else {
         
      //   console.log(data.StatusMessage);

      
    },
      error => console.log(error));
  }


  
  Offersli:any[];

  LocationChange1() {
    this.sections = [];
    this.Offersli = [];
    this.Designationlist = [];
    this.imp.dsSectionName.setValue('');
    this.imp.dsDesigName.setValue('');
    this.imp.dsOffName.setValue('');
    this.LoadSections1();

  }

  
  LoadSections1() {
    this.sections = [];
    const req = new InputRequest();
    req.INPUT_01 = this.imp.WorkLocType.value;
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  
  sectionchange1() {
    this.Designationlist = [];
    this.Offersli = [];
    this.imp.dsDesigName.setValue('');
    this.imp.dsOffName.setValue('');
    this.getdesignations1();
    //this.nameslist();

  }

  
  getdesignations1() {

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "DD_OFFICER_NAME";
    req.INPUT_01 = this.imp.WorkLocType.value;
    req.INPUT_02 = this.imp.dsSectionName.value;
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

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

  desigchange1() {
    this.Offersli = [];
    this.imp.dsOffName.setValue('');
    this.loadofficers1();
  }

  
  loadofficers1() {

    this.Offersli = [];
    this.imp.dsOffName.setValue('');
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.imp.dsDesigName.value;
    req.INPUT_02 = this.imp.dsSectionName.value;
    req.INPUT_03 = this.imp.WorkLocType.value;
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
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

  worklocations: any;
  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.worklocations = data.Details;

      }

    },
      error => console.log(error));
  }

}

