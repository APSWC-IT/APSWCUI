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
  selector: 'app-payroll-master',
  templateUrl: './payroll-master.component.html',
  styleUrls: ['./payroll-master.component.css']
})
export class PayrollMasterComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  public defaultColDef: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];
  frameworkComponents: any;
  public components;
  public icons;
  showloader: boolean = true;
  PayrollMasterForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;


  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn: boolean = false;
  mothlist: any[];
  yearlist: any[];

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },    
 
    { headerName: 'Employee Name', width: 150, field: 'emP_NAME',headerCheckboxSelection: true,headerCheckboxSelectionFilteredOnly: true,checkboxSelection: true,onCellClicked: this.makeCellClicked.bind(this),
    cellRenderer: function (params) {
      return '<u style="color:blue">' + params.value + '</u>';
    },
    tooltipField: "Employee Name", headerTooltip: "Employee Name", },
    { headerName: 'Employee Code', width: 120, field: 'emP_CODE' },
    { headerName: 'Location', width: 150, field: 'worK_LOCATION' }, 
    { headerName: "Designation", width: 150, field: 'designation' },
   
  


  ]; 
  selemp: string;
  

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

    this.PayrollMasterForm = this.formBuilder.group({
      Header:  ['', Validators.required],
      WorkLocType: ['', Validators.required],
      Value: ['', Validators.required],
      


    });
    this. LoadHeaders();
    this.LoadDetails();
    

  }
  WorkLocType:any;
  dist: any = ['Head Office', 'Region Office', 'Ware House'];
  worklocationchange() {
    this.LoadDetails();
  }

  getSelectedRows(): void {
    const selectedNodes = this.agGrid.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.selemp = selectedData.map(node => `${node.emP_CODE}`).join(',');
    

  }

  makeCellClicked(event) {
    this.getSelectedRows();
      }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.EmployeeDetails);

  }
  Headers:any[];
  Headerchange()
  {
    this.selemp="";
    this.EmployeeDetails = [];
    this.work.WorkLocType.setValue(null);
    this.work.Value.setValue('');
  }
  LoadHeaders() {
    this.showloader = false;
    const req = new InputRequest();  
    //this.StockDetails = [];
    req.TYPEID="SAL_HEADS_MASTER"
    //req.
    this.service.postData(req,"PayRollHeaders").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Headers = data.Details;

      }

    },
      error => console.log(error));
  }
  // Headerchange(i) {
  //   this.locations = [];SAL_PER_INS, I
  //   this.locationtypeid = '';
  //   this.sectionshow=false;
  //   this.work.controls[i].patchValue({

  //     LocationName: null,
  //     SectionName: null,

  //   });
  // }

  EmployeeDetails:any;
  LoadDetails() {
    this.selemp="";
    this.showloader = false;
    //this.worksubmi = true;

   

    //this.StockDetails = [];

    
      if (!this.work.Header.value) {
        Swal.fire("warning", "Select Header ", "warning");
        return false;
      }

      if (!this.work.WorkLocType.value) {
        Swal.fire("warning", "Select WorkLocType ", "warning");
        return false;
      }
    
   
 
    const req = new InputRequest();  
    this.EmployeeDetails = [];
    req.TYPEID="PAYROLL_EMP_DETAILS"
req.INPUT_02=this.work.WorkLocType.value;
req.INPUT_03=this.work.Header.value.split(':')[1];
    this.service.postData(req, "PayRollHeaders").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.EmployeeDetails = data.Details;
        this.gridApi.setRowData(this.EmployeeDetails);        

      }
      

    },
      error => console.log(error));


  }

 
 

 
  get work() { return this.PayrollMasterForm.controls; }

  worksubmi:boolean = false;
  PayrollMaster() {

    this.worksubmi = true;

    if (this.PayrollMasterForm.invalid) {
      return false;
    }

  
      if (!this.work.Header.value) {
        Swal.fire("warning", "Select Header ", "warning");
        return false;
      }

      if (!this.work.WorkLocType.value) {
        Swal.fire("warning", "Select WorkLocType ", "warning");
        return false;
      }
      if (!this.work.Value.value) {
        Swal.fire("warning", "Enter Value ", "warning");
        return false;
      }
    
    this.showloader = false;

    const req = new InputRequest();
    req.INPUT_02=this.selemp;
    req.INPUT_01=this.work.Header.value.split(':')[0];
    req.INPUT_03=this.work.Value.value;
    req.TYPEID="SAL_PER_INS"
    this.service.postData(req, "PayRollHeaders").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        //this.EmployeeDetails = data.Details; 
if(data.Details[0].rtN_ID == '1')
{
  Swal.fire("success", "Data Inserted Successfully", "success");

}
else
{
  Swal.fire("warning", "Insert failed", "warning");
}
      }
      

    },
      error => console.log(error));

  }


  

}
