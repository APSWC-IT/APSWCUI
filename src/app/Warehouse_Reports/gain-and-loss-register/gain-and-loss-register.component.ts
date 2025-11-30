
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
  selector: 'app-gain-and-loss-register',
  templateUrl: './gain-and-loss-register.component.html',
  styleUrls: ['./gain-and-loss-register.component.css']
})
export class GainAndLossRegisterComponent implements OnInit {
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
  MonthlyMGLRDetails: any[];
  showloader: boolean = true;
  farmerlist: any[];
  Varietytypes: any[];
  GainandLossForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn: boolean = false;
  MQC:any;
  yearlist: any[];
  mothlist: any[];
  cmdtylist:any[];
  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefsMGLR = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Nature of Godown Floor/Roof Ventilation', width: 350, field: '' },
    { headerName: 'Godown Number', width: 150, field: 'godown' },
    { headerName: 'Stack Number', width: 150, field: 'stacK_NUMBER' },
   
    { headerName: "At the time of Receipt Of Stock", width: 1000, 
      children:[
      { headerName: 'Date Of Receipt', width: 150, field: 'datE_OF_RECEIPT' },  
      { headerName: 'Source of Receipt', width: 150, field: 'sourcE_OF_RECEIPT' },
      { headerName: 'Mode of Weighment%', width: 150, field: 'reC_MODE_OF_WEIGHTMENT' },
      { headerName: 'Category', width: 150, field: 'receipT_CATEGORY' },
      { headerName: 'Moisture%', width: 150, field: 'receipT_MOISTURE' },
      { headerName: 'Bags', width: 150, field: 'receipT_BAGS' },
      { headerName: 'GC', width: 150, field: 'gc' },
      { headerName: 'Qty(In Mts-Kgs)', width: 150, field: 'receipT_WEIGHT' },
      ]   
    },

    { headerName: "At the time of Issue of Stock", width: 1000,  
      children:[
      { headerName: 'Date of Issue/Dispatch', width: 150, field: 'datE_OF_DISPATCH' },
      { headerName: 'Mode of Weighment%', width: 150, field: 'issuE_MODE_OF_WEIGHTMENT' },
      { headerName: 'Category', width: 150, field: 'issuE_CATEGORY' },
      { headerName: 'Moisture%', width: 150, field: 'issuE_MOISTURE' },
      { headerName: 'Bags', width: 150, field: 'issuE_BAGS' },
      { headerName: 'GR', width: 150, field: 'gr' },
      { headerName: 'Qty(In Mts-Kgs)', width: 150, field: 'issuE_WEIGHT' },
      ]   
    },
   
    { headerName: 'Period of storage(In Days)', width: 100, field: 'perioD_OF_STORAGE' },
    { headerName: 'Diff in Moisture', width: 200, field: 'difF_IN_MOISTURE' },
    { headerName: "Quantity of storage Loss", width: 200, field: 'storagE_LOSS' },
    
