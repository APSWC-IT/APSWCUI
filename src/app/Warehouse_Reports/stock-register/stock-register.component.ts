import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';


@Component({
  selector: 'app-stock-register',
  templateUrl: './stock-register.component.html',
  styleUrls: ['./stock-register.component.css']
})
export class StockRegisterComponent implements OnInit {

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
  pdfbtn: boolean = false;





  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Date of Deposit/Issue', width: 150, field: 'transactioN_DATE' },
    { headerName: 'Name of person who deposited the goods', width: 350, field: 'name' },
    {
      headerName: 'Description and quantity of Goods Received and Special marks on goods, If any', width: 480,
      children: [
        { headerName: 'Description', field: 'iN_DESCRIPTION', width: 120 },
        { headerName: 'Number of units/Bags', field: 'stacK_IN_BAGS', width: 150 },

        { headerName: 'GC', field: 'gc', width: 150 },
        { headerName: 'Storage Gain', field: 'storagE_GAIN', width: 150 },

        { headerName: 'Weight Or/and Measurement', field: 'stacK_IN_WEIGHT', width: 250 },
        { headerName: 'Grade or quality Standard', field: 'iN_GRADE_NAME', width: 200 }
      ]
    },
    { headerName: 'Warehouse Receipt No And Date', width: 300, field: 'receipT_NO_DATE' },
    {
      headerName: 'Description of Goods released or delivered', width: 480,
      children: [
        { headerName: 'Description', field: 'ouT_DESCRIPTION', width: 120 },
        { headerName: 'Number of units', field: 'stacK_OUT_BAGS', width: 150 },
        { headerName: 'GR', field: 'gr', width: 150 },
        { headerName: 'Storage Loss', field: 'storagE_LOSS', width: 150 },
        { headerName: 'Weight or/and Measurement ', field: 'stacK_OUT_WEIGHT', width: 250 },
        // { headerName: 'Grade or quality Standard', field: 'ouT_GRADE_NAME', width: 200 }

      ]
    },
    { headerName: 'Delivery Order No And Date', width: 300, field: 'deliverY_NO_DATE' },
    {
      headerName: 'BALANCE OF STOCK', width: 400,
      children: [
        { headerName: 'Description', field: 'description', width: 120 },
        { headerName: 'Number of units', field: 'closinG_BALANCE_BAGS', width: 150 },
        { headerName: 'Weight or/and Measurement ', field: 'closinG_BALANCE_WEIGHT', width: 250 },
        { headerName: 'Grade or quality Standard', field: 'gradE_NAME', width: 200 }

      ]
    },
    
    { headerName: 'Remarks,If any of the Inspection Officer', width: 400, field: 'remarks' }, 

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
      wrapText: true,
      autoHeight: true,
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
      Godown: [null],
      Compart: [null],
      CropYear: [null],
      CommodityName: [null],
      Variety: [null],
      grade: [null],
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
      //this.LoadStockregisterList();

    }

    this.GetCropYearlist();
    this.LoadGodowns('Godown'); 
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadStockregisterList();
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

  LoadStockregisterList() {
    if(!this.qualty.Godown.value)
    {
      Swal.fire("warning","Please Select Godown No","warning");
    return false;
    }
   if (!this.qualty.Compart.value) {
      Swal.fire('warning', "Please Select Compartment No", 'warning');
      return false;
    }
    this.showloader = true;
    this.StockDetails = [];
    const req = new InputRequest();  
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;

    req.INPUT_03 = this.qualty.Godown.value;
    req.INPUT_04 = this.qualty.Compart.value;
    req.INPUT_05 = this.qualty.CropYear.value;
    req.INPUT_06 = this.qualty.CommodityName.value;
    req.INPUT_07 = this.qualty.Variety.value;
    req.INPUT_08 = this.qualty.grade.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "GetStockList").subscribe(data => {
      this.showloader = false;
     this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.pdfbtn = true;
        this.StockDetails = data.Details;
        this.gridApi.setRowData(this.StockDetails);
        
        //console.log(this.StockDetails);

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
      


      if (this.DepositorForm.invalid) {
        return false;
      }
      this.LoadStockregisterList();

    }
    else {
      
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


      if (this.DepositorForm.invalid) {
        return false;
      }

      this.LoadStockregisterList();

    }




  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "STOCK_REGISTER";
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.qualty.Whname.value : this.workLocationCode;

    req.INPUT_03 = this.qualty.Godown.value;
    req.INPUT_04 = this.qualty.Compart.value;
    req.INPUT_05 = this.qualty.CropYear.value;

    req.INPUT_06 = this.qualty.CommodityName.value;
    req.INPUT_07 = this.qualty.Variety.value;
    req.INPUT_08 = this.qualty.grade.value;




    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Stock_Register" + ".pdf";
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
  Godownlist:any[];
 
  LoadGodowns(val) {


    this.qualty.Compart.setValue(null);
    
    this.Godownlist = [];
    this.Compartlist = [];
    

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

  Compartlist:any[];
  ChangeGodown(val) {

    this.qualty.Compart.setValue(null);
    
    
    this.Compartlist = [];
    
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

  
cropyearlist:any[];
GetCropYearlist() {


  this.showloader = true;
  const req = new InputRequest();  
  req.INPUT_01 = "CROP_YEAR";
  this.service.postData(req, "GetMasterDetails").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.cropyearlist = data.Details;

      this.showloader = false;

    }
    else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
    }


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
    req.INPUT_02=this.qualty.CommodityName.value;
    }
    else if(val == "G"){
      this.Gradelist=[];
      this.qualty.grade.setValue(null);
      req.INPUT_02=this.qualty.CommodityName.value;
    req.INPUT_03=this.qualty.Variety.value
    }
    else
    {
      this.Commodities=[];
      this.qualty.Variety.setValue(null);
      this.qualty.CommodityName.setValue(null);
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
 

Change(val)
{
  debugger;
   if(val=="V"){
    var lookup = {};
    var result = [];
    this.VarietyList = this.Commodities.filter((m) => m.commoditY_CODE == this.qualty.CommodityName.value)
    //.map(item => item.variety).filter((value, index, self) => self.indexOf(value) === index);
    //const unique = Array.from(new Set(this.Commodities.map(item => item.commoditY_CODE)));
 // console.log(unique);
  
  }
  else{
   // this.Gradelist = this.Commodities.filter((m) => m.grade != this.qualty.grade.value);

   this.Gradelist = this.Commodities.filter((m) => m.variety == this.qualty.Variety.value)
   //.map(item => item.grade).filter((value, index, self) => self.indexOf(value) === index);
  }
}
 
}
