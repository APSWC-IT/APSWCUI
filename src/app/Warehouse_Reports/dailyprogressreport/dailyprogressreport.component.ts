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
  selector: 'app-dailyprogressreport',
  templateUrl: './dailyprogressreport.component.html',
  styleUrls: ['./dailyprogressreport.component.css']
})
export class DailyprogressreportComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");

  gridApi: any;
  gridColumnApi: any;

  
  levelgridApi: any;
  levelgridColumnApi: any;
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
  level: any = 1;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Region Name', width: 150, field: 'region' },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME' },    
    { headerName: 'District Name', width: 150, field: 'districT_NAME' },
    { headerName: 'Total Capacity', width: 150, field: 'capacity' },
    { headerName: 'Reserved & Occupied', width: 150, field: 'reserved_Occupied' },
    { headerName: 'Warehouse Manager Name', width: 180, field: 'warehousE_MANAGER' },
    {
      headerName: 'Stock Transactions', width: 300,
      children: [
        { headerName: 'Receipt In', field: 'receipT_IN',onCellClicked: this.makeCellClicked.bind(this,'1')
        , cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';
         }
        },
        { headerName: 'Receipt Out', field: 'receipT_OUT',onCellClicked: this.makeCellClicked.bind(this,'2')
        , cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';
         }
        },
        
        
      ]
    },   
   
  ];

  LevelcolumnDefs=[
    
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Region Name', width: 150, field: 'region' },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME' },    
    { headerName: 'District Name', width: 150, field: 'districT_NAME_ENG' },
    { headerName: 'Depositor Name', width: 150, field: 'name' },
    { headerName: 'Godown Name', width: 150, field: 'godowN_NAME' },
    { headerName: 'Compartment Name', width: 150, field: 'compartmenT_NAME' },    
    { headerName: 'Stack Name', width: 150, field: 'stacK_NAME' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },    
    { headerName: 'No Of Bags', width: 150, field: 'nO_OF_BAGS' },
    { headerName: 'Weight', width: 150, field: 'weight' },
    
  ]

 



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
      wrapText: true,
      autoHeight: true,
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
      WHtype: [null],
      Whname: [null],
      FromDate: [],
      ToDate: []

    });


    if (this.logUserAdmin == "1" ||  this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');

    }
    else {
      this.istable = true;
      this.isdiv = false;
      this.LoadDetails(null);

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

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);

  }

  
  levelBindData(params) {
    this.levelgridApi = params.api;
    this.levelgridColumnApi = params.columnApi;

    
  }


  makeCellClicked(type: any,event) {
    this.level=2;
    if (event.node.selected == true) {
      this.workLocationCode=event.node.data.warehousE_CODE;
      this.LoadDetails(type);

    }
  }

  
  LoadDetails(val) {
    this.StockDetails =[];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02 = this.level==2? this.workLocationCode:((this.logUserrole == "33" ||this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')? this.qualty.Whname.value : this.workLocationCode);
    req.INPUT_03 = this.level==2?val:null;    
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "GetDailyProgressReport").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.StockDetails = data.Details;
        if(this.level==1)
        {
        this.gridApi.setRowData(data.Details);  
        }
        else if(this.level==2)
        {
          this.levelgridApi.setRowData(data.Details);  
        }




      }
      else {
        this.pdfbtn = false;
       //Swal.fire('warning', data.StatusMessage, 'warning');
       if(this.level==1)
       {
       this.gridApi.setRowData(this.StockDetails);  
       }
       else if(this.level==2)
       {
         this.levelgridApi.setRowData(this.StockDetails);  
       }

        

      }




    },
      error => console.log(error));


  }



  Back() {

    let i = this.level;
    i--;
    this.level = i;
    this.LoadDetails(null);

   
  }


  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];


    if (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38'){
      // if (!this.qualty.WHtype.value) {
      //   Swal.fire("warning", "Select Warehouse Type", "warning");
      //   return false;
      // }

      // if (!this.qualty.Whname.value) {
      //   Swal.fire("warning", "Select Warehouse Name", "warning");
      //   return false;
      // }
      if (!this.qualty.FromDate.value) {
       
        Swal.fire("warning", "Please Select From Date", "warning");
        return false;
      }
      if (!this.qualty.ToDate.value) {
        Swal.fire("warning", "Please Select To Date", "warning");
        return false;
      }
      // if (this.datef.GreaterDate(this.qualty.FromDate.value, this.qualty.ToDate.value)) {
      //   Swal.fire('warning', "To Date Should be greater than From Date", 'warning');
      //   return false;
      // }


      if (this.DepositorForm.invalid) {
        return false;
      }
      this.LoadDetails(null);

    }
    else {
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

      this.LoadDetails(null);

    }




  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "";
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == "33" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Daily_Transaction_Reg" + ".pdf";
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
