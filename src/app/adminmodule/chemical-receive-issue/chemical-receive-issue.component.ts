import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { AgGridAngular } from 'ag-grid-angular';
import { DSButtonRendererComponent } from 'src/app/custome-directives/DSbutton-renderer.component';
import { TmplAstRecursiveVisitor } from '@angular/compiler';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';

@Component({
  selector: 'app-chemical-receive-issue',
  templateUrl: './chemical-receive-issue.component.html',
  styleUrls: ['./chemical-receive-issue.component.css']
})
export class ChemicalReceiveIssueComponent implements OnInit {

  loguser: string = sessionStorage.getItem('logUserCode');
  loguserrole: string = sessionStorage.getItem('logUserrole');
  ispwdchanged: string = sessionStorage.getItem('logUserisChnagePassword');
  loguserid: string = sessionStorage.getItem('logUserworkLocationCode');
  Worklocname = sessionStorage.getItem('logUserworkLocationName');
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  slbtn:boolean=false;

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'Sub Category Name', width: 100, field: 'subcategorY_ID', onCellClicked: this.dataclicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Sub Category Name", headerTooltip: "Sub Category Name",
    },


    // { headerName: 'Sub Category Name', width: 200, field: 'subcategorY_ID', },
    { headerName: 'No. of Units', width: 150, field: 'nO_OF_UNITS', },

    { headerName: 'Batch Number', width: 300, field: 'seriaL_NO', },


  ];

  columnDefs1 = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },


    // {
    //   headerName: 'Chemical Name', width: 200, field: 'chemicaL_NAME', onCellClicked: this.dataclicked1.bind(this),
    //   cellRenderer: function (params) {
    //     return '<u style="color:blue">' + params.value + '</u>';
    //   },
    //   tooltipField: "Chemical Name", headerTooltip: "Chemical Name",
    // }, 
    { headerName: 'Chemical Name', width: 200, field: 'chemicaL_NAME', },

    { headerName: 'Serial Number', width: 200, field: 'seriaL_NO', },
    { headerName: 'Date(Purchase/Issue Date)', width: 150, field: 'date', },

    { headerName: 'Receipt', width: 200, field: 'receipt', },
    { headerName: 'Opening Balance', width: 200, field: 'opening', },
    { headerName: 'Particulars', width: 200, field: 'openinG_LOCATION', },
    { headerName: 'Purchase', width: 200, field: 'purchase', },
    { headerName: 'Issue', width: 200, field: 'issue', },

    { headerName: 'Issue Particulars', width: 200, field: 'issuE_LOCATION', },
    { headerName: 'Closing Balance', width: 200, field: 'closing', },

    { headerName: 'Expiry Date', width: 200, field: 'expirY_DATE', },
  ];

  submitted: boolean = false;
  Updated: boolean = false;
  showloader: boolean = false;
  gridApi: any;
  gridColumnApi: any;

  gridApi1: any;
  gridColumnApi1: any;

  frameworkComponents: any;
  public components;
  public defaultColDef;
  RecIssueList: any[];
  StrLocForm: FormGroup;
  IssueForm: FormGroup;
  ReceiveForm: FormGroup;
  IssueDeleteForm: FormGroup;
  SaveIssueDtl: any[];
  SaveRecDtl: any[];
  Regiontypes: any;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  issflg: boolean = false;
  regflg: boolean = false;
  DepositorForm: FormGroup;
  isSubmit: boolean = false;
  gridIssFlg: boolean = false;
  gridRecFlg: boolean = false;

  chemicalName: any;
  subcatagory: any;
  srlno: any;
  trxid: any;

  recchename: any;
  recsrlno: any;
  expdt: any;

  get iss() { return this.IssueForm.controls; }
  get rec() { return this.ReceiveForm.controls; }
  get str() { return this.StrLocForm.controls; }


  constructor(private router: Router,
    private service: CommonServices,
    private fb: FormBuilder,
    // private formBuilder: FormBuilder,
    private datef: CustomDateParserFormatter,
    private digiservice: DigiServices,
    private sanitizer: DomSanitizer) {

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

    this.frameworkComponents = {
      buttonRenderer: DSButtonRendererComponent,
    };

    this.components = {
      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      }
    }

  }

  @ViewChild('IssueModal') public IssueModal: ModalDirective;
  @ViewChild('IssueDeleteModal') public IssueDeleteModal: ModalDirective;
  @ViewChild('ReceiveModal') public ReceiveModal: ModalDirective;
  @ViewChild('StrLocModal') public StrLocModal: ModalDirective;



  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('agGrid1') agGrid1: AgGridAngular;
  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
    this.IssueForm = this.fb.group({
      WHtype: [null],
      Whname: [null],
      region: [null],
      Chemical: [null, Validators.required],
      Batch: [null, Validators.required],
      suplyqty: ['', Validators.required],
      suplydt: ['', Validators.required],
      LocationName: [null],
      Godown: [null],
      Compart: [null],

    });

    this.StrLocForm = this.fb.group({
      LocationName: ['', Validators.required],
      Godown: ['', Validators.required],
      Compart: ['', Validators.required],


    });
    this.ReceiveForm = this.fb.group({
      recdt: ['', Validators.required],
      remarks: [null]

    });


    this.IssueDeleteForm = this.fb.group({
      IssDelete: new FormArray([
        this.fb.group({
          worK_LOCATION: [null, Validators.required],
          trX_ID: [null, Validators.required],
          supplY_DATE: [null, Validators.required],
          seriaL_NO: [null, Validators.required],
          nO_OF_UNITS: [null, Validators.required],
          foR_ID: [null, Validators.required],
          chemicaL_NAME: [null, Validators.required],
        })
      ])
    });
