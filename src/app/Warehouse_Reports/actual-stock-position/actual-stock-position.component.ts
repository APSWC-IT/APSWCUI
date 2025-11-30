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
  selector: 'app-actual-stock-position',
  templateUrl: './actual-stock-position.component.html',
  styleUrls: ['./actual-stock-position.component.css']
})
export class ActualStockPositionComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  NgbDateStruct: any; 
  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails: any[];
  showloader: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  isdiv: boolean = false;

  farmerlist: any[];
  cmdtylist: any[];
  mothlist: any[];
  yearlist: any[];
  WHTypelist: any[];
  whlist: any[];
  pdfbtn: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;
  get qualty() { return this.DepositorForm.controls } 
 
  columnDefs = [
    { headerName: 'Sl.No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
   
    { headerName: 'G.NO', width: 150, field: 'godowN_NAME' },
    { headerName: 'COMPARTMENT NO', width: 150, field: 'compartmenT_NAME' },
    { headerName: 'Type of Godown', width: 100, field: 'warehousE_TYPE' }, 
    { headerName: 'Capacity in MT Compartment', width: 200, field: 'capacitY_OF_EACH_COMPARTMENT' },
    { headerName: 'Name of the Depositor against', width: 200, field: 'registratioN_NAME' },
    { headerName: 'PADDY&PULSES', width: 200, field: 'pulses' },
    { headerName: 'Fertilizers', width: 100, field: 'fertilisers' },
    { headerName: 'CSE RICE', width: 100, field: 'fooD_GRAINS' },
    { headerName: 'Vacent Space', width: 100, field: 'vacenT_SPACE' },
    /*
    { headerName: 'Percentage of Occupancy', width: 60, field: '' },   
    {
      headerName: 'Vacent Space', width: 300, headerClass: 'ag-center-aligned-header' ,
      children: [
        { headerName: 'Food Grains', field: 'fooD_GRAINS', width: 100 },
        { headerName: 'Fertiliser', field: '', width: 120 }
      ]
    },    
    {
      headerName: 'Remarks', width: 150, field: '' 
    },*/
  ];

  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter, 
    ) 
   {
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
  
  ngOnInit(): void  {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],     
      month: [null, Validators.required],
      year: [null, Validators.required],
     
    });   

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.LoadWhDetails('WHTYPE');
      this.LoadMonths();
      this.LoadYears();
    }
    else {
      this.isdiv = false;
      this.LoadMonths();
     this.LoadYears();      
    }
  }
    BindData(params) {
      this.gridApi = params.api;
      this.gridColumnApi = params.columnApi;      
      params.api.setRowData(this.StockDetails);  
    }
  
    LoadDetails() {
      this.istable = true;//*ngIf="istable"
      this.showloader = true;
      this.StockDetails = [];
      const req = new InputRequest(); 
      
      if(this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33')
      {
        this.isdiv = true;
       // req.INPUT_08=this.qualty.WHtype.value
      }
      else
      {
        this.isdiv = false;
      }  

      req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
      
      req.TYPEID="WH_ACTUAL_POSITION_MONTH";
      //req.INPUT_02 =this.qualty.Whname.value;
      req.INPUT_03 = this.qualty.month.value;
      req.INPUT_04 = this.qualty.year.value;
     
  
      this.service.postData(req, "OccupancyReport").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.pdfbtn = true;
          this.StockDetails = data.Details;
          this.gridApi.setRowData(this.StockDetails); 
        }
        else {
          this.pdfbtn = false;          
          this.gridApi.setRowData([]);
        }  
      },
        error => console.log(error));   
    }
  
    ExportToExcel() {
      this.gridApi.exportDataAsCsv();
      //this.gridApi.exportDataAsExcel();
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
      this.istable = false;
      this.LoadWhDetails(val);
    }  
  
    LoadFarmers(val) {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = val;
      req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
      this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.farmerlist = data.Details;
        }  
      },
        error => console.log(error)); 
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
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.yearlist = data.Details;  
        }  
      },
        error => console.log(error)); 
    }
  
    GetStockPositionDetails() {  
      this.isSubmit = true;
      this.StockDetails = []; 

      if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38'  || this.logUserrole == '33') {
        if (!this.qualty.WHtype.value) {
          Swal.fire("warning", "Select Warehouse Type", "warning");
          return false;
        }

        if (!this.qualty.Whname.value) {
          Swal.fire("warning", "Select Warehouse Name", "warning");
          return false;
        }
      }
  
      /*  if (!this.qualty.month.value) {
          Swal.fire("warning", "Select Month", "warning");
          return false; 
        }
      

      if (this.qualty.year.value) {
        
          Swal.fire("warning", "Please Select Year", "warning");
          return false;
             
      }      
     
      if (this.DepositorForm.invalid) {
        return false;
      } */

      if (this.DepositorForm.invalid) {
        return false;
      }
      this.LoadDetails();   
  
    }
  
    Downloadpdf() {  
      this.StockDetails = [];
      const req = new InputRequest();       
      if(this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38'  || this.logUserrole == '33')
      {
        this.isdiv = true;       
      }
      else
      {
        this.isdiv = false;
      }  

      req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38'  || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
      
      req.TYPEID="WH_ACTUAL_POSITION_MONTH";      
      req.INPUT_03 = this.qualty.month.value;
      req.INPUT_04 = this.qualty.year.value;
     
  
      this.service.postData(req, "OccupancyReport").subscribe(data => {
        this.showloader = false;
        if (data.Status == "Success") {
          var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
          var l = document.createElement('a');
          l.href = window.URL.createObjectURL(b);
          l.download = "Actual Stock Position Report" + ".pdf";
          document.body.appendChild(l);
          l.click();
          document.body.removeChild(l);
        }
        else
          Swal.fire('warning', data.Reason, 'warning');  
      },
        error => console.log(error)); 
    }
  }

