import { Component, OnInit, ViewChild, EventEmitter, Output, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
@Component({
  selector: 'app-depositorutilization',
  templateUrl: './depositorutilization.component.html',
  styleUrls: ['./depositorutilization.component.css']
}) 
export class depositorutilizationComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  showloader: boolean = false;
  WhCapacity:any=[];
  DepositorForm:FormGroup;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [
    { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Region Name', width: 200, field: 'regioN_NAME',cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME',cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Occupancy', width: 200, field: 'occupancy'}, 
    { headerName: 'Own', width: 160, field: 'own'},
    { headerName: 'IG', width: 160, field: 'ig'},
    { headerName: 'Hired', width: 160, field: 'hired'},
    { headerName: 'PEG', width: 160, field: 'peg'},
  ];
  columnDefsw = [
    { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Region Name', width: 200, field: 'regioN_NAME',cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME',cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME',cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Occupancy', width: 200, field: 'occupancy'}, 
    { headerName: 'Own', width: 160, field: 'own'},
    { headerName: 'IG', width: 160, field: 'ig'},
    { headerName: 'Hired', width: 160, field: 'hired'},
    { headerName: 'PEG', width: 160, field: 'peg'},
  ];
    constructor(private service: CommonServices,private router: Router,private formbuilder:FormBuilder) {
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
  get dep() { return this.DepositorForm.controls; }  
  ngOnInit(): void {
    debugger
    this.DepositorForm = this.formbuilder.group({      
      Region: [null, Validators.required],
      warehouseName: [null, Validators.required],  
    });
    //this.LoadDetails();
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;      
    params.api.setRowData(this.WhCapacity);  
  }
  LoadDetails() {  
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01="WH_DEPOSITOR_WISE";
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    this.service.postData(req,"DashboardData").subscribe(data=> {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       
        this.WhCapacity=data.Details;
        this.gridApi.setRowData(this.WhCapacity);
      }
    },
    error => console.log(error)); 
  }
  @ViewChild('table1') table1: ElementRef;
  generateHTMLTableWithHighlight1(): string {
    const table = this.table1.nativeElement;
    const rows = table.getElementsByTagName('tr');
    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].getElementsByTagName('td');
      const cellsh = rows[i].getElementsByTagName('th');
      for (let j = 0; j < cells.length; j++) {
        //cells[j].style.backgroundColor = 'grey';
        cells[j].style.border = '1px solid black';// Change color as per preference
        if (j != 0) {
          cells[j].style.textAlign = 'left';
        }
      }
      for (let j = 0; j < cellsh.length; j++) {
        cellsh[j].style.backgroundColor = '#808080';
        cellsh[j].style.color = 'white';
        cellsh[j].style.border = '1px solid black';// Change color as per preference
      }
    }
    return table.outerHTML;
  }
  ExportToExcel(): void {
      const htmlTable = this.generateHTMLTableWithHighlight1();
      const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'DepositorWiseUtilisation.xls';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.location.href = this.service.sidemenuurl + '/DepositorUtilization';
  }
  GetDetails() {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "60";
    // if(this.dep.Region.value == "ALL" && this.dep.warehouseName.value != "ALL")
    // {
    //   req.TYPEID = "WAREHOUSE_WISE_OCCUPANCY_GET";
    //   req.INPUT_01 = this.dep.warehouseName.value;
    // }
    if(this.dep.Region.value != "ALL" && this.dep.warehouseName.value == "ALL")
    {
      req.TYPEID = "REGION_WISE_OCCUPANCY_GET";
      req.INPUT_01 = this.dep.Region.value;
    }
    else if(this.dep.Region.value != "ALL" && this.dep.warehouseName.value != "ALL")
    {
      req.TYPEID = "WAREHOUSE_WISE_OCCUPANCY_GET";
      req.INPUT_01 = this.dep.warehouseName.value;
    }
    else if(this.dep.Region.value == "ALL" && this.dep.warehouseName.value == "ALL")
    {
      req.TYPEID = "TOTAL_REGION_GET";
    }
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WhCapacity = data.Details;
        this.gridApi.setRowData(this.WhCapacity);
      }
    },
      error => console.log(error));
  }
  LoadWLList() {
    debugger
    if(this.dep.Region.value == "ALL")
    {
      this.dep.warehouseName.patchValue("ALL");
    }
    else{
      this.showloader = true;
      const req = new InputRequest();
      req.DIRECTION_ID = "50";
      req.TYPEID = "REGIONAL_OFFICE";
      req.INPUT_01 = "WAREHOUSE";
      req.INPUT_02 = this.dep.Region.value;
      this.WLList = [];
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { 
          Swal.fire('warning', 'UnAuthorized User', 'warning'); 
          this.router.navigate(['/Login']); 
          return; 
        } 
        if (data.StatusCode == "100") 
        { 
          this.WLList = data.Details; 
        }
      },
      error => console.log(error));
    }
  }
  WLList: any[];
}