if( sessionStorage.getItem('logUserrole') == '2' ||  sessionStorage.getItem('logUserrole') == '33' || sessionStorage.getItem('logUserSectionID') == '5')
{
this.slbtn = true;
}
else{
  this.slbtn = false;
}

    this.LoadLocations();
    this.reqapp("1");
    this.LoadWhDetails('WHTYPE');
    this.GetSubCategoryDropdown();
  }

  get IssDel() { return this.IssueDeleteForm.controls; }
  get ID() { return this.IssDel.IssDelete as FormArray; }

  getregionlist() {
    //this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "REGIONAL";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Regiontypes = data.Details;
      }
      else {
        // this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }


  radname = "1";
  reqapp(val) {
    //this.showloader = true;
    const req = new InputRequest();
    //Receive
    if (val == '1') {
      this.gridIssFlg = false;
      this.gridRecFlg = true;

      this.radname = "1";
      req.DIRECTION_ID = "34"
      req.TYPEID = "GET_ISSUE_CHEMICALS";
      req.INPUT_01 = this.loguserid;
    }
    //Issue
    if (val == '0') {

      this.gridIssFlg = true;
      this.gridRecFlg = false;

      this.radname = "0";
      req.DIRECTION_ID = "34"
      req.TYPEID = "GET_PURCHASE_CHEMICALS";
      req.INPUT_01 = this.loguserid;
      req.INPUT_02 = "1";
    }

    this.RecIssueList = [];
    this.service.postData(req, 'DepartmentReports').subscribe(
      (data) => {
        // this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
        if (data.StatusCode == '100') {
          this.RecIssueList = data.Details;

          if (val == '1') {//Receive
            this.gridApi.setRowData(this.RecIssueList);
          }
          else//Issue
          {
            this.gridApi1.setRowData(this.RecIssueList);
          }
          console.log(this.RecIssueList);
        }
        else {
          if (val == '1') {//Receive
            this.gridApi.setRowData(this.RecIssueList);
          }
          else//Issue
          {
            this.gridApi1.setRowData(this.RecIssueList);
          }
          Swal.fire(
            'warning',
            'No data found.',
            'warning'
          );
        }
      },
      (error) => console.log(error)
    );

  }


  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.RecIssueList);
  }

  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    params.api.setRowData(this.RecIssueList);
  }

  LoadWhDetails(val) {
    //this.showloader = true;
    const req = new InputRequest();
    let menthodname = "";
    req.INPUT_08 = this.iss.WHtype.value;
    if (val == "WHTYPE")
    {
      req.INPUT_01 = val;
      menthodname = "GetWHDetails";
    }
    else
    {
      req.DIRECTION_ID = "61";
      req.TYPEID = "WAREHOUSES";
      menthodname = "DepartmentReports";
    }
    // req.DIRECTION_ID = "61"
    // req.TYPEID = "ACTIVE_WAREHOUSES";
    // this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.service.postData(req, menthodname).subscribe(data => {
    //this.service.postData(req, "GetWHDetails").subscribe(data => {
      // this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "WHTYPE")
          this.WHTypelist = data.Details;
        else
          this.whlist = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadWarehouses(val) {
    this.LoadWhDetails(val);
  }

  dataclicked(params) {
    this.IssueForm.reset();
    this.ReceiveForm.reset();
    this.trxid = ""; this.recsrlno = "";
    this.chemicalName = "";
    this.subcatagory = "";
    this.srlno = "";
    this.quantity = "";
    this.viewReceiveModel(params)
  }

  dataclicked1(params) {
    this.IssueForm.reset();
    this.ReceiveForm.reset();
    this.trxid = ""; this.recsrlno = "";
    this.chemicalName = "";
    this.subcatagory = "";
    this.srlno = "";
    this.quantity = "";
    this.viewIssueModel()
  }

  viewReceiveModel(event) {
    this.trxid = event.node.data.trX_ID;
    // this.recchename=event.node.data.TRX_ID;
    this.recsrlno = event.node.data.seriaL_NO;
    //this.expdt=event.node.data.TRX_ID;
    this.ReceiveModal.show();
  }

  viewIssueModel() {
    //this.showloader = true;
    if (this.Worklocname == "Head Office") {
      this.getregionlist();
      this.regflg = true;
      this.issflg = false;
    }
    else {
      this.issflg = true;
      this.regflg = false;
    }
    // this.chemicalName=event.node.data.chemicaL_NAME;
    // this.subcatagory=event.node.data.subcategorY_ID;
    // this.srlno=event.node.data.seriaL_NO;
    // this.quantity=event.node.data.closing;
    this.IssueModal.show();
  }
  quantity: any;
  IssueSave() {

    this.submitted = true;
    if (this.IssueForm.invalid) {
      return false;
    }

    const req = new InputRequest();
    req.TYPEID = "120";
    // req.DIRECTION_ID="34";    

    if (this.Worklocname == "Head Office") {
      req.INPUT_01 = this.iss.region.value;
    }
    else {
      req.INPUT_01 = this.iss.Whname.value;
    }

    req.INPUT_02 = this.loguserid;

    req.INPUT_03 = this.iss.Chemical.value;
    req.INPUT_04 = this.iss.suplyqty.value;
    req.INPUT_05 = this.datef.format(this.iss.suplydt.value);
    req.INPUT_06 = this.srlno;

    if (sessionStorage.getItem("isWHManager") == "1") {
      req.INPUT_07 = "1";
    }
    req.INPUT_08 = this.iss.LocationName.value;
    req.INPUT_09 = this.iss.Godown.value;
    req.INPUT_10 = this.iss.Compart.value;

    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        this.SaveIssueDtl = data.Details;
        Swal.fire('success', "Issue Details Saved Successfully !!!", 'success');
        this.ClearIssueFields();
        this.reloadCurrentRoute();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  ReceiveSave() {
    this.submitted = true;
    if (this.ReceiveForm.invalid) {
      return false;
    }

    const req = new InputRequest();
    req.DIRECTION_ID = "34";
    req.TYPEID = "121";
    req.INPUT_01 = this.rec.recdt.value;
    req.INPUT_02 = this.rec.remarks.value;
    req.INPUT_03 = this.trxid;
    //req.USER_NAME=  this.logUserName;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        this.SaveRecDtl = data.Details;
        Swal.fire('success', "Receive  Details Saved Successfully !!!", 'success');
        this.ClearReceiveField();
        this.reloadCurrentRoute();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  ClearIssueFields() {
    this.submitted = false;
    this.IssueForm.reset();
    this.iss.whbutton.setValue('');
    this.iss.region.setValue('');

    this.iss.suplydt.setValue('');
    this.iss.suplyqty.setValue('');
    this.chemicalName = "";
    this.srlno = "";
    this.subcatagory = "";
  }

  ClearReceiveField() {
    this.ReceiveForm.reset();
    this.rec.recdt.setValue('');
    this.rec.remarks.setValue('');
  }

  shopViewClose() {
    this.IssueModal.hide();
  }

  ReceiveClose() {
    this.ReceiveModal.hide();
  }

  SubCategorydd: any[];
  GetSubCategoryDropdown() {
    this.SubCategorydd = [];
    const req = new InputRequest();

    req.INPUT_01 = "CHEMICALS";


    this.service
      .postData(req, 'GetAssetmanagementSubcategoryDetails')
      .subscribe(
        (data) => {
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == '100') {
            this.SubCategorydd = data.Details;

          } else {

            Swal.fire('info', 'Sub Category Dropdown loading failed', 'info');
          }
        },
        (error) => console.log(error)
      );
  }

  BatchQuantityList: any[];
  BatchQuantityLoad() {
    this.srlno = "";
    this.quantity = "";
    this.iss.suplyqty.setValue('');
    this.iss.Batch.setValue('');
    const req = new InputRequest();
    this.BatchQuantityList = [];
    req.DIRECTION_ID = "37";
    req.TYPEID = "CHEMICAL_BAL_SLNO_WISE";
    req.INPUT_01 = this.loguserid;
    req.INPUT_02 = this.iss.Chemical.value;
    this.service.postData(req, 'SFSP37').subscribe(
      (data) => {
        // this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
        if (data.StatusCode == '100') {
          this.BatchQuantityList = data.Details;
          console.log(this.BatchQuantityList);


        }
        else {

        }
      },
      (error) => console.log(error)
    );
  }

  BatchChange() {
    this.srlno = "";
    this.quantity = "";
    this.iss.suplyqty.setValue('');
    this.srlno = this.iss.Batch.value.split(':')[0];
    this.quantity = this.iss.Batch.value.split(':')[1];

  }
  SupplyChange() {
    if (Number(this.iss.suplyqty.value) > Number(this.quantity)) {
      Swal.fire('warning', 'Supply quantity Must be less than or equal to closing balnce of chemical', 'warning');
      this.iss.suplyqty.setValue(''); return false;
    }

  }
  Issue() {
    this.IssueForm.reset();
    this.ReceiveForm.reset();
    this.trxid = ""; this.recsrlno = "";
    this.chemicalName = "";
    this.subcatagory = "";
    this.srlno = "";
    this.quantity = "";
    this.viewIssueModel()
  }
  IssueDelete() {
    this.IssueDeleteGet();
    this.IssueDeleteModal.show();
  }
  StrLoc() {
    this.StrLocGet();
    this.StrLocModal.show();
  }
  StrLocData: any[];
  StrLocGet() {
    const req = new InputRequest();
    req.DIRECTION_ID = "47"
    req.TYPEID = "ISSUE_CHEMICAL_BALANCE";
    req.INPUT_01 = sessionStorage.getItem('logUserworkLocationCode');

    this.StrLocData = [];
    this.service.postData(req, 'LWC47').subscribe(
      (data) => {
        this.showloader = false;
        debugger;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
        if (data.StatusCode == '100') {
          this.StrLocData = data.Details;
        }
      },
      (error) => console.log(error)
    );
  }

  ISSSUEDELETEGET: any[];
  IssueDeleteGet() {
    const req = new InputRequest();
    req.DIRECTION_ID = "47"
    req.TYPEID = "CHEMICAl_ISSUE_DELETE";
    req.INPUT_01 = this.loguserid;
    this.ISSSUEDELETEGET = [];
    this.service.postData(req, 'DepartmentReports').subscribe(
      (data) => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
        if (data.StatusCode == '100') {
          this.ISSSUEDELETEGET = data.Details;
          this.ShowIssueDelete();
        }
      },
      (error) => console.log(error)
    );
  }
  IssueDelBool: boolean = false;
  ShowIssueDelete() {
    if (this.ISSSUEDELETEGET.length > 0) {
      this.IssueDelBool = true;
      this.ID.clear();
      for (let i = 0; i < this.ISSSUEDELETEGET.length; i++) {
        this.ID.push(this.fb.group({
          worK_LOCATION: [null, Validators.required],
          trX_ID: [null, Validators.required],
          supplY_DATE: [null, Validators.required],
          seriaL_NO: [null, Validators.required],
          nO_OF_UNITS: [null, Validators.required],
          foR_ID: [null, Validators.required],
          chemicaL_NAME: [null, Validators.required],
        }));
        this.ID.controls[i].patchValue({
          worK_LOCATION: this.ISSSUEDELETEGET[i].worK_LOCATION,
          trX_ID: this.ISSSUEDELETEGET[i].trX_ID,
          supplY_DATE: this.ISSSUEDELETEGET[i].supplY_DATE,
          seriaL_NO: this.ISSSUEDELETEGET[i].seriaL_NO,
          nO_OF_UNITS: this.ISSSUEDELETEGET[i].nO_OF_UNITS,
          foR_ID: this.ISSSUEDELETEGET[i].foR_ID,
          chemicaL_NAME: this.ISSSUEDELETEGET[i].chemicaL_NAME,
        });
      }
    }
  }
  DeleteIssue(i) {


    Swal.fire({
      title: 'Do you want to delete the issue?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      denyButtonText: `Don't Delete`,
    }).then((result) => {

      if (result.isConfirmed) {
        const req = new InputRequest();
        req.DIRECTION_ID = "47"
        req.TYPEID = "108";
        req.INPUT_01 = this.ID.value[i].trX_ID;
        req.INPUT_02 = this.ID.value[i].foR_ID;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
          this.showloader = false;
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            let result = data.Details[0];
            if (result.rtN_ID === 1) {
              Swal.fire('success', "Issue has been deleted Successfully !!!", 'success');
              this.IssueDeleteModal.hide();
            }
            else {
              Swal.fire('warning', result.statuS_TEXT, 'warning');
            }
          }
          else
            Swal.fire('warning', data.StatusMessage, 'warning');
        },
          error => console.log(error));
      } else if (result.isDenied) {
        Swal.fire('Issue Not Deleted', '', 'info')
      }



    })



  }

  locations: any[];
  LoadLocations() {


    this.iss.Godown.setValue('');
    this.iss.Compart.setValue('');
    this.Godownlist = [];


    this.Compartlist = [];
    this.showloader = true;
    // var data = { "INPUT_01": 'Warehouse' };
    // this.service.postData(data, "GetLocations").subscribe(data => {

    const req = new InputRequest();
    req.DIRECTION_ID = "61"
    req.TYPEID = "ACTIVE_WAREHOUSES";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.locations = data.Details;

      }

    },
      error => console.log(error));
  }




  Compartlist: any[]; Stacklist: any[]; Godownlist: any[];

  LoadGodowns(val, tag: any) {
    this.showloader = true;
    const req = new InputRequest();
    this.Godownlist = [];
debugger;

    this.Compartlist = [];
    if (tag == 'add') {
      this.iss.Godown.setValue('');
      this.iss.Compart.setValue('');
      req.INPUT_01 = val;
      req.INPUT_02 = this.iss.LocationName.value;

    }
    else {
      this.str.Godown.setValue('');
      this.str.Compart.setValue('');
      req.INPUT_01 = val;
      req.INPUT_02 = this.str.LocationName.value.split(':')[0];
    }

  
  
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Godownlist = data.Details;
      }

    },
      error => console.log(error));


  }

  ChangeGodown(val, tag: any) {
    this.Compartlist = [];
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    if (tag == 'add') {
      this.iss.Compart.setValue('');
      req.INPUT_02 = this.iss.LocationName.value
      req.INPUT_03 = this.iss.Godown.value;
    }
    else {
      req.INPUT_02 = this.str.LocationName.value.split(':')[0]
      req.INPUT_03 = this.str.Godown.value;
      this.str.Compart.setValue('');
    }

   
   
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Compartlist = data.Details;
      }

    },
      error => console.log(error));
  }


  StorageLocationUpdate(Obj: any) {
    console.log(Obj);
    this.ChName = '';
    this.ChBtchNo = '';
    this.ChName = Obj.chemicaL_NAME;
    this.ChBtchNo = Obj.seriaL_NO;

    this.isStrUpdate = true;
  }
  ChName: any;
  ChBtchNo: any;
  isStrUpdate: boolean = false;
  StrUpdate() {
    this.Updated = true;
    if (this.StrLocForm.invalid) {
      return false;
    }

    const req = new InputRequest();
    req.DIRECTION_ID = "47";
    req.TYPEID = "110";
    req.INPUT_01 = this.str.LocationName.value.split(':')[0];
    req.INPUT_02 = this.str.Godown.value;
    req.INPUT_03 = this.str.Compart.value;
    req.INPUT_04 = this.ChBtchNo;
    req.INPUT_05 =  sessionStorage.getItem('logUserworkLocationCode');
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "LWC47").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Location  Details Updated Successfully !!!", 'success');
          this.reloadCurrentRoute();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning'); return
        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }
}

