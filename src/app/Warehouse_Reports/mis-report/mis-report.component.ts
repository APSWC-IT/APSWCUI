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
  selector: 'app-mis-report',
  templateUrl: './mis-report.component.html',
  styleUrls: ['./mis-report.component.css']
})
export class MISReportComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  
  public defaultColDef;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefsWHS = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME' },
    { headerName: 'Depositor Name', width: 150, field: 'registratioN_NAME' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    { headerName: 'Variety Name', width: 150, field: 'varietY_NAME' },
    { headerName: 'Grade Name', width: 150, field: 'gradE_NAME' },
    { headerName: 'Crop Year', width: 150, field: 'croP_YEAR' },
    { headerName: 'Closing Bags', width: 150, field: 'closinG_BAGS' },
    { headerName: 'Closing Weight', width: 150, field: 'closinG_WEIGHT' },
   // { headerName: 'Commodity code', width: 150, field: 'commoditY_CODE' },
   // { headerName: 'Grade ID', width: 150, field: 'gradE_ID' },
    //{ headerName: 'Registration ID', width: 150, field: 'registratioN_ID' },
   // { headerName: 'Variety ID', width: 150, field: 'varietY_ID' },
   // { headerName: 'Warehouse Code', width: 150, field: 'warehousE_CODE' },
  ];

  columnDefsGWS = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME' },
    { headerName: 'Godown  Name', width: 150, field: 'godowN_NAME' },
    { headerName: 'Compartment Name', width: 150, field: 'compartmenT_NAME' },
    { headerName: 'Depositor Name', width: 150, field: 'registratioN_NAME' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    { headerName: 'Variety Name', width: 150, field: 'varietY_NAME' },
    { headerName: 'Grade Name', width: 150, field: 'gradE_NAME' },
    { headerName: 'Crop Year', width: 150, field: 'croP_YEAR' },
    { headerName: 'Closing Bags', width: 150, field: 'closinG_BAGS' },
    { headerName: 'Closing Weight', width: 150, field: 'closinG_WEIGHT' },

   // { headerName: 'Commodity code', width: 150, field: 'commoditY_CODE' },
   // { headerName: 'Grade ID', width: 150, field: 'gradE_ID' },
    //{ headerName: 'Registration ID', width: 150, field: 'registratioN_ID' },
   // { headerName: 'Variety ID', width: 150, field: 'varietY_ID' },
   // { headerName: 'Warehouse Code', width: 150, field: 'warehousE_CODE' },
  ];

  
  columnDefsCWS = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME' },
    { headerName: 'Compartment Name', width: 150, field: 'compartmenT_NAME' },
    { headerName: 'Stack Name', width: 150, field: 'stacK_NAME' },
    { headerName: 'Depositor Name', width: 150, field: 'registratioN_NAME' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    { headerName: 'Variety Name', width: 150, field: 'varietY_NAME' },
    { headerName: 'Grade Name', width: 150, field: 'gradE_NAME' },
    { headerName: 'Crop Year', width: 150, field: 'croP_YEAR' },
    { headerName: 'Closing Bags', width: 150, field: 'closinG_BAGS' },
    { headerName: 'Closing Weight', width: 150, field: 'closinG_WEIGHT' },
   // { headerName: 'Commodity code', width: 150, field: 'commoditY_CODE' },
   // { headerName: 'Grade ID', width: 150, field: 'gradE_ID' },
    //{ headerName: 'Registration ID', width: 150, field: 'registratioN_ID' },  
   // { headerName: 'Variety ID', width: 150, field: 'varietY_ID' },
   // { headerName: 'Warehouse Code', width: 150, field: 'warehousE_CODE' },
  ];

  columnDefsSWS = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME' },
    { headerName: 'Compartment Name', width: 150, field: 'compartmenT_NAME' },
    { headerName: 'Stack Name', width: 150, field: 'stacK_NAME' },
    { headerName: 'Depositor Name', width: 150, field: 'registratioN_NAME' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    { headerName: 'Variety Name', width: 150, field: 'varietY_NAME' },
    { headerName: 'Grade Name', width: 150, field: 'gradE_NAME' },
    { headerName: 'Crop Year', width: 150, field: 'croP_YEAR' },
    { headerName: 'Closing Bags', width: 150, field: 'closinG_BAGS' },
    { headerName: 'Closing Weight', width: 150, field: 'closinG_WEIGHT' },
   // { headerName: 'Commodity code', width: 150, field: 'commoditY_CODE' },
   // { headerName: 'Grade ID', width: 150, field: 'gradE_ID' },
    //{ headerName: 'Registration ID', width: 150, field: 'registratioN_ID' },  
   // { headerName: 'Variety ID', width: 150, field: 'varietY_ID' },
   // { headerName: 'Warehouse Code', width: 150, field: 'warehousE_CODE' },
  ];
 
 
  WarehouseDetails: any[];
  GodownDetails: any[];
  CompartmentDetails: any[];
  StackDetails: any[];
  istable: boolean;
  public icons;
  gridApi: any;
  gridColumnApi: any;
  MonthlyMGLRDetails: any[];
  frameworkComponents: any;
  public components;
  pdfbtn: boolean = false;
  showloader: boolean = false;
  MQC: any;
  MonthlyConditionForm: FormGroup;
  isSubmit: boolean = false;
