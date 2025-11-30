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
  selector: 'app-pending-token-list',
  templateUrl: './pending-token-list.component.html',
  styleUrls: ['./pending-token-list.component.css']
})
export class PendingTokenListComponent implements OnInit {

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
  MonthlyAGDetails: any[];
  MonthlyNAGDetails: any[];
  MonthlyNAGWDetails: any[];

  showloader: boolean = false;
  farmerlist: any[];
  MonthlyConditionForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn: boolean = false;
  MQC:any;
  yearlist: any[];
  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefsAG = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    // { headerName: "Warehouse Code", width: 100, field: 'warehousE_CODE'},
    { headerName: "Warehouse Name", width: 150, field: 'warehousE_NAME'},
    { headerName: 'Receipt in Goods in Request ', width: 100, field: 'receipT_IN_GOODS_IN_REQUEST' },
    { headerName: 'Receipt in Gate in', width: 100, field: 'receipT_IN_GATE_IN' },
    { headerName: "Receipt in Weight in", width: 100, field: 'receipT_IN_WEIGHT_IN'},
    { headerName: 'Receipt in Dumping', width: 100, field: 'receipT_IN_DUMPING' },
    { headerName: "Receipt in Weight out", width: 150, field: 'receipT_IN_WEIGHT_OUT'},
    { headerName: 'Receipt in Gate out', width: 100, field: 'receipT_IN_GATE_OUT' },
    { headerName: "Receipt in Quality in", width: 100, field: 'receipT_IN_QUALITY_IN'},
    { headerName: "Receipt in  Quantity in", width: 100, field: 'receipT_IN_QUANTITY_IN'},
   
