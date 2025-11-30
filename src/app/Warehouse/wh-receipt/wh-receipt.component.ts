import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DynamicbuttonRendererComponent } from 'src/app/custome-directives/dynamic-button-render.components';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { throwIfEmpty } from 'rxjs/operators';

// import { jsPDF } from 'jspdf';
// import html2canvas from 'html2canvas';

@Component({
  selector: 'app-wh-receipt',
  templateUrl: './wh-receipt.component.html',
  styleUrls: ['./wh-receipt.component.css']
})
export class WhReceiptComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");
  reciptForm: FormGroup;
  GenerateForm: FormGroup;
  LoanForm: FormGroup;
  RepaymentForm: FormGroup;
  WHpushFORM: FormGroup;
  isSubmit: boolean = false;
  isGenerate: boolean = false;
  isLoanSubmit: boolean = false;
  isrePaySubmit: boolean = false;
  showloader: boolean = true;
  defaultColDef: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];

  
  gridColumnApiw: any = [];
  gridApiw: any = [];
  receipts: any = [];
  frameworkComponents: any;
  public components;
  insurances: any = [];

  preceiptno: string = "";
  pwarehousename: string = "";
  pdepname: string = "";
  pcommodity: string = "";
  pbags: string = "";
  pweight: string = "";
  pgrade: string = "";
  pwlicence: string = "";
  pwlicenceno: string = "";
  pvalidupto: string = "";
  pgcondition: string = "";
  PPmarks: string = "";
  Psrate: string = "";
  pinstype: string = "";
  pinsname: string = "";
  pamount: string = "";
  pinsfromdate: string = "";
  pinstodate: string = "";
  pmarkvalue: string = "";
  pvaluation: string = "";
  presdate: string = "";
  ppackagetype: string = "";
  public myAngularxQrCode: string = null;
  NgbDateStruct: any;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), checkboxSelection: true,},
    { headerName: 'Depositor ID', width: 120, field: 'registratioN_ID' },
    { headerName: 'Depositor Name', width: 200, field: 'registraioN_NAME', cellRenderer: 'actionrender' },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME', hide: (this.logusertype == "WAREHOUSE") },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },
    { headerName: 'Bags', width: 100, field: 'bags' },
    { headerName: "Weight(MT's)", width: 100, field: 'weight' },
     
  ];


  
  columnDefsw = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: "Receipt Number", width: 120, field: 'receipT_NUMBER',onCellClicked: this.makeCellClickedrn.bind(this),   cellRenderer: function (params) {
      return '<u style="color:blue">' + params.value + '</u>';
    },
    tooltipField: "Receipt Number", headerTooltip: "Receipt Number"
  },
     { headerName: 'Depositor ID', width: 120, field: 'registratioN_ID' },
    { headerName: 'Depositor Name', width: 200, field: 'registraioN_NAME' },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME', hide: (this.logusertype == "WAREHOUSE") },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },
    { headerName: 'Bags', width: 100, field: 'bags' },
    { headerName: "Weight(MT's)", width: 100, field: 'weight' },
    {
      headerName: "Loan", width: 100,
      cellRenderer: function (params) {
        return params.value == "1" ? "Yes" : (params.value == "0" ? "No" : "");
      }, field: 'iS_LOAN'
    },
    {
      headerName: "Repayment", width: 100,
      cellRenderer: function (params) {
        return params.value == "1" ? "Yes" : (params.value == "0" ? "No" : "");
      }, field: 'iS_REPAYMNET'
    },
   
    // {
    //   headerName: 'Action',unSortIcon: false, width: 150, hide: (this.IsPerAdd != "1"), floatingFilter: false, field: 'receipT_NUMBER', cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     ButtonClick: this.ButtonClick.bind(this),
    //     DownloadReceipt: this.DownloadReceipt.bind(this),
    //     label: 'Generate Receipt',
    //     label2: 'Download Receipt',
    //   },
    // }
  ];

   @ViewChild('agGrid1') agGrid1: AgGridAngular;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('editModal') public editModal: ModalDirective;
  @ViewChild('receiptModal') public receiptModal: ModalDirective;
  @ViewChild('loanModal') public loanModal: ModalDirective;
  @ViewChild('rePaymentModal') public rePaymentModal: ModalDirective;
  @ViewChild('WHPUSHModal') public WHPUSHModal: ModalDirective;
  
  constructor(private service: CommonServices,
    private router: Router,
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
    private formBuilder: FormBuilder) {
    this.frameworkComponents = {
      buttonRenderer: DynamicbuttonRendererComponent,
    }

    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      minWidth: 60,
      wrapText: true,
      autoHeight: true,
      filter: true,
      floatingFilter: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };

    let loanhtml = "";
    let repayhtml = "";

    if (this.IsPerUpdate == "1" && this.logusertype == "WAREHOUSE") {
      loanhtml = '<span class="dropdown-item text-center LoanClick" ><i class="fa money-bill-alt" >Loan Details</i></span>';
      repayhtml = '<span class="dropdown-item text-center RepayClick" ><i class="fa fa-exchange" >Repayment Details</i></span>';
    }

    this.components = {
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');

        if (params.data.receipT_NUMBER) {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
             (params.data.iS_LOAN == 0 && params.data.iS_REPAYMNET == 0 ? loanhtml : "") +
             ((params.data.iS_REPAYMNET == 0 && params.data.iS_LOAN == 1) ? repayhtml : "") +
            '</div>';
        }
        else
          eSpan3.innerHTML = params.value;


        return eSpan3;

      },
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };


  }
  pagetag:any;
  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center LoanClick" || params.event.target.classList.value == "fa money-bill-alt") {
        this.LoanDetails(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center RepayClick" || params.event.target.classList.value == "fa fa-exchange") {
        this.RepaymentDetails(params);
      }
    }

  }

  ngOnInit(): void {

    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.reciptForm = this.formBuilder.group({
      ReceiptType: [null],
      Farmer: [null, Validators.required],
      cmdity: [null, Validators.required],
      RecDt: [null, Validators.required],
      grade: [null, Validators.required],
      Variety: [null, Validators.required],
      CropYear: [null, Validators.required],
    });

    this.GenerateForm = this.formBuilder.group({
      REGISTRATION_ID: [''],
      BOOKING_ID: [''],
      COMMODITY_CODE: [''],
      NO_OF_BAGS: [''],
      WEIGHT: [''],
      STACK_IN_DATE: [''],
      stacK_IN_COUNT: [''],
      GoodsCondition: [null, Validators.required],
      GunnyBagsCondition: [null, Validators.required],
      ValidUpto: [null, Validators.required],
      PrivateMarks: [''],
      InsCompany: [null, Validators.required],
      PolicyName: ['', Validators.required],
      PolicyAmount: [''],
      MarketRate: [''],
      Valuation: [''],
      Remarks: [''],
    });

    this.LoanForm = this.formBuilder.group({
      RECEIPT_ID: [''],
      LoanDate: [null, Validators.required],
      LoanAmount: ['', Validators.required],
      LoanInterest: [''],
      BankName: ['', Validators.required]
    });

    this.RepaymentForm = this.formBuilder.group({
      RECEIPT_ID: [''],
      LoanAmount: [''],
      RepaymentDate: [null, Validators.required],
      RepayRemarks: ['']
    });


    this.WHpushFORM = this.formBuilder.group({
      con: [''],
     
    });

this.pagetag="Application For Deposit Of Goods"
    this.LoadFarmers('Farmers');
    this.LoadInsurances();
    this.showloader = false;
  }

  get rec() { return this.reciptForm.controls; }
  get gen() { return this.GenerateForm.controls; }
  get i() { return this.gen.insurences as FormArray; }
  get loan() { return this.LoanForm.controls; }
  get repay() { return this.RepaymentForm.controls; }
  get te() { return this.WHpushFORM.controls; }

  ButtonClick(row) {
    this.GenerateForm.reset();

    const data = row.rowData;

    this.gen.REGISTRATION_ID.setValue(data.registratioN_ID);
    this.gen.BOOKING_ID.setValue(data.bookinG_ID);
    this.gen.COMMODITY_CODE.setValue(data.commoditY_ID);
    this.gen.NO_OF_BAGS.setValue(data.bags);
    this.gen.WEIGHT.setValue(data.weight);
    this.gen.STACK_IN_DATE.setValue(data.stacK_IN_DATE);
    this.gen.stacK_IN_COUNT.setValue(data.stacK_IN_COUNT);
    this.gen.MarketRate.setValue(data.markeT_RATE_PER_TON);
    this.gen.Valuation.setValue(data.markeT_RATE_AMOUNT);

    this.InsuranceCompanyDetails();
    this.editModal.show();
  }

  DownloadReceipt(row) {
    if (row.rowData.receipT_NUMBER)
      this.DownloadPdf(row.rowData.receipT_NUMBER)
  }