Godownlist: any;
Compartlist: any;
Stacklist: any;


  gridColumnApi3: any;
  gridApi3: any;
  gridApi2: any;
  gridColumnApi2: any;
  gridApi1: any;
  gridColumnApi1: any;
  isdiv: boolean =false;

  get Main() { return this.MonthlyConditionForm.controls; }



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

    this.MonthlyConditionForm = this.formBuilder.group({
      date: [null],
      sp:[null],
      Godown: [null],
      Compart: [null],
      Stack: [null],
      Whname:[null],
      WHtype:[null],

    });
    

    this.LoadGodowns();
    this.LoadCompartment('Compart');
    this. LoadStack('Stack');






    if (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');

    }
    else {
      this.istable = true;
      this.isdiv = false;

    }

  }

  WHTypelist: any[];
  whlist: any[];
  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.Main.WHtype.value;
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
    this.Main.Whname.setValue(null);
    this.istable = false;
    this.LoadWhDetails(val);
}
MQCChange()
{
  //this.MonthlyConditionForm.reset();
  this.Main.date.setValue(null);
  this.Main.Godown.setValue(null);
  this.Main.Compart.setValue(null);
  this.Main.Stack.setValue(null);
  this.Main.Whname.setValue(null);
  this.Main.WHtype.setValue(null);
}

LoadRequiredFields()
{
  this.LoadGodowns();
  this.LoadCompartment('Compart');
  this. LoadStack('Stack');
}
  BindDataWHS(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.WarehouseDetails);
  }

  
  BindDataGWS(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    params.api.setRowData(this.GodownDetails);
  }

  
  BindDataCWS(params) {
    this.gridApi2 = params.api;
    this.gridColumnApi2= params.columnApi;
    params.api.setRowData(this.CompartmentDetails);
  }

  
  BindDataSWS(params) {
    this.gridApi3 = params.api;
    this.gridColumnApi3 = params.columnApi;
    params.api.setRowData(this.StackDetails);
  }


  GetDetails() {

    this.isSubmit = true;

    if (this.MonthlyConditionForm.invalid) {
      return false;
    }
    
    if (this.Main.date.value) {
      if (!this.Main.date.value) {
        Swal.fire("warning", "Please Select To Month", "warning");
        return false;
      }
    }

    this.LoadDetails();

  }


 LoadGodowns( ) {

  this.Godownlist = [];
  this.showloader = true;
  const req = new InputRequest();  
  req.INPUT_01 = "Godown";
  req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;    req.INPUT_03 = this.Main.Godown.value;
  this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.Godownlist = data.Details;
    }
  },
    error => console.log(error));
}

LoadCompartment(val) {
  
  this.Compartlist = [];
  this.Main.Compart.setValue('');
  this.Main.Stack.setValue('');
  this.showloader = true;
  const req = new InputRequest();  
  req.INPUT_01 = val;
  req.INPUT_02 =  (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;    req.INPUT_03 = this.Main.Godown.value;
  req.INPUT_03 = this.Main.Godown.value;
  this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.Compartlist = data.Details;
    }

  },
    error => console.log(error));

}