    { headerName: "Receipt in Stack in", width: 100, field: 'receipT_IN_STACK_IN'},
    { headerName: 'Issue Goods out Request', width: 100, field: 'issuE_GOODS_OUT_REQUEST' },
    { headerName: 'Issue Gate in', width: 100, field: 'issuE_GATE_IN' },
    { headerName: 'Issue Weight in', width: 100, field: 'issuE_WEIGHT_IN' },
    { headerName: 'Issue Weight out', width: 100, field: 'issuE_WEIGHT_OUT' },
    { headerName: 'Issue Stack out', width: 100, field: 'issuE_STACK_OUT' },
    { headerName: 'Issue Gate out', width: 100, field: 'issuE_GATE_OUT' },
  
  ]


  columnDefsNAG = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    // { headerName: "Warehouse Code", width: 100, field: 'warehousE_CODE'},
    { headerName: "Warehouse Name", width: 150, field: 'warehousE_NAME'},
    { headerName: 'Receipt in Goods in Request ', width: 100, field: 'receipT_IN_GOODS_IN_REQUEST' },
    { headerName: 'Receipt in Gate in', width: 100, field: 'receipT_IN_GATE_IN' },
   // { headerName: "Receipt in Weight in", width: 150, field: 'receipT_IN_WEIGHT_IN'},
    // {headerName: 'Receipt in Dumping', width: 100, field: 'receipT_IN_DUMPING' },
    //{ headerName: "Receipt in Weight out", width: 150, field: 'receipT_IN_WEIGHT_OUT'},
    { headerName: 'Receipt in Gate out', width: 100, field: 'receipT_IN_GATE_OUT' },
   // { headerName: "Receipt in Quality in", width: 150, field: 'receipT_IN_QUANTITY_IN'},
    //{ headerName: "Receipt in Quality in", width: 150, field: 'receipT_IN_QUALITY_IN'},
    { headerName: "Receipt in Stack in", width: 100, field: 'receipT_IN_STACK_IN'},
    { headerName: 'Issue Goods out Request', width: 100, field: 'issuE_GOODS_OUT_REQUEST' },
    { headerName: 'Issue Gate in', width: 100, field: 'issuE_GATE_IN' },
   // { headerName: 'Issue Weight in', width: 200, field: 'issuE_WEIGHT_IN' },
    //{ headerName: 'Issue Weight out', width: 100, field: 'issuE_WEIGHT_OUT' },
    { headerName: 'Issue Stack out', width: 100, field: 'issuE_STACK_OUT' },
    { headerName: 'Issue Gate out', width: 100, field: 'issuE_GATE_OUT' },
  ]
  columnDefsNAGW = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    // { headerName: "Warehouse Code", width: 100, field: 'warehousE_CODE'},
    { headerName: "Warehouse Name", width: 150, field: 'warehousE_NAME'},
    { headerName: 'Receipt in Goods in Request ', width: 100, field: 'receipT_IN_GOODS_IN_REQUEST' },
    { headerName: 'Receipt in Gate in', width: 100, field: 'receipT_IN_GATE_IN' },
    { headerName: "Receipt in Weight in", width: 100, field: 'receipT_IN_WEIGHT_IN'},
    //{ headerName: 'Receipt in Dumping', width: 100, field: 'receipT_IN_DUMPING' },
    { headerName: "Receipt in Weight out", width: 150, field: 'receipT_IN_WEIGHT_OUT'},
    { headerName: 'Receipt in Gate out', width: 100, field: 'receipT_IN_GATE_OUT' },
    //{ headerName: "Receipt in Quality in", width: 100, field: 'receipT_IN_QUALITY_IN'},
   // { headerName: "Receipt in Quality in", width: 100, field: 'receipT_IN_QUALITY_IN'},
    { headerName: "Receipt in Stack in", width: 100, field: 'receipT_IN_STACK_IN'},
    { headerName: 'Issue Goods out Request', width: 100, field: 'issuE_GOODS_OUT_REQUEST' },
    { headerName: 'Issue Gate in', width: 100, field: 'issuE_GATE_IN' },
    { headerName: 'Issue Weight in', width: 100, field: 'issuE_WEIGHT_IN' },
    { headerName: 'Issue Weight out', width: 100, field: 'issuE_WEIGHT_OUT' },
    { headerName: 'Issue Stack out', width: 100, field: 'issuE_STACK_OUT' },
    { headerName: 'Issue Gate out', width: 100, field: 'issuE_GATE_OUT' },
  
  ];

 
 
  mothlist: any[];


  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
  ) {


   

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

      
  }
 

  BindDataAG(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyAGDetails);
  }

  BindDataNAG(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyNAGDetails);
  }
  BindDataNAGW(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyNAGWDetails);
  }
  // RI:any;
  // RIS:any;
  // IRSI:any;
  LoadDetails() {
   
    this.showloader = true;
    const req = new InputRequest(); 
if(this.MQC == "AG")
{
    this.MonthlyAGDetails =[];
    req.DIRECTION_ID="41";
    req.TYPEID = "NON_SUBMISSION_TOKENS";
    req.INPUT_01 = "AGRO";

    req.INPUT_02 = "PDS";   
}
else if(this.MQC == "NAG")
{
    this.MonthlyNAGDetails =[]; 
    req.DIRECTION_ID="41";
    req.TYPEID = "NON_SUBMISSION_TOKENS"; 
    req.INPUT_01 = "NON_AGRO";
    req.INPUT_02 = "NON_AGRO";
   
  } 
  else if(this.MQC == "NAGW")
{
    this.MonthlyNAGDetails =[]; 
    req.DIRECTION_ID="41";
    req.TYPEID = "NON_SUBMISSION_TOKENS"; 
    req.INPUT_01 = "AGRO";
    req.INPUT_02 = "WAGON";           
   
  } 
else {
  this.showloader = false;
  return false;
}
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;} 
        if (data.StatusCode == "100") {
        this.pdfbtn = true;
        if(this.MQC == "AG"){
        this.MonthlyAGDetails = data.Details;
        this.gridApi.setRowData(this.MonthlyAGDetails);
        }
        else if(this.MQC == "NAG"){
          this.MonthlyNAGDetails = data.Details;
          this.gridApi.setRowData(this.MonthlyNAGDetails);
          }
          else if(this.MQC == "NAGW"){
            this.MonthlyNAGWDetails = data.Details;
            this.gridApi.setRowData(this.MonthlyNAGWDetails);
            }
    
        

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
  }

  GetDetails() {

    this.isSubmit = true;

    if (this.MonthlyConditionForm.invalid) {
      return false;
    }

    this.MonthlyAGDetails = [];
    this.MonthlyNAGDetails =[];
    this.MonthlyNAGWDetails =[];


    

    this.LoadDetails();

  } 


  MQCChange()
  {
    this.LoadDetails();
  }


  
 

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    if(this.MQC == "AG")
{
    this.MonthlyAGDetails =[];
    req.DIRECTION_ID="41";
    req.TYPEID = "NON_SUBMISSION_TOKENS";
    req.INPUT_01 = "AGRO";
    req.INPUT_02 = "PDS";
}
else if(this.MQC == "NAG")
{
    this.MonthlyNAGDetails =[]; 
    req.DIRECTION_ID="41";
    req.TYPEID = "NON_SUBMISSION_TOKENS";   
    req.INPUT_01 = "NON_AGRO";
    req.INPUT_02 = "";
}
else if(this.MQC == "NAGW")
{
    this.MonthlyNAGDetails =[]; 
    req.DIRECTION_ID="41";
    req.TYPEID = "NON_SUBMISSION_TOKENS";   
    req.INPUT_01 = "AGRO";
    req.INPUT_02 = "WAGON";
}
else{
  return false;
}
    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Conference" + ".pdf";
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
