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
  selector: 'app-spraying-register',
  templateUrl: './spraying-register.component.html',
  styleUrls: ['./spraying-register.component.css']
})
export class SprayingRegisterComponent implements OnInit {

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
    { headerName: 'Date', width: 150, field: 'disinfectioN_DATE' },
    { headerName: 'Godown Number', width: 150, field: 'godowN_NAME' },
    { headerName: 'Comapartment Number', width: 150, field: 'compartmenT_NAME' },
    { headerName: 'Stack Number', width: 150, field: 'stacK_NAME' },
    { headerName: 'Commodity', width: 150, field: 'commoditY_NAME' },

    { headerName: 'No Of Bags', width: 150, field: 'nO_OF_BAGS' },
    { headerName: "Weight(MT's)", width: 150, field: 'bagS_WEIGHT' },
    { headerName: 'Area(Square Metres)', width: 150, field: 'areA_SQ_MT' },
    { headerName: 'Chemical Name', width: 150, field: 'chemicaL_NAME' },
    { headerName: 'Chemical Consumption', width: 150, field: 'chemicaL_QUANTITY' },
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
      WHtype: [null],
      Whname: [null],
      ChemicalName: [null],
      FromDate: [],
      ToDate: []

    });


    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');

    }
    else {
      this.istable = true;
      this.isdiv = false;
      this.LoadDetails();

    }
   // this.LoadChemicals();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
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
    this.StockDetails = [];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = "Spraying";
    req.INPUT_04=this.qualty.ChemicalName.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "GetFumigationSprayingRegister").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.StockDetails = data.Details;
        
        this.gridApi.setRowData(this.StockDetails);

      }
      else {
        this.pdfbtn = false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
        
      }

    },
      error => console.log(error));


  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }


  get qualty() { return this.DepositorForm.controls; }
  minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];


    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      if (!this.qualty.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.qualty.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }

      if (!this.qualty.FromDate.value) {
        Swal.fire('warning', "Please Select From Date", 'warning');
        return false;
      }
      if(!this.qualty.ToDate.value)
        {
          Swal.fire("warning","Please Select To Date","warning");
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
       
      // if (this.qualty.FromDate.value) {
      //   if (!this.qualty.ToDate.value) {
      //     Swal.fire("warning", "Please Select To Date", "warning");
      //     return false;
      //   }
      //   if (this.datef.GreaterDate(this.qualty.FromDate.value, this.qualty.ToDate.value)) {
      //     Swal.fire('warning', "To Date Shoud be greater than From Date", 'warning');
      //     return false;
      //   }
      // }


      if (this.DepositorForm.invalid) {
        return false;
      }
      this.LoadDetails();

    }
    else {

      if(!this.qualty.ToDate.value)
        {
          Swal.fire("warning","Please Select To Date","warning");
        return false;
        }
       if (!this.qualty.FromDate.value) {
          Swal.fire('warning', "Please Select From Date", 'warning');
          return false;
        }

      
      if (this.DepositorForm.invalid) {
        return false;
      }

      this.LoadDetails();

    }




  }




  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "SPRAYING_FUMIGATION_REPORT";

    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = "Spraying";
    req.INPUT_04=this.qualty.ChemicalName.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Spraying_Reg" + ".pdf";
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

  chemicallist:any[];
  LoadChemicals() {
    this.showloader = true;
    this.service.getData("GetChemicalTypes").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.chemicallist = data.Details;
      }
    },
      error => console.log(error));
  }
}
