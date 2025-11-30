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
  selector: 'app-porforma-for-hired-godown',
  templateUrl: './porforma-for-hired-godown.component.html',
  styleUrls: ['./porforma-for-hired-godown.component.css']
})
export class PorformaForHiredGodownComponent implements OnInit {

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
  HiredRentDetails: any[];
  showloader: boolean = false;
  NgbDateStruct: any;
  pdfbtn: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    //{ headerName: 'G.No', width: 100, field: 'warehousE_NAME' },
    
    { headerName: "Particulars Of The Godown Owner", width: 200,

    children:[
      { headerName: 'Name Of The Godown Owner/Properitor', width: 350, field: 'namE_OF_WAREHOUSE' },
      { headerName: 'Name Of The Bank', width: 200, field: 'banK_NAME' },
      { headerName: 'Account Number', width: 200, field: 'accounT_NUMBER' },
      { headerName: 'IFSC Code', width: 150, field: 'ifsC_CODE' },
      //{ headerName: 'PAN Number', width: 150, field: '' },
      //{ headerName: 'GST Number(if applicable)', width: 200, field: '' },
    ]
   
    },
    { headerName: 'Godown Area(in Sft)', width: 200, field: 'godowN_AREA_SFT' },
    { headerName: 'Actual Capacity(in Sft)', width: 200, field: 'actuaL_CAPACITY' },
    { headerName: 'Date Of Occupation', width: 200, field: 'datE_OF_OCCUPATION' },
   // { headerName: 'Date Of Vacation', width: 150, field: '' },
    { headerName: 'Utility Capacity(in Sft)', width: 200, field: 'utilizeD_CAPACITY' },
    { headerName: 'Month/Year', width: 150, field: 'month' },
    { headerName: 'Godown Rent', width: 150, field: 'godowN_RENT' },
    { headerName: 'GST', width: 100, field: 'gst' },
    { headerName: 'Total(Rent+GST)', width: 200, field: 'renT_GST' },
    { headerName: 'IT(TDS)', width: 150, field: 'iT_TDS' },
    { headerName: 'TDS on GST(2%)', width: 200, field: 'tdS_ON_GST_2_PERCENT' },
    { headerName: 'Net Payment(Total Rent-IT TDS-TDS(2%)', width: 300, field: 'neT_PAYMENT' },
  ];
  mothlist: any[];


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
    this.LoadDetails();

  }


  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.HiredRentDetails);

  }

 
  LoadDetails() {
    this.HiredRentDetails =[];
    this.showloader = true;
    const req = new InputRequest(); 
    req.TYPEID = "HIRED_GODOWN_RENT";
    this.service.postData(req, "GetImprest").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.HiredRentDetails = data.Details;
        this.gridApi.setRowData(this.HiredRentDetails);
        

      }
      else {
        this.pdfbtn = false;
        this.gridApi.setRowData(this.HiredRentDetails);
       
      }

    },
      error => console.log(error));


  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  


}
