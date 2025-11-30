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
  selector: 'app-stack-register',
  templateUrl: './stack-register.component.html',
  styleUrls: ['./stack-register.component.css']
})
export class StackRegisterComponent implements OnInit {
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
  public autoGroupColumnDef;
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
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn:boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;

   


  

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    // { headerName: 'Godown', width: 100, field: 'godowN_NAME' },
    // { headerName: 'Compartment', width: 100, field: 'compartmenT_NAME' },
    { headerName: 'Stack', width: 80, field: 'stacK_NAME' },
    { headerName: 'Commodity', width: 100, field: 'commodity' },
    { headerName: 'Date', width: 150, field: 'transactioN_DATE' },
    { headerName: 'ACK/RO No.', width: 80, field: 'acK_NO' },

    {
      headerName: 'Quantity Received', width: 300,
      children: [
        { headerName: 'No. of Bags', field: 'receiveD_BAGS', width: 120,},
        { headerName: 'GC', field: 'gc', width: 80 },
        { headerName: 'Net Weight(MTs)', field: 'receiveD_WEIGHT', width: 120 },
        { headerName: 'Storage Gain', field: 'storagE_GAIN', width: 100 },
        // {
        //   headerName: 'Net Weight', width: 240,
        //   children: [
        //     { headerName: 'MT', field: 'stacK_IN_WEIGHT', width: 80 },
        //     { headerName: 'Kgs', field: '', width: 80 },

        //   ]

        // },
      ]
    },

    { headerName: '% Moisture Content(Receipt)', width: 200, field: 'mc' },

    {
      headerName: 'Quantity Delivered', width: 300,
      children: [
        { headerName: 'No. of Bags', field: 'delivereD_BAGS', width: 120 },
       
        { headerName: 'GR', field: 'gr', width: 80 },
        { headerName: 'Net Weight(MTs)', field: 'delivereD_WEIGHT', width: 120 },
        { headerName: 'Storage Loss', field: 'storagE_LOSS', width: 100 },
        // {
        //   headerName: 'Net Weight', width: 240,
        //   children: [
        //     { headerName: 'MT', field: 'stacK_OUT_WEIGHT', width: 80 },
        //     { headerName: 'Kgs', field: '', width: 80 },        
        //   ]

        // },
      ]
    },

    { headerName: '% Moisture Content(Issue)', width: 200, field: 'deL_MC' },

    {
      headerName: 'Closing Balance', width: 300,
      children: [
        { headerName: 'No. of Bags', field: 'closinG_BALANCE_BAGS', width: 120 },
   
        { headerName: 'Net Weight(MTs)', field: 'closinG_BALANCE_WEIGHT', width: 120 },
        // {
        //   headerName: 'Net Weight', width: 240,
        //   children: [
        //     { headerName: 'MT', field: 'stacK_OUT_WEIGHT', width: 80 },
        //     { headerName: 'Kgs', field: '', width: 80 },        
        //   ]

        // },
      ]
    },
    { headerName: 'Date Of Inspection', width: 150, field: 'disinfectioN_DATE' },
    { headerName: 'Damage', width: 80, field: 'damage' },
    { headerName: 'Discolor', width: 80, field: 'discolor' },
    { headerName: 'Category', width: 80, field: 'category' },
    { headerName: 'M.C', width: 60, field: 'deL_MC' },
    { headerName: 'Extent & Nature Of Infestation', width: 200, field: 'naturE_OF_INFESTATION' },
    { headerName: 'Classification', width: 120, field: 'clasification' },

    {
      headerName: 'Date Of Treatment Given',
      children: [
        { headerName: 'Spraying With Malathion', field: 'malation', width: 160 },
        { headerName: 'Spraying With Delta', field: 'delta', width: 150 },
        { headerName: 'Fumigation With ALP', field: 'alp', width: 150 },
        { headerName: 'Date Of Degassing', field: 'datE_OF_DEGASSING', width: 150 },

      ]
    },
    { headerName: 'Remarks', width: 100, field: 'remarks' }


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

