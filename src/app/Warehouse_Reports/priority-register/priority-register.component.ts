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
  selector: 'app-priority-register',
  templateUrl: './priority-register.component.html',
  styleUrls: ['./priority-register.component.css']
})
export class PriorityRegisterComponent implements OnInit {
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
  mothlist: any[];
  yearlist: any[];

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Date Of Receipt', width: 200, field: 'datE_OF_RECEIPT' },
    { headerName: 'Godown NO', width: 100, field: 'godowN_ID' },
    { headerName: 'Stack No.', width: 100, field: 'stacK_ID' },
    { headerName: 'No Of Bags', width: 150, field: 'nO_OF_BAGS' },
    { headerName: 'Qty.', width: 100, field: 'weight' }, 
    { headerName: 'Dam', width: 100, field: 'damage' },
    { headerName: 'Disc.', width: 100, field: 'discolour' },
    { headerName: 'Cat.', width: 100, field: 'category' },
    { headerName: 'Date Of Killing', width: 200, field: 'datE_OF_KILLING' },
    { headerName: 'Reason For Deviation If Any', width: 300, field: 'reasoN_FOR_ANY_DEVIATION' },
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
      Farmer: [null],
      WHtype: [null],
      Whname: [null],
      month: [null],
      year: [null],

      CommodityName: [null],
      Variety: [null],
      grade: [null],
    });

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');
    }
    else {

      this.isdiv = false;
      this.LoadFarmers('Farmers')
      this.LoadDetails();
    } 
    this.LoadMonths();
    this.LoadYears();
  }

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
        {
          this.whlist = data.Details;
           
        }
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
        // let month = ('0' + (this.NgbDateStruct.month)).slice(-2)
        // this.mothlist = this.mothlist.filter(m => m.column2 <= month);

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

  LoadWarehouses(val) {
    this.qualty.Whname.setValue(null);
    this.istable = false;
    this.LoadWhDetails(val);
  }

  LoadDetails() {

    this.showloader = true;
    const req = new InputRequest();  
    this.StockDetails = [];
    req.TYPEID = "PRIORITY_REGISTER_REPORT";
    req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode);
 
    req.INPUT_02= this.qualty.Farmer.value;
    req.INPUT_03= this.qualty.month.value;
    req.INPUT_04= this.qualty.year.value;
    req.INPUT_05= this.qualty.CommodityName.value;
    req.INPUT_06= this.qualty.Variety.value;
    req.INPUT_07= this.qualty.grade.value;
    this.service.postData(req, "WarehouseReports33").subscribe(data => {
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

  LoadFarmers(val) {

    this.showloader = true;
    const req = new InputRequest(); 
    
 
    this.qualty.Farmer.setValue(null);
    this.qualty.CommodityName.setValue(null);
    this.qualty.Variety.setValue(null);
    this.qualty.grade.setValue(null);

    req.INPUT_01 = val;
    req.INPUT_02 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode);
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.farmerlist = data.Details;
      }

    },
      error => console.log(error));


  }

  ChangeFarmer() {
    this.istable = false;
    this.StockDetails = [];
  }

  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

    this.isSubmit = true;

    if (this.DepositorForm.invalid) {
      return false;
    }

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
    }

    this.LoadDetails();

  }


  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "33";
    
    req.TYPEID = "PRIORITY_REGISTER_REPORT";
    req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode);
 
    req.INPUT_02= this.qualty.Farmer.value;
    req.INPUT_03= this.qualty.month.value;
    req.INPUT_04= this.qualty.year.value;
    req.INPUT_05= this.qualty.CommodityName.value;
    req.INPUT_06= this.qualty.Variety.value;
    req.INPUT_07= this.qualty.grade.value;
  


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Priority_Register" + ".pdf";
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

  

Commodities:any[];CommoditiesName:any[];VarietyList:any[];Gradelist:any[];
LoadCom(val)
{
  this.Commodities=[];
  const req = new InputRequest();
  req.TYPEID="COMMODITY_STACK_GET";
  req.DIRECTION_ID="13";
  
    req.INPUT_01=((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode);
    if(val=="V"){

      this.qualty.Variety.setValue(null);
      req.INPUT_02=this.qualty.CommodityName.value;
    }
    else if(val == "G"){
      this.qualty.grade.setValue(null);
      req.INPUT_02=this.qualty.CommodityName.value;
      req.INPUT_03=this.qualty.Variety.value;
    }
    else{
      this.qualty.CommodityName.setValue(null);
      this.qualty.Variety.setValue(null);
      this.qualty.grade.setValue(null);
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
          this.istable = false;
          this.StockDetails = [];
          this.Commodities = data.Details;
        } 
    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');

  },
    error => console.log(error));
}

}
