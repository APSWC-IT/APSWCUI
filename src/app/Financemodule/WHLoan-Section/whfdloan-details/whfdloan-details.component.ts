import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { AgGridAngular } from 'ag-grid-angular';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { WHLoanBtnCRendererComponent } from 'src/app/custome-directives/Loanbtn-render.component';

@Component({
  selector: 'app-whfdloan-details',
  templateUrl: './whfdloan-details.component.html',
  styleUrls: ['./whfdloan-details.component.css']
})
export class WhfdloanDetailsComponent implements OnInit {


  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  loguserid: string = sessionStorage.getItem("logUserworkLocationCode");
  WHRID: string = sessionStorage.getItem("WHID");
  WHRLOCID: string = sessionStorage.getItem("WHLOCID");


  columnDefs = [
    { headerName: 'S.No', width: 90, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
    { headerName: 'Reference Id', width: 200, field: 'fD_REFERENCE_ID', cellRenderer: 'actionrender' },
    { headerName: 'FDR Number', width: 200, field: 'fdR_NUMBER' },
    { headerName: 'From Account', width: 250, field: 'froM_ACCOUNT' },
    { headerName: 'To Account', width: 250, field: 'tO_ACCCOUNT' },
    { headerName: 'Amount (Fixed Deposit)', width: 250, field: 'amount' },
    { headerName: 'Maturity Period', width: 200, field: 'maturitY_PERIOD' }

    // {
    //   headerName: 'Action',unSortIcon: false, cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     historyClick: this.EMIStatus.bind(this),
    //     RepayClick: this.REPAYSTATUS.bind(this)
    //   }, minWidth: 150,
    // }
  ];

  submitted: boolean = false; usubmitted: boolean = false;
  showloader: boolean = false; MAMTSH: boolean = false; Addshow: boolean = true;
  currentyear: number;
  frombankli: any = [];
  tobankli: any = [];
  FDLoanli: any = [];
  NgbDateStruct: any;
  gridApi: any;
  gridColumnApi: any;
  defaultColDef: any = [];
  frameworkComponents: any;
  public components;
  Debit_Date: string;
  From_Account: string;
  TO_Account: string;
  FDAmount: string;
  M_Period: string;
  M_Amount: string;

  IFSCPattern = "^[A-Z]{4}[A-Z0-9]{7}$";
  ALphaPattern = "^[a-zA-Z_ ]*$";
  NumberPattern = "^[0-9]*$";
  DeimalPattern = "^\d+(\\.\d+)?$";
  AlphaNumPattern = "^[a-zA-Z0-9]*$";

  constructor(
    private fb: FormBuilder,
    private service: CommonServices,
    private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig,
    private router: Router
  ) {

    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      // wrapText: true,
      // autoHeight: true,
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
    this.frameworkComponents = {
      buttonRenderer: WHLoanBtnCRendererComponent,
    }
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        if (params.data.status == "0") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center editClick"><i class="fa fa-eye"></i>Add Maturity Amount</span>' +
            '</div>';
        }
        else if (params.data.status == "1") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center viewClick"><i class="fa fa-eye"></i>Preview</span>' +
            '</div>';
        }
        return eSpan3;
      }
    };

  }

  @ViewChild('addModal') public addModal: ModalDirective;
  @ViewChild('UPDModal') public UPDModal: ModalDirective;
  @ViewChild('PREModal') public PREModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;

  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }


    this.currentyear = now.getFullYear();
    this.LoadFDDetails();
  }
  BackWHLoan() {
    //this.router.navigate(['/WHConstructionRequest']);
    window.location.href = this.service.sidemenuurl + '/WHConstructionRequest';
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.FDLoanli);
  }

  get WHCF() {
    return this.WHFDAddForm.controls;
  }
  get UHCF() {
    return this.WHFDUPDForm.controls;
  }
  WHFDAddForm = this.fb.group({
    FrombkName: ['', Validators.required],
    WHDebitDate: ['', Validators.required],
    TobkName: ['', Validators.required],
    WHFDRNUM: ['', [Validators.required, Validators.pattern(this.AlphaNumPattern), Validators.maxLength(15)]],
    WHAmount: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(50)]],
    WHMPINM: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(3)]],
    // WHMPAMOUNT: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(50)]],
    FDWHRemarks: ['', Validators.required]
  });

  WHFDUPDForm = this.fb.group({
    FDDebitDate: ['', Validators.required],
    FDFBANK: ['', Validators.required],
    FDTOBANK: ['', Validators.required],
    FDFDRNUM: ['', Validators.required],
    FDAMOUNT: ['', Validators.required],
    FDMAPERIOD: ['', Validators.required],
    WHMPAMOUNT: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(50)]],
    FDRemarks: ['', Validators.required],
    WHLPRECLOSURE: [],
    FDREFNUM: []
  });

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-close") {
        this.MaturityAMTS(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center viewClick" || params.event.target.classList.value == "fa fa-close") {
        this.Previewdata(params);
      }
    }
  }

  Previewdata(row) {
    this.Debit_Date = row.data.fD_DEBIT_DATE;
    this.From_Account = row.data.froM_ACCOUNT;
    this.TO_Account = row.data.tO_ACCCOUNT;
    this.FDAmount = row.data.amount;
    this.M_Period = row.data.maturitY_PERIOD;
    this.M_Amount = row.data.maturitY_AMOUNT;
    this.PREModal.show();
  }
  PRClosemodal() {
    this.Debit_Date = "";
    this.From_Account = "";
    this.TO_Account = "";
    this.FDAmount = "";
    this.M_Period = "";
    this.M_Amount = "";
    this.PREModal.hide();
  }

  MaturityAMTS(row) {
    this.UHCF.FDDebitDate.setValue(row.data.fD_DEBIT_DATE);
    this.UHCF.FDFBANK.setValue(row.data.froM_ACCOUNT);
    this.UHCF.FDTOBANK.setValue(row.data.tO_ACCCOUNT);
    this.UHCF.FDFDRNUM.setValue(row.data.fdR_NUMBER);
    this.UHCF.FDAMOUNT.setValue(row.data.amount);
    this.UHCF.FDMAPERIOD.setValue(row.data.maturitY_PERIOD);
    this.UHCF.FDREFNUM.setValue(row.data.fD_REFERENCE_ID);
    this.UHCF.WHLPRECLOSURE.setValue("No");
    const req = new InputRequest();  
    req.INPUT_01 = row.data.fD_REFERENCE_ID;
    this.service.postData(req, "GETFWHLFDMonths").subscribe(d => {
      if (d.StatusCode === 100) {
        this.MAMTSH = true;
      }
      else {
        this.MAMTSH = false;
        Swal.fire("info", "Maturity Period not completed yet.", "info");
      }
    }, error => console.log(error));
    this.UPDModal.show();
  }

  Preclosechg() {
    if (this.UHCF.WHLPRECLOSURE.value == "Yes") {
      Swal.fire({
        title: 'Are you sure?Do you want to Pre Closure this FD Details.',
        showCancelButton: true,
        confirmButtonText: `Yes`,
      }).then((result) => {
        if (result.isConfirmed) {
          this.MAMTSH = true;
        } else {
          this.UHCF.WHLPRECLOSURE.setValue("No");
          this.MAMTSH = false;
        }
      })
    }
    else if (this.UHCF.WHLPRECLOSURE.value == "No") {
      this.MAMTSH = false;
    }
  }

  AddWHLoan() {
    this.LoadFromBankMasters();
    this.addModal.show();
  }

  Closemodal() {
    this.WHFDAddForm.reset();
    this.addModal.hide();
  }

  UClosemodal() {
    this.WHFDUPDForm.reset();
    this.UPDModal.hide();
  }

  UPDDetails() {
    this.usubmitted = true;
    if (this.WHFDUPDForm.invalid) {
      return false;
    }
    Swal.fire({
      title: 'Are you sure ? Do you want to add Maturity amount for this FD Details.',
      showCancelButton: true,
      confirmButtonText: `Add`,
    }).then((result) => {
      if (result.isConfirmed) {
        this.showloader = true;
        const req = new InputRequest();  
        req.INPUT_01 = this.UHCF.FDREFNUM.value;
        req.INPUT_02 = this.UHCF.WHMPAMOUNT.value;
        req.INPUT_03 = this.UHCF.FDRemarks.value;
        req.INPUT_04 = "1";
        req.INPUT_05=this.WHRID;
        req.USER_NAME=this.logUsercode;
        req.CALL_SOURCE="WEB";
        this.service.postData(req, "UPDFWHLFDDETAILS").subscribe(d => {
          if (d.StatusCode === 100) {
            this.showloader = false;
            this.WHFDUPDForm.reset();
            this.UPDModal.hide(); this.LoadFDDetails();
            Swal.fire("success", d.StatusMessage, "success");
          }
          else {
            this.showloader = false;
            Swal.fire("info", d.StatusMessage, "info");
          }
        }, error => console.log(error));
      } else {
        this.UPDModal.hide();
        this.LoadFDDetails();
      }
    })


  }

  SubmitAddDetails() {

    this.submitted = true;

    if (this.WHFDAddForm.invalid) {
      return false;
    }
    if (this.WHCF.FrombkName.value == this.WHCF.TobkName.value) {
      Swal.fire("info", "Frombank and Tobank matching please select different bank", "info"); return;
    }

    Swal.fire({
      title: 'Are you sure ? Do you want to Save this FD Details.',
      showCancelButton: true,
      confirmButtonText: `Save`,
    }).then((result) => {
      if (result.isConfirmed) {
        this.showloader = true;
        const req = new InputRequest();  
        req.INPUT_01 = this.WHCF.WHFDRNUM.value;
        req.INPUT_02 = this.WHCF.FrombkName.value;
        req.INPUT_03 = this.WHCF.TobkName.value;
        req.INPUT_04 = this.WHCF.WHAmount.value;
        // req.INPUT_05 = this.WHCF.WHMPAMOUNT.value;
        req.INPUT_06 = this.WHCF.WHMPINM.value;
        req.INPUT_07 = "1";
        req.INPUT_08 = this.WHCF.FDWHRemarks.value;
        req.INPUT_09 = this.datef.format(this.WHCF.WHDebitDate.value);
        req.INPUT_10 = this.WHRID;
        req.INPUT_11 = this.WHRLOCID;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        this.service.postData(req, "SaveFWHLFDDETAILS").subscribe(d => {
          if (d.StatusCode === 100) {
            this.showloader = false;
            this.WHFDAddForm.reset();
            this.addModal.hide(); this.LoadFDDetails();
            Swal.fire("success", d.StatusMessage, "success");
            this.LoadFDDetails();
          }
          else {
            this.showloader = false;
            Swal.fire("info", d.StatusMessage, "info");
          }
        }, error => console.log(error));
      } else {
        this.addModal.hide();
        this.LoadFDDetails();
      }
    })

  }

  Frombkch() {
    this.tobankli = null;
    this.WHCF.TobkName.setValue('');
    this.LoadToBankMasters();
  }
  LoadFDDetails() {
    this.showloader = true; this.Addshow = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.logUsercode;
    req.INPUT_02 = this.WHRID;
    this.service.postData(req, "GETFWHLFDDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.FDLoanli = d.Details;
        this.gridApi.setRowData(this.FDLoanli);
        this.Addshow = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
    }, error => console.log(error));
  }
  LoadFromBankMasters() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'LRB';
    this.service.postData(req, "GETFWHBANKList").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.frombankli = d.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage + " Please add Loan Received Bank Details in Warehouse Bank Masters", "info");

      }
    }, error => console.log(error));
  }
  LoadToBankMasters() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'FDB';
    this.service.postData(req, "GETFWHBANKList").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.tobankli = d.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage + " Please add FD Bank Details in Warehouse Bank Masters", "info");

      }
    }, error => console.log(error));
  }

}
