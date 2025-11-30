import { Component, OnInit, ViewChild, EventEmitter, Output, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';


@Component({
  selector: 'app-warehousewisestorage',
  templateUrl: './warehousewisestorage.component.html',
  styleUrls: ['./warehousewisestorage.component.css']
})


export class warehousewisestorageComponent implements OnInit {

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
  WhCapacity: any = [];
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [
    { headerName: 'Sr No', unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Region Name', width: 200, field: 'region', cellStyle: { textAlign: 'left' } },
    { headerName: 'Warehouse Name', width: 200, field: 'warehouse Name', cellStyle: { textAlign: 'left' } },
    { headerName: 'Total Capacity', width: 160, field: 'capacity' },
    { headerName: 'Total Reserved', width: 160, field: 'reserved Quantity' },
    { headerName: 'Reserved & Used', width: 160, field: 'reserved & Occupied' },
    { headerName: 'Reserved & Vacant', width: 160, field: 'resereved but Vacant' },
    { headerName: 'Vacant Space', width: 160, field: 'vacant Space' },
    { headerName: 'Occupied Percentage', width: 160, field: 'occupied Percentage' },

  ];
  constructor(private service: CommonServices, private router: Router) {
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

  ngOnInit(): void {
    this.LoadDetails();
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.WhCapacity);
  }
  LoadDetails() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "52";
    req.TYPEID = "WH_CAPACITY"
    req.INPUT_01 = "TOTAL_CAPACITY";
    req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") {
        Swal.fire('warning', 'UnAuthorized User', 'warning');
        this.router.navigate(['/Login']);
        return;
      }
      if (data.StatusCode == "100") {
        this.WhCapacity = data.Details;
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
    a.download = 'WarehouseWiseStorage.xls';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    window.location.href = this.service.sidemenuurl + '/WarehouseWiseStorage';
  }
}