    this.autoGroupColumnDef = {
      minWidth: 300,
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
      Variety: [null],
      grade: [null],
      CropYear: [null],
      Farmer: [null],
      FromDate: [],
      ToDate: []

    });
 

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');

    }
    else {
      // this.istable=true;
      this.isdiv = false;
      //this.LoadDetails();
     

    }
    this.LoadGodowns('Godown');
    this.LoadFarmers('Farmers');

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
sortedarray:any[];
  LoadDetails() {
this.sortedarray=[];
    this.showloader = true;
    this.StockDetails = [];
    const req = new InputRequest();  
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.qualty.Godown.value;
    req.INPUT_04 = this.qualty.Compart.value;
    req.INPUT_05 = this.qualty.Stack.value;
    req.INPUT_06 = this.qualty.cmdity.value;

    req.INPUT_08 =  (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.WHtype.value :sessionStorage.getItem("logWTypeCode");
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    req.INPUT_11 = this.qualty.Variety.value;
    req.INPUT_12 = this.qualty.grade.value;
    req.INPUT_13 = this.qualty.CropYear.value;

    req.INPUT_14 = this.qualty.Farmer.value;

    this.istable = true;
    this.service.postData(req, "GetStackRegisterDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.StockDetails = data.Details;


        // this.StockDetails= this.sortedarray.sort((a: any, b: any) => {
        //  // return <any>new Date(a.transactioN_DATE) - <any>new Date(b.transactioN_DATE);
        //   return new Date(b.transactioN_DATE).getTime() - new Date(a.transactioN_DATE).getTime();
        // });

        // this.StockDetails = this.sortedarray.sort(function(a, b) {
        //   return new Date(a.transactioN_DATE).getTime() - new Date(b.transactioN_DATE).getTime();
     // });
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


  LoadGodowns(val) {

    this.LoadFarmers('Farmers');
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
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Godownlist = data.Details;
      }

    },
      error => console.log(error));


  }

  ChangeGodown(val) {

    this.qualty.Compart.setValue(null);
    this.qualty.Stack.setValue(null);
    this.qualty.cmdity.setValue(null);
    ;
    this.Compartlist = [];
    this.Stacklist = [];
    this.cmdtylist = [];
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.qualty.Godown.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.qualty.Godown.value;
    req.INPUT_04 = this.qualty.Compart.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.qualty.Godown.value;
    req.INPUT_04 = this.qualty.Compart.value;
    req.INPUT_05 = this.qualty.Stack.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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
        Swal.fire("warning", "Please Select  FromDate", "warning");
        return false;
      }

      if (!this.qualty.ToDate.value) {
        Swal.fire("warning", "Please Select To Date", "warning");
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

      if (this.DepositorForm.invalid) {
        return false;
      }
      this.LoadDetails();

    }
    else {

      // if(!this.qualty.ToDate.value)
      //   {
      //     Swal.fire("warning","Please Select To Date","warning");
      //   return false;
      //   }
      //  if (!this.qualty.FromDate.value) {
      //     Swal.fire('warning', "Please Select From Date", 'warning');
      //     return false;
      //   }

      // if (this.DepositorForm.invalid) {
      //   return false;
      // }

      this.LoadDetails();

    }
  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "STACK_REGISTER";

    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.qualty.Godown.value;
    req.INPUT_04 = this.qualty.Compart.value;
    req.INPUT_05 = this.qualty.Stack.value;
    req.INPUT_06 = this.qualty.cmdity.value;

    req.INPUT_08 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.WHtype.value :sessionStorage.getItem("logWTypeCode");
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    
    req.INPUT_11 = this.qualty.Variety.value;
    req.INPUT_12 = this.qualty.grade.value;
    req.INPUT_13 = this.qualty.CropYear.value;

    req.INPUT_14 = this.qualty.Farmer.value;
debugger;
    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "StackRegister" + ".pdf";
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


  
Commodities:any[];CommoditiesName:any[];VarietyList:any[];Gradelist:any[];
LoadCom(val)
{
  this.Commodities=[];
  const req = new InputRequest();
  req.TYPEID="COMMODITY_STACK_GET";
  req.DIRECTION_ID="13";
  
    req.INPUT_01= (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
    if(val=="V"){
      this.VarietyList=[];
      this.qualty.Variety.setValue(null);
      this.qualty.grade.setValue(null);
    req.INPUT_02=this.qualty.cmdity.value;
    }
    else if(val == "G"){
      this.Gradelist=[];
      this.qualty.grade.setValue(null);
      req.INPUT_02=this.qualty.cmdity.value;
    req.INPUT_03=this.qualty.Variety.value
    }
    else
    {
      this.Commodities=[];
      this.qualty.Variety.setValue(null);
      this.qualty.cmdity.setValue(null);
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
          this.Commodities = data.Details;
        }
      // this.imagespath = this.Commodities.filter((m) => m.id != ind.simages);
      // .filter((value, index, categoryArray) => categoryArray.indexOf(value) === index);
   //this.CommoditiesName= this.Commodities.map(item => item.commoditY_NAME).filter((value, index, self) => self.indexOf(value) === index);
     

  

    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');

  },
    error => console.log(error));
}






cropyear:any[];
GetCropYearListChange() {


  this.showloader = true;
  const req = new InputRequest();  
  req.DIRECTION_ID = "34";
  req.TYPEID = "COMP_CROP_YEAR";
  req.INPUT_01 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;
  req.INPUT_02 = this.qualty.Godown.value;
  req.INPUT_03= this.qualty.Compart.value;
  this.service.postData(req, "DepartmentReports").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.cropyear = data.Details;

      this.showloader = false;

    }
    else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
    }


  },
    error => console.log(error));

}


farmerlist:any[];
LoadFarmers(val) {
  this.istable=false;
  this.farmerlist=[];
   

  this.showloader = true;
  const req = new InputRequest();  
  req.INPUT_01 = val;
  req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' ||  this.logUserrole == "33"  || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.Whname.value:this.workLocationCode;
  this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.farmerlist = data.Details;
    }

  },
    error => console.log(error));
  

}

}