rece:any;
  DownloadPdf(receptno) {
    let reciptnumber = receptno;


     
    var encrypted=sessionStorage.getItem("logUserName")+"^"+
    sessionStorage.getItem("logUserCode")+"^"+
    sessionStorage.getItem("logUserDesigName")+"^"+
    sessionStorage.getItem("logUserworkLocationCode")+"^"+
    sessionStorage.getItem("logUserworkLocationName")+"^"+
    "WAREHOUSE_RECEIPT"+"^"+
    receptno;
    //window.open("https://uatapswc.ap.gov.in/esigntest/Esign/esignrequest.aspx?id="+encrypted)
    this.rece="https://apswc.ap.gov.in/esigntest/Esign/esignrequest.aspx?id="+encrypted;
    this.WHPUSHModal.show();
//logUserName-0
                    //logUserCode-1
                    //logUserDesigName-2
                    //logUserworkLocationCode-3
                    //logUserworkLocationName-4
   // this.router.navigate(['http^//localhost:58650/Esign/esignrequest.aspx?id='+encrypted]);
    



    // var data = { "INPUT_01": receptno, "TYPEID": "WAREHOUSE_RECEIPT" };
    // this.service.postData(data, "APSWCMapsServiceConsume").subscribe(data => {
    //   this.showloader = false;
    //   if (data.Status == "Success") {
    //     var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
    //     var l = document.createElement('a');
    //     l.href = window.URL.createObjectURL(b);
    //     l.download = "Warehouse_Receipt_" + reciptnumber + ".pdf";
    //     document.body.appendChild(l);
    //     l.click();
    //     document.body.removeChild(l);

    //     //console.log(data.Details);Base64pdf
    //     //this.fillPDFData(data.Details[0])
    //   }
    //   else
    //     Swal.fire('warning', data.Reason, 'warning');

    // },
    //   error => console.log(error));








    // this.showloader = true;
    // var data = { "INPUT_01": receptno };
    // this.service.postData(data, "DownloadReceipts").subscribe(data => {
    //   this.showloader = false;
    //   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
    //     console.log(data.Details);
    //     this.fillPDFData(data.Details[0])
    //   }
    //   else
    //     Swal.fire('warning', data.StatusMessage, 'warning');

    // },
    //   error => console.log(error));
  }


  Generatepdf() {
    

debugger;
     
    var encrypted=sessionStorage.getItem("logUserName")+"^"+
    sessionStorage.getItem("logUserCode")+"^"+
    sessionStorage.getItem("logUserDesigName")+"^"+
    sessionStorage.getItem("logUserworkLocationCode")+"^"+
    sessionStorage.getItem("logUserworkLocationName")+"^"+
    "WAREHOUSE_RECEIPT"+"^"+ this.receptno;
    //this.gen.REGISTRATION_ID.value.substring(3,8) +  this.gen.BOOKING_ID.value;
    
    //window.open("https://uatapswc.ap.gov.in/esigntest/Esign/esignrequest.aspx?id="+encrypted)
    this.rece="https://apswc.ap.gov.in/esigntest/Esign/esignrequest.aspx?id="+encrypted;
    this.WHPUSHModal.show();
 
  }
  CloseEditModal() {
    this.GenerateForm.reset();
    this.GetWHReceipts();
    this.editModal.hide();
  }

  // AddInsurance(){
  //   this.i.push(this.formBuilder.group({
  //     InsCompany: [null, Validators.required],
  //         PolicyName: ['', Validators.required],
  //         PolicyNo: ['', Validators.required],
  //         InsAmt: ['', Validators.required],
  //         FromDate: ['', Validators.required],
  //         ToDate: ['', Validators.required],
  //   }));
  // }

  // RemoveInsurance(index){
  //   this.i.removeAt(index);
  // }
  

  GetWHReceipts() {
    this.isSubmit = true;
    // stop here if form is invalid
    //var data ="";
   
    let methodname: string = "";
    if (this.pagetag=="Warehouse Receipt")
    {
      methodname = "GetGeneratedWHReceipts"; 
     
    }
    else
    {
      if (this.reciptForm.invalid) {
        return false;
      }
      var k=this.rec.cmdity.value.split(':')[1];
      methodname = "GetPendingWHReceipts";
    }
  
    var data= { "INPUT_01": (this.logusertype == "WAREHOUSE" ? this.workLocationCode :this.logUsercode),"INPUT_02":this.logusertype, "INPUT_03":this.rec.Farmer.value,"INPUT_04":k,"INPUT_05": this.datef.format(this.rec.RecDt.value),"INPUT_06":this.rec.Variety.value,"INPUT_07":this.rec.grade.value,"INPUT_08":this.rec.CropYear.value  };

    this.showloader = true;
    this.receipts = [];
     
   
    this.service.postData(data, methodname).subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
       
        if (this.pagetag=="Warehouse Receipt")
        {
          this.receiptsw = data.Details;
          this.gridApiw.setRowData(this.receiptsw);
        }
        else{
          this.receipts = data.Details;
          this.gridApi.setRowData(this.receipts);
        }
      }
     
    },
      error => console.log(error));
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.receipts);
    //this.gridApi.sizeColumnsToFit();
    //this.LoadEmployeeList()
  }

  BindDataw(params) {
    this.gridApiw = params.api;
    this.gridColumnApiw = params.columnApi;
    params.api.setRowData(this.receiptsw);
    //this.gridApi.sizeColumnsToFit();
    //this.LoadEmployeeList()
  }
  receptno:any;
  receiptsw:any[];
  SaveReceiptDetails() {
    this.receptno="";
    this.isGenerate = true;
    // stop here if form is invalid
    if (this.GenerateForm.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.gen.REGISTRATION_ID.value;
    req.INPUT_03 = this.gen.BOOKING_ID.value;
    req.INPUT_04 = this.gen.COMMODITY_CODE.value;

    req.INPUT_05 = this.gen.GoodsCondition.value;
    req.INPUT_06 = this.gen.PrivateMarks.value;
    req.INPUT_07 = this.gen.PolicyName.value;
    req.INPUT_08 = this.gen.InsCompany.value;
    req.INPUT_09 = this.gen.PolicyAmount.value;
    req.INPUT_10 = this.gen.MarketRate.value;
    req.INPUT_11 = this.gen.Valuation.value;
    req.INPUT_12 = this.gen.Remarks.value;

    req.INPUT_13 = this.gen.NO_OF_BAGS.value;
    req.INPUT_14 = this.gen.WEIGHT.value;

    req.INPUT_15 = this.gen.GunnyBagsCondition.value;
    req.INPUT_16 = this.gen.ValidUpto.value;

    
    req.INPUT_17 = this.gen.STACK_IN_DATE.value;
    req.INPUT_18 = this.gen.stacK_IN_COUNT.value;
    req.INPUT_19 = this.tokeN_IDlist;
 

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';
    this.service.postData(req, "SaveReceiptDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.receptno=data.Details[0].receipT_NUMBER;
        this.GetWHReceipts();
        this.editModal.hide();
        this.DownloadDepAPPPdf(data.Details[0].receipT_NUMBER);

        this.reloadCurrentRoute();
       //this.Generatepdf();

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  LoanDetails(row) {
    const data = row.data;
    this.LoanForm.reset();
    this.LoanForm.patchValue({ RECEIPT_ID: data.receipT_NUMBER });
    this.loanModal.show();
  }

  RepaymentDetails(row) {
    const data = row.data;
    this.RepaymentForm.reset();
    this.RepaymentForm.patchValue({ RECEIPT_ID: data.receipT_NUMBER, LoanAmount: data.loaN_AMOUNT });
    this.rePaymentModal.show();
  }

  SaveLoanDetails() {
    this.isLoanSubmit = true;
    // stop here if form is invalid
    if (this.LoanForm.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.loan.RECEIPT_ID.value;
    req.INPUT_02 = this.datef.format(this.loan.LoanDate.value);
    req.INPUT_03 = this.loan.LoanAmount.value;
    req.INPUT_04 = this.loan.LoanInterest.value;
    req.INPUT_05 = this.loan.BankName.value;

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';
    this.service.postData(req, "UpdateLoanDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.GetWHReceipts();
        this.loanModal.hide();
        Swal.fire('success', "Loan Information Saved Successfully !!!", 'success');
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  SaveRepaymentDetails() {
    this.isrePaySubmit = true;
    // stop here if form is invalid
    if (this.RepaymentForm.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.repay.RECEIPT_ID.value;
    req.INPUT_02 = this.datef.format(this.repay.RepaymentDate.value);
    req.INPUT_03 = this.repay.RepayRemarks.value;

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';
    this.service.postData(req, "UpdateLoanRepaymentDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.GetWHReceipts();
        this.rePaymentModal.hide();
        Swal.fire('success', "Loan Re-payment Information Saved Successfully !!!", 'success');
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  LoadInsurances() {
    const req = new InputRequest();  
      this.service.postData(req, "GetInsuranceList").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.insurances = data.Details;
      }
    },
      error => console.log(error));
  }

  fillPDFData(data) {
    this.preceiptno = data.receipT_NUMBER;
    this.myAngularxQrCode = this.EncrDecr.set(this.preceiptno);
    this.pwarehousename = data.namE_LOCATION_WARESHOUSE;
    this.pdepname = data.depositeR_ADDRESS;
    this.pcommodity = data.commodity;
    this.pbags = data.bags;
    this.ppackagetype = data.packagE_TYPE;
    this.pweight = data.weight;
    this.pgrade = "";
    this.pwlicence = data.wB_LICENCE;
    this.pwlicenceno = "";
    this.pvalidupto = data.wH_VALIDTY_DATE;
    this.pgcondition = data.conditioN_OF_GOODS;
    this.PPmarks = data.privatE_MARKS_DEPOSITER;
    this.Psrate = data.rate;
    this.pinstype = data.insurancE_TYPE;
    this.pinsname = data.insurancE_COMPANY_NAME;
    this.pamount = data.insurancE_AMOUNT;
    this.pinsfromdate = data.froM_DATE;
    this.pinstodate = data.enD_DATE;
    this.pmarkvalue = data.markeT_RATE_PER_TON;
    this.pvaluation = data.markeT_RATE_AMOUNT;
    this.presdate = data.receipT_GENERATION_DATE;

    this.receiptModal.show();
  }

  public openPDF(): void {


    //window.scrollTo(0, 0);
    // var data = document.getElementById('htmlData');
    // html2canvas(data, {
    //   scale: 3, scrollY: 0
    // }).then(canvas => {
    //   // Few necessary setting options  
    //   var imgWidth = 210;
    //   var pageHeight = 295;
    //   var imgHeight = canvas.height * imgWidth / canvas.width;
    //   var heightLeft = imgHeight;

    //   const contentDataURL = canvas.toDataURL('image/jpeg')
    //   // let pdf = new jsPDF('p', 'mm', 'a4'); // A4 size page of PDF  
    //   let pdf = new jsPDF('p', 'mm', 'a4');
    //   var position = 0;
    //   pdf.addImage(contentDataURL, 'jpeg', 0, position, imgWidth, imgHeight)
    //   heightLeft -= pageHeight;

    //   while (heightLeft >= 0) {
    //     position = heightLeft - imgHeight;
    //     pdf.addPage();
    //     pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight);
    //     heightLeft -= pageHeight;
    //   }
    //   pdf.save('warehouse-receipt.pdf'); // Generated PDF 
    // });
  }

  viewReceipt() {
    this.receiptModal.show();
  }
  consent()
  {

    if (!this.te.con.value) {
      Swal.fire('warning', "Please Accept consent", 'warning');
      return false;
    }
    else
    {
      
       window.open(this.rece)
    }
  }
  CloseWHPUSHModal()
  {
    this.WHPUSHModal.hide();
  }

  closeReceipt() {
    this.receiptModal.hide();
  }

  farmerlist:any[];
  LoadFarmers(val) {
    this.farmerlist=[];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 =  this.workLocationCode;
    req.INPUT_03 = "WHR";
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.farmerlist = data.Details;
      }

    },
      error => console.log(error));


  }

  cmdtylist:any[];

  LoadCommodites(val) {

    this.rec.cmdity.setValue(null);  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 =   this.workLocationCode;
    req.INPUT_03 = this.rec.Farmer.value;
    req.INPUT_04="WHR";
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.cmdtylist = data.Details;

      }

    },
      error => console.log(error));


  }

  
  makeCellClicked(event) {
 
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
       
      }
      else
      {
        this.pagetagd=false;
        
      }
      this.getSelectedRows();
   
    }
  }
  getSelectedRows(): void {
    debugger;
    this.multiple = false; this.uniqueClist = []; this.uniqueRlist = []; this.totalbags = []; this.total = "";

    const selectedNodes = this.agGrid.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);

 //alert(selectedNodes.length);
     

    
    this.registratioN_IDlist = selectedData.map(node => `${node.registratioN_ID}`).join(',');
    this.tokeN_IDlist = selectedData.map(node => `${node.tokeN_ID}`).join(',');
    this.bookinG_IDlist = selectedData.map(node => `${node.bookinG_ID}`).join(',');
    this.WEIGHTlist = selectedData.map(node => Number(`${node.weight}`).toFixed(3)).join(',');
    this.stacK_IN_DATElist = selectedData.map(node => `${node.stacK_IN_DATE}`).join(',');
    this.stacK_IN_COUNTlist = selectedData.map(node => `${node.stacK_IN_COUNT}`).join(',');
    this.nO_OF_BAGSlist = selectedData.map(node => `${node.bags}`).join(',');
    // this.markeT_RATE_PER_TONlist = selectedData.map(node => `${node.markeT_RATE_PER_TON}`).join(',');
    // this.markeT_RATE_AMOUNTlist = selectedData.map(node => `${node.markeT_RATE_AMOUNT}`).join(',');    
    this.commoditY_IDList = selectedData.map(node => `${node.commoditY_ID}`).join(','); 

    this.total = this.nO_OF_BAGSlist.split(',').reduce((acc, cur) => acc + Number(cur), 0); 
    let uniqueC = this.commoditY_IDList.split(',').filter((item, i, ar) => ar.indexOf(item) === i);
    let uniqueR = this.registratioN_IDlist.split(',').filter((item, i, ar) => ar.indexOf(item) === i);
    this.uniqueClist = uniqueC;
    this.uniqueRlist = uniqueR; 
    this.gen.REGISTRATION_ID.setValue(this.registratioN_IDlist);
    this.gen.BOOKING_ID.setValue( this.bookinG_IDlist);
    this.gen.COMMODITY_CODE.setValue(this.commoditY_IDList);
    this.gen.NO_OF_BAGS.setValue(this.nO_OF_BAGSlist);
    this.gen.WEIGHT.setValue(this.WEIGHTlist); 
    this.gen.STACK_IN_DATE.setValue(this.stacK_IN_DATElist);
    this.gen.stacK_IN_COUNT.setValue(this.stacK_IN_COUNTlist);
    // this.gen.MarketRate.setValue(this.markeT_RATE_PER_TONlist);
    // this.gen.Valuation.setValue(this.markeT_RATE_AMOUNTlist);
    if(this.gen.REGISTRATION_ID.value)
    {
      this.pagetagd=true;
    }
    else{
      this.pagetagd=false;
    }

    //this.pagetagd=true;

  }

  makeCellClickedrn(event) {
    this.receptno= event.node.data.receipT_NUMBER;
    this.Generatepdf();
  }


  GenerateReceipt()
  {

    //this.GenerateForm.reset();

    this.InsuranceCompanyDetails();
    this.editModal.show();
  }

  

  registratioN_IDlist: any; tokeN_IDlist: any; bookinG_IDlist: any
  WEIGHTlist: any; stacK_IN_DATElist: any; stacK_IN_COUNTlist: any; nO_OF_BAGSlist: any; markeT_RATE_PER_TONlist: any;commoditY_IDList:any;markeT_RATE_AMOUNTlist:any;
  multiple: boolean = false; uniqueClist: any[]; uniqueRlist: any[]; totalbags: any[]; total: any;
  
 
  onSelectionChanged(event) {
    var rowCount = event.api.getSelectedNodes().length;
    //window.alert('selection changed, ' + rowCount + ' rows selected');
  }

