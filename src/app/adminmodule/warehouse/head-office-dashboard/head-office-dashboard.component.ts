import { Component, OnInit, ViewChild } from '@angular/core';

import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { HttpEventType } from '@angular/common/http';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { NULL_EXPR } from '@angular/compiler/src/output/output_ast';
import { timeStamp } from 'console';

@Component({
  selector: 'app-head-office-dashboard',
  templateUrl: './head-office-dashboard.component.html',
  styleUrls: ['./head-office-dashboard.component.css']
})
export class HeadOfficeDashboardComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");
  showloader: boolean = false;
  status=1;
  
  @ViewChild('MoreinfoModal') MoreinfoModal: ModalDirective;
  @ViewChild('MoreinfoSingleModal') MoreinfoSingleModal: ModalDirective;

  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
   
    { headerName: 'Region NAME', width: 200,   field: 'region'},
    { headerName: 'Warehouse NAME', width: 200,  field: 'warehousE_NAME' },
   
    { headerName: 'Name Of The Chemical', width: 200,  field: 'chemicaL_NAME' },
    // { headerName: 'Name Of The Chemical', width: 100, field: '' },
    // { headerName: 'Supplied From', width: 100, field: '' },
    { headerName: 'Opening Balance', width: 200, field: 'openinG_BALANCE' },

    {
      headerName: 'Receipt', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'receiveD_QTY', 
          width: 100 ,
          

        },
        {
          headerName: 'Value',
          field: 'receiveD_VALUE',    
          width: 100,
                
          
        },
        
        
      ]
    },  
    {
      headerName: 'Issues', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Consumption',           
          width: 100 ,
          children: [
            {
              headerName: 'Qty.',          
              field: 'issueD_C_QTY', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Value',
              field: 'issueD_C_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]

        },
        {
          headerName: 'Inter Transfer', width: 100, headerClass: "ag-center-header",
          cellClass: "ag-center-cell",
          children: [
            {
              headerName: 'Qty.',          
              field: 'issuE_INT_QTY', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Value',
              field: 'issuE_INT_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]
                
          
        },
        
        
      ]
     
    }, 
    {
      headerName: 'Closing Balance', width: 150,   headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'closinG_BAL_SERVICE', 
          width: 150 ,
          

        },
       
      ]
    },  
   
  ];
  
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'WORK LOCATION TYPE',  width: 200,field: 'worK_LOCATION_TYPE',   onCellClicked: this.makeCellClickedCH.bind(this),
    cellRenderer: function (params) {
      return params.value != "TOTAL" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
    },
    tooltipField: "WORK LOCATION TYPE", headerTooltip: "WORK LOCATION TYPE", },
 
    // { headerName: 'Name Of The Chemical', width: 100, field: '' },
    // { headerName: 'Supplied From', width: 100, field: '' },
    
    { headerName: 'Opening Balance', width: 200, field: 'opeN_BALANCE' },

    {
      headerName: 'Receipt', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'receiveD_QTY', 
          width: 100 ,
          

        },
        {
          headerName: 'Value',
          field: 'receiveD_VALUE',    
          width: 100,
                
          
        },
        
        
      ]
    },  
    {
      headerName: 'Issues', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Consumption',           
          width: 100 ,
          children: [
            {
              headerName: 'Qty.',          
              field: 'issueD_C_QTY', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Value',
              field: 'issueD_C_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]

        },
        {
          headerName: 'Inter Transfer', width: 100, headerClass: "ag-center-header",
          cellClass: "ag-center-cell",
          children: [
            {
              headerName: 'Qty.',          
              field: 'issuE_INT_QTY', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Value',
              field: 'issuE_INT_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]
                
          
        },
        
        
      ]
     
    }, 
    {
      headerName: 'Closing Balance', width: 150,   headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'closinG_BAL_SERVICE', 
          width: 150 ,
          

        },
       
      ]
    },  
   
  ];


  columnDefsWorks = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', },
    
    
    
    { headerName: 'Work Category', width: 200, field: 'workS_CATEGORY', },
    { headerName: 'Region', width: 100, field: 'regioN_NAME', },
    { headerName: 'District', width: 200, field: 'districT_NAME', },
    { headerName: 'Warehouse', width: 200, field: 'warehousE_CODE', },
    { headerName: "Work Particulars ", width: 300, field: 'particulaR_WORKS', },

    { headerName: 'Work Status', width: 100, field: 'worK_STATUS', },
    { headerName: 'Sanctioned Amount', width: 100, field: 'sanctioN_AMOUNT', },
    { headerName: 'Utilized Amount', width: 100, field: 'utilizeD_AMOUNT', },
     

  ];
  
  
  DashboardForm:FormGroup;
  public components;
  public defaultColDef;
  gridApi: any;
  gridColumnApi: any;

  gridApi1: any;
  gridColumnApi1: any;

  
  gridApi2: any;
  gridColumnApi2: any;


  
  gridApi3: any;
  gridColumnApi3: any;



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
  
  constructor(private datef: CustomDateParserFormatter, private router: Router, private service: CommonServices, private formBuilder: FormBuilder, private sanitizer: DomSanitizer,
    private digiservice: DigiServices) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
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
    
    this.DashboardForm = this.formBuilder.group({    
      WHtype:[null], 
      emptype:[null],
    });
    this.Dashboard();
    this.LoadWhDetails('WHTYPE');
    this.getemploylist();
  }
  ChemicalDetails:any[];
  BindDataCH(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;    
    params.api.setRowData(this.ChemicalDetails);
    
  }

  ChemicalDetailsDeta:any[];
  BindDataCHD(params) {
    this.gridApi2 = params.api;
    this.gridColumnApi2 = params.columnApi;    
    params.api.setRowData(this.ChemicalDetailsDeta);
    
  }

  
  
  BindDataWorks(params) {
    this.gridApi3 = params.api;
    this.gridColumnApi3 = params.columnApi;    
    params.api.setRowData(this.Advworks);
    
  }

  iconname1:any;
  emptypes:any;
  getemploylist() {
    this.showloader = true;

    const req = new InputRequest();  

    this.service.postData(req, "Getemployeetypes").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.emptypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));
      this.dc.emptype.setValue("ALL");

  }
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


  Cown:any;Chired:any;Cig:any;Cpeg:any;Ctotal:any;
  Oown:any;Ohired:any;Oig:any;Opeg:any;Ototal:any;

  Vown:any;Vhired:any;Vig:any;Vpeg:any;Vtotal:any;
  Dapmark:any;Dapscscl:any;Dfarmer:any;Dfci:any;Dnafed:any;
  Sreg:any;Sos:any;Scont:any;Sdep:any;Slab:any;Ste:any; 
  a:any;Wnw:any;Wrm:any;Waw:any;
  FFtr:any;FFtp:any;FFcb:any;FFfd:any;
  
  
  
  SDetails:any[];
  
  FFDetails:any[];
  CDetails:any[];
  WDetails:any[]
  Dashboard() {
   
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "MD_DASHBOARD";
   // req.DIRECTION_ID = "33";
     
     
    this.service.postData(req, "WHDashBoardCounts").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }

       if (data.StatusCode == "100") {
console.log(data.Details)
        
  this.Cown=data.Details['table'][0].own; 
  this.Chired=data.Details['table'][0].hired; 
  this.Cig=data.Details['table'][0].ig; 
  this.Cpeg=data.Details['table'][0].peg; 
  this.Ctotal=data.Details['table'][0].total; 
  this.Oown=data.Details['table1'][0].own; 
  this.Ohired=data.Details['table1'][0].hired; 
  this.Oig=data.Details['table1'][0].ig; 
  this.Opeg=data.Details['table1'][0].peg; 
  this.Ototal=data.Details['table1'][0].total; 
  this.Vown=data.Details['table2'][0].own; 
  this.Vhired=data.Details['table2'][0].hired; 
  this.Vig=data.Details['table2'][0].ig; 
  this.Vpeg=data.Details['table2'][0].peg; 
  this.Vtotal=data.Details['table2'][0].total; 
  
 
  this.Dapmark=data.Details['table3'][0].markfed; 
  this.Dapscscl=data.Details['table3'][0].csc; 
  this.Dfarmer=data.Details['table3'][0].fertilisers; 
  this.Dfci=data.Details['table3'][0].fci; 
  this.Dnafed=data.Details['table3'][0].nafed; 

  this.SDetails=data.Details['table4'];

  
  this.FFDetails=data.Details['table6'];
  this.CDetails=data.Details['table5'];
  this.WDetails=data.Details['table7'];
  
  

        
      }
      else
      {
         
      }

    },
      error => console.log(error));
  }



  formtag:boolean=true;


  get dc() { return this.DashboardForm.controls; }
  methodname:any;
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
    if(val=="DEPOSITOR_REGION_MORE_INFO" || val=="DEPOSITOR_WAREHOUSE_MORE_INFO" || val == "TOTAL_EMP_DETAILS")
    {
      


      this.formtag=false;
      if(val=="TOTAL_EMP_DETAILS"){
        
        req.DIRECTION_ID = "1";
        req.TYPEID = "TOTAL_EMP_DETAILS";
      }
     
     else  if(val=="DEPOSITOR_REGION_MORE_INFO")
      {
        req.INPUT_01=this.dc.WHtype.value;
        req.DIRECTION_ID="38";
        req.TYPEID="DEPOSITOR_REGION_MORE_INFO";
      }else{  req.INPUT_01=this.dc.WHtype.value;
        req.DIRECTION_ID="38";req.TYPEID="DEPOSITOR_WAREHOUSE_MORE_INFO";}
      

      this.methodname="DepartmentReports";
    }
    else{
      this.formtag=true;
      this.methodname="DashboardData";
    }
  
    this.service.postData(req, this.methodname).subscribe(data => {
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
          || val=="LD_STATE_LEVEL_MORE_INFO" || val=="LD_REGION_LEVEL_MORE_INFO" || val=="LD_WH_LEVEL_MORE_INFO" || val=="WAREHOUSE_MORE_INFO"|| val=="DEPOSITOR_REGION_MORE_INFO"
           || "DEPOSITOR_WAREHOUSE_MORE_INFO" || "TOTAL_EMP_DETAILS") {
 
          this.GridFillRowData = [];
          this.DynamicData = [];
          if(val == "TOTAL_EMP_DETAILS")
          { if(this.dc.emptype.value == "1")
          this.GridFillRowData = data.Details.filter(function (el) { return el.servicE_TYPE == "Regular" });
          else  if(this.dc.emptype.value == "3")
          this.GridFillRowData = data.Details.filter(function (el) { return el.servicE_TYPE == "Contract" });
          else  if(this.dc.emptype.value == "2")
          this.GridFillRowData = data.Details.filter(function (el) { return el.servicE_TYPE == "Out Sourcing" });
          else  if(this.dc.emptype.value == "4")
          this.GridFillRowData = data.Details.filter(function (el) { return el.servicE_TYPE == "Deputation" });
          else{this.GridFillRowData = data.Details;}
         

          }
          else{  this.GridFillRowData = data.Details;}
        
          this.dynamicheader = [];
          this.Childerndata1 = [];
          this.Childerndata2 = [];
          var res = this.GridFillRowData;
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
                else if (val == "DEPOSITOR_REGION_MORE_INFO" ||val == "SR_STATE_LEVEL_MORE_INFO" || val == "SR_REGION_LEVEL_MORE_INFO" || val == "SR_WH_LEVEL_MORE_INFO" || val == "SR_DETAILED_LEVEL_MORE_INFO") {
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
          else if (val == "DEPOSITOR_REGION_MORE_INFO" || val == "SR_STATE_LEVEL_MORE_INFO" || val == "SR_REGION_LEVEL_MORE_INFO" || val == "SR_WH_LEVEL_MORE_INFO" || val == "SR_DETAILED_LEVEL_MORE_INFO") {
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
    debugger;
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


      else if (this.typeval == "DEPOSITOR_REGION_MORE_INFO") {
        if (this.level == "2")
          this.MoreDetails("DEPOSITOR_WAREHOUSE_MORE_INFO", this.lvlRegioncode, null, null);
       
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

    else if (this.typeval == "DEPOSITOR_REGION_MORE_INFO") {
      if (this.level == "1")
        this.MoreDetails("DEPOSITOR_REGION_MORE_INFO", null, null, null);
     
    }
  }

  MoreInfo(iconname,typevalue,Type)
  {
    this.WOrks="";
    this.dc.WHtype.setValue(null);this.dc.emptype.setValue(null);
    this.typeval = typevalue;
    this.iconname = iconname;
    if(Type=="TOTAL")
    {
      Type="ALL";
    }
    if(typevalue=="TOTAL_EMP_DETAILS"){  this.dc.emptype.setValue(Type);}
    else{this.dc.WHtype.setValue(Type);}
  
    this.Change();
    this.MoreinfoModal.show();

  }
  type:any;
  MoreInfo2(iconname,typevalue,Type)
  {
    this.WOrks="";
    this.typeval = typevalue;
    this.iconname1 = iconname;
    this.type=Type;
    this.status = 1;
   if(typevalue == "")
   {
this.AdvWorksget();
   }
   else{
    this.LoadDetails(typevalue,Type);
   }
    
    this.MoreinfoSingleModal.show();

  }
  lvlworklocationtype:any;
  makeCellClickedCH(event) {
    debugger;
    this.WOrks="";
    this.lvlworklocationtype = event.node.data.worK_LOCATION_TYPE;
    
     this.lvlRegioncode = event.node.data["REGIONAL"];
     if(this.lvlRegioncode)
     {
      this.lvlworklocationtype="";
     }
     
     
          this.status = 2;
     
    this.LoadDetailslevel11();
    

  }
  Back2(){
    this.status = 1;
    this.LoadDetails(this.typeval,this.type);         
      
    }
  LoadDetailslevel11() {
    this.WOrks="";
    this.status = 2;
    this.ChemicalDetailsDeta = [];
    this.showloader = false;
    const req = new InputRequest();
    req.TYPEID="CHEMICALS_REPORT_MORE_INFO"; 

 

if(this.lvlworklocationtype == "")
{
 this.lvlworklocationtype="";
 req.INPUT_01= this.lvlRegioncode;
}
else{
  req.INPUT_01= this.lvlworklocationtype;
}
   
   
 
    req.INPUT_02=this.type;
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ChemicalDetailsDeta = data.Details;        
        this.gridApi2.setRowData(this.ChemicalDetailsDeta);
        console.log(this.ChemicalDetailsDeta);
       
      }
     

    },
      error => console.log(error));
      

  }
  LoadDetails(val,Type) {
    this.WOrks="";
    this.ChemicalDetails = [];
    this.showloader = false;
    const req = new InputRequest(); 
    req.TYPEID= val;
    req.INPUT_01= Type;
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ChemicalDetails = data.Details;        
        this.gridApi1.setRowData(this.ChemicalDetails);
        
       
      } 
     

    },
      error => console.log(error));
      

  }
  Tag:boolean=true;
Change()
{
  this.WOrks="";
  this.level = "1";
  
    this.MoreDetails(this.typeval, null, null, null);
  
}
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData();

  }

  
  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  ExportToExcel2() {
    if(this.status == 1 && this.WOrks == "")
    {
      this.gridApi1.exportDataAsCsv();
    }
    else if(this.status != 1 && this.WOrks == ""){
      this.gridApi2.exportDataAsCsv();
    }
    else{
      
      this.gridApi3.exportDataAsCsv();
    }
   
  }

  WOrks:any;
  Advworks:any[];
  AdvWorksget()
  {
    this.WOrks="WORKS";
    this.showloader = true;
    
    this.Advworks=[];
    const req = new InputRequest();  
    req.TYPEID = "ENGG_WORKS_GET";  req.DIRECTION_ID="35";
    this.service.postData(req, "DeadStock35").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Advworks = data.Details;
        this.gridApi3.setRowData(this.Advworks);
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
        this.gridApi3.setRowData(this.Advworks);
      }

    },
      error => console.log(error));
  }
}
