import { Component, OnInit } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-whlintrest',
  templateUrl: './whlintrest.component.html',
  styleUrls: ['./whlintrest.component.css']
})
export class WHLIntrestComponent implements OnInit {

  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  loguserid: string = sessionStorage.getItem("logUserworkLocationCode");


  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
    { headerName: 'Due Date', width: 200, field: 'duE_DATE' },
    { headerName: 'Interest Amount', width: 200, field: 'intresT_AMOUNT' }
    // { headerName: 'Account Number', width: 150, field: 'banK_ACCOUNT_NUM' },
    // { headerName: 'IFSC Code', width: 150, field: 'ifsC_CODE' },
    // { headerName: 'Account Holder Name', width: 200, field: 'accounT_HOLDER_NAME' },
    // { headerName: 'Status', width: 150, field: 'iS_ACTIVE' },
    // {
    //   headerName: 'Action',unSortIcon: false,field: 'status', cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     editClick: this.EditBankStatus.bind(this)
    //   },
    // }
    // { headerName: 'Remarks', width: 200, field: 'remarks' },
    // { headerName: 'Status', width: 200, field: 'forM_STATUS' },
    // { headerName: 'Sanctioned Amount', width: 200, field: 'approveD_AMOUNT' },

    // { headerName: 'Rejected Remarks',  width: 300, field: 'rejecteD_REMARKS'  },
    // { headerName: 'Recent Action at Designation', width: 300, field: 'officeR_DESIGNATION'  },
    // { headerName: 'Recent Action at Name', width: 300, field: 'officeR_NAME'  },
    // {
    //   headerName: 'Action',unSortIcon: false,field: 'ediT_STATUS', cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //CancelClick: this.Cancel.bind(this),
  ];

  showloader: boolean = false;
  gridApi: any;
  gridColumnApi: any;
  defaultColDef: any = [];
  frameworkComponents: any;
  public components;
  installmentli:any =[];


  constructor(  private service: CommonServices) { 

    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      wrapText: true,
      autoHeight: true,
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
    // this.frameworkComponents = {
    //   buttonRenderer: WHBANKMASTEREDITRENDER,
    // }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };


  }

  ngOnInit(): void {
    this.loadinstallli();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.installmentli);
  }

  loadinstallli(){
    const req=new InputRequest();
    req.INPUT_01="";
    // req.INPUT_01="LT00001";
    // req.INPUT_02="90";
    // req.INPUT_03="2021-07-01";
    // req.INPUT_04="50000000";
    // req.INPUT_05="5.25";
    this.service.postData(req,"GETFWHLInterestDetails").subscribe(d=>{
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.installmentli = d.Details;
        this.gridApi.setRowData(this.installmentli);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    },error => console.log(error));
  }

}
