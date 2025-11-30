import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControlName } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { HttpEventType } from '@angular/common/http';
import { EmployeeSalaryInputRequest, InputRequest } from 'src/app/Interfaces/employee';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { OFFICERAPPREJBUTTONRendererComponent } from 'src/app/custome-directives/OfficerApproveRejectbutton-renderer.component';
import { swalProviderToken } from '@sweetalert2/ngx-sweetalert2/lib/di';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { analyzeAndValidateNgModules } from '@angular/compiler';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
  selector: 'app-warehouse-construction-payment',
  templateUrl: './warehouse-construction-payment.component.html',
  styleUrls: ['./warehouse-construction-payment.component.css']
})
export class WarehouseConstructionPaymentComponent implements OnInit {


  public defaultColDef;
  public components;
  frameworkComponents: any;
  gridApi: any;
  gridApi1: any;
  StockDetails:any[];
  MStockDetails:any[];
  gridColumnApi: any;
  gridColumnApi1: any;
  showloader:boolean=false;
  public consubmitted: boolean = false;
  loguseradmin: string = sessionStorage.getItem("logUserAdmin");

  logUserrole: string = sessionStorage.getItem("logUserrole");
  Worklocname = sessionStorage.getItem("logUserworkLocationName");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  SecCode: string = sessionStorage.getItem("logUserSectionID");
  Secname: string = sessionStorage.getItem("logUserSectionName");
  logUserName: string = sessionStorage.getItem("logUserCode");
  employeetrnsferForm: FormGroup;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'RFP request ID', width: 200, field: 'reQ_ID', cellRenderer: 'actionrender' },
    { headerName: 'RFP Number', width: 150, field: 'rfP_NUMBER' },

    { headerName: 'Firm Name', width: 150, field: 'firM_NAME' },
    { headerName: 'L1 Mobile Number', width: 150, field: 'mobilE_NO' },
    { headerName: 'Tender Description', width: 150, field: 'tendeR_DESCRIPTION' },
    { headerName: 'Warehouse', width: 150, field: 'existinG_NEW',
    cellRenderer: params => {
       return params.value ?  (params.value == "EXIST" ?  params.data.warehousE_NAME+','+params.data.warehousE_TYPE_NAME : params.data.streE_NAME+','+params.data.landmark+','+params.data.districT_NAME) : "";
    } 
   }, 


  ];
  @ViewChild('MMODAL') public MMODAL: ModalDirective;
  @ViewChild('MMODAL1') public MMODAL1: ModalDirective;
  constructor(private formBuilder: FormBuilder, private sanitizer: DomSanitizer, private service: CommonServices, private router: Router, private datef: CustomDateParserFormatter) {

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
    

    this.components = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        var eSpan3 = document.createElement('div');
        var lspan="";
     
        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +

        '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> Milestones</span>' +
        '</div>';
   
          


        return eSpan3;
      },

  
    }

  


    this.frameworkComponents = {

      buttonRenderer: OFFICERAPPREJBUTTONRendererComponent,

    }
  }

  ngOnInit(): void {
    this.employeetrnsferForm = this.formBuilder.group({
    
      Milestones: ['', Validators.required],
      mdesc: ['', Validators.required],
      mamt:['', Validators.required],
      mdate:['', Validators.required],
   
    });
    this.LoadDetails();
  }
  get m() { return this.employeetrnsferForm.controls; }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    params.api.setRowData(this.StockDetails);

  }

  BindDataM(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    params.api.setRowData(this.MStockDetails);
  }
  SubmitmDetails()
  {

  }
  MilestonesChange()
  {
   this.m.mdesc.setValue(this.m.Milestones.value.split(":")[0]);
   this.m.mdate.setValue(this.m.Milestones.value.split(":")[2]);
   this.m.mamt.setValue(this.m.Milestones.value.split(":")[1]);
  }
  LoadDetails() {
    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "17";
    req.TYPEID = "MILESTONE_CONTRACTERS";
  //  req.INPUT_02 = val;
    req.INPUT_01 = this.logUsercode;
    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;
 
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.StockDetails = data.Details;
        this.gridApi.setRowData(this.StockDetails);
      }
      else {
        this.gridApi.setRowData(data.Details);

      }
    },
      error => console.log(error));
  }

  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender" || params.colDef.cellRenderer == "actionrender1") {
      if (params.event.target.classList.value == "dropdown-item text-center HistoryClick" || params.event.target.classList.value == "fa fa-history") {
        this.MData(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center Milestone" || params.event.target.classList.value == "fa fa-edit") {
        this.MData(params);
      }
       

    }
    if (params.colDef.cellRenderer == "buttonRenderer") {
      // this.HistoryWareHouse(params);
    }

  }
  WHLFClosemodal() {
    this.MMODAL.hide();
  }
  MData(row) {
    
     
    this.LoadMDetails(row.data.reQ_ID);
    this.MMODAL.show();
  }
  pagechange(page){
    if(page == "rfp")
    {
       
    }
    else if(page == "wcd")
    {
      
      //this.router.navigate(['/WHConstructionRequestRFP']);
      window.location.href = this.service.sidemenuurl + '/WHConstructionRequestRFP';
    }
    else if(page == "wcr")
    {
      
      //this.router.navigate(['/WHConstructionRequest']);
      window.location.href = this.service.sidemenuurl + '/WHConstructionRequest';
    }
    else if(page == "loan")
    {
      
      //this.router.navigate(['/WHCReqLoanDetails']);
      window.location.href = this.service.sidemenuurl + '/WHCReqLoanDetails';
    }
    else if(page == "l1")
    {
      
      //this.router.navigate(['/AssignL1']);
      window.location.href = this.service.sidemenuurl + '/AssignL1';
    }
    else if(page == "pwcr")
    {
      
      //this.router.navigate(['/WarehouseConstructionPayment']);
      window.location.href = this.service.sidemenuurl + '/WarehouseConstructionPayment';
    }
    
  }

  LoadMDetails(rqid) {
    this.showloader = true; this.MStockDetails = []; //this.Addshow = true;
    const req = new InputRequest();  
    req.INPUT_01 = rqid;
    req.DIRECTION_ID = "17";
    req.TYPEID = "CONTRACTORS_ESTIMATION";
    
    this.service.postData(req, "GetTendersList").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.MStockDetails = d.Details;
        this.gridApi1.setRowData(this.MStockDetails);
        //this.Addshow = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

 
  
  
  //Fd Section
  FDcolumnDefs = [
    { headerName: 'S.No', width: 90, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
    { headerName: 'Reference Id', width: 200, field: 'reQ_ID', cellRenderer: 'actionrender' },
    { headerName: 'Mobile Number', width: 200, field: 'mobilE_NO' },
    { headerName: 'Milestone description', width: 250, field: 'milestonE_DESCRIPTION' },
    { headerName: 'Company Name', width: 250, field: 'firM_NAME' },
    { headerName: 'Estimate End Date', width: 250, field: 'estimatE_DATE' },
    { headerName: 'Amount to be released', width: 200, field: 'amT_TO_BE_RELEASED' }
  ];

}
