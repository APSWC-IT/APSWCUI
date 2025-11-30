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
  selector: 'app-depositor-ledger',
  templateUrl: './depositor-ledger.component.html',
  styleUrls: ['./depositor-ledger.component.css']
})
export class DepositorLedgerComponent implements OnInit {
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
  farmerlist: any[];
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;


  WHTypelist:any[];
  whlist:any[];
  NgbDateStruct:any;
  isdiv: boolean = false;  
  pdfbtn:boolean=false;
 

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    // { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
      
    {
      headerName: 'Description Of Goods Receievd', width: 1450,
      children: [

        { headerName: 'Date Of Deposit/Issue', width: 180, field: 'deposiT_DATE'},

        // { headerName: 'Opening Balance Bags', width: 250, field: 'openinG_BAGS'},
        // { headerName: 'Opening Balance Weight', width: 250, field: 'openinG_WEIGHT'},      
       

        { headerName: 'Warehouse Receipt No/ACK No', width: 300, field: 'receipT_NO_DATE'},
        { headerName: 'Description', width: 150, field: 'receivE_DESCRIPTION'},
        { headerName: 'Number Of Packages Or Bags', width: 350, field: 'receivE_BAGS'},
        { headerName: 'GC', field: 'gc', width: 150 },
        { headerName: 'Weight', width: 250, field: 'receivE_WEIGHT'},
        { headerName: 'Storage Gain', field: 'storagE_GAIN', width: 150 },
      
        { headerName: 'Grade Or Quality', width: 250, field: 'receivE_GRADE'},
      ]
    },

    {
      headerName: 'Description Of Goods Delivered', width: 1450,
      children: [
        { headerName: 'Description', width: 150, field: 'deliverY_DESCRIPTION'},
        { headerName: 'Number Of Packages Or Bags ', width: 350, field: 'deliverY_BAGS'},
        { headerName: 'GR', field: 'gr', width: 150 },
        { headerName: 'Weight', width: 250, field: 'deliverY_WEIGHT'},
        
        { headerName: 'Storage Loss', field: 'storagE_LOSS', width: 150 },
        { headerName: 'Delivery Order No. And Date', width: 250, field: 'deliverY_NO_DATE'},
       ]
    },

    

