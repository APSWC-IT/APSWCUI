import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { EMPButtonRendererComponent } from 'src/app/custome-directives/Empbutton-renderer.component';

@Component({
  selector: 'app-issue-circulars',
  templateUrl: './issue-circulars.component.html',
  styleUrls: ['./issue-circulars.component.css']
})
export class IssueCircularsComponent implements OnInit { 
 
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  worklocationtype: string = sessionStorage.getItem("logUserworkLocationtype");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");

  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails: any[];
  showloader: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: 'S No',unSortIcon: false, width: 60, cellStyle: { 'text-align': "Left" }, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
  
    { headerName: 'Section Name', width: 200,cellStyle: { 'text-align': "Left" }, field: 'sectioN_NAME' },
    { headerName: 'Subject', width: 700, cellStyle: { 'text-align': "Left" },field: 'circulaR_SUBJECT' },
    { headerName: 'Circular Number', width: 250,cellStyle: { 'text-align': "Left" }, field: 'circulaR_NUM' },
    { headerName: 'Date of Issue', width: 200,cellStyle: { 'text-align': "Left" }, field: 'datE_OF_POSTING' },
    // {
    //   headerName: 'Action',unSortIcon: false, width: 200,   floatingFilter: false, cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     // btnEdit: 'SR',
    //     // btnView: 'View',
    //     // btnHistory: 'History',
    //     viewClick: this.ViewEmployee.bind(this),
     

    //   },


      {
        headerName: 'Document',unSortIcon: false, width: 100,   field: 'circulaR_NUM', cellRenderer: 'buttonRenderer', floatingFilter: false,
        cellStyle: { 'text-align': "Left" },
        cellRendererParams: {
         // editClick: this.EditHolidayMaster.bind(this),
          viewClick: this.ViewEmployee.bind(this),
          //historyClick: this.HistoryHolidayrow.bind(this),
        },

    },

   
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
      filter: true,
      floatingFilter: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };



    this.frameworkComponents = {
      buttonRenderer: EMPButtonRendererComponent,

    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };


  }

  

  ngOnInit(): void {    
this.CircularChange("T");   
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);

  }
  ViewEmployee(row) {
    const data = row.rowData;  
    this.CircularView(data)
  }
  CircularChange(val)
  {      
    this.StockDetails=[];
    const req = new InputRequest();    
    req.TYPEID='CIRCULAR_SECTIONS';      
    if(val=="T")
    {
      let today: Date= new Date();
      let CurrentDt: string = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
      req.INPUT_01 =CurrentDt;
      
    }

    req.INPUT_02 =this.worklocationtype;
    this.service.postData(req, "Circulars").subscribe(data => {      
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning');
       this.router.navigate(['/Login']); return; }
        if (data.StatusCode == "100") {
          this.StockDetails=data.Details;
          this.gridApi.setRowData(this.StockDetails);
      }      
      else
      {        
        this.gridApi.setRowData(this.StockDetails);
        }
        
    },
      error => console.log(error));
  }

  hrefdata:any;
CircularView(data)
{
   this.hrefdata= data.pagE_UPLOAD.replace('wwwroot','https://uatapswc.ap.gov.in/apswcapp')
  window.open(this.hrefdata, '_blank');
}

reloadCurrentRoute() {
  let currentUrl = this.router.url;
  this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
    this.router.navigate([currentUrl]);
  });
}

} 
