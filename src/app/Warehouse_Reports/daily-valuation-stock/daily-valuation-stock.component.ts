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
  selector: 'app-daily-valuation-stock',
  templateUrl: './daily-valuation-stock.component.html',
  styleUrls: ['./daily-valuation-stock.component.css']
})
export class DailyValuationStockComponent implements OnInit {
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
  StockDetails:any[];
  showloader: boolean = true;
  pdfbtn:boolean=false;


  
  WHTypelist:any[];
  whlist:any[];
  NgbDateStruct:any;
  isdiv: boolean = false;  
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false},
    { headerName: 'Date', width: 150, field: 'transactioN_DATE'},
    { headerName: 'Name of  the commodity', width: 250, field: 'commodity'},
    { headerName: 'Qty-Received during the day', width: 250, field: 'stacK_IN_BAGS'},
    { headerName: 'Qty-Issued during the day', width: 250, field: 'stacK_OUT_BAGS' }, 
    { headerName: 'Balnce at close of the day', width: 250, field: 'closinG_BALANCE_BAGS'},
    { headerName: 'Rate on date', width: 200, field: 'markeT_RATE_PER_TON'},
    { headerName: 'Total value of the Commodity', width: 250, field: 'markeT_RATE_AMOUNT'},
    { headerName: 'Value of the empty bags', width: 250, field: 'valuE_OF_EMPTY_BAGS'},
    { headerName: 'Total Value', width: 200, field: 'totaL_VALUE'},
    { headerName: 'Non-Hazardous', width: 200, field: 'noN_HAZARDOUS'},
    { headerName: 'Hazardous', width: 200, field: 'hazardous'},
    { headerName: 'Intial AM(T)WHM/AWHM', width: 300, field: 'mT_WHM_AWHM'},
    { headerName: 'Remarks', width: 200, field: 'remarks'},
    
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
      wrapText:true,
      autoHeight:true,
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

  ngOnInit(): void {

     
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({      
      WHtype:[null],
      Whname:[null],
      FromDate: [],
      ToDate: []

    });

    
    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || sessionStorage.getItem("logUserSectionID") == '1')
    {
      this.isdiv=true;
      this.istable=false;
      this.LoadWhDetails('WHTYPE');
      
    }
    else{
      this.istable=true;
      this.isdiv=false;
      this.LoadDetails();

    }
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

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);
    
  }

  LoadDetails() {
    this.StockDetails =[];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02= (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || sessionStorage.getItem("logUserSectionID") == '1')?this.qualty.Whname.value:this.workLocationCode;

    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "GetDailyValuationStock").subscribe(data => {
      this.showloader = false;
      this.istable=true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        
        this.StockDetails = data.Details;
        this.gridApi.setRowData(this.StockDetails);
        this.pdfbtn=true;
       

      }
      else
      {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
        this.pdfbtn=false;

      }

 


    },
      error => console.log(error));
      

  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  Downloadpdf()
  {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID="13";
    req.TYPEID="DAILY_VALUATION";
    req.INPUT_02= (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || sessionStorage.getItem("logUserSectionID") == '1')?this.qualty.Whname.value:this.workLocationCode;

    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Daily_Valuation_Stock"+".pdf";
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

  

  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails=[];
    
    

    if(this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '33' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || sessionStorage.getItem("logUserSectionID") == '1')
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

}