    {
      headerName: 'Closing Balance', width: 700,
      children: [
        
        { headerName: 'Number Of Packages Or Bags', width: 150, field: 'closinG_BALANCE_BAGS'},
        
        { headerName: 'Weight', width: 150, field: 'closinG_BALANCE_WEIGHT'},

      ]
    }, 
        { headerName: 'Grade Or Quality', width: 250, field: 'gradE_NAME'},      
       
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
      WHtype:[null],
      Whname:[null],
      commoditygroup:[null],
      commodity:[null],
      Variety:[null],
      grade:[null],
      CropYear:[null],
      FromDate: [],
      ToDate: []
      

    });
   
    if (this.logUserAdmin == "1" || this.logUserrole == '2' ||  this.logUserrole == "33"  || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
    {
      this.isdiv=true;
      this.istable=false;
      this.LoadWhDetails('WHTYPE');
      
    }
    else{
     
      this.isdiv=false;
      this.LoadFarmers('Farmers')
    //  this.LoadDetails();

    }
    
    this.GetCropYearlist();
this.loadComiditydetails();
    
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
        if(val=="WHTYPE")
        this.WHTypelist = data.Details;
        else
        this.whlist = data.Details;
      }

    },
      error => console.log(error));
    

  }
  LoadWarehouses(val)
  {
    this.qualty.Whname.setValue(null);
    this.qualty.FromDate.setValue(this.datef.format(null));
    this.qualty.ToDate.setValue(this.datef.format(null));
    this.istable=false;
     this.LoadWhDetails(val);
  }

  LoadDetails() {
    this.StockDetails=[];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02 = this.qualty.Farmer.value;
    req.INPUT_03 = (this.logUserAdmin == "1" || this.logUserrole == '2' ||  this.logUserrole == "33"  || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.Whname.value:this.workLocationCode;
   // req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


  //  req.INPUT_04 = this.qualty.commoditygroup.value.split(':')[0];
    req.INPUT_04 = this.qualty.commodity.value;
    req.INPUT_05 = this.qualty.Variety.value;
    req.INPUT_06 = this.qualty.grade.value;
    req.INPUT_07 = this.qualty.CropYear.value;
    this.service.postData(req, "DepositorLedgerProc").subscribe(data => {
      this.showloader = false;
      this.istable=true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn=true;
        this.StockDetails = data.Details;
        this.gridApi.setRowData(this.StockDetails);
        


      }
      else {
        this.pdfbtn=false;
        Swal.fire('warning', 'No Depositor Ledger Details Found', 'warning');
        this.gridApi.setRowData(this.StockDetails);
        

      }




    },
      error => console.log(error));
    

  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }
  
  LoadFarmers(val) {
    this.istable=false;
    this.StockDetails=[];
    this.Commodities=[];
    this.VarietyList=[];
    this.Gradelist=[];
    this.qualty.Variety.setValue(null);
    this.qualty.commodity.setValue(null);
    this.qualty.grade.setValue(null);
    this.qualty.commoditygroup.setValue(null);
    this.qualty.CropYear.setValue(null);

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
 

  ChangeFarmer()
  {
    this.istable=false;
    this.StockDetails=[];
    this.Commodities=[];
    this.VarietyList=[];
    this.Gradelist=[];
    this.qualty.Variety.setValue(null);
    this.qualty.commodity.setValue(null);
    this.qualty.grade.setValue(null);
    this.qualty.commoditygroup.setValue(null);
    this.qualty.CropYear.setValue(null);
  }

  get qualty() { return this.DepositorForm.controls; }

  minDate: string;
  getCurrentDate(): Date {
      return new Date();
  }
  GetDetails() {

    this.isSubmit = true;
    this.StockDetails=[];
    
    if(this.logUserAdmin == "1" || this.logUserrole == '2' ||  this.logUserrole == "33"  || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
    {
      if(!this.qualty.WHtype.value)
      {
        Swal.fire("warning","Select Warehouse Type","warning");
        return false;
      }
      
      if(!this.qualty.Whname.value)
      {
        Swal.fire("warning","Select Warehouse Name","warning");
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
      // if(this.qualty.FromDate.value)  
      // {
      //   if(!this.qualty.ToDate.value)
      //   {
      //     Swal.fire("warning","Please Select To Date","warning");
      //   return false;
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
    else
    {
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


  Downloadpdf()
  {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID="13";
    req.TYPEID="DEPOSITOR_LEDGER";
    req.INPUT_02 = this.qualty.Farmer.value;
    req.INPUT_03 = (this.logUserAdmin == "1" || this.logUserrole == '2' ||  this.logUserrole == "33"  || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.Whname.value:this.workLocationCode;
   // req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


  //  req.INPUT_04 = this.qualty.commoditygroup.value.split(':')[0];
    req.INPUT_04 = this.qualty.commodity.value;
    req.INPUT_05 = this.qualty.Variety.value;
    req.INPUT_06 = this.qualty.grade.value;
    req.INPUT_07 = this.qualty.CropYear.value;

    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Depositor_Ledger"+".pdf";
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


  Commoditygrouplist:any[];
  loadComiditydetails() {
    this.showloader = true;
    const req = new InputRequest();
    this.Commoditylist=[];
this.Commoditygrouplist=[];
    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commoditygrouplist = data.Details;
      }
    },
      error => console.log(error));


  }

  Commoditylist:any[];
  LoadCommodity()
  { 
      this.showloader = true;
      this.Commoditylist=[];
      this.Fcomd_vartylist=[];
      this.gradelist=[];
      const req = new InputRequest();
      this.qualty.commodity.setValue(null);
      this.qualty.Variety.setValue(null);
      this.qualty.grade.setValue(null);
      this.qualty.CropYear.setValue(null);
      req.INPUT_01 = this.qualty.commoditygroup.value.split(":")[0];
      req.INPUT_02 = "COMMODITY";
      this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Commoditylist = data.Details;

          // for (let i = 0; i < this.Commoditylist.length; i++) {
          //   this.Commoditylist[i].BindingValue = (this.Commoditylist[i]['reC_ID'] + ":" + this.Commoditylist[i]['commoditY_CODE'] + ":" + this.Commoditylist[i]['commoditY_NAME'] + ":" + this.Commoditylist[i]['packagE_TYPE'] + ":" + this.Commoditylist[i]['neT_WEIGHT']);

          // }


        }

      },

        error => console.log(error));
    
  }

  Fcomd_vartylist: any[]; gradelist: any[]; insurancelist: any[];
  LoadVarietGrade(val) {
    this.showloader = true;
    
    const req = new InputRequest();
    if (val == "VARIETY") { 
      this.Fcomd_vartylist=[];
      this.qualty.Variety.setValue(null);
      this.qualty.grade.setValue(null);
      this.qualty.CropYear.setValue(null);
      req.INPUT_01 = this.qualty.commoditygroup.value.split(":")[0];
      req.INPUT_02 = this.qualty.commodity.value;
      req.INPUT_04 = val;

    }
    

    else {
      this.qualty.grade.setValue(null);
      this.qualty.CropYear.setValue(null);
   
      if (!this.qualty.Variety.value) {
        return false;
      }
      this.gradelist = [];
      req.INPUT_01 =  this.qualty.commoditygroup.value.split(":")[0];
      req.INPUT_02 = this.qualty.commodity.value;
      req.INPUT_03 = this.qualty.Variety.value.split(":")[0];
      req.INPUT_04 = val;
    }

    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.Fcomd_vartylist = data.Details;

        else
          this.gradelist = data.Details;



      }
      else {
       
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;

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
  req.TYPEID = "DEPT_CROP_YEAR";
  req.INPUT_01 = (this.logUserrole == "33" || this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
  req.INPUT_02 = this.qualty.Farmer.value;
  req.INPUT_03= this.qualty.commoditygroup.value;
  req.INPUT_04= this.qualty.commodity.value;
  req.INPUT_05= this.qualty.Variety.value;
  req.INPUT_06= this.qualty.grade.value;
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
 
  const req = new InputRequest();
  req.TYPEID="COMMODITY_STACK_GET";
  req.DIRECTION_ID="13";
  
    req.INPUT_01= (this.logUserrole == "33" || this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    if(val=="V"){
      this.VarietyList=[];
      this.qualty.Variety.setValue(null);
      this.qualty.grade.setValue(null);
      this.qualty.CropYear.setValue(null);
    req.INPUT_02=this.qualty.commodity.value;
    }
    else if(val == "G"){
      this.Gradelist=[];
      this.qualty.grade.setValue(null);
      this.qualty.CropYear.setValue(null);
      req.INPUT_02=this.qualty.commodity.value;
    req.INPUT_03=this.qualty.Variety.value
    }
    else
    {
      this.Commodities=[];
      this.qualty.CropYear.setValue(null);
      this.qualty.Variety.setValue(null);
      this.qualty.commodity.setValue(null);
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
}

