import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';


@Component({
  selector: 'app-dashboard-moreinfo',
  templateUrl: './dashboard-moreinfo.component.html',
  styleUrls: ['./dashboard-moreinfo.component.css']
})
export class DashboardMoreinfoComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  isWHManager = sessionStorage.getItem("isWHManager");
  WorkLocationName = sessionStorage.getItem("logUserworkLocationName");

  showloader: boolean = true;
  DashboardForm:FormGroup;
  public components;
  public defaultColDef;
  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  dynamicheader = [];
  DynamicData: any[];
  Childerndata1 = [];
  Childerndata2 = [];
  GridFill: any[];
  GridFillRowData: any[] = [];
  level: any = 1;
  lvlRegioncode: any;
  lvlDistcode: any;
  lvlWHcode: any;
  typeval: any;
  iconname: any;
  pdfbtn: boolean = false;
  isSubmit: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('dailyoccupancy') public dailyoccupancy: ModalDirective;
  columnDefsM = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Region Code', width: 200, field: 'regioN_CODE' },
    { headerName: 'District Name', width: 200, field: 'districT_NAME_ENG' },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Warehouse Type', width: 200, field: 'warehousE_TYPE_CODE' },
    { headerName: 'Own', width: 100, field: 'own' },
    { headerName: 'Hired', width: 100, field: 'hired' },
    { headerName: "IG", width: 100, field: 'ig' },
    { headerName: "PEG", width: 100, field: 'peG_GODOWNS' },
    { headerName: 'FCI', width: 100, field: 'fci' },
    { headerName: 'CSC', width: 100, field: 'csc' },
    { headerName: 'Markfed Food Grains', width: 250, field: 'markfeD_FOOD_GRAINS' },
    { headerName: 'Markfed Fertilizers', width: 250, field: 'markfeD_FERT' },
    { headerName: 'GOVT', width: 100, field: 'govt' },
    { headerName: 'NAFED', width: 120, field: 'nafed' },
    { headerName: 'Fertilizers', width: 120, field: 'fertilisers' },
    { headerName: 'PVT/Others', width: 150, field: 'pvT_OTHERS' },
    
  ];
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
  dropdown:boolean=false;
  Head: boolean = false;

  ngOnInit(): void {
   

    this.typeval = sessionStorage.getItem("typeval");
    this.iconname = sessionStorage.getItem("Iconename");
    if(this.logUserrole=="2" || this.logUserrole=="33"  || this.logUserrole=="1" || this.logUserrole=="9" || sessionStorage.getItem("logUserAdmin") =="1" )
    {
      if(this.iconname != "Capacity Occupancy Details" && this.iconname !=  "Invoices" && this.iconname != "Receipt")
      {
      this.dropdown=true;
      }
      else{
        this.dropdown=false;
      }

    }
    else
       this.dropdown=false;

    this.DashboardForm = this.formBuilder.group({    
      WHtype:[null],
     
      

    });
    this.LoadWhDetails('WHTYPE');
    
   this.Change();
   if(sessionStorage.getItem("logUserworkLocationName") =="Head Office" )
   {
    this.Head = true;
    this.LoadDetails();
   }
  
  }

