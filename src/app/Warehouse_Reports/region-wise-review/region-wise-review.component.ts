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
  selector: 'app-region-wise-review',
  templateUrl: './region-wise-review.component.html',
  styleUrls: ['./region-wise-review.component.css']
})
export class RegionWiseReviewComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");

  gridApi: any;
  gridApi1:any;
  gridColumnApi: any;
  gridColumnApi1:any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails: any[];
  StockDetails1: any[];
  showloader: boolean = true;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn: boolean = false;
  status=1;
  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    
    //{ headerName: "Region Code", width: 150, field: 'regioN_CODE' },
    {
      headerName: 'Region Name', width: 100, field: 'region',  onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "RegionName", headerTooltip: "region"
    },
    
    { headerName: " Capacity", width: 150, field: '' ,
    children: [
      { headerName: "Total Capacity", width: 150, field: 'totaL_CAPACITY' },
     { headerName: "Total Occupancy", width: 150, field: 'totaL_OCCUPANCY' },
     { headerName: "Vacent", width: 150, field: 'unreserveD_CAPACITY' },
    
    ]
        },
     { headerName: " Quantity", width: 150, field: '' ,
children: [
    
    { headerName: " Total Receipt Quantity", width: 150, field: 'totaL_RECEIPT_QUANTITY' },
    { headerName: " Total Issue Quantity", width: 150, field: 'totaL_ISSUES_QUANTITY',},

  ]
},
    { headerName: " Stock Insurance ", width: 150, field: '' ,
children:[
  { headerName: 'Hazardous Value', width: 150, field: 'haZ_INSURANCE_VALUE' },
  { headerName: 'Non-Hazardous Value', width: 150, field: 'nhaZ_INSURANCE_VALUE' },
]
},


    { headerName: "Period Quantity Examination", width: 150, field: '', 
children: [
  { headerName:"Total Schedule", width: 150, field: 'scheduled' },
    { headerName: 'Schedule Completed', width: 150, field: 'completed' },
    { headerName: "Schedule Pending", width: 150, field: 'pending' },
    

]
    },
   
  { headerName: "Chemical Stock Position", width: 150, field: '' ,
  children:[
    { headerName: 'Aluminium Phosphide', width: 150, field: 'aluminiuM_PHOSPHIDE' },
    { headerName: 'Deltamethrin', width: 200, field: 'deltamethrin' },
    { headerName: 'Malathion', width: 150, field: 'malathion'}
  ]
  
  },

   // { headerName: "Weight(MT's)", width: 150, field: 'regioN_CODE' },
   
    
   
    
   
  ];


  
  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    
    { headerName: "Region Name", width: 150, field: 'region' },
    { headerName: "Warehouse Name", width: 150, field: 'warehousE_NAME' },
   
   
    { headerName: " Capacity", width: 150, field: '' ,
    children: [
      { headerName: "Total Capacity", width: 150, field: 'totaL_CAPACITY' },
     { headerName: "Total Occupancy", width: 150, field: 'totaL_OCCUPANCY' },
     { headerName: "Vacent", width: 150, field: 'unreserveD_CAPACITY' },
    
    ]
        },
     { headerName: " Quantity", width: 150, field: '' ,
children: [
    
    { headerName: " Total Receipt Quantity", width: 150, field: 'totaL_RECEIPT_QUANTITY' },
    { headerName: " Total Issue Quantity", width: 150, field: 'totaL_ISSUES_QUANTITY',},

  ]
},
    { headerName: " Stock Insurance ", width: 150, field: '' ,
children:[
  { headerName: 'Hazardous Value', width: 150, field: 'haZ_INSURANCE_VALUE' },
  { headerName: 'Non-Hazardous Value', width: 150, field: 'nhaZ_INSURANCE_VALUE' },
]
},


    { headerName: "Period Quantity Examination", width: 150, field: '', 
children: [
  { headerName:"Total Schedule", width: 150, field: 'scheduled' },
    { headerName: 'Schedule Completed', width: 150, field: 'completed' },
    { headerName: "Schedule Pending", width: 150, field: 'pending' },
    

]
    },
   
  { headerName: "Chemical Stock Position", width: 150, field: '' ,
  children:[
    { headerName: 'Aluminium Phosphide', width: 150, field: 'aluminiuM_PHOSPHIDE' },
    { headerName: 'Deltamethrin', width: 200, field: 'deltamethrin' },
    { headerName: 'Malathion', width: 150, field: 'malathion'}
  ]
  
  },

   // { headerName: "Weight(MT's)", width: 150, field: 'regioN_CODE' },
   
    
   
    
   
  ];
  dep: any;
  rowseledted: {};
  isTable: boolean;
  token: string;
  Bkdiv: boolean;
 
  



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
      WHtype: [null],
      Whname: [null],
      FromDate: [null],
      ToDate: [null]

    });


    if (this.logUserAdmin == "1" ||  this.logUserrole == '33' ||  this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');

    }
    else {
      this.istable = true;
      this.isdiv = false;
      this.LoadDetails();
       

    }

    this.LoadDetails();
     
  }
  


  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);

  }

  
  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    //this.LoadDetails1();
    params.api.setRowData(this.StockDetails1);

  }
  makeCellClicked(event) {
  
   this.LoadDetails1(event.node.data.regioN_CODE);
   this.status=2;
  }
  Back()
  {
    this.status=1;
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

  LoadDetails() {
    this.StockDetails = [];
    this.showloader = true;
    this.status=1;
    const req = new InputRequest();  
    req.TYPEID='REGION_WISE_REVIEW_GET';
    req.DIRECTION_ID='37';
    req.INPUT_02 = this.datef.format(this.qualty.ToDate.value);

    
    //req.INPUT_01 = 'REGION';
    //req.INPUT_02 = (this.logUserAdmin == "1" ||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;

    
    
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        

        this.StockDetails = data.Details;
        console.log(this.StockDetails);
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
  LoadDetails1(val: string) {
    this.StockDetails1 = [];
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID='WAREHOUSE_WISE_REVIEW_GET';
    req.DIRECTION_ID='37';
    req.INPUT_01 =val;
    
    req.INPUT_02 = this.datef.format(this.qualty.ToDate.value);
    //req.INPUT_02 = (this.logUserAdmin == "1" ||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;

    
    
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        

        this.StockDetails1 = data.Details;
        console.log(this.StockDetails1);
        this.gridApi1.setRowData(this.StockDetails1);
        
        
      }
      else {
        this.pdfbtn = false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi1.setRowData(this.StockDetails1);
        
      }




    },
      error => console.log(error));


  }


  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

      this.LoadDetails();
      
    }




  


  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "IMPREST_REGISTER";


    req.INPUT_02 = (this.logUserAdmin == "1" ||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;

    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "ImprestReg" + ".pdf";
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