LoadStack(val) {
  this.Main.Stack.setValue('');
  this.Stacklist = [];
  this.showloader = true;
  const req = new InputRequest();  
  req.INPUT_01 = val;
  req.INPUT_02 =  (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;    req.INPUT_03 = this.Main.Godown.value;
  req.INPUT_03 = this.Main.Godown.value;
  req.INPUT_04 = this.Main.Compart.value;
  
  this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.Stacklist = data.Details;

    }

  },
    error => console.log(error));


}



 LoadDetails() {
  debugger

  this.showloader = true;
  const req = new InputRequest();
  if (this.Main.sp.value == "WHS") {
    this.WarehouseDetails = [];
    req.DIRECTION_ID = "48";
    req.TYPEID = "WH_VARIETY_WISE_REPORT";
    req.INPUT_09 =  this.datef.format(this.Main.date.value);
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;  }
  else if (this.Main.sp.value == "GWS") {
    this.GodownDetails = [];
    req.DIRECTION_ID = "48";
    req.TYPEID = "WH_GODOWN_WISE_REPORT";
    req.INPUT_09 =  this.datef.format(this.Main.date.value);
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;    
    req.INPUT_03 = this.Main.Godown.value;
  }
  else if (this.Main.sp.value == "CWS") {
    this.CompartmentDetails = [];
    req.DIRECTION_ID = "48";
    req.TYPEID = "WH_COMPARTMENT_WISE_REPORT";
    req.INPUT_09 =  this.datef.format(this.Main.date.value);
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;    req.INPUT_03 = this.Main.Godown.value;
    req.INPUT_04 = this.Main.Compart.value;


  }
  else if (this.Main.sp.value == "SWS") {
    this.StackDetails=[];
    req.DIRECTION_ID = "48";
    req.TYPEID = "WH_STACK_WISE_REPORT";
    req.INPUT_09 =  this.datef.format(this.Main.date.value);
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;    req.INPUT_03 = this.Main.Godown.value;
    req.INPUT_04 = this.Main.Compart.value;
    req.INPUT_05 = this.Main.Stack.value;

  }
  
  else {
    this.showloader = false;
    return false;
  }
  this.service.postData(req, "MIS48").subscribe(data => {
    this.showloader = false;
    this.istable = true;
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
      this.pdfbtn = true;
      if (this.Main.sp.value == "WHS") {
        this.WarehouseDetails = data.Details;
        this.gridApi.setRowData(this.WarehouseDetails);
      }
      else if (this.Main.sp.value == "GWS") {
        this.GodownDetails = data.Details;
        this.gridApi1.setRowData(this.GodownDetails);
      }
      else if (this.Main.sp.value == "CWS") {
        this.CompartmentDetails = data.Details;
        this.gridApi2.setRowData(this.CompartmentDetails);
      }

      else if (this.Main.sp.value == "SWS") {
        this.StackDetails = data.Details;
        this.gridApi3.setRowData(this.StackDetails);
      }
     


    }
    else {
      this.pdfbtn = false;
      if (this.Main.sp.value == "WHS") {
        this.gridApi.setRowData(this.WarehouseDetails);
      }
      else if (this.Main.sp.value == "GWS") {
        this.gridApi1.setRowData(this.GodownDetails);
      }
      else if (this.Main.sp.value == "CWS") {
        this.gridApi2.setRowData(this.CompartmentDetails);
      }

      else if (this.Main.sp.value == "SWS") {
        this.gridApi3.setRowData(this.StackDetails);
      }
      //this.gridApi.setRowData(this.WarehouseDetails);

    }

  },
    error => console.log(error));


}

  
  ExportToExcel() {
    if (this.Main.sp.value == "WHS") {
      this.gridApi.exportDataAsCsv();
    }
    else if (this.Main.sp.value == "GWS") {
      this.gridApi1.exportDataAsCsv();
    }
    else if (this.Main.sp.value == "CWS") {
      this.gridApi2.exportDataAsCsv();
    }
    else if (this.Main.sp.value == "SWS") {
      this.gridApi3.exportDataAsCsv();
    }
    
  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();
    if (this.Main.sp.value == "WHS") {
      this.WarehouseDetails = [];
      req.DIRECTION_ID = "48";
      req.TYPEID = "WH_VARIETY_WISE_REPORT";
      req.INPUT_09 =  this.datef.format(this.Main.date.value);
      req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;  }
    else if (this.Main.sp.value == "GWS") {
      this.GodownDetails = [];
      req.DIRECTION_ID = "48";
      req.TYPEID = "WH_GODOWN_WISE_REPORT";
      req.INPUT_09 =  this.datef.format(this.Main.date.value);
      req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;    
      req.INPUT_03 = this.Main.Godown.value;
    }
    else if (this.Main.sp.value == "CWS") {
      this.CompartmentDetails = [];
      req.DIRECTION_ID = "48";
      req.TYPEID = "WH_COMPARTMENT_WISE_REPORT";
      req.INPUT_09 =  this.datef.format(this.Main.date.value);
      req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;    req.INPUT_03 = this.Main.Godown.value;
      req.INPUT_04 = this.Main.Compart.value;
  
  
    }
    else if (this.Main.sp.value == "SWS") {
      this.StackDetails=[];
      req.DIRECTION_ID = "48";
      req.TYPEID = "WH_STACK_WISE_REPORT";
      req.INPUT_09 =  this.datef.format(this.Main.date.value);
      req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.Main.Whname.value : this.workLocationCode;    req.INPUT_03 = this.Main.Godown.value;
      req.INPUT_04 = this.Main.Compart.value;
      req.INPUT_05 = this.Main.Stack.value;
  
    }
    
    else {
      this.showloader = false;
      return false;
    }

    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = req.TYPEID + ".pdf";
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

  minDate: string;
  getCurrentDate(): Date {
    return new Date();
  }

 
}
