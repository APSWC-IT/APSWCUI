import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
@Component({
  selector: 'app-depwiseinsdet',
  templateUrl: './depwiseinsdet.component.html',
  styleUrls: ['./depwiseinsdet.component.css']
}) 
export class depwiseinsdetComponent implements OnInit {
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
    //sno,status,depositoR_TYPE,depositoR_NAME,commodity,varietY_NAME,gradE_NAME,croP_YEAR,
    // insurancE_VALUE,applicablE_START_DATE,applicablE_END_DATE    
    { headerName: 'S No', width: 80, field: 'sno', cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Depositor Type', width: 100, field: 'depositoR_TYPE', cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Depositor Name', width: 160, field: 'depositoR_NAME', cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Commodity Group', width: 160, field: 'commoditY_TYPE', cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Commodity Name', width: 200, field: 'commodity', cellStyle: { textAlign: 'left' }},
    { headerName: 'Variety', width: 200, field: 'varietY_NAME', cellStyle: { textAlign: 'left' }},
    { headerName: 'Grade', width: 160, field: 'gradE_NAME', cellStyle: { textAlign: 'left' }},
    { headerName: 'Crop Year', width: 160, field: 'croP_YEAR', cellStyle: { textAlign: 'left' }},
    { headerName: 'Insurance Value', width: 160, field: 'insurancE_VALUE', cellStyle: { textAlign: 'left' }},
    { headerName: 'Insurance Start Date', width: 160, field: 'applicablE_START_DATE', cellStyle: { textAlign: 'left' }},
    { headerName: 'Insurance End Date', width: 160, field: 'applicablE_END_DATE', cellStyle: { textAlign: 'left' }},
    { headerName: 'Status', width: 80, field: 'status', cellStyle: { textAlign: 'left' }}, 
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
      depositortype: [null],
      depositorname: [null]
    });
    this.LoadDepositorTypes();
    //this.LoadDetails();
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;      
    params.api.setRowData(this.WhCapacity);  
  }
  LoadDetails() {  
    this.showloader=true;
    this.WhCapacity = [];
    const req= new InputRequest();
    req.DIRECTION_ID = "63";
    req.TYPEID = "INSURANCE_ACTIVE";
    req.INPUT_01 = this.dep.depositortype.value == "" ? null : this.dep.depositortype.value;
    req.INPUT_02 = this.dep.depositorname.value == "" ? null : this.dep.depositorname.value;
    this.service.postData(req,"DepartmentReports").subscribe(data=> {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       
        this.WhCapacity=data.Details;
        this.gridApi.setRowData(this.WhCapacity);
      }
      else
      {
        this.gridApi.setRowData(this.WhCapacity);
      }

    },
    error => console.log(error)); 
  }
  
  LoadDepositorTypes() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "63";
    req.TYPEID = "DEPOSITOR_TYPE";
    this.DepositorTypeList = [];
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") {
        Swal.fire('warning', 'UnAuthorized User', 'warning');
        this.router.navigate(['/Login']);
        return;
      }
      if (data.StatusCode == "100") {
        this.DepositorTypeList = data.Details;
      }
    },
      error => console.log(error));
  }
  DepositorTypeList: any[];
  DepositorList: any[];
  LoadDepositors() {
    this.showloader = true;
    
    this.dep.depositorname.patchValue(null);
    const req = new InputRequest();
    req.DIRECTION_ID = "63";
    req.TYPEID = "DEPOSITOR_NAME";
    req.INPUT_01 = this.dep.depositortype.value == "" ? null : this.dep.depositortype.value;
    this.DepositorList = [];
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") {
        Swal.fire('warning', 'UnAuthorized User', 'warning');
        this.router.navigate(['/Login']);
        return;
      }
      if (data.StatusCode == "100") {
        this.DepositorList = data.Details;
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
      a.download = 'Depositor Wise Insurance Details.xls';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.location.href = this.service.sidemenuurl + '/depwiseinsdet';
  }
}
