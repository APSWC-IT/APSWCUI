import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import {InvoicebuttonRendererComponent  } from 'src/app/custome-directives/Invoicebutton-renderer.component';

@Component({
  selector: 'app-credit-debit-invoice',
  templateUrl: './credit-debit-invoice.component.html',
  styleUrls: ['./credit-debit-invoice.component.css']
})
export class CreditDebitInvoiceComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  isWHManager=sessionStorage.getItem("isWHManager");
  isAdmin=sessionStorage.getItem("logUserAdmin");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");


  NgbDateStruct:any;
  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;

  public icons;
  InvoiceDetails: any[];
  loader: boolean = false;
  DepositorForm: FormGroup;
  WHpushFORM: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  isdiv: boolean = false;

  farmerlist: any[];
  cmdtylist: any[];
  mothlist: any[];
  yearlist: any[];
  WHTypelist:any[];
  whlist:any[];

  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('WHPUSHModal') public WHPUSHModal: ModalDirective;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter: false },    
    { headerName: 'Invoice No', width: 120, field: 'invoicE_NO' },
    { headerName: 'Invoice Date', width: 150, field: 'invoicE_DATE'},
    { headerName: 'Booking Id', width: 150, field: 'bookinG_ID' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    { headerName: 'Invoice Value', width: 150, field: 'totaL_INVOICE_VALUE' },
    //{ headerName: 'Commodity Id', width: 150, field: 'commoditY_CODE' },
    //{ headerName: 'Contract Type', width: 120, field: 'contracT_TYPE_NAME'},
    { headerName: 'Invoice Mode', width: 100, field: 'invoicE_MODE_NAME' },  
    { headerName: 'Is Tax Applicable', width: 120, field: 'iS_TAX_APPLICABLE',
      cellRenderer: params => {
         return params.value ?  (params.value == "1" ? "Taxable" : "Non Taxable") : "";
      } 
     }, 
     { headerName: 'Invoice Code', width: 120, field: 'invoicE_CODE'}, 
    { headerName: 'Action',unSortIcon: false, width: 160,  hide: (this.IsPerAdd != "1"), field: 'invoicE_STATUS', cellRenderer: 'buttonRenderer',floatingFilter: false, 
      cellStyle: { 'text-align': "left" },
      cellRendererParams: {
        nextClick: this.Downloadpdf.bind(this),

      },   
  },

  ];



  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder, 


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
    this.frameworkComponents = {
      buttonRenderer: InvoicebuttonRendererComponent,
      
    }

    this.icons = {
      filter: ' '
    }
    
    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      minWidth: 60,
      wrapText:true,
     autoHeight:true,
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

    
    
    let now: Date = new Date();    
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }   
        
    this.DepositorForm = this.formBuilder.group({    
      WHtype:[null],
      Whname:[null],
      Crdtdbtnote: [null, Validators.required]
     
      

    });
    this.WHpushFORM = this.formBuilder.group({
      con: [''],
     
    });
    
    if(this.isAdmin == "1" || this.logUserrole=="2" )
    {
      this.isdiv=true;
      this.istable=false;
      this.LoadWhDetails('WHTYPE');
      
    }
    
    

  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.InvoiceDetails);

  }
  LoadWhDetails(val) {

    this.loader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.qualty.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.loader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if(val=="WHTYPE")
        this.WHTypelist = data.Details;
        else
        this.whlist = data.Details;
      }

    },
      error => console.log(error));
    

  }
  LoadWarehouses(val)
  {
    this.qualty.Whname.setValue(null);
    this.qualty.Crdtdbtnote.setValue("");
    
    this.istable=false;
     this.LoadWhDetails(val);
  }

  LoadDetails() {
    
    this.loader = true;
    const req = new InputRequest();  
    req.INPUT_02 = (this.isAdmin == "1"|| this.logUserrole=="2")?this.qualty.Whname.value: this.workLocationCode;
    req.INPUT_03 = this.qualty.Crdtdbtnote.value;
    
    this.service.postData(req, "GetCreditorDebitInvoiceDetails").subscribe(data => {
      this.loader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
       
        this.InvoiceDetails = data.Details;
        this.gridApi.setRowData(this.InvoiceDetails);        


      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(data.Details);

      }

    },
      error => console.log(error));
   

  }


 

  get qualty() { return this.DepositorForm.controls; }
  get te() { return this.WHpushFORM.controls; }

  GetDetails() {

    this.isSubmit = true; 
    this.InvoiceDetails=[];

    if(this.isAdmin == "1" || this.logUserrole=="2")
    {
      if(!this.qualty.WHtype.value)
      {
        Swal.fire("warning","Select Warehouse Type","warning");
        return false;
      }      
      if(!this.qualty.Whname.value)
      {
        Swal.fire("warning","Select Warehouse Name","warning");
        return false;
        
      }     


    }


    if (this.DepositorForm.invalid) {
      return false;
    }
    this.LoadDetails();

  }
  whid:any;rece:any;
  Downloadpdf(ivlist)
  {
    const dataiv = ivlist.rowData;
    if(dataiv.invoicE_STATUS=="0" && this.isWHManager!="1")
    {
      Swal.fire("warning","You Are Not Authorized To Generate Invoice","warning");
      return false;
    }
    this.loader = true;
    let now: Date = new Date();
    
    const req = new InputRequest();  

    this.whid=(this.isAdmin == "1" || this.logUserrole == "2") ? this.qualty.Whname.value : (sessionStorage.getItem("logusertype") == "WAREHOUSE" ? this.workLocationCode : this.logUserName);
    

    //Live code Start
  //   var encrypted=sessionStorage.getItem("logUserName")+"^"+
  //   sessionStorage.getItem("logUserCode")+"^"+
  //   sessionStorage.getItem("logUserDesigName")+"^"+
  //   sessionStorage.getItem("logUserworkLocationCode")+"^"+
  //   sessionStorage.getItem("logUserworkLocationName")+"^"+
  //   "WAREHOUSE_INVOICES"+"^"+
  //   dataiv.invoicE_YEAR+"^"+
  //   dataiv.invoicE_MONTH+"^"+
  //   dataiv.invoicE_NO+"^"+
  //   this.qualty.Crdtdbtnote.value+"^"+
  //   dataiv.invoicE_MODE+"^"+
  //   dataiv.iS_TAX_APPLICABLE+"^"+
  //   dataiv.contracT_TYPE+"^"+
  //   this.whid+"^"+
  //   dataiv.invoicE_CODE+"^"+
  //   dataiv.commoditY_ID;
  //  // window.open("https://uatapswc.ap.gov.in/esigntest/Esign/esignrequest.aspx?id="+encrypted)
  //  this.rece="https://apswc.ap.gov.in/esigntest/Esign/esignrequest.aspx?id="+encrypted;
  //   this.WHPUSHModal.show();


//Live code end


  //testing code start

  
    req.DIRECTION_ID="18";
    //req.TYPEID="DEBIT_CREDIT";
    req.TYPEID="WAREHOUSE_INVOICES";
    req.INPUT_02=dataiv.invoicE_YEAR;
    req.INPUT_03=dataiv.invoicE_MONTH;
    req.INPUT_04=dataiv.invoicE_NO;
    req.INPUT_05=this.qualty.Crdtdbtnote.value;
    req.INPUT_06=dataiv.invoicE_MODE;
    req.INPUT_07=dataiv.iS_TAX_APPLICABLE;
    req.INPUT_08=this.logUserName;
    req.INPUT_09=dataiv.contracT_TYPE;
    req.INPUT_10=(this.isAdmin == "1"|| this.logUserrole=="2")?this.qualty.Whname.value: this.workLocationCode;
    req.INPUT_11=dataiv.invoicE_CODE;
    req.INPUT_12=dataiv.commoditY_CODE;
    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
     
      if (data.Status == "Success") {
        if(data.CertIssuerData.Base64pdf && data.CertIssuerData.Base64pdf!="101")
        {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = dataiv.registratioN_NAME+"_"+dataiv.contracT_TYPE_NAME+"_"+dataiv.debiT_CREDIT+"Invoice"+".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);       


        }
       
        //console.log(data.Details);Base64pdf
        //this.fillPDFData(data.Details[0])
        this. GetDetails();
        this.loader = false;
      }
      else
      {
        Swal.fire('warning', data.Reason, 'warning');
        this.loader = false;
      }

    },
      error => console.log(error));

      //testing code end
      

  }

  consent()
  {

    if (!this.te.con.value) {
      Swal.fire('warning', "Please Accept consent", 'warning');
      return false;
    }
    else
    {
      
       window.open(this.rece)
    }
  }
  CloseWHPUSHModal()
  {
    this.WHPUSHModal.hide();
  }


}
