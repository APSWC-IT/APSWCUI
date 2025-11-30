import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-air-charging-register',
  templateUrl: './air-charging-register.component.html',
  styleUrls: ['./air-charging-register.component.css']
})
export class AirChargingRegisterComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  MonthlyDetails: any[];
  showloader: boolean = false;
  farmerlist: any[];
  MonthlyConditionForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn: boolean = true;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: "Warehouse Name", width: 150, field: 'warehousE_NAME' },

    { headerName: 'Godown No', width: 100, field: 'godowN_NAME' },
    { headerName: 'Name of the Compartment', width: 100, field: 'compartmenT_NAME' },
    { headerName: 'Date of Air charging', width: 150, field: 'datE_OF_AIRCHARGING' },
    { headerName: 'Total no.of stacks', width: 150, field: 'nO_OF_STACKS' },
    { headerName: 'Classifiction', width: 200, field: 'classification' },
    { headerName: 'Name of the Chemical', width: 200, field: 'namE_OF_THE_CHEMICAL' },
    { headerName: "Qty.of chemical consumed", width: 200, field: 'chemicaL_QUANTITY' },
   
  ];
  mothlist: any[];
  yearlist: any[];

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
      wrapText: true,
      autoHeight: true,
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

    this.MonthlyConditionForm = this.formBuilder.group({
      month: [null],
      year1:  [null],
      Whname:[null], 
      WHtype:[null],
      FromDate:[null, Validators.required],
      ToDate:[null, Validators.required],
    });
   
    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');
    }
    else {
      this.isdiv = false;
      // this.GetDetails();       
    }
    // this.LoadMonths();
    // this.LoadYears();

  }

  get monthly() { return this.MonthlyConditionForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyDetails);

  }

  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.monthly.WHtype.value;
    
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "WHTYPE")
          this.WHTypelist = data.Details;
        else
          this.whlist = data.Details;
      }

    },
      error => console.log(error));


  }

  LoadWarehouses(val) {
    this.monthly.Whname.setValue(null);
    // this.monthly.WHtype.setValue(null);
    this.monthly.month.setValue(null);
    this.monthly.year1.setValue(null);
    this.monthly.FromDate.setValue(null);
    this.monthly.ToDate.setValue(null);
    this.istable = false;


    this.LoadWhDetails(val);
  }

  LoadMonths() {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;  
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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


  LoadDetails() {
    this.MonthlyDetails =[];
    this.showloader = true;
    const req = new InputRequest(); 
    req.DIRECTION_ID="40";
    req.TYPEID = "AIRCHARGING_GET";
    req.INPUT_01 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value : this.workLocationCode;
    //req.INPUT_01 = 'WAREHOUSE_CODE';
    req.INPUT_02 = this.datef.format(this.monthly.FromDate.value);
      req.INPUT_03 = this.datef.format(this.monthly.ToDate.value);


    //req.INPUT_02 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.monthly.Whname.value : this.workLocationCode);
    this.service.postData(req, "CashReceipt40").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.MonthlyDetails = data.Details;
        this.gridApi.setRowData(this.MonthlyDetails);
        

      }
      else {
        this.pdfbtn = false;
        this.gridApi.setRowData(this.MonthlyDetails);
       
      }

    },
      error => console.log(error));


  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }
  
  minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }

  GetDetails() {

    this.isSubmit = true;

    // if (this.MonthlyConditionForm.invalid) {
    //   return false;
    // }

    this.MonthlyDetails = [];

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      if (!this.monthly.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.monthly.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }

      if (!this.monthly.FromDate.value) {
        Swal.fire("warning", "Select the FromDate", "warning");
        return false;
      }
      if (!this.monthly.ToDate.value) {
        Swal.fire("warning", "Select the ToDate", "warning");
        return false;
      }
      const fromDate = this.datef.format(this.monthly.FromDate.value);
      const toDate = this.datef.format(this.monthly.ToDate.value);

      if (fromDate > toDate) {
        Swal.fire("Warning", "The From Date must be less than or equal to the To Date", "warning");

        this.monthly.FromDate.setValue(null);
        this.monthly.ToDate.setValue(null);
        return false;
      }
    }
     
    //   if (!this.monthly.month.value) {
    //     Swal.fire("warning", "Please Select To Month", "warning");
    //     return false;
              
    // }
    
    //   if (!this.monthly.year1.value) {
    //     Swal.fire("warning", "Please Select To year", "warning");
    //     return false;
              
    // }

    this.LoadDetails();

  }
  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "40";
    req.TYPEID = "AIRCHARGING_GET";

    req.INPUT_01 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value : this.workLocationCode;
    req.INPUT_02 = this.datef.format(this.monthly.FromDate.value);
    req.INPUT_03 = this.datef.format(this.monthly.ToDate.value);
    this.service.postData(req, "CashReceipt40").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "CashBook" + ".pdf";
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

  

}
