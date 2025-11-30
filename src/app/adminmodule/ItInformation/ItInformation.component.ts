import { Component, OnInit, ViewChild, EventEmitter, Output, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { HttpEventType } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
  selector: 'app-ItInformation',
  templateUrl: './ItInformation.component.html',
  styleUrls: ['./ItInformation.component.css']
})
export class ItInformationComponent implements OnInit {
  @ViewChild('ItInfoModal') public ItInfoModal: ModalDirective;

  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserSectionID: string = sessionStorage.getItem("logUserSectionID");

  ITForm: FormGroup;
  ITPartBForm: FormGroup;
  ITRevisedForm: FormGroup;
  showloader: boolean = false;



  public defaultColDef;
  public components;
  WarehousedateList1: any[];

  financialYears: string[];

  constructor(private service: CommonServices, private router: Router, private formBuilder: FormBuilder, private sanitizer: DomSanitizer, private EncrDecr: EncrDecrServiceService, private datef: CustomDateParserFormatter,) {

    this.financialYears = this.generateFinancialYears();

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

    };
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




  }
  ngOnInit(): void {
    debugger
    this.LoadItInfoList();
    this.LoadYears();
    this.ITForm = this.formBuilder.group({
      AssessmentYear: [null],
      DateOfFiled: [null],
      ItAckno: [null],
      Amount: [null],
      TaxPaid_Refund: [null],
      UploadFile: [null],
    });
    this.ITPartBForm = this.formBuilder.group({
      IntimationNotice: [null],
      AnyDeviation: [null],
      DetailsRelatedToDeviation: [null],
      TotalIncomeAsPerItrFiled: [null],
      TotalIncomeAsPer143: [null],
      TotalTaxAsPerItrFiled: [null],
      TotalTaxAsPer143: [null],
      TotalRefundInITR: [null],
      EligibleRefundAsPer143: [null],
      DateOfRefundAPSC: [null],
      RefundAmountAPSC: [null],
      RefundAdjustedToPrevYear: [null],
      AmountAdjustedByIT: [null],
      ActionFromAPSWC: [null],
      AnyFurtherAction: [null],
      UploadFile1: [null],
      DeviationIncome: new FormArray([
        this.formBuilder.group({
          Sno: [null, Validators.required],
          Item: [null, Validators.required],
          Amount: [null, Validators.required],
        })
      ]),
      DeviationExpinditure: new FormArray([
        this.formBuilder.group({
          Sno1: [null, Validators.required],
          Item1: [null, Validators.required],
          Amount1: [null, Validators.required],
        })
      ])
    });
    this.ITRevisedForm = this.formBuilder.group({
      AssessmentYear1: [null],
      DateOfFiled1: [null],
      ItAckno1: [null],
      Amount1: [null],
      TaxPaid_Refund1: [null],
      UploadFile2: [null],
    });
  }
  get ITPartB() { return this.ITPartBForm.controls; }
  get ITPartBDE() { return this.ITPartB.DeviationExpinditure as FormArray; }
  get ITPartBDI() { return this.ITPartB.DeviationIncome as FormArray; }
  get IT() { return this.ITForm.controls; }
  get ITR() { return this.ITRevisedForm.controls; }
  yearlist: any[];


  getCurrentDate(): string {
    const currentDate = new Date();
    return currentDate.toISOString().split('T')[0]; // Format to YYYY-MM-DD
  }

  AddITDI() {
    this.ITPartBDI.push(this.formBuilder.group({
      Item: [null, Validators.required],
      Amount: [null, Validators.required],
    }));


  }


  SubmitIT() {
    this.showloader = true;
    const req = new InputRequest();
    debugger
    req.DIRECTION_ID = "57";
    req.TYPEID = "101";
    if (this.IT.AssessmentYear.value == null || this.IT.AssessmentYear.value == '') {
      Swal.fire('Please select assessment year');
      return;
    }
    if (this.IT.DateOfFiled.value == null || this.IT.DateOfFiled.value == '') {
      Swal.fire('Please select filed date');
      return;
    }
    if (this.IT.ItAckno.value == null || this.IT.ItAckno.value == '') {
      Swal.fire('Please enter IT Ack No');
      return;
    }
    if (this.IT.Amount.value == null || this.IT.Amount.value == '') {
      Swal.fire('Please enter amount declared by apswc');
      return;
    }
    if (this.IT.TaxPaid_Refund.value == null || this.IT.TaxPaid_Refund.value == '') {
      Swal.fire('Please enter tax paid to IT Dept/Refund to APSWC');
      return;
    }
    req.INPUT_01 = this.IT.AssessmentYear.value;
    req.INPUT_02 = this.IT.DateOfFiled.value;
    req.INPUT_03 = this.IT.ItAckno.value;
    req.INPUT_04 = this.IT.Amount.value;
    req.INPUT_05 = this.IT.TaxPaid_Refund.value;
    req.INPUT_06 = this.IT.UploadFile.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        Swal.fire('success', 'Submitted Successfully', 'success');
        this.ItInfoModal.hide();
        this.LoadItInfoList();
      }
      else {
        Swal.fire('warning', data.statuS_TEXT, 'warning');
      }
    },
      error => console.log(error));
  }



  SubmitITRevised() {
    this.showloader = true;
    const req = new InputRequest();
    debugger
    req.DIRECTION_ID = "57";
    req.TYPEID = "103";
    if (this.ITR.AssessmentYear1.value == null || this.ITR.AssessmentYear1.value == '') {
      Swal.fire('Please select assessment year');
      return;
    }
    if (this.ITR.DateOfFiled1.value == null || this.ITR.DateOfFiled1.value == '') {
      Swal.fire('Please select filed date');
      return;
    }
    if (this.ITR.ItAckno1.value == null || this.ITR.ItAckno1.value == '') {
      Swal.fire('Please enter IT Ack No');
      return;
    }
    if (this.ITR.Amount1.value == null || this.ITR.Amount1.value == '') {
      Swal.fire('Please enter amount declared by apswc');
      return;
    }
    if (this.ITR.TaxPaid_Refund1.value == null || this.ITR.TaxPaid_Refund1.value == '') {
      Swal.fire('Please enter tax paid to IT Dept/Refund to APSWC');
      return;
    }
    req.INPUT_01 = this.ITR.AssessmentYear1.value;
    req.INPUT_02 = this.ITR.DateOfFiled1.value;
    req.INPUT_03 = this.ITR.ItAckno1.value;
    req.INPUT_04 = this.ITR.Amount1.value;
    req.INPUT_05 = this.ITR.TaxPaid_Refund1.value;
    req.INPUT_06 = this.SEQ_ID;
    req.INPUT_07 = this.ITR.UploadFile2.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        Swal.fire('success', 'Submitted Successfully', 'success');
        this.ItInfoModal.hide();
        
    this.LoadItInfoList();
      }
      else {
        Swal.fire('warning', data.statuS_TEXT, 'warning');
      }
    },
      error => console.log(error));
  }


  SEQ_ID:any;
  SubmitITPartB() {
    this.showloader = true;
    const req = new InputRequest();
    let sno1: string[] = [];
    let item1: string[] = [];
    let amount1: string[] = [];
    for (let i = 0; i < this.ITPartBDI.length; i++) {
      sno1.push(this.ITPartBDI.value[i].Sno);
      item1.push(this.ITPartBDI.value[i].Item);
      amount1.push(this.ITPartBDI.value[i].Amount);
    }
    let sno2: string[] = [];
    let itme2: string[] = [];
    let amount2: string[] = [];
    for (let i = 0; i < this.ITPartBDE.length; i++) {
      sno2.push(this.ITPartBDE.value[i].Sno1);
      itme2.push(this.ITPartBDE.value[i].Item1);
      amount2.push(this.ITPartBDE.value[i].Amount1);
    }    
    debugger
    
    if (this.ITPartB.IntimationNotice.value == null || this.ITPartB.IntimationNotice.value == '') {
      Swal.fire('Please ');
      return;
    }
    

    req.DIRECTION_ID = "57";
    req.TYPEID = "102";

    req.INPUT_01 = sno1.join(',');
    req.INPUT_02 = item1.join(',');
    req.INPUT_03 = amount1.join(',');
    req.INPUT_04 = sno2.join(',');
    req.INPUT_05 = itme2.join(',');
    req.INPUT_06 = amount2.join(',');
    req.INPUT_07 = this.ITPartB.IntimationNotice.value;
    req.INPUT_08 = this.ITPartB.AnyDeviation.value;
    req.INPUT_09 = this.ITPartB.DetailsRelatedToDeviation.value;
    req.INPUT_10 = this.ITPartB.TotalIncomeAsPerItrFiled.value;
    req.INPUT_11 = this.ITPartB.TotalIncomeAsPer143.value;
    req.INPUT_12 = this.ITPartB.TotalTaxAsPerItrFiled.value;
    req.INPUT_13 = this.ITPartB.TotalTaxAsPer143.value;

    req.INPUT_14 = this.ITPartB.TotalRefundInITR.value;
    req.INPUT_22 = this.ITPartB.EligibleRefundAsPer143.value;
    req.INPUT_15 = this.ITPartB.DateOfRefundAPSC.value;
    req.INPUT_16 = this.ITPartB.RefundAmountAPSC.value;
    req.INPUT_17 = this.ITPartB.RefundAdjustedToPrevYear.value;
    req.INPUT_18 = this.ITPartB.AmountAdjustedByIT.value;
    req.INPUT_19 = this.ITPartB.ActionFromAPSWC.value;
    req.INPUT_20 = this.ITPartB.AnyFurtherAction.value;

    req.INPUT_21 = this.ITPartB.UploadFile1.value;
    
    req.INPUT_23 = this.SEQ_ID;
       
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        this.editbool = false;
        this.edit2bool = false;
        this.edit3bool = false;
        this.ItInfoModal.hide();
        Swal.fire('success', 'Submitted Successfully', 'success');
        
    this.LoadItInfoList();
      }
      else {
        Swal.fire('warning', data.statuS_TEXT, 'warning');
      }
    },
      error => console.log(error));
  }










  RemoveITDI(index) {
    this.ITPartBDI.removeAt(index);
  }
  AddITDE() {
    this.ITPartBDE.push(this.formBuilder.group({
      Item1: [null, Validators.required],
      Amount1: [null, Validators.required],
    }));
  }
  RemoveITDE(index) {
    this.ITPartBDE.removeAt(index);
  }
  LoadYears() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Years';


    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }
    },
      error => console.log(error));
  }
  columnDefs = [
    { headerName: 'S No', unSortIcon: false, width: 70, cellRenderer: 'rowIdRenderer', floatingFilter: true },


    {
      headerName: 'Case Id', width: 200, field: 'seQ_ID', onCellClicked: this.CaseClick.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      }
    },

    //{ cellStyle: { textAlign: 'left' }, headerName: 'Case Id', width: 150, field: 'seQ_ID' },
    { cellStyle: { textAlign: 'left' }, headerName: 'Assessment Year', width: 150, field: 'asS_YEAR' },
    { cellStyle: { textAlign: 'left' }, headerName: 'Date of Filed', width: 150, field: 'datE_OF_FILED' },
    { cellStyle: { textAlign: 'left' }, headerName: 'IT ACK No', width: 150, field: 'iT_ACK' },
    { cellStyle: { textAlign: 'left' }, headerName: 'Amount Daclared by the APSWC', width: 250, field: 'amount' },
    { cellStyle: { textAlign: 'left' }, headerName: 'Tax Paid to IT Dept/Refund to APSWC', width: 250, field: 'taX_PAID' },

    {
      headerName: 'Document', width: 200, field: 'filE_UPLOAD', onCellClicked: this.DocClick.bind(this),
      cellRenderer: function (params) {
        //return '<u style="color:blue">' + params.value + '</u>';
        return '<u style="color:blue">view</u>';
      }
    },


    // { cellStyle: { textAlign: 'left' }, headerName: 'Emp Code', width: 150, field: 'emP_CODE' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Issue held at', width: 150, field: 'issuE_HELD_AT' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Month and Year  of Loss', width: 150, field: 'month' },
    // // { headerName: 'year of Loss', width: 150, field: 'year' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Depositor Type', width: 150, field: 'depositoR_TYPE' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Commodity Name', width: 150, field: 'commodity' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Variety Name', width: 150, field: 'variety' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Qty of Storage Loss (MTs)', width: 150, field: 'qtY_STORAGE_LOSS_MTS' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Percentage of Loss %', width: 150, field: 'peR_LOSS' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Period of Storage (in Days)', width: 150, field: 'perioD_OF_STORAGE' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Present Place of Working', width: 150, field: 'presenT_PLACE' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Brief Note on Case Details', width: 150, field: 'brieF_NOTE' },
    // { cellStyle: { textAlign: 'left' }, headerName: 'Loss of Amount', width: 150, field: 'losS_AMOUNT' },

  ];

  AddItInfo() {
    this.ItInfoModal.show();
    this.ITForm.reset();
  }

  DocClick(event)
  {
    
  }
  editbool:boolean = false;
  edit2bool:boolean = false;
  edit3bool:boolean = false;
  file1:any;
  file2:any;
  file3:any;
  CaseClick(event)
  {
    debugger
    this.editbool = false;
    this.edit2bool = false;
    this.edit3bool = false;

    this.editbool = true;
    this.IT.AssessmentYear.patchValue(event.node.data.asS_YEAR);
    this.IT.DateOfFiled.patchValue(event.node.data.datE_OF_FILED);
    this.IT.ItAckno.patchValue(event.node.data.iT_ACK);
    this.IT.Amount.patchValue(event.node.data.amount);
    this.IT.TaxPaid_Refund.patchValue(event.node.data.taX_PAID);
    //this.IT.UploadFile.patchValue(event.node.data.filE_UPLOAD1);
    this.file1 = event.node.data.filE_UPLOAD1;
    this.SEQ_ID = event.node.data.seQ_ID;



    if (event.node.data.iS_UPDATE_FLAG == 1) {
      this.edit2bool = true;



    let length = event.node.data.e_AMOUNT.split(',').length;
    let length1 = event.node.data.i_AMOUNT.split(',').length;
    if (length >= 1) {
      this.ITPartBDE.clear();
      for (let i = 0; i < length; i++) {
        this.ITPartBDE.push(this.formBuilder.group({
          Sno1: [null, Validators.required],
          Item1: [null, Validators.required],
          Amount1: [null, Validators.required],
        }));
        this.ITPartBDE.controls[i].patchValue({
          Sno1: event.node.data.e_SNO.split(',')[i],
          Item1: event.node.data.e_ITEM.split(',')[i],
          Amount1: event.node.data.e_AMOUNT.split(',')[i],
        });
      }
    }

    if (length1 >= 1) {
      this.ITPartBDI.clear();
      for (let i = 0; i < length1; i++) {
        this.ITPartBDI.push(this.formBuilder.group({
          Sno: [null, Validators.required],
          Item: [null, Validators.required],
          Amount: [null, Validators.required],
        }));
        this.ITPartBDI.controls[i].patchValue({
          Sno: event.node.data.i_SNO.split(',')[i],
          Item: event.node.data.i_ITEM.split(',')[i],
          Amount: event.node.data.i_AMOUNT.split(',')[i],
        });
      }
    }

      this.ITPartB.IntimationNotice.patchValue(event.node.data.noticE_DATE);
      this.ITPartB.AnyDeviation.patchValue(event.node.data.d_INCOME);
      this.ITPartB.DetailsRelatedToDeviation.patchValue(event.node.data.detailS_DEVIATION);
      this.ITPartB.TotalIncomeAsPerItrFiled.patchValue(event.node.data.itR_T_INCOME);
      this.ITPartB.TotalIncomeAsPer143.patchValue(event.node.data.totaL_INCOME);
      this.ITPartB.TotalTaxAsPerItrFiled.patchValue(event.node.data.itR_TOTAL_TAX);
      this.ITPartB.TotalTaxAsPer143.patchValue(event.node.data.totaL_TAX);
      this.ITPartB.TotalRefundInITR.patchValue(event.node.data.itR_TOTAL_REFUND);
      this.ITPartB.EligibleRefundAsPer143.patchValue(event.node.data.refund);
      this.ITPartB.DateOfRefundAPSC.patchValue(event.node.data.datE_REFUND);
      this.ITPartB.RefundAmountAPSC.patchValue(event.node.data.refunD_AMOUNT);
      this.ITPartB.RefundAdjustedToPrevYear.patchValue(event.node.data.previouS_DEMANDS);
      this.ITPartB.AmountAdjustedByIT.patchValue(event.node.data.iT_AMOUNT);
      this.ITPartB.ActionFromAPSWC.patchValue(event.node.data.deviatioN_ACTION);
      this.ITPartB.AnyFurtherAction.patchValue(event.node.data.actioN_REQUIRED);
      this.file2 = event.node.data.filE_UPLOAD;
      //this.ITPartB.UploadFile1.patchValue(event.node.data.filE_UPLOAD1);
    }
    
    if(event.node.data.iS_UPDATE_FLAG_02 == 1)
    {
      this.edit3bool = true;
      this.ITR.AssessmentYear1.patchValue(event.node.data.asS_YEAR_02);
      this.ITR.DateOfFiled1.patchValue(event.node.data.datE_OF_FILED_02);
      this.ITR.ItAckno1.patchValue(event.node.data.iT_ACKNO_02);
      this.ITR.Amount1.patchValue(event.node.data.amounT_02);
      this.ITR.TaxPaid_Refund1.patchValue(event.node.data.taX_PAID_02);
      this.file3 = event.node.data.filE_UPLOAD_02;
      //this.ITPartB.UploadFile2.patchValue(event.node.data.filE_UPLOAD_02);
    }

    
    this.ItInfoModal.show();
  }

  BindData(params) {
    debugger
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.ITList);
  }
  ITList: any[];
  LoadItInfoList() {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "57";
    req.TYPEID = "IT_GET_1";
    this.ITList = [];
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.ITList = data.Details;
        console.log(this.ITList, 'list')
        this.gridApi.setRowData(this.ITList);
      }
      else {
        this.gridApi.setRowData(this.ITList);
        Swal.fire('warning', data.StatusMessage, 'warning');
      }
    },
      error => console.log(error));
  }



  gridApi: any;
  gridColumnApi: any;
  closeItInfo() {
    this.ItInfoModal.hide();
    this.editbool = false;
    this.edit2bool = false;
    this.edit3bool = false;
  }


  @ViewChild('table1') table1: ElementRef;
  generateHTMLTableWithHighlight1(): string {
    const table = this.table1.nativeElement;
    const rows = table.getElementsByTagName('tr');

    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].getElementsByTagName('td');
      const cellsh = rows[i].getElementsByTagName('th');
      for (let j = 0; j < cells.length; j++) {
        //cells[j].style.backgroundColor = 'grey';
        cells[j].style.border = '1px solid black';// Change color as per preference
        if (j != 0) {
          cells[j].style.textAlign = 'center';
        }
      }
      for (let j = 0; j < cellsh.length; j++) {
        cellsh[j].style.backgroundColor = '#808080';
        cellsh[j].style.color = 'white';
        cellsh[j].style.border = '1px solid black';// Change color as per preference
      }
    }

    return table.outerHTML;
  }
  ExportDataAsExcel1(): void {
    const htmlTable = this.generateHTMLTableWithHighlight1();
    const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'SLIMS.xls';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.reloadCurrentRoute();
  }
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  generateFinancialYears(): string[] {
    const years = [];
    const currentYear = new Date().getFullYear();
    // Assuming financial year starts from April
    const startYear = new Date().getMonth() >= 3 ? currentYear : currentYear - 1;
    //for (let i = startYear-50; i < currentYear; i++) {
    for (let i = 2000; i < currentYear; i++) {
      years.push(`${i}-${i + 1}`);
    }
    return years;
  }
  preview: string = "";
  seldocpath2: any;
  seldoctype2: any;
  hrefdata: any;

  progressbar: boolean = false;
  public progress: number;
  doc_change: boolean = false;
  public message: string;
  seldoccat2: string = "";

  uploadFile(event, i) {
    // this.Authstatus = "";
    //this.showloader = true;
    debugger
    this.seldocpath2 = "";
    this.seldoctype2 = "";
    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;

      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF') {
        Swal.fire('info', 'Please upload pdf files only', 'info');
        
        if(i == 'PartA')
          {
            this.IT.UploadFile.setValue('');
          }
          else if(i == 'PartB')
          {
            this.ITR.UploadFile2.setValue('');
          }
          else if(i == 'Level1'){
            this.ITPartB.UploadFile1.setValue('');
          }

        return false;
      }
      if (filesize > 10615705) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        if(i == 'PartA')
        {
          this.IT.UploadFile.setValue('');
        }
        else if(i == 'PartB')
        {
          this.ITR.UploadFile2.setValue('');
        }
        else if(i == 'Level1'){
          this.ITPartB.UploadFile1.setValue('');
        }
        
        return false;
      }
    const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype2 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat2);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath2 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath2 = reader.result as string;
          this.preview = this.seldocpath2;
        }
      }
      reader.readAsDataURL(<File>event.target.files[0])
      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();
      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', i);
      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath2 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.doc_change = true;
              this.message = 'Upload success.';
              this.uploadFinished(event.body, "IT_DOC", i);
            }
          }
        });
    };
  }
  public uploadFinished = (event, doctype, i) => {
    debugger
    if (doctype == 'IT_DOC') {
      if (i == 'PartA') {
        this.IT.UploadFile.setValue(event.fullPath);
      }
      else if (i == 'PartB') {
        this.ITPartB.UploadFile1.setValue(event.fullPath);
      }
      else if (i == 'Level1') {
        this.ITR.UploadFile2.setValue(event.fullPath);
      }
    }
    this.showloader = false;
  }





  showDocpath: any;
  filepath:any;
  decryptFile(i) {
    debugger
    if(i == 'PartA')
    {
      this.filepath = this.file1;
    }
    else if(i == 'PartB')
    {
      this.filepath = this.file2;
    }
    else if(i == 'Level1')
    {
      this.filepath = this.file3;
    }  
    if (this.filepath) {
      this.service.decryptFile(this.filepath, "DecryptFile")
        .subscribe(data => {
          let blob: any;
          console.log(data.docBase64);

          if (data.docBase64.includes('application/pdf')) {
            blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");

          }

          const blobUrl = URL.createObjectURL(blob);
          this.hrefdata = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          window.open(blobUrl, '_blank');
          //this.router.navigate([]).then(result => {  window.open(this.hrefdata, '_blank'); });

        },
          error => {
            console.log(error);
            this.showDocpath = "";
          });
    }
    else
      this.showDocpath = "";
  }
}