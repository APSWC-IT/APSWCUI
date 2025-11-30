

import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { retry } from 'rxjs/operators';

import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';

@Component({
  selector: 'app-delivery-order',
  templateUrl: './delivery-order.component.html',
  styleUrls: ['./delivery-order.component.css']
})
export class DeliveryOrderComponent implements OnInit {
  @ViewChild('agGrid') agGrid: AgGridAngular;
  showloader: boolean = false;
  isSubmit: boolean = false;
  DepForm: FormGroup;
  reciptForm: FormGroup;
  tokens: any = [];

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  isTable: boolean = false;
  tag: any;
  gridColumnApi: any = [];
  gridApi: any = [];


  gridColumnApi1: any = [];
  gridApi1: any = [];
  public rowseledted: object;
  frameworkComponents: any;
  public components;
  public defaultColDef;

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), checkboxSelection: true, },
    // {
    //   headerName: 'Token ID', width: 100, field: 'tokeN_ID' ,hide: (this.IsPerAdd != "1"),onCellClicked: this.makeCellClicked.bind(this),
    //   cellRenderer: function (params) {
    //     return '<u style="color:blue">' + params.value + '</u>';
    //   },
    //   tooltipField: "TokenId", headerTooltip: "Token Id"
    // }, 
    { headerName: 'Receipt Number', width: 200, field: 'receipT_NUMBER' },
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },

    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'No Of Bags', width: 100, field: 'nO_OF_BAGS' },
    { headerName: 'weight', width: 100, field: 'weight' },
    { headerName: 'Delivery Date', width: 150, field: 'issuE_DATE' },

    { headerName: 'Godown', width: 100, field: 'godowN_NAME' },

    { headerName: 'Compartment', width: 100, field: 'compartmenT_NAME' },
    { headerName: 'Stack', width: 100, field: 'stacK_NAME' },

  ];



  columnDefs1 = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), checkboxSelection: true, },
    // {
    //   headerName: 'Token ID', width: 100, field: 'tokeN_ID' ,hide: (this.IsPerAdd != "1"),onCellClicked: this.makeCellClicked.bind(this),
    //   cellRenderer: function (params) {
    //     return '<u style="color:blue">' + params.value + '</u>';
    //   },
    //   tooltipField: "TokenId", headerTooltip: "Token Id"
    // }, 
    { headerName: 'Receipt Number', width: 200, field: 'receipT_NUMBER' },
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },

    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'No Of Bags', width: 100, field: 'nO_OF_BAGS' },
    { headerName: 'weight', width: 100, field: 'weight' },
    { headerName: 'Delivery Date', width: 150, field: 'issuE_DATE' },

    { headerName: 'Godown', width: 100, field: 'godowN_NAME' },

    { headerName: 'Compartment', width: 100, field: 'compartmenT_NAME' },
    { headerName: 'Stack', width: 100, field: 'stacK_NAME' },

  ];





  constructor(private router: Router, private service: CommonServices, private formBuilder: FormBuilder, private datef: CustomDateParserFormatter,) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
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
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };

    this.DepForm = this.formBuilder.group({
      //TokenNo: [null, Validators.required],
      MOT: [''],
      VehicleNO: [''],
      TruckType: [''],
    });
    this.reciptForm = this.formBuilder.group({
      ReceiptType: [null],
      Farmer: [null, Validators.required],
      cmdity: [null, Validators.required],
      RecDt: [null, Validators.required],
      grade: [null, Validators.required],
      Variety: [null, Validators.required],
      CropYear: [null, Validators.required],
    });

  }
  tagR: any;
  ngOnInit(): void {
    // this.LoadTokens();
    this.tag = "Pending";
    this.tagR = "Completed";
    this.LoadFarmers('Farmers');

  }
  get rec() { return this.reciptForm.controls; }
  GetDetails() {
    if (this.tag == "Completed") {
      this.tag = "Pending";
      this.tagR = "Completed";

      // this.LoadTokens(this.tag);
    }
    else {
      this.tagR = "Pending";
      this.tag = "Completed";
      // this.LoadTokens(this.tag);
    }
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    this.LoadTokens("Pending");
  }


  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;

    this.LoadTokens("Completed");
  }

  TokenList: any;
  DownloadDeliveryOrder() {
    if (this.IsPerAdd == "1") {

      if (this.TokenList) {
        // this.rowseledted = {};
        this.isTable = true;

        // this.rowseledted = event.node.data;

        Swal.fire({
          title: 'Are you sure?',
          text: "You won't to download the Delivery Order",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Yes, download it!'
        }).then((result) => {
          if (result.isConfirmed) {
            this.TokenStatusUpdate(this.Rnlist.split(',')[0], this.TokenList);
          }
          else {
            return false;
          }
        })


      }
    }

  }
  Rnlist: any; uniquelist: any[];
  makeCellClicked(event) {

    const selectedNodes = this.agGrid.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.TokenList = selectedData.map(node => `${node.tokeN_ID}`).join(',');
    this.Rnlist = selectedData.map(node => `${node.receipT_NUMBER}`).join(',');

    this.uniquelist = this.Rnlist.split(',').filter((item, i, ar) => ar.indexOf(item) === i);
    if (this.uniquelist.length > 1) {
      Swal.fire('warning', 'Please select Unique Receipt Number Tokens', 'warning');
      return;
    }
  }


  TokenStatusUpdate(rnno, token) {
    this.showloader = true;
    const req = new InputRequest();
    if (!rnno) {
      Swal.fire('warning', 'Receipt Number Missing', 'warning');
      return;

    }
    req.DIRECTION_ID = "34";
    req.TYPEID = "139";
    req.INPUT_02 = rnno;
    req.INPUT_01 = token;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.Downloadpdf(token);
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning'); return
        }
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning'); return
      }
    },
      error => console.log(error));
  }



  LoadTokens(val) {
    this.showloader = true;
    const req = new InputRequest();
    this.tokens = [];
    req.DIRECTION_ID = "34";
    if (val == "Completed") {
      req.TYPEID = "OUT_DELIVERY_GET";
    }
    else {

      req.TYPEID = "DELIVERY_ORDER_GET";

    }
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_03 = this.rec.Farmer.value;
    if (this.rec.cmdity.value) {
      req.INPUT_04 = this.rec.cmdity.value.split(':')[1];
    }
    req.INPUT_05 = this.datef.format(this.rec.RecDt.value);
    req.INPUT_06 = this.rec.Variety.value,
      req.INPUT_07 = this.rec.grade.value,
      req.INPUT_08 = this.rec.CropYear.value;






    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.tokens = data.Details;


        if (val == "Completed") {
          this.gridApi1.setRowData(this.tokens);
        }
        else {

          this.gridApi.setRowData(this.tokens);

        }
      }
      else {

        console.log(data.StatusMessage);
        this.gridApi.setRowData(this.tokens);
        this.gridApi1.setRowData(this.tokens);

      }
    },
      error => console.log(error));
  }


  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }



  Downloadpdf(val) {
    console.log(val);
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "34";
    req.TYPEID = "DELIVERY_ORDER_GET"
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_09 = val;


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "DeliveryOrder" + ".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);


      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));

    this.reloadCurrentRoute();
  }



  cropyear: any[];
  GetCropYearListChange() {


    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "34";
    req.TYPEID = "DEPT_CROP_YEAR";
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.rec.Farmer.value;
    req.INPUT_03 = this.rec.cmdity.value.split(':')[0];
    req.INPUT_04 = this.rec.cmdity.value.split(':')[1];
    req.INPUT_05 = this.rec.Variety.value;
    req.INPUT_06 = this.rec.grade.value;
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.cropyear = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }



  cmdtylist: any[];

  LoadCommodites(val) {

    this.rec.cmdity.setValue(null);
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_03 = this.rec.Farmer.value;
    req.INPUT_04 = "WHR";
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.cmdtylist = data.Details;

      }

    },
      error => console.log(error));


  }
  Commodities: any[]; CommoditiesName: any[]; VarietyList: any[]; Gradelist: any[];
  LoadCom(val) {

    const req = new InputRequest();
    req.TYPEID = "COMMODITY_STACK_GET";
    req.DIRECTION_ID = "13";

    req.INPUT_01 = this.workLocationCode;
    if (val == "V") {
      this.VarietyList = [];
      this.rec.Variety.setValue(null);
      this.rec.grade.setValue(null);
      this.rec.CropYear.setValue(null);
      req.INPUT_02 = this.rec.cmdity.value.split(':')[1];
    }
    else if (val == "G") {
      this.Gradelist = [];
      this.rec.grade.setValue(null);
      this.rec.CropYear.setValue(null);
      req.INPUT_02 = this.rec.cmdity.value.split(':')[1];
      req.INPUT_03 = this.rec.Variety.value
    }
    else {
      this.Commodities = [];
      this.rec.CropYear.setValue(null);
      this.rec.Variety.setValue(null);
      this.rec.cmdity.setValue(null);
      this.rec.grade.setValue(null);
    }


    this.showloader = true;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {



        if (val == "V") {
          this.VarietyList = data.Details;
        }
        else if (val == "G") {

          this.Gradelist = data.Details;
        }
        else {
          this.Commodities = data.Details;
        }
        // this.imagespath = this.Commodities.filter((m) => m.id != ind.simages);
        // .filter((value, index, categoryArray) => categoryArray.indexOf(value) === index);
        //this.CommoditiesName= this.Commodities.map(item => item.commoditY_NAME).filter((value, index, self) => self.indexOf(value) === index);




      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }
  GetDODetails() {
    this.LoadTokens(this.tag);
  }


  farmerlist: any[];
  LoadFarmers(val) {
    this.farmerlist = [];
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_03 = "WHR";
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.farmerlist = data.Details;
      }

    },
      error => console.log(error));


  }

  //date start
  minDate: string;
  getCurrentDate(): Date {
      return new Date();
  }
  //date end

}

