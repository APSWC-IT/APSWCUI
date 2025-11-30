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
  selector: 'app-proforma-for-let-outs-agreement',
  templateUrl: './proforma-for-let-outs-agreement.component.html',
  styleUrls: ['./proforma-for-let-outs-agreement.component.css']
})
export class ProformaForLetOutsAgreementComponent implements OnInit {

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
  ProformaDetails: any[];
  showloader: boolean = false;
  NgbDateStruct: any;
  pdfbtn: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name And Address Of Warehouse', width: 300, field: 'warehousE_NAME' },
    
    { headerName: "Particulars Of The Depositor ", width: 200,

    children:[
      { headerName: 'Name And Address Of The Depositor', width: 350, field: 'depositeR_ADDRESS' },
      { headerName: 'GST Number(if applicable)', width: 250, field: 'gsT_NO' },
    ]
   
    },
    { headerName: 'G.No', width: 100, field: 'godowN_ID' },
    { headerName: 'Capacity(in Sft)', width: 200,
    children:[
      { headerName: 'In Mts', width: 100,field:'capacitY_MTS'},
      { headerName: 'In Sft', width: 100,field:'capacitY_SFT'},

    ]
  
    },
    { headerName: 'Rate Per Sft', width: 200, field: 'ratE_PER_SFT' },
    { headerName: 'Rebate', width: 150, field: 'rebate' },
    { headerName: 'Date Of Agreement', width: 200, field: 'datE_OF_AGREEMENT' },
    { headerName: 'Utilization Period', width: 200,
    children:[
      { headerName: 'From', width: 100,field:'utilizatioN_PERIOD_FROM'},
      { headerName: 'To', width: 100,field:'utilizatioN_PERIOD_TO'},
    ]
    },
    { headerName: 'Monthly Rent(in Rs.)', width: 200, field: 'monthlY_RENT' },
    { headerName: 'GST Number(if applicable)', width: 250, field: 'gsT_NO' },
  ];
  mothlist: any[];
  LetOutForm: any;
  WHTypelist: any;
  whlist: any;
  isdiv: boolean = true;
  istable: boolean;
  isSubmit: boolean;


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

    this.LetOutForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],
      

    });
    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '537') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');
    }
    else {

      this.isdiv = false;
      this.LoadDetails();
    }

  }



  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.ProformaDetails);

  }
  get qualty() {return this.LetOutForm.controls }

  LoadWarehouses(val)
  {
    this.qualty.Whname.setValue(null);
    // this.qualty.FromDate.setValue(this.datef.format(null));
    // this.qualty.ToDate.setValue(this.datef.format(null));
    this.istable=false;
     this.LoadWhDetails(val);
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
  GetDetails() {

    this.isSubmit = true;

    if (this.LetOutForm.invalid) {
      return false;
    }

    this.ProformaDetails = [];

    if (this.logUserAdmin == "1" || this.logUserrole == '2') {
      if (!this.qualty.WHtype.value) {
        Swal.fire("warning", "Select Warehouse Type", "warning");
        return false;
      }

      if (!this.qualty.Whname.value) {
        Swal.fire("warning", "Select Warehouse Name", "warning");
        return false;
      }
    }

    this.LoadDetails();

  }

 
  LoadDetails() {
    this.ProformaDetails =[];
    this.showloader = true;
    const req = new InputRequest(); 
    req.TYPEID = "LETOUT_PROFORMA_REG";
    req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserrole == '2') ? this.qualty.Whname.value : this.workLocationCode);
    this.service.postData(req, "WarehouseReports33").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.ProformaDetails = data.Details;
        this.gridApi.setRowData(this.ProformaDetails);
        

      }
      else {
        this.pdfbtn = false;
        this.gridApi.setRowData(this.ProformaDetails);
       
      }

    },
      error => console.log(error));


  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  


}
