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
  selector: 'app-insurance-register',
  templateUrl: './insurance-register.component.html',
  styleUrls: ['./insurance-register.component.css']
})
export class InsuranceRegisterComponent implements OnInit {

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
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  Godownlist: any[];
  Compartlist: any[];
  Stacklist: any[];
  cmdtylist: any[];
  WHTypelist: any[];
  whlist: any[];
  tag:any;
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn:boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  dynamicheader = [];
  DynamicData: any[];
  GridFillRowData: any[] = [];
  level: any = 1;
  Clickcellheadername:any;
  date:any;  


  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Date', width: 100, field: 'inserteD_ON' },
    { headerName: 'Name of the Commodity', width: 100, field: 'commoditY_CODE' },
    {
      headerName: 'Opening Balance Quantity', width: 300,
      children: [
        { headerName: 'Non-Hazardous', field: 'openinG_NHAZ_WEIGHT', width: 120 },
        { headerName: 'Hazardous', field: 'openinG_HAZ_WEIGHT', width: 120 },
    
      ]
    },

    {
      headerName: 'Opening Balance value of stock', width: 300,
      children: [
        { headerName: 'Non-Hazardous', field: 'openinG_NHAZ_INS_WEIGHT', width: 120 },
        { headerName: 'Hazardous', field: 'openinG_HAZ_INS_WEIGHT', width: 120 },
       
      ]
    },

    {

    headerName: 'Receipt Qty', width: 300,
    children: [
      { headerName: 'Non-Hazardous', field: 'iN_NHAZ_WEIGHT', width: 120 },
      { headerName: 'Hazardous', field: 'iN_HAZ_WEIGHT', width: 120 },
  
    ]
  },

  {
    headerName: 'Receipt Value of Stock', width: 300,
    children: [
      { headerName: 'Non-Hazardous', field: 'iN_NHAZ_INS_WEIGHT', width: 120 },
      { headerName: 'Hazardous', field: 'iN_HAZ_INS_WEIGHT', width: 120 },
     
    ]
  },
  
  {

    headerName: 'Issue Qty', width: 300,
    children: [
      { headerName: 'Non-Hazardous', field: 'ouT_NHAZ_WEIGHT', width: 120 },
      { headerName: 'Hazardous', field: 'ouT_HAZ_WEIGHT', width: 120 },
  
    ]
  },

  {
    headerName: 'Issue Value of Stock', width: 300,
    children: [
      { headerName: 'Non-Hazardous', field: 'ouT_NHAZ_INS_WEIGHT', width: 120 },
      { headerName: 'Hazardous', field: 'ouT_HAZ_INS_WEIGHT', width: 120 },
     
    ]
  },

  {

    headerName: 'Balance at the Close of the Day (Quantity)', width: 300,
    children: [
      { headerName: 'Non-Hazardous', field: 'closinG_NHAZ_WEIGHT', width: 120 },
      { headerName: 'Hazardous', field: 'closinG_HAZ_WEIGHT', width: 120 },
  
    ]
  },

