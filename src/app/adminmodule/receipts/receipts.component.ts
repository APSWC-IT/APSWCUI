import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';

@Component({
  selector: 'app-receipts',
  templateUrl: './receipts.component.html',
  styleUrls: ['./receipts.component.css']
})
export class RECEIPTSComponent implements OnInit {


  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");

  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails: any[];
  showloader: boolean = true;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Date', width: 150, field: 'wH_DATE' },
    { headerName: 'Rt No', width: 200, field: 'wH_RT_NO' },
    { headerName: 'Particulars', width: 300, field: 'wH_PARTICULARS' },
    { headerName: 'L.F', width: 150, field: 'wH_LF' },
    { headerName: 'Cash Account(Rs)', width: 200, field: 'casH_ACCOUNT' },
    { headerName: 'Warehouse Charges and Other Receipt(Rs)', width: 300, field: 'wH_CHARGES' },
    { headerName: 'Total(Rs)', width: 200, field: 'wH_TOTAL' },
    { headerName: 'Date', width: 150, field: 'rE_date' },
    { headerName: 'Vr No', width: 200, field: 'rE_VR_NO' },
    { headerName: 'Particulars', width: 300, field: 'rE_PARTICULARS' },
    { headerName: 'L.F', width: 150, field: 'rE_LF' },
    { headerName: 'Cash Account(Rs)', width: 200, field: 'rE_CASH_ACCOUNT' },
    { headerName: 'Remittances to Head Offices(Rs)', width: 300, field: 'remittances' },
    { headerName: 'Total(Rs)', width: 200, field: 'rE_TOTAL' },

  ];



  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,

    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,


  ) {


    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
    this.icons = {
      filter: ' '
    }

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
  }

  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({
      RType: [null],

      FromDate: [],
      ToDate: []

    });

    this.LoadReceiptypes();

  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);

  }

  LoadReceiptypes() {

    this.showloader = true;
    const req = new InputRequest();  
    
    req.TYPEID = "RECEIPTS";
    this.service.postData(req, "GetReceipts").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        
        this.WHTypelist = data.Details;
      
      }

    },
      error => console.log(error));
      this.showloader = false;

  }


  LoadDetails() {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9') ? this.qualty.Whname.value : this.workLocationCode;
    
    req.INPUT_08 = this.qualty.RType.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "GetReceipts").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.StockDetails = data.Details;
        this.pdfbtn = true;
        this.gridApi.setRowData(this.StockDetails);

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(data.Details);

      }
    },
      error => console.log(error));


  }


  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];

    if (!this.qualty.RType.value) {
      Swal.fire("warning", "Select Receipt Type", "warning");
      return false;
    }
    if (this.qualty.FromDate.value) {
      if (!this.qualty.ToDate.value) {
        Swal.fire("warning", "Please Select To Date", "warning");
        return false;
      }
      if (this.datef.GreaterDate(this.qualty.FromDate.value, this.qualty.ToDate.value)) {
        Swal.fire('warning', "To Date Shoud be greater than From Date", 'warning');
        return false;
      }
    }


    if (this.DepositorForm.invalid) {
      return false;
    }

    this.LoadDetails();

  }

}
