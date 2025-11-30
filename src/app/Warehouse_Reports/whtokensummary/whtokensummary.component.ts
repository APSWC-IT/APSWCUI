import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
@Component({
  selector: 'app-whtokensummary',
  templateUrl: './whtokensummary.component.html',
  styleUrls: ['./whtokensummary.component.css']
}) 
export class whtokensummaryComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  LogUserWorkLocationType: string = sessionStorage.getItem("logUserworkLocationtype");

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
    { headerName: 'Region Name', width: 200, field: 'regioN_NAME'}, 
    { headerName: 'District Name', width: 200, field: 'districT_NAME'}, 
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME'}, 
    { headerName: 'Month/Year', width: 160, field: 'montH_YEAR'},
    { headerName: 'Receipt Tokens Submitted', width: 160, field: 'nO_OF_RECEIPT_TOKENS_GENERATED'},
    { headerName: 'Issue Tokens Submitted', width: 160, field: 'nO_OF_ISSUE_TOKENS_GENERATED'},
    { headerName: 'Total Tokens Submitted', width: 160, field: 'totaL_NO_OF_TOKENS_GENERATED'},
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
      month: [null],
      year: [null],  
    });
    this.LoadYears();
    this.LoadMonths();
    if(this.LogUserWorkLocationType == 'Regional')
    {
      this.RegionChange();
    }
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;      
    params.api.setRowData(this.WhCapacity);  
  }
  LoadDetails() {  
    this.showloader=true;
    const req= new InputRequest();
    req.DIRECTION_ID = "62";
    req.TYPEID = "MONTH_WISE_TOKENS";
    req.INPUT_01 = this.dep.month.value;
    req.INPUT_02 = this.dep.year.value;
    if(this.LogUserWorkLocationType == 'Regional')
    {
      req.INPUT_03 = this.workLocationCode;
    }
    else
    {
      req.INPUT_03 = this.dep.Region.value == "ALL" ? null : this.dep.Region.value;
    }
    
    if(this.LogUserWorkLocationType == 'Warehouse')
    {
      req.INPUT_04 = this.workLocationCode;
    }
    else
    {
      req.INPUT_04 = this.dep.warehouseName.value == "ALL" ? null : this.dep.warehouseName.value;
    }
    
    //req.INPUT_04 = this.dep.warehouseName.value == "ALL" ? null : this.dep.warehouseName.value;
    this.service.postData(req,"DepartmentReports").subscribe(data=> {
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
      a.download = 'tokensummary.xls';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.location.href = this.service.sidemenuurl + '/whtokensummary';
  }
  RegionChange() {
    debugger
    if(this.dep.Region.value == "ALL")
    {
      this.dep.warehouseName.patchValue("ALL");
      this.WLList = [];
    }
    else{
      this.dep.warehouseName.patchValue("");
      this.showloader = true;
      const req = new InputRequest();
      req.DIRECTION_ID = "50";
      req.TYPEID = "REGIONAL_OFFICE";
      req.INPUT_01 = "WAREHOUSE";
      if(this.LogUserWorkLocationType == 'Regional')
      {
        req.INPUT_02 = this.workLocationCode;
      }
      else
      {
        req.INPUT_02 = this.dep.Region.value == "ALL" ? null : this.dep.Region.value;
      }
      //req.INPUT_02 = this.dep.Region.value;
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
    yearlist:any;mothlist:any;
    LoadYears() {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = 'Years';
      req.INPUT_02 = this.workLocationCode;
  
      this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.yearlist = data.Details;  
        }  
      },
        error => console.log(error)); 
    }
   
  
    LoadMonths() {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = 'Months';
      req.INPUT_02 = this.workLocationCode;  
      this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.mothlist = data.Details;  
        }  
      },
        error => console.log(error));  
    }  
  
}
