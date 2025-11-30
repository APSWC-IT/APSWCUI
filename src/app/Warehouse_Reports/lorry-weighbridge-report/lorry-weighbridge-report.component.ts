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
  selector: 'app-lorry-weighbridge-report',
  templateUrl: './lorry-weighbridge-report.component.html',
  styleUrls: ['./lorry-weighbridge-report.component.css']
})
export class LorryWeighbridgeReportComponent implements OnInit {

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
  public showloader: boolean = true;

  WHTypelist:any[];
  whlist:any[];
  NgbDateStruct:any;
  isdiv: boolean = false;  
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn:boolean=false;


  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Name Of the Depositor', width: 200, field: 'namE_OF_THE_DEPOSITER'},
    { headerName: 'Mill Name', width: 300, field: 'milleR_NAME'},

    
    { headerName: 'Truck No', width: 200, field: 'trucK_NO'},
    { headerName: 'Truck Chit No/WayBill No', width: 200, field: 'trucK_CHIT_NO'},
    { headerName: 'Token Number', width: 150, field: 'tokeN_ID'},
    {
      headerName: 'Nature Of Transaction', width: 200,
      children: [
        {
          headerName: 'Receipt',          
          field: 'receipt', 
          cellRenderer: params => {
            return params.value ?  (params.value == "1" ? "Stock-In" : "") : "";
          },
          width: 100 
          

        },
        {
          headerName: 'Issue',
          field: 'issue',    
          cellRenderer: params => {
            return params.value ?  (params.value == "2" ? "Stock-Out" : "") : "";
          },
          width: 100,
                
          
        }
        
      ]
    },  
    // {
    //   headerName: 'Weighment Date', width: 180, field: 'weightiN_DATE',tooltipField: "Weighment Date", headerTooltip: "Weighment Date",
    //   cellRenderer: params => {
    //     // put the value in bold
    //     //return 'Value is **' + params.value  + '**';
    //     return params.value ? (new Date(params.value)).toLocaleDateString() : '';
    //   },
      
    // }, 
    { headerName: 'Weighment Date', width: 180, field: 'weightiN_DATE'},
    { headerName: 'Commodity variety', width: 180, field: 'commoditY_VARIETY'},
    { headerName: 'No of Bags/Units', width: 160, field: 'nO_OF_BAGS'},
    { headerName: 'Weight of Loaded Truck', width: 200, field: 'grosS_WEIGHT'},
    { headerName: 'Weight of Empty Truck', width: 200, field: 'tarE_WEIGHT'},
    { headerName: 'Gross Weight of Commodity', width: 250, field: 'grosS_WEIGHT_COMMODITY'},
    { headerName: 'Tare weight of Gunnies', width: 200, field: 'tarE_WEIGHT_GUNNY'},
    { headerName: 'Net weight of Commodity', width: 150, field: 'neT_WEIGHT'},
    
  ];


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

    this.DepositorForm = this.formBuilder.group({      
      WHtype:[null],
      Whname:[null],
      FromDate: [],
      ToDate: []

    });

    
    if (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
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

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.StockDetails);
    
  }

  LoadDetails() {
    this.StockDetails = [];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02= (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.Whname.value:this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);
    this.service.postData(req, "GetLorryWBRegister").subscribe(data => {
      this.showloader = false;
      this.istable=true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn=true;
        this.StockDetails = data.Details;        
        this.gridApi.setRowData(this.StockDetails);
        
       
      }
      else
      {
        this.pdfbtn=false;
        //Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
        

      }




    },
      error => console.log(error));
      

  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv(

      {
        shouldRowBeSkipped: function(node, api, context) {
            // skip every data row
            return true;
        },
    }
    );

  //   gridOptions.api.exportDataAsCsv({
  //     shouldRowBeSkipped: function(node, api, context) {
  //         // skip every data row
  //         return true;
  //     },
  // });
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


  
  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails=[];
    

    if(this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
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
     
      // if(this.qualty.FromDate.value)  
      // {
      //   if(!this.qualty.ToDate.value)
      //   {
      //     Swal.fire("warning","Please Select To Date","warning");
      //   return false;
      //   }
      //   if (this.datef.GreaterEqualDate(this.qualty.FromDate.value, this.qualty.ToDate.value)) {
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
  
 minDate: string;
 getCurrentDate(): Date {
     return new Date();
 }


  Downloadpdf()
  {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID="13";
    req.TYPEID="LORRY_WEIGHBRIDGE_REG";
    req.INPUT_02= (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.Whname.value:this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Lorry_Weighbridge_Reg"+".pdf";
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