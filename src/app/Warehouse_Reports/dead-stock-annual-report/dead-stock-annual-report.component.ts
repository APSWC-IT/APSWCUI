import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder,FormGroup} from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { TrurthifyPipe } from 'ngx-pipes';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dead-stock-annual-report',
  templateUrl: './dead-stock-annual-report.component.html',
  styleUrls: ['./dead-stock-annual-report.component.css']
})
export class DeadStockAnnualReportComponent implements OnInit {

  @ViewChild('agGrid') agGrid: AgGridAngular;
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  wh:any=0;
status:any=1;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'WORK LOCATION TYPE',  width: 200,field: 'location', hide: (this.status != "1"),onCellClicked: this.makeCellClicked.bind(this),
    cellRenderer: function (params) {
      return params.value != "TOTAL" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
    },
    tooltipField: "Work Location", headerTooltip: "WORK LOCATION TYPE", },
    


    {
      headerName: 'Opening Balance', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'oB_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'oB_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Receipts', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'receipT_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'receipT_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Issues', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'issuE_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'issuE_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Closing Balance', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'boH_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'boH_UNSERVICEABLE', width: 120 },
      ]
    },
    
  ];

  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Work Location',  width: 200,field: 'location' },
    {
      headerName: 'Opening Balance', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'oB_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'oB_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Receipts', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'receipT_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'receipT_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Issues', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'issuE_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'issuE_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Closing Balance', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'boH_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'boH_UNSERVICEABLE', width: 120 },
      ]
    },
    
  ];


  columnDefs2 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Work Location',  width: 200,field: 'location', hide: (this.status != "1"),onCellClicked: this.makeCellClicked1.bind(this),
    cellRenderer: function (params) {
      return params.value != "TOTAL" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
    },
    tooltipField: "WORK LOCATION TYPE", headerTooltip: "WORK LOCATION TYPE", },
    {
      headerName: 'Opening Balance', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'oB_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'oB_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Receipts', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'receipT_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'receipT_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Issues', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'issuE_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'issuE_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Closing Balance', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'boH_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'boH_UNSERVICEABLE', width: 120 },
      ]
    },
    
  ];

 
  NgbDateStruct: { year: number; month: number; day: number; }; 
  defaultColDef: {
    unSortIcon: boolean; editable: boolean; sortable: boolean;
    //flex: 1,
    minWidth: number; filter: boolean; wrapText: boolean; autoHeight: boolean; floatingFilter: boolean; resizable: boolean; suppressMenu: boolean; floatingFilterComponentParams: { suppressFilterButton: boolean; color: string; };
  };
  icons: { filter: string; };
  components: { rowIdRenderer: (params: any) => string; };
  gridApi: any;
  gridColumnApi: any;
  gridApi1: any;
  gridColumnApi1: any;
  gridApi2: any;
  gridColumnApi2: any;
  showloader: boolean=false;
  isSubmit: boolean=true;
  AssetForm: FormGroup;
  ChemicalDetails: any;
  ChemicalDetails1:any;
  ChemicalDetails2:any;
  ChemicalDetails3:any;
  lvlRegioncode: any;
  lvlDistcode: any;
  lvlWHcode: any;
  typeval: any;
  officetype: any;
  iconname: any;
  pdfbtn: boolean = false;
  DepositorForm: FormGroup;
  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
    

  ) 
  { 

    this.showloader = false;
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

    this.Categorylist();
    this.LoadMonths();
    this.LoadYears();

    this.AssetForm = this.formBuilder.group({    
      //year: [null, Validators.required], 
      //month: [null, Validators.required],
      year: [null], 
      month: [null],
      ROff: [null],
      SectionName: [null],
      Whname:[null], 
      WHtype:[null], 
      astype:[null], 
      arName:[null],
    });

    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
   
    this.DepositorForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],
      FromDate: [null],
      ToDate: [null]

    });
    this.warehousetag='';
    if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
    {
      this.status=2;
      this.warehousetag="WAREHOUSE";
    }
    else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
    {
      this.status=1;
      this.LoadDetails("CHEMICALS_REPORT");
    } 
    

    else{
      this.LoadDetails("CHEMICALS_REPORT");
    }
  
  
   
  }
  radname = 'MS0099';

  get asset() { return this.AssetForm.controls } 
