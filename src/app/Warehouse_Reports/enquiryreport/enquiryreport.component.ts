import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-enquiryreport',
  templateUrl: './enquiryreport.component.html',
  styleUrls: ['./enquiryreport.component.css']
})


export class enquiryreportComponent implements OnInit {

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
  StockDetails: any[];
  commoditylist: any[];
  showloader: boolean = false;

  enqForm: FormGroup;
  AttendanceForm: FormGroup;

  AttendanceList: any = [];
  istable: boolean = false;
  NgbDateStruct: any;

  WHTypelist: any[];
  whlist: any[];
  farmerlist: any[];

  isdiv: boolean = false;

  isSubmit: boolean = false;

  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [
    { headerName: 'Sr No', unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name', width: 150, field: 'emP_NAME' },
    { headerName: 'Requested Date', width: 150, field: 'date' },
    { headerName: 'Required Space Details', width: 150, field: 'requiremenT_SPACE' },
    { headerName: 'Request Description', width: 150, field: 'requiremenT_DESC' },
    { headerName: 'Mobile No', width: 150, field: 'mobilE_NO' },
    { headerName: 'Alt Mobile No', width: 150, field: 'alT_MOBILE_NO' },
    { headerName: 'Email Id', width: 150, field: 'emaiL_ID' },
    { headerName: 'City', width: 150, field: 'city' },
    { headerName: 'Address', width: 150, field: 'address' },
    { headerName: 'Pincode', width: 150, field: 'pincode' },
    { headerName: 'District', width: 150, field: 'district' },
    { headerName: 'State', width: 150, field: 'state' },
    { headerName: 'Country', width: 150, field: 'country' },
    { headerName: 'Responded Date', width: 150, field: 'respondeD_DATE' },
    { headerName: 'B&L Remarks', width: 150, field: 'remarks' }, 
    { headerName: 'Updated By', width: 150, field: 'updateD_BY' }, 
    {
      headerName: 'Action', width: 100, onCellClicked: this.editClick.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">Edit</u>';
      }
    },

  ];




  GridFillRowData: any[];


  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,

    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,


  ) {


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
      //flex: 1,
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
    this.enqForm = this.formBuilder.group({
      resdate: [null],
      remarks: [null]
    });
    const current = new Date();
    this.minDate = {
      year: current.getFullYear(),
      month: current.getMonth() + 1,
      day: current.getDate()
    };
  }

  get EF() { return this.enqForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.EnqList);
  }

  EnqList: any[];
  LoadDetails() {

    debugger
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "57";
    req.TYPEID = "STORAGE_GET";
    this.EnqList = [];
    this.service.postData(req, "GetScrollNewMessage").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { return; }
      if (data.StatusCode == "100") {
        this.EnqList = data.Details;
        this.gridApi.setRowData(this.EnqList);
      }
      else {

        this.gridApi.setRowData(this.EnqList);
      }
    },
      error => console.log(error));

  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  UpdateEnqForm() {
    const req = new InputRequest();
    req.DIRECTION_ID = "57";
    req.TYPEID = "112";
    if(this.EF.remarks.value == "" || this.EF.remarks.value == null)
    {
      Swal.fire('warning','please enter remarks','warning');
      return false;
    }
    if(this.EF.resdate.value == "" || this.EF.resdate.value == null)
    {
      Swal.fire('warning','please select responded date','warning');
      return false;
    }
    req.INPUT_01 = this.EF.remarks.value;
    req.INPUT_02 = this.EF.resdate.value;
    req.INPUT_03 = this.TrxId;
    this.showloader = true;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { return; }
      if (data.StatusCode == "100") {
        this.EnqUptModal.hide();
        Swal.fire('success', 'Record Updated Successfully', 'success');
        this.LoadDetails();
      }
      else {
        this.EnqUptModal.hide();
        Swal.fire('warning', data.statuS_TEXT, 'warning');
      }
    });
  }
  TrxId:any;
  @ViewChild('EnqUptModal') public EnqUptModal: ModalDirective;
  editClick(event) {
    debugger
    this.enqForm.reset();
    if(event.node.data.respondeD_DATE != null || event.node.data.remarks != null)
    {
      Swal.fire('warning','record already updated','warning');
      return false;
    }    this.EnqUptModal.show();
    this.TrxId = event.node.data.trX_ID;
  }
  maxDate: any;
  minDate: any;
  getTime() {
    debugger;
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "57";
    req.TYPEID = "GET_DATE";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") {
        Swal.fire('warning', 'UnAuthorized User', 'warning');
        this.router.navigate(['/Login']);
        return;
      }
      if (data.StatusCode == "100") {
        this.maxDate = data.Details[0].currdate.split('-').reverse().join('-');
      } else {
        Swal.fire('warning', data.StatusMessage, 'warning');
      }
    }, error => console.log(error));
  }

}
