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
  selector: 'app-gate-register',
  templateUrl: './gate-register.component.html',
  styleUrls: ['./gate-register.component.css']
})
export class GateRegisterComponent implements OnInit {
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
  StockDetails: any[];
  showloader: boolean = true;
  farmerlist: any[];
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Date Of Transaction', width: 150, field: 'date' },
    { headerName: 'Way Bill No/Truck Chit No', width: 150, field: 'waY_BILL_NO' },
    
    { headerName: 'Vehicle No', width: 150, field: 'vehiclE_NUMBER' },
    { headerName: 'Nature Of Transaction', width: 150, field: 'vehiclE_TRUCK_TYPE' },
    { headerName: 'Depositor Name', width: 250, field: 'depositeR_NAME' },

    
    { headerName: 'Commodity/Variety Name', width: 250, field: 'commodity' },
    { headerName: 'No Of Bags', width: 150, field: 'nO_OF_BAGS' },
    { headerName: "In Time", width: 150, field: 'gatE_IN_TIME' },
    { headerName: "Out Time", width: 150, field: 'gatE_OUT_TIME' }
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

    this.DepositorForm = this.formBuilder.group({
      
      WHtype: [null],
      Whname: [null],
      FromDate: [],
      ToDate: []


    });

    if (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');
    }
    else {
      this.isdiv = false;
      this.GetDetails();       
    }

  }

  get qualty() { return this.DepositorForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.StockDetails);

  }

  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.qualty.WHtype.value;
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
    this.qualty.Whname.setValue(null);
    this.qualty.FromDate.setValue(this.datef.format(null));
    this.qualty.ToDate.setValue(this.datef.format(null));
    this.istable = false;
    this.LoadWhDetails(val);
  }

  LoadDetails() {
    this.StockDetails =[];
    this.showloader = true;
    const req = new InputRequest();  

    req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode);
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "GetGateRegister").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.StockDetails = data.Details;
        this.gridApi.setRowData(this.StockDetails);
        

      }
      else {
        this.pdfbtn = false;
        this.gridApi.setRowData(this.StockDetails);
       
      }

    },
      error => console.log(error));


  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  GetDetails() {

    this.isSubmit = true;

    if (this.DepositorForm.invalid) {
      return false;
    }

    this.StockDetails = [];

    if (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      if (!this.qualty.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.qualty.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }


      if (!this.qualty.FromDate.value) {
        Swal.fire("warning", "Select the FromDate", "warning");
        return false;
      }
      if (!this.qualty.ToDate.value) {
        Swal.fire("warning", "Select the ToDate", "warning");
        return false;
      }
      const fromDate = this.datef.format(this.qualty.FromDate.value);
      const toDate = this.datef.format(this.qualty.ToDate.value);

      if (fromDate > toDate) {
        Swal.fire("Warning", "The From Date must be less than or equal to the To Date", "warning");

        this.qualty.FromDate.setValue(null);
        this.qualty.ToDate.setValue(null);
        return false;
      }

    }

    this.LoadDetails();

  }

  minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }
  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "GATE_REGISTER";
    
  
    req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode);
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Gate_Register" + ".pdf";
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
