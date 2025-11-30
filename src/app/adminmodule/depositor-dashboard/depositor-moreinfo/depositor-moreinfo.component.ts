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
  selector: 'app-depositor-moreinfo',
  templateUrl: './depositor-moreinfo.component.html',
  styleUrls: ['./depositor-moreinfo.component.css']
})
export class DepositorMoreinfoComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");  
  logusertype: string = sessionStorage.getItem("logusertype");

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
    req.INPUT_02=this.logusertype=="DEPOSITER"?this.logUserName:null;

    this.service.postData(req, "DepositorDashboard").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        if (val == "SPACE_RESERVATION_DETAIL" || val=="RESERVED_STOCK_DETAIL" || val=="LOC_RESERVATION_DETAIL"
        || val=="GOODS_REQUEST_DETAILS" || val=="PQE_EXAM_DETAIL" || val=="INVOICE_DETAILS") {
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
              if (keyval == "Sno") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, pinned: 'left', width: '60px',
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

 



  hideWHMoreDetails() {
    this.level = "1";

  }
  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }


}