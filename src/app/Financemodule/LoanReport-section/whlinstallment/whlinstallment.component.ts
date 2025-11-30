import { Component, OnInit } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-whlinstallment',
  templateUrl: './whlinstallment.component.html',
  styleUrls: ['./whlinstallment.component.css']
})
export class WHLInstallmentComponent implements OnInit {



  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  loguserid: string = sessionStorage.getItem("logUserworkLocationCode");

    

  columnDefs = [
    { headerName: 'Installment Number', width: 350, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
    { headerName: 'Due Date', width: 350, field: 'duE_DATE' },
    { headerName: 'Installment Amount', width: 350, field: 'installmenT_AMOUNT' }
    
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
  Isdatatrue:boolean=false;
  gridApi: any;
  gridColumnApi: any;
  defaultColDef: any = [];
  frameworkComponents: any;
  public components;
  installmentli:any =[];

  LABankname:any;
    LSAMount:any;
    LSDate:any;
    LSANumber:any;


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
    req.INPUT_01="LT00001";
    req.INPUT_02="90";
    req.INPUT_03="2021-07-01";
    req.INPUT_04="50000000";
    req.INPUT_05="30";
    this.service.postData(req,"GETFWHLInstallmentDetails").subscribe(d=>{
      if (d.StatusCode === 100) {
        this.showloader = false;this.Isdatatrue=true;
        this.LABankname=d.Details[0].loaN_APPROVED_BANK;
        this.LSANumber=d.Details[0].p_BANK_ACCOUNT_NUMBER;
        this.LSAMount=d.Details[0].loaN_SANCTION_AMOUNT;
        this.LSDate=d.Details[0].loaN_SANCTION_DATE;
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
