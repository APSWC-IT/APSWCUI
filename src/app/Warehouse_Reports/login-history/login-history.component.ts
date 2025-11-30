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
  selector: 'app-login-history',
  templateUrl: './login-history.component.html',
  styleUrls: ['./login-history.component.css']
})
export class LoginHistoryComponent implements OnInit {

 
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
  StockDetails: any[];
  showloader: boolean = true;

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
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Employee Code ', width: 190, field: 'emP_CODE' },
    { headerName: 'Employee Name', width: 190, field: 'emP_NAME' },
    { headerName: 'IP Address', width: 190, field: 'iP_ADDRESS' },
    { headerName: 'Login Time', width: 190, field: 'logiN_TIME' },
    { headerName: 'LogOut Time', width: 190, field: 'logouT_TIME' },
   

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
  }

  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({
      Employee: [null],
      FromDate: [],
      ToDate: []

    }); 
     

      if (this.logUserAdmin == '1') {
        this.isdiv = true;
        this.istable = false;
        this.LoadEmployee();
  
      }
      else {
        this.istable = true;
        this.isdiv = false;
        this.LoadDetails(); 
  
      }
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);

  }
  LoadEmployee() {

    this.showloader = true;
    const req = new InputRequest();  
    
    this.service.getData("GetEmpList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        
          this.WHTypelist = data.Details;
       
      }

    },
      error => console.log(error));


  }
 
 

  LoadDetails() {
    this.StockDetails = [];
    this.showloader = true;
    const req = new InputRequest();  
 if(!this.qualty.Employee.value)
  req.INPUT_01=this.logUserName;
 else
 req.INPUT_01=this.qualty.Employee.value;
    
     
    req.INPUT_02 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_03 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "GetLoginHistory").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.StockDetails = data.Details;
        
        this.gridApi.setRowData(this.StockDetails);
        //console.log(this.StockDetails);

      }
      else {
        this.pdfbtn = false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
        
      }




    },
      error => console.log(error));


  }

  


  get qualty() { return this.DepositorForm.controls; }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails = [];


   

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