Change()
{
  this.level = "1";
 
  if (this.isWHManager == "1") {
    this.pdfbtn = false;
    if (this.iconname == "Space Reservation")
      this.MoreDetails("SR_DETAILED_LEVEL_MORE_INFO", null, null, this.workLocationCode);
    else if (this.iconname == "Warehouse")
      this.MoreDetails("WAREHOUSE_MORE_INFO", null, null, this.workLocationCode);
    else if (this.iconname == "Periodic Quality Examination(Disinfection)")
      this.MoreDetails("PD_WH_DETAIL_MORE_INFO", null, null, this.workLocationCode);
    else if (this.iconname == "Receipt")
      this.MoreDetails("WH_RECEIPTS_DETAILED_MORE_INFO", null, null, this.workLocationCode);
    else if (this.iconname == "Chemical Consumption")
      this.MoreDetails("CG_DETAIL_MORE_INFO", null, null, this.workLocationCode);
    else if (this.iconname == "Depositor")
      this.MoreDetails("WH_DEPOSITER_DETAILED_MINFO", null, null, this.workLocationCode);      
    else if (this.iconname == "Warehouse Insepction")
      this.MoreDetails("WH_INSPECTION_DETAIL", null, null, this.workLocationCode);
      else if (this.iconname == "Invoices")
      this.MoreDetails("WH_WINVOICE_DETAIL_MINFO", null, null, this.workLocationCode);
    else if(this.iconname == "Warehouse_Layout")
      this.MoreDetails("LD_STATE_LEVEL_MORE_INFO", null, null, this.workLocationCode);

      
    else
      this.MoreDetails(this.typeval, null, null, null);
  }
  else {
    this.MoreDetails(this.typeval, null, null, null);
  }
}
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData();

  }
  get dc() { return this.DashboardForm.controls; }

  WHTypelist:any[];
  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if(val=="WHTYPE")
        this.WHTypelist = data.Details;
      
       
      }

    },
      error => console.log(error));
    
      this.dc.WHtype.setValue("ALL");
  }
  MoreDetails(val, Rcode, Dcode, WHcode) {
    this.showloader = true;
    debugger;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = this.level == "1" ? this.workLocationCode : this.level == "2" ? Rcode : this.level == "3" ? Rcode : this.level == "4" ? WHcode : "";
    req.INPUT_03 = Dcode;
    req.INPUT_04 = this.logUserName;
    if(this.dc.WHtype.value == "ALL")
    {

    }
    else
    {
      req.INPUT_05 = this.dc.WHtype.value;
    }
  
    this.service.postData(req, "DashboardData").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        if (val == "WAREHOUSE_DETAILS_MORE_INFO" || val == "WAREHOUSE_REGION_MORE_INFO" || val == "WAREHOUSE_LEVEL_MORE_INFO"
          || val == "WAREHOUSE_MORE_INFO" || val == "WH_DEPOSITER_STATE_MINFO" || val == "WH_DEPOSITER_REGION_MINFO"
          || val == "WH_DEPOSITER_WAREHOUSE_MINFO" || val=="WH_DEPOSITER_DETAILED_MINFO" || val == "PD_STATE_LEVEL_MORE_INFO" || val == "PD_REGION_LEVEL_MORE_INFO" || val == "PD_WH_DETAIL_MORE_INFO"
          || val == "PD_WH_LEVEL_MORE_INFO" || val == "SR_STATE_LEVEL_MORE_INFO" || val == "SR_REGION_LEVEL_MORE_INFO"
          || val == "SR_WH_LEVEL_MORE_INFO" || val == "SR_DETAILED_LEVEL_MORE_INFO" || val == "WH_SINVOICE_STATE_MINFO" || val == "WH_DINVOICE_REGION_MINFO"
          || val == "WH_WINVOICE_WAREHOUSE_MINFO" || val=="WH_WINVOICE_DETAIL_MINFO" || val == "WH_RECEIPTS_STATE_MORE_INFO" || val == "WH_RECEIPTS_DISTRICTS_MORE_INFO"
          || val == "WH_RECEIPTS_WAREHOUSE_MORE_INFO" || val == "WH_RECEIPTS_DETAILED_MORE_INFO" || val == "CG_STATE_LEVEL_MORE_INFO" || val == "CG_REGION_LEVEL_MORE_INFO"
          || val == "CG_DISTRICTS_LEVEL_MORE_INFO" || val == "CG_DETAIL_MORE_INFO" || val == "WC_STATE_LEVEL_MINFO" || val == "WC_REGION_LEVEL_MINFO"
          || val == "WC_WH_LEVEL_MINFO" || val == "WH_INSPECTION_STATE" || val == "WH_INSPECTION_DISTRICT" || val == "WH_INSPECTION_WAREHOUSE" || val=="WH_INSPECTION_DETAIL" 
          || val=="LD_STATE_LEVEL_MORE_INFO" || val=="LD_REGION_LEVEL_MORE_INFO" || val=="LD_WH_LEVEL_MORE_INFO" || val=="WAREHOUSE_MORE_INFO") {
 
          this.GridFillRowData = [];
          this.DynamicData = [];
          this.GridFillRowData = data.Details;
          this.dynamicheader = [];
          this.Childerndata1 = [];
          this.Childerndata2 = [];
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
              if ((keyval == "Sno")) {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, pinned: 'left', width: '60px',
                })

              }
              else if (keyval == "Depositor Name") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, pinned: 'left', width: '150px',
                })

              }
              else if ((keyval == "Region Name" || keyval == "District Name" || keyval == "Warehouse Name") && this.level != "4") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, pinned: 'left', width: '150px',
                  onCellClicked: this.makeCellClicked.bind(this),
                  cellRenderer: function (params) {
                    return params.value != "TOTAL" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
                  }
                })
              }
              else if (keyval == "Region Code" || keyval == "District Code" || keyval == "Warehouse Code") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, hide: true, width: '150px',
                })
              }
              else {
                if (val == "WAREHOUSE_DETAILS_MORE_INFO" || val == "WAREHOUSE_REGION_MORE_INFO" || val == "WAREHOUSE_LEVEL_MORE_INFO") {
                  if (keyval != "Sno" && this.level != 4) {
                    this.Childerndata1.push({ headerName: keyval, field: keyval, width: '150px' })
                  }
                  else {
                    this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                  }

                }
                else if (val == "WH_DEPOSITER_STATE_MINFO" || val == "WH_DEPOSITER_REGION_MINFO" || val == "WH_DEPOSITER_WAREHOUSE_MINFO") {
                  if (keyval != "Sno" && keyval != "No Of Warehouse" && this.level != 4) {
                    let headerkeyval
                    if (keyval.includes('1')) {
                      keyval.includes('1') ? headerkeyval = keyval.slice(0, -1) : keyval;
                      this.Childerndata2.push({ headerName: headerkeyval, field: keyval, width: "150px" });
                    }
                    else {
                      this.Childerndata1.push({ headerName: keyval, field: keyval, width: "150px" });
                    }
                  }
                  else {
                    this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                  }

                }
                else if (val == "SR_STATE_LEVEL_MORE_INFO" || val == "SR_REGION_LEVEL_MORE_INFO" || val == "SR_WH_LEVEL_MORE_INFO" || val == "SR_DETAILED_LEVEL_MORE_INFO") {
                  if (keyval != "Sno" && keyval != "No Of Warehouse" && keyval != "Commodity" && keyval != "Commodity Group" && this.level != 5) {
                    this.Childerndata1.push({ headerName: keyval, field: keyval, width: '150px' })
                  }
                  else {
                    this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                  }
                }
                else if (val == "PD_STATE_LEVEL_MORE_INFO" || val == "PD_REGION_LEVEL_MORE_INFO" || val == "PD_WH_LEVEL_MORE_INFO") {
                  if (keyval != "Sno" && keyval != "Capacity" && keyval != "Occupied" && this.level != 4) {
                    this.Childerndata1.push({ headerName: keyval, field: keyval, width: '150px' })
                  }
                  else {
                    this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                  }
                }
                else if (val == "WH_RECEIPTS_STATE_MORE_INFO" || val == "WH_RECEIPTS_DISTRICTS_MORE_INFO" || val == "WH_RECEIPTS_WAREHOUSE_MORE_INFO") {
                  if (keyval != "Sno" && this.level != 4) {
                    if (keyval == "Wh Receipt Generated" || keyval == "Wh Receipt Pending") {

                      this.Childerndata1.push({ headerName: keyval, field: keyval, width: "150px" });
                    }
                    else if (keyval == "Wh Check Memo Generated" || keyval == "Wh Check Memo Pending") {
                      this.Childerndata2.push({ headerName: keyval, field: keyval, width: "150px" });
                    }
                    else {
                      this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                    }
                  }
                  else {
                    this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                  }

                }
                else if (val == "CG_STATE_LEVEL_MORE_INFO" || val == "CG_REGION_LEVEL_MORE_INFO" || val == "CG_DISTRICTS_LEVEL_MORE_INFO") {
                  if (keyval != "Sno" && keyval != "Capacity" && keyval != "Occupied" && this.level != 4) {
                    this.Childerndata1.push({ headerName: keyval, field: keyval, width: '150px' })
                  }
                  else {
                    this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                  }
                }
                else if (val == "WH_INSPECTION_STATE" || val == "WH_INSPECTION_DISTRICT" || val == "WH_INSPECTION_WAREHOUSE") {
                  if (keyval != "Sno" && this.level != 4) {
                    this.Childerndata1.push({ headerName: keyval, field: keyval, width: '150px' })
                  }
                  else {
                    this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                  }

                }
                else {
                  this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                }
              }
            }
          });


          //---Mutiple Headers for different ICONS
          if (val == "WAREHOUSE_DETAILS_MORE_INFO" || val == "WAREHOUSE_REGION_MORE_INFO" || val == "WAREHOUSE_LEVEL_MORE_INFO") {

            this.dynamicheader.push({
              headerName: 'No.of Wareshouses',
              children: this.Childerndata1

            });

          }
          else if (val == "WH_DEPOSITER_STATE_MINFO" || val == "WH_DEPOSITER_REGION_MINFO" || val == "WH_DEPOSITER_WAREHOUSE_MINFO") {
            // this.dynamicheader.push({
            //   headerName: "Depositor's Registered",
            //   children: this.Childerndata1
            // });
            this.dynamicheader.push({
              headerName: "Live Depositor's",
              children: this.Childerndata1
            });

          }
          else if (val == "SR_STATE_LEVEL_MORE_INFO" || val == "SR_REGION_LEVEL_MORE_INFO" || val == "SR_WH_LEVEL_MORE_INFO" || val == "SR_DETAILED_LEVEL_MORE_INFO") {
            this.dynamicheader.push({
              headerName: 'Warehouse Space',
              children: this.Childerndata1

            });
          }
          else if (val == "PD_STATE_LEVEL_MORE_INFO" || val == "PD_REGION_LEVEL_MORE_INFO" || val == "PD_WH_LEVEL_MORE_INFO") {
            this.dynamicheader.push({
              headerName: 'Periodic Quality Examination',
              children: this.Childerndata1

            });
          }
          else if (val == "WH_RECEIPTS_STATE_MORE_INFO" || val == "WH_RECEIPTS_DISTRICTS_MORE_INFO" || val == "WH_RECEIPTS_WAREHOUSE_MORE_INFO") {
            this.dynamicheader.push({
              headerName: "Warehouse Receipts",
              children: this.Childerndata1
            });
            this.dynamicheader.push({
              headerName: "Warehouse Check Memos",
              children: this.Childerndata2
            });
          }
          else if (val == "CG_STATE_LEVEL_MORE_INFO" || val == "CG_REGION_LEVEL_MORE_INFO" || val == "CG_DISTRICTS_LEVEL_MORE_INFO") {
            this.dynamicheader.push({
              headerName: 'Chemical Consumption',
              children: this.Childerndata1

            });
          }
          else if (val == "WH_INSPECTION_STATE" || val == "WH_INSPECTION_DISTRICT" || val == "WH_INSPECTION_WAREHOUSE") {
            this.dynamicheader.push({
              headerName: 'Warehouse Inspections',
              children: this.Childerndata1

            });
          }

          //console.log(this.dynamicheader);
          this.gridApi.setColumnDefs(this.dynamicheader);
          this.gridApi.setRowData(this.GridFillRowData);

        }

      }
      else {
        
  this.gridApi.setColumnDefs([]);
  this.gridApi.setRowData([]);
        this.pdfbtn = false;
        let i = this.level;
        i--;
        this.level = i;
        Swal.fire("info", data.StatusMessage, "info")
      }


    },
      error => console.log(error));

  }

  numberFormatter(params) {
    // params.data - full row data
    // params.value - cell value
    // here you can handle how certain cell data would be displayed on the grid
    return Number(params.value.toFixed(params.data.samplePrecision))
    //return Number(params.value.toFixed(2))
  }

  makeCellClicked(event) {
    
    if (event.node.selected == true) {
      let i = this.level;
      i++;
      this.level = i;
      this.lvlRegioncode = event.node.data["Region Code"];
      this.lvlDistcode = event.node.data["District Code"];
      this.lvlWHcode = event.node.data["Warehouse Code"];

      if (this.typeval == "WAREHOUSE_DETAILS_MORE_INFO") {
        if (this.level == "2")
          this.MoreDetails("WAREHOUSE_REGION_MORE_INFO", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("WAREHOUSE_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "4")
          this.MoreDetails("WAREHOUSE_MORE_INFO", null, null, this.lvlWHcode);
      }
     else  if (this.typeval == "LD_STATE_LEVEL_MORE_INFO") {
        if (this.level == "2")
          this.MoreDetails("LD_REGION_LEVEL_MORE_INFO", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("LD_WH_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "4")
          this.MoreDetails("WAREHOUSE_MORE_INFO", null, null, this.lvlWHcode);
      }
      else if (this.typeval == "WH_DEPOSITER_STATE_MINFO") {
        if (this.level == "2")
          this.MoreDetails("WH_DEPOSITER_REGION_MINFO", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("WH_DEPOSITER_WAREHOUSE_MINFO", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "4")
          this.MoreDetails("WH_DEPOSITER_DETAILED_MINFO", null, null, this.lvlWHcode);
      }
      else if (this.typeval == "PD_STATE_LEVEL_MORE_INFO") {
        if (this.level == "2")
          this.MoreDetails("PD_REGION_LEVEL_MORE_INFO", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("PD_WH_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "4")
          this.MoreDetails("PD_WH_DETAIL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);
      }
      else if (this.typeval == "SR_STATE_LEVEL_MORE_INFO") {
        if (this.level == "2")
          this.MoreDetails("SR_REGION_LEVEL_MORE_INFO", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("SR_WH_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "4")
          this.MoreDetails("SR_DETAILED_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);
      }
      else if (this.typeval == "WH_SINVOICE_STATE_MINFO") {
        if (this.level == "2")
          this.MoreDetails("WH_DINVOICE_REGION_MINFO", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("WH_WINVOICE_WAREHOUSE_MINFO", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "4")
          this.MoreDetails("WH_WINVOICE_DETAIL_MINFO", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      }

      else if (this.typeval == "WH_RECEIPTS_STATE_MORE_INFO") {
        if (this.level == "2")
          this.MoreDetails("WH_RECEIPTS_DISTRICTS_MORE_INFO", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("WH_RECEIPTS_WAREHOUSE_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "4")
          this.MoreDetails("WH_RECEIPTS_DETAILED_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);


      }
      else if (this.typeval == "CG_STATE_LEVEL_MORE_INFO") {
        if (this.level == "2")
          this.MoreDetails("CG_REGION_LEVEL_MORE_INFO", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("CG_DISTRICTS_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "4")
          this.MoreDetails("CG_DETAIL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      }
      else if (this.typeval == "WC_STATE_LEVEL_MINFO") {
        if (this.level == "2")
          this.MoreDetails("WC_REGION_LEVEL_MINFO", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("WC_WH_LEVEL_MINFO", this.lvlRegioncode, this.lvlDistcode, null);
      }
      else if (this.typeval == "WH_INSPECTION_STATE") {
        if (this.level == "2")
          this.MoreDetails("WH_INSPECTION_DISTRICT", this.lvlRegioncode, null, null);
        else if (this.level == "3")
          this.MoreDetails("WH_INSPECTION_WAREHOUSE", this.lvlRegioncode, this.lvlDistcode, null);
          else if (this.level == "4")
          this.MoreDetails("WH_INSPECTION_DETAIL", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

          
      }


    }

  }

  Back() {

    let i = this.level;
    i--;
    this.level = i;
    if (this.typeval == "WAREHOUSE_DETAILS_MORE_INFO") {
      if (this.level == "2")
        this.MoreDetails("WAREHOUSE_REGION_MORE_INFO", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("WAREHOUSE_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
      // else if (this.level == "4")
      //   this.MoreDetails("WAREHOUSE_MORE_INFO", null, null, this.lvlWHcode);
      else if (this.level == "1")
        this.MoreDetails("WAREHOUSE_DETAILS_MORE_INFO", null, null, null)
    }
   else if (this.typeval == "LD_STATE_LEVEL_MORE_INFO") {
      if (this.level == "2")
        this.MoreDetails("LD_REGION_LEVEL_MORE_INFO", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("LD_WH_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
      else if (this.level == "4")
        this.MoreDetails("WAREHOUSE_MORE_INFO", null, null, this.lvlWHcode);
    }
    else if (this.typeval == "WH_DEPOSITER_STATE_MINFO") {
      if (this.level == "2")
        this.MoreDetails("WH_DEPOSITER_REGION_MINFO", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("WH_DEPOSITER_WAREHOUSE_MINFO", this.lvlRegioncode, this.lvlDistcode, null);      
      else if (this.level == "1")
        this.MoreDetails("WH_DEPOSITER_STATE_MINFO", null, null, null)
    }
    else if (this.typeval == "PD_STATE_LEVEL_MORE_INFO") {
      if (this.level == "2")
        this.MoreDetails("PD_REGION_LEVEL_MORE_INFO", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("PD_WH_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
      // else if (this.level == "4")
      //   this.MoreDetails("PD_WH_DETAIL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);
      else if (this.level == "1")
        this.MoreDetails("PD_STATE_LEVEL_MORE_INFO", null, null, null)
    }

    else if (this.typeval == "SR_STATE_LEVEL_MORE_INFO") {
      if (this.level == "2")
        this.MoreDetails("SR_REGION_LEVEL_MORE_INFO", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("SR_WH_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
      // else if (this.level == "4")
      //   this.MoreDetails("SR_DETAILED_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);
      else if (this.level == "1")
        this.MoreDetails("SR_STATE_LEVEL_MORE_INFO", null, null, null)
    }
    else if (this.typeval == "WH_SINVOICE_STATE_MINFO") {
      if (this.level == "2")
        this.MoreDetails("WH_DINVOICE_REGION_MINFO", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("WH_WINVOICE_WAREHOUSE_MINFO", this.lvlRegioncode, this.lvlDistcode, null);
      else if (this.level == "1")
        this.MoreDetails("WH_SINVOICE_STATE_MINFO", null, null, null)
    }

    else if (this.typeval == "WH_RECEIPTS_STATE_MORE_INFO") {
      if (this.level == "2")
        this.MoreDetails("WH_RECEIPTS_DISTRICTS_MORE_INFO", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("WH_RECEIPTS_WAREHOUSE_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);


      else if (this.level == "1")
        this.MoreDetails("WH_RECEIPTS_STATE_MORE_INFO", null, null, null)
    }
    else if (this.typeval == "CG_STATE_LEVEL_MORE_INFO") {
      if (this.level == "2")
        this.MoreDetails("CG_REGION_LEVEL_MORE_INFO", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("CG_DISTRICTS_LEVEL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, null);
      // else if (this.level == "4")
      //   this.MoreDetails("CG_DETAIL_MORE_INFO", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);
      else if (this.level == "1")
        this.MoreDetails("CG_STATE_LEVEL_MORE_INFO", null, null, null)
    }

    else if (this.typeval == "WC_STATE_LEVEL_MINFO") {
      if (this.level == "2")
        this.MoreDetails("WC_REGION_LEVEL_MINFO", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("WC_WH_LEVEL_MINFO", this.lvlRegioncode, this.lvlDistcode, null);
      else if (this.level == "1")
        this.MoreDetails("WC_STATE_LEVEL_MINFO", null, null, null)
    }
    else if (this.typeval == "WH_INSPECTION_STATE") {
      if (this.level == "2")
        this.MoreDetails("WH_INSPECTION_DISTRICT", this.lvlRegioncode, null, null);
      else if (this.level == "3")
        this.MoreDetails("WH_INSPECTION_WAREHOUSE", this.lvlRegioncode, this.lvlDistcode, null);
      else if (this.level == "1")
        this.MoreDetails("WH_INSPECTION_STATE", null, null, null)
    }
  }

  hideWHMoreDetails() {
    this.level = "1";

  }
  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  DailyOccupancy(){
    this.dailyoccupancy.show();
  }

 

  gridApiM:any;
  gridColumnApiM:any;
  BindDataM(params) {
    this.gridApiM = params.api;
    this.gridColumnApiM = params.columnApi;
    params.api.setRowData(this.DailyOccupancyDetails);

  }
  DailyOccupancyDetails:any;
  istable:boolean =false;
  pdfbtn1:boolean = false;
  LoadDetails() {
    this.DailyOccupancyDetails =[];
    this.showloader = true;
    const req = new InputRequest(); 
    req.TYPEID = "DAILY_OCCUPANCY_REPORT";
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn1 = true;
        this.DailyOccupancyDetails = data.Details;
        this.gridApiM.setRowData(this.DailyOccupancyDetails);
        

      }
      else {
        this.pdfbtn1 = false;
        this.gridApiM.setRowData(this.DailyOccupancyDetails);
       
      }

    },
      error => console.log(error));


  }

  ExportToExcel2() {
    this.gridApiM.exportDataAsCsv();
  }


}


