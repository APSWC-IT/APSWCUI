import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-hired-and-dehired-report',
  templateUrl: './hired-and-dehired-report.component.html',
  styleUrls: ['./hired-and-dehired-report.component.css']
})
export class HiredAndDehiredReportComponent implements OnInit {

  
  @ViewChild('agGrid') agGrid: AgGridAngular;
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
status:any=1;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'District Name', width: 150, field: 'districT_NAME' },
    { headerName: 'Number Of Godowns', width: 200, field: 'nO_OF_GODOWNS' },
    { headerName: 'HIRED',  width:150,field: 'hired', hide: (this.status != "1"),onCellClicked: this.makeCellClicked.bind(this),
    cellRenderer: function (params) {
      return params.value != "0" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
    },
    tooltipField: "HIRED", headerTooltip: "HIRED", },
    { headerName: 'DEHIRED',  width:150,field: 'dehired', hide: (this.status != "1"),onCellClicked: this.makeCellClicked1.bind(this),
    cellRenderer: function (params) {
      return params.value != "0" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
    },
    tooltipField: "DEHIRED", headerTooltip: "DEHIRED", },
  
   
  ];

  columnDefs2 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
   // { headerName: 'Warehouse Code', width: 200, field: 'warehousE_CODE' },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Warehouse Manager', width: 200, field: 'warehousE_MANAGER' },
    { headerName: 'Mobile Number', width: 200, field: 'mobilE_NO' },
    { headerName: 'Hired Date', width: 200, field: 'hireD_DATE' },
    { headerName: 'Warehouse Validity Date', width: 250, field: 'wH_VALIDTY_DATE' },
  
  
   
  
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
  showloader: boolean=false;
  HiredDetails: any;
  lvlRegioncode: any;
  lvlDistcode: any;
  pdfbtn: boolean = false;
  HiredAndDehiredReportForm: any;
  loader: boolean;
 

 
  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
    

  ) 
  { 

    this.showloader = true;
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
    

   this.LoadDetails("HIRED_AND_DEHIRED");
  
   
  }
  
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.HiredDetails);
    
  }
  BindData2(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.HiredDetails);
    
  }
  
  makeCellClicked(event) {
    debugger;
       
         this.lvlDistcode = event.node.data.districT_CODE;
      if(this.status == 1 || this.status == 2)
      {
          this.status += 1;
      }
     
       if(this.status==2){

       this.LoadDetailslevel2("HIRED");
      
        }
        

    

  }
  makeCellClicked1(event) {
    debugger;
       
         this.lvlDistcode = event.node.data.districT_CODE;
      if(this.status == 1 || this.status == 2)
      {
          this.status += 1;
      }
     
       if(this.status==2){

       this.LoadDetailslevel3("DEHIRED");
      
        }
        

    

  }
  Back(){
    if(this.status == 1 || this.status == 2)
      {
          this.status -= 1;
      }
      else
          this.status=1;

    
       if(this.status==2){
        this.LoadDetailslevel2("HIRED");
        this.LoadDetailslevel3("DEHIRED");
     
       return false;
        }
        if(this.status==1){
          this.LoadDetails("HIRED_AND_DEHIRED");
           }

  }
 
  LoadDetails(val) {
    this.HiredDetails = [];
    this.showloader = false;
    const req = new InputRequest(); 
    req.TYPEID=val;
    this.service.postData(req, "GETFerReceiptInStackIN").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.HiredDetails = data.Details;        
        this.gridApi.setRowData(this.HiredDetails);  
      }
      else {
        this.pdfbtn = false;
        this.gridApi.setRowData(this.HiredDetails); 
      }

    },
      error => console.log(error));
      

  }

  LoadDetailslevel2(val) {
    this.HiredDetails = [];
    this.showloader = false;
    const req = new InputRequest();
    req.TYPEID="HIRED_AND_DEHIRED_MORE_INFO";
     req.INPUT_01 = val;
     req.INPUT_02 =this.lvlDistcode; 
    this.service.postData(req, "GETFerReceiptInStackIN").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.HiredDetails = data.Details;        
        this.gridApi.setRowData(this.HiredDetails);  
      }
      else {
        this.pdfbtn = false;
        this.gridApi.setRowData(this.HiredDetails); 
      }
     

    },
      error => console.log(error));
      

  }

  LoadDetailslevel3(val) {
    this.HiredDetails = [];
    this.showloader = false;
    const req = new InputRequest();
    req.TYPEID="HIRED_AND_DEHIRED_MORE_INFO";
    req.INPUT_01 = val;
    req.INPUT_02=this.lvlDistcode;
    this.service.postData(req, "GETFerReceiptInStackIN").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.HiredDetails = data.Details;        
        this.gridApi.setRowData(this.HiredDetails);  
      }
      else {
        this.pdfbtn = false;
        this.gridApi.setRowData(this.HiredDetails); 
      }

    },
      error => console.log(error));
      

  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }
 

}