cropyear:any[];
GetCropYearListChange() {


  this.showloader = true;
  const req = new InputRequest();  
  req.DIRECTION_ID = "34";
  req.TYPEID = "DEPT_CROP_YEAR";
  req.INPUT_01 = this.workLocationCode;
  req.INPUT_02 = this.rec.Farmer.value;
  req.INPUT_03= this.rec.cmdity.value.split(':')[0];
  req.INPUT_04= this.rec.cmdity.value.split(':')[1];
  req.INPUT_05= this.rec.Variety.value;
  req.INPUT_06= this.rec.grade.value;
  this.service.postData(req, "DepartmentReports").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.cropyear = data.Details;

      this.showloader = false;

    }
    else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
    }


  },
    error => console.log(error));

} 



Commodities:any[];CommoditiesName:any[];VarietyList:any[];Gradelist:any[];
LoadCom(val)
{
 
  const req = new InputRequest();
  req.TYPEID="COMMODITY_STACK_GET";
  req.DIRECTION_ID="13";
  
    req.INPUT_01=   this.workLocationCode;
    if(val=="V"){
      this.VarietyList=[];
      this.rec.Variety.setValue(null);
      this.rec.grade.setValue(null);
      this.rec.CropYear.setValue(null);
    req.INPUT_02=this.rec.cmdity.value.split(':')[1];
    }
    else if(val == "G"){
      this.Gradelist=[];
      this.rec.grade.setValue(null);
      this.rec.CropYear.setValue(null);
      req.INPUT_02=this.rec.cmdity.value.split(':')[1];
    req.INPUT_03=this.rec.Variety.value
    }
    else
    {
      this.Commodities=[];
      this.rec.CropYear.setValue(null);
      this.rec.Variety.setValue(null);
      this.rec.cmdity.setValue(null);
      this.rec.grade.setValue(null);
    }
    
 
    this.showloader = true; 
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "DepartmentReports").subscribe(data => {
    this.showloader = false;
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
   
    
      
      if(val=="V"){
        this.VarietyList = data.Details;
        }
        else if(val == "G"){

          this.Gradelist = data.Details;
        }
        else 
        {
          this.Commodities = data.Details;
        }
      // this.imagespath = this.Commodities.filter((m) => m.id != ind.simages);
      // .filter((value, index, categoryArray) => categoryArray.indexOf(value) === index);
   //this.CommoditiesName= this.Commodities.map(item => item.commoditY_NAME).filter((value, index, self) => self.indexOf(value) === index);
     

  

    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');

  },
    error => console.log(error));
}
pagetagw:boolean=false;
pagetagd:boolean=false;
WarehouseReceipt()
{
this.pagetag="Warehouse Receipt";
this.pagetagw=true;
this.pagetagd=false;
this.GetWHReceipts();

}
WarehouseAppDepReceipt()
{
  this.pagetag="Application For Deposit Of Goods"
  this.pagetagw=false;
this.pagetagd=false;
this.GetWHReceipts();

}

DownloadDepAPPPdf(val)
  {
    if(!val)
    {
      Swal.fire('warning', "Receipt Number Missing", 'warning'); return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID="34";
    req.TYPEID="WH_DEPOSITOR_APP";
     req.INPUT_01 = val; 
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Depositor Application"+".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);

        //console.log(data.Details);Base64pdf
        //this.fillPDFData(data.Details[0])
      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));
      

  }

  
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  } 

  tag:boolean=true;
InsuranceCompanyDetails() {


  this.showloader = true;
  const req = new InputRequest();  
  req.DIRECTION_ID = "6";
  req.TYPEID = "INSURANCE_GET";
  req.INPUT_02 = "WH_TYPE_INSURANCE_GET";
  req.INPUT_01 = sessionStorage.getItem("logWTypeCode");
 
  this.service.postData(req, "DepartmentReports").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
       

      this.gen.InsCompany.setValue(data.Details[0].insurancE_ID);
      this.gen.PolicyName.setValue(data.Details[0].insurancE_DESCRIPTION);
      this.showloader = false;

    }
    else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
    }


  },
    error => console.log(error));

} 

//date start
minDate: string;
getCurrentDate(): Date {
    return new Date();
}
//date end


}
