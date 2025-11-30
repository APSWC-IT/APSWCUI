import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-pand-a-reports',
  templateUrl: './pand-a-reports.component.html',
  styleUrls: ['./pand-a-reports.component.css']
})
export class PandAReportsComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  gridApi: any;
  gridColumnApi: any;
  gridApi1: any;
  gridColumnApi1: any;
  gridApi2: any;
  gridColumnApi2: any;
  gridApi3: any;
  gridColumnApi3: any;
  gridApi4: any;
  gridColumnApi4: any;
  gridApi5: any;
  gridColumnApi5: any;
  gridApi6: any;
  gridColumnApi6: any;
  gridApi7: any;
  gridColumnApi7: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  MonthlyLPOEDetails: any[];
  MonthlyREPPDetails: any[];
  MonthlyEJSCDetails: any[];
  MonthlyAIERDetails: any[];
  MonthlyREREDetails: any[];
  MonthlyEPUSDetails: any[];
  MonthlyERFSDetails: any[];
  MonthlyTEMRDetails: any[];

  AssetDetails: any[];
  showloader: boolean = false;
  farmerlist: any[];
  MonthlyConditionForm: FormGroup;
  MonthlyConditionDetails: any[];
  isSubmit: boolean = false;
  istable: boolean = true;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn: boolean = true;
   
  yearlist: any[];
  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefsLPOE = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Emp Login Id', width: 200, field: 'emP_CODE'},
    { headerName: 'Name of the Employee', width: 150, field: 'emP_NAME' ,cellStyle: { textAlign: 'left' }},
    { headerName: 'Employee Type', width: 150, field: 'emP_TYPE',cellStyle: { textAlign: 'left' } },
    { headerName: 'Designation', width: 150, field: 'designation' ,cellStyle: { textAlign: 'left' }},
    { headerName: 'Work Location Type', width: 150, field: 'worK_LOCATION_TYPE',cellStyle: { textAlign: 'left' } },
    { headerName: 'Work Location Name', width: 150, field: 'worK_LOCATION' ,cellStyle: { textAlign: 'left' }},
    { headerName: 'Leave Type', width: 150, field: 'leavE_TYPE' ,cellStyle: { textAlign: 'left' }},
    // { headerName: 'Extent of Land(Acres/cents)', width: 200, field: 'surveY_NUMBER_EXTEND_LAND' },
    // { headerName: 'Date of Possession', width: 100, field: 'possessioN_DATE' },
    { headerName: 'Total Leaves', width: 150, field: 'totaL_BALANCE'},
    { headerName: 'Available Balance', width: 150, field: 'availablE_BALANCE'},
    { headerName: "Requested Date", width: 150, field: 'date'},
    { headerName: 'Application Id', width: 150, field: 'reF_NO'},
    {
      headerName: "Leave Applied", width: 200, field: '',

      children: [
        { headerName: 'From Date', width: 80, field: 'leavE_AVAILED_FROM'},
        { headerName: 'To Date', width: 80, field: 'leavE_AVAILED_TO' },

      ]

    },
    { headerName: 'No of Days', width: 200, field: 'nO_OF_DAYS'},
    { headerName: 'Remarks', width: 150, field: 'remarks',cellStyle: { textAlign: 'left' } },
    { headerName: 'Leave Status', width: 150, field: 'leavE_STATUS' },
  ]


  columnDefsREPP = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'E.Code', width: 200, field: 'emP_ID' },
    { headerName: 'Name of the Employee', width: 150, field: 'namE_OF_THE_EMPLOYEE' },
    { headerName: 'Promoted from the Cadre of', width: 150, field: 'promoteD_FROM_THE_CADRE_OF' },
    { headerName: 'Promoted to the Cadre of', width: 150, field: 'promoteD_TO_THE_CADRE_OF' },
    { headerName: 'Relieved at', width: 200, field: 'relieveD_AT' },
    { headerName: 'Reported at', width: 100, field: 'reporteD_AT' },


    { headerName: 'Reported in the promoted category on', width: 80, field: 'rP_CAT_DATE' },
    { headerName: 'Proc.No & Dt.', width: 80, field: 'proC_NO_AND_DT' },





  ]





  columnDefsEJSC = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'E.Code', width: 150, field: 'e_CODE' },
    { headerName: 'Name of the Employee', width: 150, field: 'emP_NAME' },
    { headerName: 'Designation', width: 150, field: 'designation' },
    { headerName: 'Name of the Center', width: 150, field: 'namE_OF_THE_CENTER' },
    { headerName: 'Date of Joining in SWC', width: 150, field: 'datE_OF_JOINING_IN_SWC' },
    { headerName: 'Ref. No.', width: 150, field: 'reF_NO' },

  ]
  columnDefsAIER= [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'E.Code', width: 150, field: 'emP_ID' },
    { headerName: 'Name of the Employee', width: 150, field: 'emP_NAME' },
    { headerName: 'Designation', width: 150, field: 'designation' },
    { headerName: 'Name of the Center', width: 150, field: 'center' },
    { headerName: 'E.O.L if any', width: 150, field: 'e_O_L_IF_ANY' },
    { headerName: 'Date of Previous Inc.', width: 150, field: 'datE_OF_PREVIOUS_INC' },
    { headerName: 'Date from Which Increment to be given', width: 150, field: 'datE_FROM_WHICH_INCREMENT_TO_BE_GIVEN' },
    { headerName: 'Scale of Pay', width: 150, field: 'scalE_OF_PAY' },
    { headerName: 'Current Basic', width: 150, field: 'currenT_BASIC' },
    { headerName: 'Rate of Increment', width: 150, field: 'ratE_OF_INCREMENT' },
    { headerName: 'FutureBasic', width: 150, field: 'futurE_BASIC' },

  ]

  columnDefsRERE= [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'E.Code', width: 150, field: 'emP_ID' },
    { headerName: 'Name of the Employee', width: 150, field: 'emP_NAME' },
    { headerName: 'Designation', width: 150, field: 'designation' },
    { headerName: 'Place of Working', width: 150, field: 'd_WORK_LOCATION' },
    { headerName: 'Date of Birth', width: 150, field: 'dT_OF_BIRTH' },
    { headerName: 'Date of Retirement', width: 150, field: 'datE_OF_RETIERMENT' },
    { headerName: 'Relieved from Service on', width: 150, field: 'relieveD_FROM_SERVICE_ON' },
    { headerName: 'Ref.No', width: 150, field: 'ref' },
   

  ]
  columnDefsEPUS= [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'E.Code', width: 150, field: 'emP_ID' },
    { headerName: 'Name of the Employee', width: 150, field: 'emP_NAME' },
    { headerName: 'Designation', width: 150, field: 'designation' },
    { headerName: 'Name of the Center', width: 150, field: 'namE_OF_THE_CENTER' },
    { headerName: 'Owing to Suspension Relieved On', width: 150, field: 'owinG_TO_SUSPENSION_RELEIVED_ON' },
    { headerName: 'Ref.No.', width: 150, field: 'reF_NO' },
   
  ]
  columnDefsERFS= [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'E.Code', width: 150, field: 'emP_ID' },
    { headerName: 'Name of the Employee', width: 150, field: 'emP_NAME' },
    { headerName: 'Designation', width: 150, field: 'designation' },
    { headerName: 'Reinstatement/Place of Posting', width: 150, field: 'reinstatE_REPORTING_PLACE' },
    { headerName: 'Owing to Revoke of Suspension Reinstated into Service  and Reported on', width: 250, field: 'reinstatE_REPORTING_DATE' },
    { headerName: 'Ref.No.', width: 150, field: 'reF_NO' },
   
  ] 
   columnDefsTEMR= [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'E.Code', width: 150, field: 'emP_ID' },
    { headerName: 'Name of the Employee(S/Sri/Smt)', width: 150, field: 'emP_NAME' },
    { headerName: 'From', width: 150, field: 'locatioN_FROM' },
    { headerName: 'To', width: 150, field: 'locatioN_TO' },
    { headerName: 'Date of Relieving', width: 150, field: 'datE_OF_RELEAVING' },
    { headerName: 'Date of Joining', width: 150, field: 'datE_OF_JOINING' },
    { headerName: 'Ref.No. & Date', width: 150, field: 'reF_NO_AND_DATE' },

  ]








  mothlist: any[];
  isAprvbtn: boolean;





  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
  ) {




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
    this.MonthlyConditionForm = this.formBuilder.group({
      month: [null],
      year1: [null],
      INReason: [null],
      MQC: [null],
      
    });
    this.LoadMonths();
    this.LoadYears();
    this.getemploylist();

  }




  BindDataLPOE(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyLPOEDetails);
  }

  BindDataREPP(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    params.api.setRowData(this.MonthlyREPPDetails);
  }
  BindDataEJSC(params) {
    this.gridApi2 = params.api;
    this.gridColumnApi2 = params.columnApi;
    params.api.setRowData(this.MonthlyEJSCDetails);
  }

  BindDataAIER(params) {
    this.gridApi3 = params.api;
    this.gridColumnApi3 = params.columnApi;
    params.api.setRowData(this.MonthlyAIERDetails);
  }
  BindDataRERE(params) {
    this.gridApi4 = params.api;
    this.gridColumnApi4 = params.columnApi;
    params.api.setRowData(this.MonthlyREREDetails);
  }
  BindDataEPUS(params) {
    this.gridApi5 = params.api;
    this.gridColumnApi5 = params.columnApi;
    params.api.setRowData(this.MonthlyEPUSDetails);
  }
  BindDataERFS(params) {
    this.gridApi6 = params.api;
    this.gridColumnApi6 = params.columnApi;
    params.api.setRowData(this.MonthlyERFSDetails);
  }
  BindDataTEMR(params) {
    this.gridApi7 = params.api;
    this.gridColumnApi7 = params.columnApi;
    params.api.setRowData(this.MonthlyTEMRDetails);
  }

  methodname:any;
  LoadDetails1() {
    this.methodname="";
    this.showloader = true;
    const req = new InputRequest();
    if (this.asset.MQC.value == "LPOE") {
      this.MonthlyLPOEDetails = [];
      req.DIRECTION_ID = "37";
      req.TYPEID = "LEAVE_MONTHLY_GET";
      this.methodname = "SFSP37";
    }
    else if (this.asset.MQC.value == "REPP") {
      this.MonthlyREPPDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "PROMOTED_GET";
      this.methodname = "CashReceipt40";

    }
    else if (this.asset.MQC.value == "EJSC") {
      this.MonthlyEJSCDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "COMPASSIONATE_GET";this.methodname = "CashReceipt40";

    }
    else if (this.asset.MQC.value == "AIER") {
      this.MonthlyEJSCDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "INCREMENT_AMT_EMPLOYEES";this.methodname = "CashReceipt40";

    }
    else if (this.asset.MQC.value == "RERE") {
      this.MonthlyREREDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "CATEGORY_GET";this.methodname = "CashReceipt40";

    }
    else if (this.asset.MQC.value == "EPUS") {
      this.MonthlyEPUSDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "SUSPENSION_GET";this.methodname = "CashReceipt40";

    }

    else if (this.asset.MQC.value == "ERFS") {
      this.MonthlyERFSDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "REVOKED_GET";this.methodname = "CashReceipt40";

    }

    else if (this.asset.MQC.value == "TEMR") {
      this.MonthlyTEMRDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "TRANSFERS_GET";  this.methodname = "CashReceipt40";

    }



    else {
      this.showloader = false;
      return false;
    }

    req.INPUT_01 = this.asset.month.value;
    req.INPUT_02 = this.asset.year1.value;
    req.INPUT_03 = this.asset.INReason.value;
    this.service.postData(req, this.methodname).subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.pdfbtn = true;
        if (this.asset.MQC.value == "LPOE") {
          this.MonthlyLPOEDetails = data.Details;
          this.gridApi.setRowData(this.MonthlyLPOEDetails);
        }
        else if (this.asset.MQC.value == "REPP") {
          this.MonthlyREPPDetails = data.Details;
          this.gridApi1.setRowData(this.MonthlyREPPDetails);
        }
        else if (this.asset.MQC.value == "EJSC") {
          this.MonthlyEJSCDetails = data.Details;
          this.gridApi2.setRowData(this.MonthlyEJSCDetails);
        }
        else if (this.asset.MQC.value == "AIER") {
          this.MonthlyAIERDetails = data.Details;
          this.gridApi3.setRowData(this.MonthlyAIERDetails);
        }

        else if (this.asset.MQC.value == "RERE") {
          this.MonthlyREREDetails = data.Details;
          this.gridApi4.setRowData(this.MonthlyREREDetails);
        }
        else if (this.asset.MQC.value == "EPUS") {
          this.MonthlyEPUSDetails = data.Details;
          this.gridApi5.setRowData(this.MonthlyEPUSDetails);
        }
        else if (this.asset.MQC.value == "ERFS") {
          this.MonthlyERFSDetails = data.Details;
          this.gridApi6.setRowData(this.MonthlyERFSDetails);
        }
        else if (this.asset.MQC.value == "TEMR") {
          this.MonthlyTEMRDetails = data.Details;
          this.gridApi7.setRowData(this.MonthlyTEMRDetails);
        }


      }
      else {
        this.pdfbtn = false;

        this.gridApi.setRowData(this.MonthlyLPOEDetails);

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
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.mothlist = data.Details;
        // let month = ('0' + (this.NgbDateStruct.month)).slice(-2)
        // this.mothlist = this.mothlist.filter(m => m.column2 <= month);

      }

    },
      error => console.log(error));


  }

  LoadYears() {

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = 'YEARS_NUMBERS';
    req.DIRECTION_ID = '37';

    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }

    },
      error => console.log(error));


  }

  get asset() { return this.MonthlyConditionForm.controls; }

  ExportToExcel() {
    // this.gridApi.exportDataAsCsv();

    if (this.asset.MQC.value == "LPOE") {
     
      this.gridApi.exportDataAsCsv();
    }
    else if (this.asset.MQC.value == "REPP") {
            this.gridApi1.exportDataAsCsv();
    }
    else if (this.asset.MQC.value == "EJSC") {
       
      this.gridApi2.exportDataAsCsv();
    }
    else if (this.asset.MQC.value == "AIER") {

      this.gridApi3.exportDataAsCsv();
    }

    else if (this.asset.MQC.value == "RERE") {
      
      this.gridApi4.exportDataAsCsv();
    }
    else if (this.asset.MQC.value == "EPUS") {
      this.gridApi5.exportDataAsCsv();
    }
    else if (this.asset.MQC.value == "ERFS") {
      this.gridApi6.exportDataAsCsv();
    }
    else if (this.asset.MQC.value == "TEMR") {
      this.gridApi7.exportDataAsCsv();
    }
  }

  GetDetails() {

    this.isSubmit = true;

    if (this.MonthlyConditionForm.invalid) {
      return false;
    }

    this.MonthlyLPOEDetails = [];
    this.MonthlyREPPDetails = [];
    this.MonthlyEJSCDetails = [];
    this.MonthlyAIERDetails = [];
    this.MonthlyREREDetails = [];
    this.MonthlyEPUSDetails = [];
    this.MonthlyERFSDetails = [];
    this.MonthlyTEMRDetails = [];


    this.LoadDetails1();


  }


  MQCChange() {
    this.LoadDetails1();
  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();
    
    req.INPUT_01 = this.asset.month.value;
    req.INPUT_02 = this.asset.year1.value;
    req.INPUT_03 = this.asset.INReason.value;
    if (this.asset.MQC.value == "LPOE") {
      this.MonthlyLPOEDetails = [];
      req.DIRECTION_ID = "37";
      req.TYPEID = "LEAVE_MONTHLY_GET";
    }
    else if (this.asset.MQC.value == "REPP") {
      this.MonthlyREPPDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "PROMOTED_GET";

    }
    else if (this.asset.MQC.value == "EJSC") {
      this.MonthlyEJSCDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "COMPASSIONATE_GET";

    }
    else if (this.asset.MQC.value == "AIER") {
      this.MonthlyAIERDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "INCREMENT_AMT_EMPLOYEES";

    }
    else if (this.asset.MQC.value == "RERE") {
      this.MonthlyREREDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "CATEGORY_GET";

    }
    else if (this.asset.MQC.value == "EPUS") {
      this.MonthlyEPUSDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "SUSPENSION_GET";

    }

    else if (this.asset.MQC.value == "ERFS") {
      this.MonthlyERFSDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "REVOKED_GET";

    }
    else if (this.asset.MQC.value == "TEMR") {
      this.MonthlyTEMRDetails = [];
      req.DIRECTION_ID = "40";
      req.TYPEID = "TRANSFERS_GET";

    }



    else {
      return false;
    }

    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "PandAReport" + ".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);


      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));





  }

  EMpInMaster:any[]; 


  getemploylist() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "Emp_Inactive_Reason";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.EMpInMaster = data.Details;
        
       

      }
      else {
        
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }
} 