    { headerName: "Quantity of storage Gain", width: 200, field: 'storagE_GAIN' },    
    { headerName: '% Of Gain/Loss', width: 150, field: 'gaiN_LOSS_PERCENTAGE' },
     
     
  ];


  constructor(private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,)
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

    this.GainandLossForm = this.formBuilder.group({
      month:['', Validators.required],
      year:['', Validators.required],
      Whname:[null], 
      WHtype:[null],     
      cmdity:['', Validators.required],
      depositer:['', Validators.required],
      variety:['', Validators.required],
      grade:['', Validators.required],
    });

   
    //this.LoadCommodites('Commodity');
    //this.GetVarietylist();
    this.LoadMonths();
    this.LoadYears(); 
   
   if (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');        
      
    }
   else {
      this.isdiv = false;
      this.LoadFarmers();
      this.GetDetails();       
    }  
  }

  get gl() { return this.GainandLossForm.controls; }

  BindDataMGLR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyMGLRDetails);
  }

  
 // MonthlyFDetails:any[];MonthlyADetails:any[];
  LoadWhDetails(val) {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.gl.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "WHTYPE")
          this.WHTypelist = data.Details;
        else
        {
          this.whlist = data.Details;
          this.LoadFarmers() ;
        }
          
      }

    },
      error => console.log(error));

     
  }

  LoadWarehouses(val) {
    this.gl.Whname.setValue(null);
   // this.gl.WHtype.setValue(null);
    this.gl.month.setValue(null);
    this.gl.year.setValue(null);
    this.istable = false;
    this.LoadWhDetails(val);
  }

  LoadYears() {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Years';
    //req.INPUT_02 = this.workLocationCode;
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.gl.Whname.value : this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;  
      }  
    },
      error => console.log(error)); 
  }
 

  LoadMonths() {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Months';
    //req.INPUT_02 = this.workLocationCode; 
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.gl.Whname.value : this.workLocationCode; 
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.mothlist = data.Details;  
      }  
    },
      error => console.log(error));  
  } 

  
  LoadCommodites(val) {//Commodity

    this.cmdtylist=[];
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();  

    this.gl.cmdity.setValue(null);
    this.gl.variety.setValue(null); 
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.gl.Whname.value : this.workLocationCode;
   //req.INPUT_02 =this.workLocationCode;
   req.INPUT_03 = this.gl.depositer.value;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.cmdtylist = data.Details;
      }
    },
      error => console.log(error));
  } 
 

  LoadFarmers() {
    this.farmerlist =[];
    this.showloader = true;

    this.gl.depositer.setValue(null);
    this.gl.cmdity.setValue(null);
    this.gl.variety.setValue(null); 


    const req = new InputRequest();  
    req.INPUT_01 = "Farmers";
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.gl.Whname.value : this.workLocationCode;
  // req.INPUT_02 = this.workLocationCode;
   this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.farmerlist = data.Details;
      }

    },
      error => console.log(error));
  }

  GetVarietylist() {
//{varietY_ID: 'VE0239', varietY_NAME
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "VARIETY_VIEW";
    this.service.postData(req, "GetVarietylist").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Varietytypes = data.Details;
       // this.GetCommoditieslist();
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
}

  
  LoadDetails() {
   
    this.showloader = true;
    const req = new InputRequest(); 

    this.MonthlyDetails =[];
    //req.DIRECTION_ID="33";
    req.TYPEID = "GAIN_LOSS_REGISTER";
     
    req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.gl.Whname.value : this.workLocationCode);
    req.INPUT_02 = this.gl.depositer.value; 
    req.INPUT_03 = this.gl.cmdity.value; 
    req.INPUT_04 = this.gl.variety.value;     
    req.INPUT_05 = this.gl.month.value; 
    req.INPUT_06 = this.gl.year.value;
    req.INPUT_07 = this.gl.grade.value;
  

    this.service.postData(req, "BANDLReports33").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;       
          this.MonthlyMGLRDetails = data.Details;
          this.gridApi.setRowData(this.MonthlyMGLRDetails);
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

  GetDetails() {

    this.isSubmit = true;

    if (this.GainandLossForm.invalid) {
      return false;
    }

    this.MonthlyDetails = [];

    if (this.logUserAdmin == "1" || this.logUserrole == '2') {
      if (!this.gl.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.gl.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }
    }
    if (this.gl.month.value) {
      if (!this.gl.month.value) {
        Swal.fire("warning", "Please Select To Month", "warning");
        return false;
      }        
    }
    this.LoadDetails();

  }


  

Commodities:any[];CommoditiesName:any[];VarietyList:any[];Gradelist:any[];
LoadCom(val)
{
  
  
  const req = new InputRequest();
  req.TYPEID="COMMODITY_STACK_GET";
  req.DIRECTION_ID="13";
  
    req.INPUT_01= (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.gl.Whname.value : this.workLocationCode;
    
   
    
    if(val=="V"){
      this.Varietytypes=[];
      this.gl.variety.setValue(null);
      req.INPUT_02=this.gl.cmdity.value;
    }
    else if(val == "G"){
      this.Gradelist=[];
      this.gl.grade.setValue(null);
      req.INPUT_02=this.gl.cmdity.value;
      req.INPUT_03=this.gl.variety.value;
    }
 
    this.showloader = true; 
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "DepartmentReports").subscribe(data => {
    this.showloader = false;
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
   
     
      
        if(val=="V"){
          this.Varietytypes = data.Details;
          }
          else if(val == "G"){
            this.Gradelist = data.Details;
          }
  

    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');

  },
    error => console.log(error));
}



Downloadpdf()
{

  this.showloader = true;
  const req = new InputRequest();  
  req.DIRECTION_ID="33";
  req.TYPEID = "GAIN_LOSS_REGISTER";
   
  req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.gl.Whname.value : this.workLocationCode);
  req.INPUT_02 = this.gl.depositer.value; 
  req.INPUT_03 = this.gl.cmdity.value; 
  req.INPUT_04 = this.gl.variety.value;     
  req.INPUT_05 = this.gl.month.value; 
  req.INPUT_06 = this.gl.year.value;
  req.INPUT_07 = this.gl.grade.value;

  
  this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
    this.showloader = false;
    if (data.Status == "Success") {
      var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
      var l = document.createElement('a');
      l.href = window.URL.createObjectURL(b);
      l.download = "Gain_And_Loss"+".pdf";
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
  