import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { AgGridAngular } from 'ag-grid-angular';

@Component({
  selector: 'app-srdashboard-moreinfo',
  templateUrl: './srdashboard-moreinfo.component.html',
  styleUrls: ['./srdashboard-moreinfo.component.css']
})
export class SRDashboardMoreinfoComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  showloader: boolean = true;
  public components;
  public defaultColDef;
  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  dynamicheader = [];
  DynamicData: any[];
  Childerndata1 = [];
  Childerndata2 = [];
  Childerndata3=[];
  Childerndata4=[];
  GridFill: any[];
  GridFillRowData: any[] = [];
  level: any = 1;
  lvlRegioncode: any;
  lvlDistcode: any;
  lvlWHcode: any;
  typeval: any;
  officetype: any;
  iconname: any;
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private datef: CustomDateParserFormatter,
  ) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

    };


    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      minWidth: 60,
      filter: true,
      floatingFilter: true,
      wrapText: true,
      autoHeight: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };


  }


  ngOnInit(): void {
    this.typeval = sessionStorage.getItem("typeval");
    this.iconname = sessionStorage.getItem("Iconename");
    this.MoreDetails(this.typeval, null, null, null);
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData();

  }



  MoreDetails(val, Rcode, Dcode, WHcode) {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = this.level == "2" ? Rcode : this.level == "3" ? Rcode : this.level == "4" ? Rcode : this.level == "5" ? WHcode : null;
    req.INPUT_03 = Dcode;
    req.INPUT_04 = this.logUserName;
    req.INPUT_07 = Rcode;
    this.service.postData(req, "SRDashboardData").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        if (val == "REGION_SR_DETAILS" || val=="WAREHOUSE_SR_DETAILS" || val == "ASSET_MANAGEMENT_MORE_INFO" || val == "ASSET_MANAGEMENT_DETAILS") {
          this.GridFillRowData = [];
          this.DynamicData = [];
          this.GridFillRowData = data.Details;
          this.dynamicheader = [];
          this.Childerndata1 = [];
          this.Childerndata2 = [];
          this.Childerndata3=[];
          this.Childerndata4=[];
          var res = data.Details;
          for (var i = 0; i < res.length; i++) {
            for (var key in res[i]) {
              if (key.charAt(0).toUpperCase() + key.slice(1) != key) {
                res[i][key.charAt(0).toUpperCase() + key.slice(1)] = res[i][key];
                delete res[i][key]
              }
            }
          }

          this.DynamicData = this.GridFillRowData[0];
          let keys = Object.keys(this.DynamicData);
          keys.forEach((keyval, i) => {
            if (keyval != null && keyval != undefined) {
              if (keyval == "Sno" && this.level != "5") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, pinned: 'left', width: '60px',
                })

              }
              else if ((keyval == "Work Location" ||keyval == "Region Name" || keyval == "District Name" || keyval == "Warehouse Name" || keyval == "Office") && this.level != "5") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, pinned: 'left', width: '150px',
                  onCellClicked: this.makeCellClicked.bind(this),
                  cellRenderer: function (params) {

                    return (params.value != "TOTAL") ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
                  }
                })
              }
              else if (keyval == "Region Code" || keyval == "Office Code" || keyval == "District Code" || keyval == "Warehouse Code") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, hide: true, width: '150px',
                })
              }
              else {                
                  this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });                
              }
            }
          });

          
          this.gridApi.setColumnDefs(this.dynamicheader);
          this.gridApi.setRowData(this.GridFillRowData);

        }

      }
      else {
        this.pdfbtn = false;
        let i = this.level;
        i--;
        this.level = i;
        Swal.fire("info", data.StatusMessage, "info")
      }


    },
      error => console.log(error));

  }
  workl:any;
  makeCellClicked(event) {
    debugger;
    if (event.node.selected == true) {
      let i = this.level;
      i++;
      this.level = i;
      this.lvlRegioncode = event.node.data["Region Code"];
      this.lvlDistcode = event.node.data["District Code"];
      this.lvlWHcode = event.node.data["Warehouse Code"];
      this.officetype = event.node.data["Office Code"];
      this.workl = event.node.data["Work Location"];

      if (this.typeval == "REGION_SR_DETAILS") {
        if (this.level == "2")
          this.MoreDetails("WAREHOUSE_SR_DETAILS", this.lvlRegioncode, null, null);
        
      }   

      if (this.typeval == "ASSET_MANAGEMENT_MORE_INFO") {
        if (this.level == "2")
          this.MoreDetails("ASSET_MANAGEMENT_DETAILS", this.workl, null, null);
        
      }  
      
      if (this.typeval == "ASSET_MANAGEMENT_MORE_INFO") {
        if (this.level == "2")
          this.MoreDetails("ASSET_MANAGEMENT_DETAILS", this.workl, null, null);
        
      }  
    }

  }

  Back() {
    let i = this.level;
    i--;
    this.level = i;
    if (this.typeval == "REGION_SR_DETAILS") {
      if (this.level == "2")
        this.MoreDetails("WAREHOUSE_SR_DETAILS", this.lvlRegioncode, null, null);
      
      else if (this.level == "1")
        this.MoreDetails("REGION_SR_DETAILS", null, null, null)
    }

    if (this.typeval == "ASSET_MANAGEMENT_DETAILS") {
      if (this.level == "2")
        this.MoreDetails("ASSET_MANAGEMENT_DETAILS", this.officetype, null, null);
        else if (this.level == "1")
        this.MoreDetails("ASSET_MANAGEMENT_MORE_INFO", null, null, null)
      
    }  
   
   
  }

  hideWHMoreDetails() {
    this.level = "1";

  }
  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

}