warehousetag:any;
GetData()
{
  if(this.radname == null)
  {
    this.radname="ALL";
  }
  this.reqapp(this.radname);
}
  reqapp(val) {
    this.status=1;
    if (val == 'ALL') {
      this.radname = null;
      if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
      {
        this.status=2;
        this.warehousetag="WAREHOUSE";
      }
      else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
      {
        this.status=1;
        this.LoadDetails("CHEMICALS_REPORT");
      } 
  
      else{
        this.LoadDetails("CHEMICALS_REPORT");
      }
    }
    if (val == 'MS0099') {
      this.radname = "MS0099";
      if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
      {
        this.status=2;
        this.warehousetag="WAREHOUSE";
      }
      else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
      {
        this.status=1;
        this.LoadDetails("CHEMICALS_REPORT");
      } 
  
      else{
        this.LoadDetails("CHEMICALS_REPORT");
      }
    }
    if (val == 'MS0100') {
      this.radname = "MS0100";
      if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
      {
        this.status=2;
        this.warehousetag="WAREHOUSE";
      }
      else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
      {
        this.status=1;
        this.LoadDetails("CHEMICALS_REPORT");
      } 
  
      else{
        this.LoadDetails("CHEMICALS_REPORT");
      }
    }
    if (val == 'MS0101') {
      this.radname = "MS0101";
      if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
      {
        this.status=2;
        this.warehousetag="WAREHOUSE";
      }
      else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
      {
        this.status=1;
        this.LoadDetails("CHEMICALS_REPORT");
      } 
  
      else{
        this.LoadDetails("CHEMICALS_REPORT");
      }
    }
  }

  get qualty() { return this.DepositorForm.controls; }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.AdAnList);
    
  }
  BindData2(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;    
    params.api.setRowData(this.AdAnHList);
    
  }
  BindData3(params) {
    this.gridApi2 = params.api;
    this.gridColumnApi2 = params.columnApi;    
    params.api.setRowData(this.AdAnWList);
    
  }

  ChemicalDetailsMoreInfo:any[];
  lvlworklocationtype:any;
  Region_moreinfoCode:any;
 
  makeCellClicked(event) {
    debugger;
    this.location='';
    this.LoadDetailslevel1(event.node.data.location);
    this.location=event.node.data.location;
  }
  location:any;
  makeCellClicked1(event) {
    debugger;
    this.LoadDetailslevel1(event.node.data.regioN_CODE);
   
  }
  Back(){
    if(this.status == 2 || this.status == 3 || this.status == 4)
      {
          this.status -= 1;
      }
      else
          this.status=1;

          if(this.status==4){
            return false;
             }
        else if(this.status==3){
            return false;
             }
    
       else if(this.status==2){
       return false;
        }
        else if(this.status==1){
          this.LoadDetails("CHEMICALS_REPORT");
           }


      // if(this.status == 2 && this.backFlag == 1)
      // {
      //   this.status = 3;
      // }
      // else if(this.status == 2 && this.backFlag == 0)
      // {
      //   this.status -= 1;
      // }
      // else if(this.status == 3)
      // {
      //   this.status = 1;
      // }  
      // else
      // {
      //   this.status = 1;
      // }
  }
 


  Downloadpdf() {
    debugger;
    
      this.showloader = true;
          const req = new InputRequest(); 
          req.DIRECTION_ID = "46";
      if(this.location == "Head Office")
      {
        req.TYPEID = "GET_ASSET_TYPE_HO";
      }
      else if(this.location == "WAREHOUSES")
      {
        req.TYPEID = "GET_ASSET_TYPE_RW";
      }
      else if(this.location == "Regional")
      {
        req.TYPEID = "GET_ASSET_TYPE_RG";
      }
      else if(this.location == "GET_ASSET_TYPE")
      {
        req.TYPEID = "GET_ASSET_TYPE";
      }
      else
      {
        req.TYPEID = "GET_ASSET_TYPE_WH";
        req.INPUT_05 = this.location;
      }

      
      req.INPUT_01 = this.asset.astype.value;
      req.INPUT_02 = this.asset.arName.value;
      req.INPUT_03 = this.asset.month.value;
      req.INPUT_04 = this.asset.year.value;
      this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      
          this.showloader = false;
          if (data.Status == "Success") {
            var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
            var l = document.createElement('a');
            l.href = window.URL.createObjectURL(b);
            l.download = "DeadStockReport" + ".pdf";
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
        if(this.status == 1)
        {
          this.gridApi.exportDataAsCsv();
        }
        else if(this.status == 2)
        {
          this.gridApi1.exportDataAsCsv();
        }
        else if(this.status == 3)
        {
          this.gridApi2.exportDataAsCsv();
        }
      }





  CategoryList: any[];
  Categorylist() {
    this.showloader = true;
    this.CategoryList = [];
    const req = new InputRequest();  
    req.INPUT_01 = "CAT_LIST";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.CategoryList = data.Details;
        this.CategoryList = this.CategoryList.filter(doc => doc.iS_ACTIVE == '1');
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }


  AssetTypeDetails: any[];
    GetAssetTypeDetails() {
      debugger
      this.showloader = true;
      this.AssetTypeDetails = [];
      const req = new InputRequest(); 
      req.INPUT_01 = this.asset.astype.value;
      req.DIRECTION_ID="46";
      req.TYPEID="GET_MASTER";
      this.service.postData(req, "AssetReg46").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.pdfbtn = true;
          this.AssetTypeDetails = data.Details;
        }
      },
        error => console.log(error));   
      //  this.BulkAddClick();
    }

    ChangeAssetType()
    {
      this.GetAssetTypeDetails();
    }
    

    mothlist: any[];
    yearlist: any[];
    LoadMonths() {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = 'Months';
      //req.INPUT_02 = this.workLocationCode;  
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
     
  
      this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.yearlist = data.Details;  
        }  
      },
        error => console.log(error)); 
    }




    AdAnList: any[];
    LoadDetails(val) {
      this.AdAnList = [];
      this.showloader = true;
      this.location="";
      const req = new InputRequest(); 
      req.DIRECTION_ID = "46";
      req.TYPEID = "GET_ASSET_TYPE";
this.location="GET_ASSET_TYPE";
      req.INPUT_01 = this.asset.astype.value;
      req.INPUT_02 = this.asset.arName.value;
      req.INPUT_03 = this.asset.month.value;
      req.INPUT_04 = this.asset.year.value;
      debugger;
      this.service.postData(req, "AssetReg46").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.AdAnList = data.Details;   
          
          this.pdfbtn=true;
         
          this.gridApi.setRowData(this.AdAnList);
          
         
        } 
        else{
          this.pdfbtn=false;
          this.gridApi.setRowData(this.AdAnList);
        }
       
  
      },
        error => console.log(error));
        
  
    }

    AdAnWList: any[];
    AdAnHList: any[];
    LoadDetailslevel1(val) {
      debugger
      this.AdAnList = [];
      this.showloader = true;
      const req = new InputRequest(); 
      req.DIRECTION_ID = "46";
      if(val == "Head Office")
      {
        this.location = "Head Office";
        req.TYPEID = "GET_ASSET_TYPE_HO";
      }
      else if(val == "WAREHOUSES")
      {
        this.location = "WAREHOUSES";
        req.TYPEID = "GET_ASSET_TYPE_RW";
      }
      else if(val == "Regional")
      {
        this.location = "Regional";
        req.TYPEID = "GET_ASSET_TYPE_RG";
      }
      else
      {
        this.location = val;
        req.TYPEID = "GET_ASSET_TYPE_WH";
        req.INPUT_05 = val;
      }


      
      req.INPUT_01 = this.asset.astype.value;
      req.INPUT_02 = this.asset.arName.value;
      req.INPUT_03 = this.asset.month.value;
      req.INPUT_04 = this.asset.year.value;
      debugger;
      this.service.postData(req, "AssetReg46").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

          //else {
          this.AdAnHList = data.Details;
          this.AdAnWList = data.Details;
          if (val == "WAREHOUSES") {
            this.status = 3;
            this.gridApi2.setRowData(this.AdAnWList);
          }
          else if (val != "WAREHOUSES" && val != "Regional" && val != "Head Office") {
            this.status = 2;
            this.gridApi1.setRowData(this.AdAnHList);
            this.backFlag=1;
          }
          else {
            this.status = 2;
            this.gridApi1.setRowData(this.AdAnHList);
            this.backFlag=0;
          }
          //}
          this.pdfbtn = true;





      


        } 
        else{
          this.pdfbtn=false;
          this.gridApi1.setRowData(this.AdAnHList);
        }
       
  
      },
        error => console.log(error));
      
    }
    backFlag:any;

 
}