  {
    headerName: 'Balance at the Close of the Day (Total Value)', width: 300,
    children: [
      { headerName: 'Non-Hazardous', field: 'closinG_NHAZ_INS_WEIGHT', width: 120 },
      { headerName: 'Hazardous', field: 'closinG_HAZ_INS_WEIGHT', width: 120 },
     
    ]
  },

    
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
      Godown: [null],
      Compart: [null],
      Stack: [null],
      cmdity: [null],
      WHtype: [null],
      Whname: [null],
      FromDate: [null, Validators.required],
      ToDate: [null, Validators.required]

    });

    if (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      this.isdiv = true;
      this.istable = false;
      this.tag="Quantity";
      this.LoadWhDetails('WHTYPE');

    }
    else {
      //this.istable=true;
      this.isdiv = false;
      this.tag="Quantity";
      this.LoadDetails("INSURANCE_REGISTER",null,null);
      this.LoadGodowns('Godown')

    }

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
      if (data.StatusCode == "100") {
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
  
  InsuranceRegBales()
  {
    this.tag="Bales";
    this.LoadDetails("","","");

  }
  Back1()
  {
    this.tag="Quantity";
    this.LoadDetails("","","");

  }
  
  
  LoadDetails(val,godwnid,date) {
    this.showloader = true;
    this.StockDetails = [];
    const req = new InputRequest(); 
    if(this.tag=="Bales")
    {
      req.TYPEID="INSURANCE_REGISTER_BALES";
    }
    else{
      req.TYPEID="INSURANCE_REGISTER";
    }

   
   // req.DIRECTION_ID="33"; 
    req.INPUT_02=this.qualty.Compart.value;
    req.INPUT_01 = (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    // req.INPUT_03 = this.level==2?godwnid: this.qualty.Godown.value; 
    // req.INPUT_04 = this.level==2?this.datef.format(date):"";
    // req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);
    
    this.istable = true;
    this.service.postData(req, "BANDLReports33").subscribe(data => {
      this.showloader = false;
      if (data.StatusCode == "100") {      
        this.pdfbtn = true;
        this.StockDetails = data.Details;
        
        this.gridApi.setRowData(this.StockDetails);
       
      }
      else {
        this.pdfbtn = false;
        //Swal.fire('warning', "Insurance Details Not found", 'warning');        
        //this.gridApi.setColumnDefs(this.dynamicheader);
        this.gridApi.setRowData(this.StockDetails);        
        
      }
    },
      error => console.log(error));
  }  

  makeCellClicked(event) {    
    if (event.node.selected == true) {
      let i = this.level;
      i++;
      this.level = i;
      this.Clickcellheadername=event.colDef.field;
      this.date=event.data.Dates;
      alert(this.Clickcellheadername);
      this.LoadDetails("INSURANCE_REGISTER_DTLS",this.Clickcellheadername,this.date);
    }

  }

  Back() {

    let i = this.level;
    i--;
    this.level = i;
    this.LoadDetails("INSURANCE_REGISTER",null,null);
   
  }
  LoadGodowns(val) {


    this.qualty.Compart.setValue(null);
    this.qualty.Stack.setValue(null);
    this.qualty.cmdity.setValue(null);
    this.Godownlist = [];
    this.Compartlist = [];
    this.Stacklist = [];
    this.cmdtylist = [];

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.StatusCode == "100") {
        this.Godownlist = data.Details;
      }

    },
      error => console.log(error));


  }

  ChangeGodown(val) {

     
    this.cmdtylist = [];
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.qualty.Godown.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.StatusCode == "100") {
        this.Compartlist = data.Details;
      }

    },
      error => console.log(error));


  }

  ChangeCompartment(val) {

    this.qualty.Stack.setValue(null);
    this.qualty.cmdity.setValue(null);
    this.Stacklist = [];
    this.cmdtylist = [];
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.qualty.Godown.value;
    req.INPUT_04 = this.qualty.Compart.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.StatusCode == "100") {
        this.Stacklist = data.Details;

      }

    },
      error => console.log(error));


  }

  LoadCommodites(val) {


    this.qualty.cmdity.setValue(null);
    this.cmdtylist = [];
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1" ||  this.logUserrole == '33' ||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.qualty.Godown.value;
    req.INPUT_04 = this.qualty.Compart.value;
    req.INPUT_05 = this.qualty.Stack.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.StatusCode == "100") {
        this.cmdtylist = data.Details;

      }

    },
      error => console.log(error));


  }


  get qualty() { return this.DepositorForm.controls; }

  minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }
  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];
    if (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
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
      this.LoadDetails("INSURANCE_REGISTER",null,null);

    }
    else {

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

      this.LoadDetails("INSURANCE_REGISTER",null,null);

    }
  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    if(this.tag=="Bales")
    {
      req.TYPEID="INSURANCE_REGISTER_BALES";
    }
    else{
      req.TYPEID="INSURANCE_REGISTER";
    }

   
    req.DIRECTION_ID="33"; 
    req.INPUT_02=this.qualty.Compart.value;
    req.INPUT_01 = (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    // req.INPUT_03 = this.level==2?godwnid: this.qualty.Godown.value; 
    // req.INPUT_04 = this.level==2?this.datef.format(date):"";
    // req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);
    

    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = req.TYPEID + ".pdf";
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

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }
 

}
