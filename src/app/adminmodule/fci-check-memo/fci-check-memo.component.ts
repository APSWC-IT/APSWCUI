import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { EMPButtonRendererComponent } from 'src/app/custome-directives/Empbutton-renderer.component';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { DomSanitizer } from '@angular/platform-browser';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Pipe, PipeTransform } from '@angular/core';
import { NumberLiteralType } from 'typescript';
import { RoundPipe } from 'ngx-pipes';



@Component({
  selector: 'app-fci-check-memo',
  templateUrl: './fci-check-memo.component.html',
  styleUrls: ['./fci-check-memo.component.css']
})
export class FCICheckMemoComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  worklocationtype: string = sessionStorage.getItem("logUserworkLocationtype");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  isWHManager: string = sessionStorage.getItem("isWHManager");

  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails: any[];
  showloader: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  INVOICEFORM: FormGroup;
  INVOICE0108FORM: FormGroup;
  INVOICE0209FORM: FormGroup;
  INVOICE05061213FORM: FormGroup;
  INVOICE14151617FORM: FormGroup;
  INVOICE0310FORM: FormGroup;
  INVOICE07FORM: FormGroup;
  
  MainForm:FormGroup;
  QtyForm: FormGroup;
  QuantityCheck: FormGroup;
  isQtySubmit: boolean = false;
  
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn: boolean = false;
  radname: any;
  InvoiceReportForm: FormGroup;
  @ViewChild('ViewModal') public ViewModal: ModalDirective; 
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Invoice Serial No', width: 200, field: 'invoicE_SERIAL_NO' , cellRenderer: 'actionrender' },
    { headerName: 'Regional Office Status', width: 100, field: 'rM_STATUS' },
    { headerName: 'Head Office Status', width: 100, field: 'fA_STATUS' },
    
    
    { headerName: 'Invoice Code', width: 70, field: 'invoicE_CODE'  },
    { headerName: 'Date Of Invoice', width: 100, field: 'datE_OF_INVOICE' },
    { headerName: 'Service Receiver Name', width: 150, field: 'sR_NAME' },
    { headerName: 'Service Receiver Address', width: 200, field: 'sR_ADDRESS' },
    { headerName: 'Service Receiver City', width: 100, field: 'sR_CITY' },
    { headerName: 'Service Receiver GST', width: 100, field: 'sR_GSTIN' },
    
    { headerName: 'Service Receiver State', width: 100, field: 'sR_STATE' },
    { headerName: 'SAC Code', width: 100, field: 'saC_HSN_CODE' },
    { headerName: 'Total Invoice Value', width: 100, field: 'totaL_INVOICE_VALUE' }, 


  ];

  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,

    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,

    private sanitizer: DomSanitizer

  ) {

    // this.LevelForm = this.formBuilder.group({
    //   Month:[''],
    //   Year:[''],
    // });
   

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



    this.frameworkComponents = {
      buttonRenderer: EMPButtonRendererComponent,

    }

   
    let aprrej = "";
    let viewhtml = "";
     
     
      let downhtml="";
     
   
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
       
        if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") 
        {
          if ((params.data.rM_STATUS == "PENDING" )) {
            aprrej = '<span class="dropdown-item text-center Aprrej"><i class="fa fa-check"></i> Approve/Reject</span>';
          }
          else{
            aprrej="";
          }
          
         
        }
        else if(sessionStorage.getItem("logUserworkLocationtype") == "Head Office"  && sessionStorage.getItem("logUserSectionID") == '4')
        {
          if ((params.data.fA_STATUS == "PENDING" )) {
            aprrej = '<span class="dropdown-item text-center Aprrej"><i class="fa fa-check"></i> Approve/Reject</span>';
          }
          else{
            aprrej="";
          }
        }
        else{
          aprrej="";
        }
        downhtml = '<span class="dropdown-item text-center downClick"><i class="fa fa-download">Download</i></span>';
        
        viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye">View</i></span>';

        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + aprrej+  viewhtml +downhtml+
          '</div>';

        return eSpan3;

      },
    };


    this.QtyForm = this.formBuilder.group({
      bags: this.formBuilder.array([
        this.formBuilder.group({
          BagWeight: ['', Validators.required],
          From: ['1', Validators.required],
          To: ['', Validators.required],


        })
      ])
    });




    this.QuantityCheck = this.formBuilder.group({
      records: this.formBuilder.array([
        this.formBuilder.group({
          ABagWeight: ['', Validators.required],



        })
      ])
    });

    // this.QuantityCheck = this.formBuilder.group({
    //   records: this.formBuilder.array([
    //     this.formBuilder.group({
    //       ABEmptyagWeight: ['', Validators.required],



    //     })
    //   ])
    // });

    this.MainForm = this.formBuilder.group({
      WAREHOUSE_CODE:[''],
      REGISTRATION_ID:[''],
      MILLER_CODE:[''],
      SOURCE_OF_RECEIPT:[''],
      ACK_NUMBER:[''],
      DUMPING_DATE:[''],
      NO_OF_BAGS:[''],
      CONSIGNMENT_BAGS:[''],
      COMMODITY_CODE:[''],
      VARIETY_ID:[''],
      GRADE_ID:[''],
      CROP_YEAR:[''],
      DATE_OF_ACCEPTANCE:[''],
      DATE_OF_STACKING:[''],
      DELIVERY_ORDER_NO:[''],
      TRUCK_SHEET_NO:[''],
      DISPATCHING_CENTER:[''],
      CONSIGNEE:[''],
      DESTINATION:[''],
      DUMPING_AREA:[''],
      CONSIGNOR:[''],
      COMPARTMENT_ID:[''],
      STACK_ID:[''],
      CONDITION_OF_BAGS:[''],
      TYPE_OF_BAGS_USED:[''],
      GROSS_WEIGHT:[''],
      AVG_GROSS_WEIGHT_BAG:[''],
      AVG_WEIGHT_BAG:[''],
      TARE_WEIGHT:[''],
      NET_WEIGHT:[''],
      MOISTURE:[''],
      QUANITY_DEDUCTION:[''],
      MODE_OF_WEIGHTMENT:[''],
      PER_OF_MOISTURE:[''],
      INSERTED_BY:[''],


      AVG_WTOF_TWOPERCENT_GUNNIES:[''],
      WEIGHBRIDGE_WEIGHT:[''],
      TARE_WEIGHT_OF_TOTAL_GUNNIES:[''],
      NET_WEIGHT_OF_CONSIGNMENT:[''],
      WT_AFTER_VALUECUTDEDUCTION:[''],
      TOTAL_WEIGHT_OF_CONSIGNMENT:[''],


      records: this.formBuilder.array([
        this.formBuilder.group({
          ABagWeight: ['', Validators.required],
        })
      ]),
      recordsempty: this.formBuilder.array([
        this.formBuilder.group({
          ABagEmptyWeight: ['', Validators.required],
        })
      ]),
      TruckWaybillrecords: this.formBuilder.array([
        this.formBuilder.group({
          Truck: ['', Validators.required],
          Waybill: ['', Validators.required],
        })
      ]),
      
    });
   }
 
  lname: any;
  ngOnInit(): void {
   
    //this.lname = sessionStorage.getItem('logUserworkLocationName');
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.InvoiceReportForm = this.formBuilder.group({
      WHtype: [''],
      Whname: [''],
      ICode:[''],
      month:[''],
      year:[''],
    });


    this.INVOICE0108FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],
      LDPer: [''],
      LDValue: [''],
      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      Month: [''],
      Year: [''],
      INVOICE01: new FormArray([
        this.formBuilder.group({


          Commodity: [''],
          ResSpace: [''],
          POInvoice: [''],
          Rate: [''],
          Total: [''],


        })
      ]),
    });


    
    this.INVOICE07FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],
      
      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      Month: [''],
      Year: [''],
      INVOICE07: new FormArray([
        this.formBuilder.group({


          Commodity: [''],
          stockstore: [''],
          MaxStockGty: [''],
          VOS: [''],
          ROI: [''],
          Total: [''],


        })
      ]),
    });


    this.INVOICE0310FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],

      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],

      VOS: [''],
      NOD: [''],
      Rate: [''],
      InsurValue: [''],

      INVOICE03: new FormArray([
        this.formBuilder.group({
          Commodity: [''],
          WHR: [''],
          DoDeposit: [''],
          CRT: [''],
          DODelivery: [''],

          NOBags: [''],
          ROBags: [''],
          NODays: [''],
          Month: [''],
          Week: [''],
          Total: [''],
          RebatePer: [''],
          RebateVal: [''],
        })
      ]),
    });




    this.INVOICE0209FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],
      LDPer: [''],
      LDValue: [''],
      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      Month: [''],
      Year: [''],
      TotStrCharges: [''],
      InsCharges: [''],
      Commodity: [''],
      Reserved: [''],


      INVOICE02: new FormArray([
        this.formBuilder.group({
          Date: [''],
          OB: [''],
          Receipt: [''],
          GC: [''],
          Total: [''],
          EOR: [''],
          Deliveries: [''],
          GR: [''],
          Balance: [''],
          ADEOR: [''],
          CBalance: [''],
          POS: [''],
          NOD: [''],
          Month: [''],
          Week: [''],
          Rate: [''],
          Amount: [''],

        })
      ]),
    });





    this.INVOICE14151617FORM = this.formBuilder.group({

      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      DOS: [''],
      Total: [''],



    });



    this.INVOICE05061213FORM = this.formBuilder.group({
      RebPer: [''],
      RebateValue: [''],
      LDPer: [''],
      LDValue: [''],
      TatTax: [''],
      CGST: [''],
      SGST: [''],
      IGST: [''],
      TotInvValue: [''],
      SupNo: [''],
      SupDate: [''],

      INVOICE05: new FormArray([
        this.formBuilder.group({
          DebitCreditParticulars: [''],
          Total: [''],


        })
      ]),
    });

    this.INVOICEFORM = this.formBuilder.group({
      ICode: [null, Validators.required],
      Depositor: [null, Validators.required],
      address: ['', Validators.required],
      City: ['', Validators.required],
      State: ['', Validators.required],
      GST: ['', Validators.required],
      DOI: ['', Validators.required],
      SRes: ['', Validators.required],
      Submitted: ['', Validators.required],

      Reserved: ['', Validators.required],
      SupNo: ['', Validators.required],
      SupDate: ['', Validators.required],
      InvSerNo: ['', Validators.required],

      PeriodResFormArray: new FormArray([
        this.formBuilder.group({
          PRes: [''],
        })
      ]),







    });
    if (sessionStorage.getItem("logUserworkLocationtype") == "Regional" || sessionStorage.getItem("logUserworkLocationtype") == "Head Office") {
      this.isdiv = true;
      this.invoicediv = false;
      this.radname="1";
      this.LoadWhDetails('WHTYPE');
    }
    else {
      this.radname="0";
      this.invoicediv = true;
      this.isdiv = false;
      this.GetDetails();
    }

    this.InvoiceCodeGSTMaster();
    this.LoadDepositors();
    this.ServiceProvider();
    this.GSTRates();
    this.LoadMonths();
    this.LoadYears();
  }


  invoicediv: boolean = false;


  
  get invform() { return this.InvoiceReportForm.controls; }


  get dep() { return this.INVOICEFORM.controls; }
  get pr() { return this.dep.PeriodResFormArray as FormArray; }


  get dep0108() { return this.INVOICE0108FORM.controls; }
  get I01() { return this.dep0108.INVOICE01 as FormArray; }




  get dep0209() { return this.INVOICE0209FORM.controls; }
  get I02() { return this.dep0209.INVOICE02 as FormArray; }


  get dep0310() { return this.INVOICE0310FORM.controls; }
  get I03() { return this.dep0310.INVOICE03 as FormArray; }



  get dep05061213() { return this.INVOICE05061213FORM.controls; }
  get I05() { return this.dep05061213.INVOICE05 as FormArray; }





  get dep14151617() { return this.INVOICE14151617FORM.controls; }


  
  get dep07() { return this.INVOICE07FORM.controls; }
  get I07() { return this.dep07.INVOICE07 as FormArray; }
   

  get I04() { return this.dep.INVOICE04 as FormArray; }

  
  get qty() { return this.QtyForm.controls; }
  get b() { return this.qty.bags as FormArray; }


  get weight() { return this.Main.records as FormArray; }
  get weightempty() { return this.Main.recordsempty as FormArray; }
  get Main() { return this.MainForm.controls; }
  get TW() { return this.Main.TruckWaybillrecords as FormArray; }

  RemoveRow(index) {
    this.I01.removeAt(index);
  }
  IterNum:Number;
  AddRow() {
    debugger
    let abc = this.IterNum;
    for (let i=0;i<=58;i++) {
      this.I01.push(this.formBuilder.group({
        Commodity: [''],
        ResSpace: [''],
        POInvoice: [''],
        Rate: [''],
        Total: [''],
      }));
    }
  }

  Remove05Row(index) {
    this.I05.removeAt(index);
  }

  Add05Row() {
    this.I05.push(this.formBuilder.group({
      DebitCreditParticulars: [''],
      Total: [''],
    }));
  }

  Remove03Row(index) {
    this.I03.removeAt(index);
  }

  Add03Row() {
    this.I03.push(this.formBuilder.group({
      Commodity: [''],
      WHR: [''],
      DoDeposit: [''],
      CRT: [''],
      DODelivery: [''],

      NOBags: [''],
      ROBags: [''],
      NODays: [''],
      Month: [''],
      Week: [''],
      Total: [''],
      RebatePer: [''],
      RebateVal: [''],
    }));
  }



  Remove02Row(index) {
    this.I02.removeAt(index);
  }

  Add02Row() {
    this.I02.push(this.formBuilder.group({
      Date: [''],
      OB: [''],
      Receipt: [''],
      GC: [''],
      Total: [''],
      EOR: [''],
      Deliveries: [''],
      GR: [''],
      Balance: [''],
      ADEOR: [''],
      CBalance: [''],
      POS: [''],
      NOD: [''],
      Month: [''],
      Week: [''],
      Rate: [''],
      Amount: [''],
    }));
  }

  Remove07Row(index) {
    this.I07.removeAt(index);
  }

  Add07Row() {
    this.I07.push(this.formBuilder.group({
      Commodity: [''],
      DateMaxStock: [''],
      MaxStockQty: [''],
      Rate: [''],
      StockValue: [''],
      RateInsurance: [''],
      Total: [''],
    }));
  }





  Remove04Row(index) {
    this.I04.removeAt(index);
  }

  Add04Row() {
    this.I04.push(this.formBuilder.group({
      NoOfBags: [''],
      HandlingCharges: [''],
      OnASOR: [''],
      TotalHCharges: [''],


    }));
  }

  RemovePRes(index) {
    this.pr.removeAt(index);
  }

  AddPRes() {
    this.pr.push(this.formBuilder.group({
      PRes: [''],

    }));
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.InvoiceRegList);

  }
    
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  
  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center Aprrej" || params.event.target.classList.value == "fa fa-check") {
        this.Approve_Reject(params);
      }
      
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.View(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center downClick" || params.event.target.classList.value == "fa fa-download") {
        this.Download(params);
      }
 
      
    }
   
  }
  hrefdata:any;
  url:any;
  pdfpath:any;
  base64:any;
  View(params)
  {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "46";
    req.TYPEID = "GET_INVOICE_DATA";
    req.INPUT_01 =  params.data.invoicE_SERIAL_NO;
    req.INPUT_02 = params.data.invoicE_CODE;

    this.service.postData(req, "AssetReg46").subscribe(data => {
     
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
      if (data.StatusCode == "100") {
      console.log(data.Details);  
      }
      
    },
      error => console.log(error));
   
   
 
    this.service.postData(req, "APSWCMapsInvoiceServiceConsume").subscribe(data => {
      this.showloader = false;
      console.log(data);
      if (data.Status == "Success") {
        let blob: any;
        this.pdfpath=data.CertIssuerData.pdfpath.replace('C:\\websites\\APSWCMaps\\' ,'https://uatapswc.ap.gov.in/gowdonmap/')
        console.log(data.CertIssuerData.docBase64);
//this.base64='data:application/pdf,'+data.CertIssuerData.docBase64;
        if (data.CertIssuerData.docBase64.includes('application/pdf')) {
          blob = this.service.s_sd((data.CertIssuerData.docBase64).split(',')[1], "application/pdf");

        }
        else if (data.CertIssuerData.docBase64.includes('image/png')) {
          blob = this.service.s_sd((data.CertIssuerData.docBase64).split(',')[1], "image/png");

        }
        else if (data.CertIssuerData.docBase64.includes('image/jpg') || data.CertIssuerData.docBase64.includes('image/jpeg')) {
          blob = this.service.s_sd((data.CertIssuerData.docBase64).split(',')[1], "image/jpg");
        }
        else{
          blob = this.service.s_sd((data.CertIssuerData.docBase64), "application/pdf");
        }
        const blobUrl = URL.createObjectURL(blob);
       this.url = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        this.hrefdata=   this.url.changingThisBreaksApplicationSecurity;
        
         window.open(this.hrefdata, '_blank', "width=600,height=600");
        //window.open(this.hrefdata,'_blank');
        this.showloader = false;
      // this.ViewModal.show();
      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));












  }




  Download(params)
  {
    
    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "46";
    req.TYPEID = "GET_INVOICE_DATA";
    req.INPUT_01 =  params.data.invoicE_SERIAL_NO;
    req.INPUT_02 = params.data.invoicE_CODE; 
  
          this.service.postData(req, "APSWCMapsInvoiceServiceConsume").subscribe(data => {
            this.showloader = false;
            if (data.Status == "Success") {
              var b = this.service.s_sd(data.CertIssuerData.docBase64, 'application/pdf');
              var l = document.createElement('a');
              l.href = window.URL.createObjectURL(b);
              l.download = "Invoice"+"_" + params.data.invoicE_CODE+"_"+params.data.invoicE_SERIAL_NO+ ".pdf";
              document.body.appendChild(l);
              l.click();
              document.body.removeChild(l);
      
              //console.log(data.Details);Base64pdf
              //this.fillPDFData(data.Details[0])
            }
            else
              Swal.fire('warning', data.Reason, 'warning'); 
      
    },
      error => console.log(error));
   
  }
  Base64return(){
return this.hrefdata;
  }
  RMFATAG:any;
  Approve_Reject(params)
  {
    this.RMFATAG="";
     if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") 
    {
      if(sessionStorage.getItem('logUserrole') !=  "33" && sessionStorage.getItem('logUserrole') !=  "2")
      {
        Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
      }
      if(params.data.rM_STATUS != 'PENDING')
      {
        Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
      }
      this.RMFATAG="RM";
      
    }
    else if(sessionStorage.getItem("logUserworkLocationtype") == "Head Office" && sessionStorage.getItem("logUserSectionID") == '4')
    {
      if(params.data.rM_STATUS == 'PENDING')
      {
        Swal.fire('warning', 'RM Approve/Reject Status is Pending', 'warning'); return;
      }
      if(params.data.fA_STATUS != 'PENDING')
      {
        Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
      }
      this.RMFATAG="FA";
    }
    else{
      Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
    }

    Swal.fire({
      title: 'Do you want to Approve or Reject the Invoice Code?'+params.data.invoicE_SERIAL_NO,
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Approve',
      denyButtonText: `Reject`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.ApproveRejectSubmit(params,'1');
      } else if (result.isDenied) {
        this.ApproveRejectSubmit(params,'0');
      }
    })
  }

  ApproveRejectSubmit(params,tag)
  {
    if(this.RMFATAG == "")
    {
      return false;
    }
      this.Invoicecodes = [];
      this.showloader = true;
      const req = new InputRequest();
      req.DIRECTION_ID = "46";
      req.TYPEID = "101";
      req.INPUT_01=this.logUserName;
      req.INPUT_02=tag;
      req.INPUT_03="Test Remarks";
      req.INPUT_04=params.data.invoicE_ID;
      req.INPUT_05=this.RMFATAG;
      req.INPUT_06=params.data.invoicE_SERIAL_NO;
     
      this.Invoicecodes = [];
      this.service.postData(req, "AssetReg46").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
        if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
            Swal.fire('success', "Status Updated Successfully !!!", 'success');
            this.reloadCurrentRoute();
  
          }
          else {
            Swal.fire('warning', result.statuS_TEXT, 'warning');
          }
  
        }
        else{
          Swal.fire('warning','Status Updation Failed', 'warning');
        }
         
      },
        error => console.log(error));
    
  }

  Invoicecodes: any[];
  InvoiceCodeGSTMaster() {
    this.Invoicecodes = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "41";
    req.TYPEID = "INVOICES_GET";
    this.Invoicecodes = [];
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Invoicecodes = data.Details;
      }
    },
      error => console.log(error));
  }


  SPCodeGet() {
    this.Invoicecodes = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "41";
    req.TYPEID = "INVOICES_GET";
    this.Invoicecodes = [];
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Invoicecodes = data.Details;
      }
    },
      error => console.log(error));
  }
  DeposiList: any[];
  LoadDepositors() {
    this.showloader = true;
    const req = new InputRequest();
    this.DeposiList = [];

    req.INPUT_01 = "Farmers";
    //req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DeposiList = data.Details;
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })
  }

  // ICodeChange()
  // {
  //   this.IDes=this.dep.ICode.value.split(':')[1];
  // }
  IDes: any;
  methodname: any;
  Save() {

    const req = new InputRequest();
    if(this.isWHManager != "1")
    {
      Swal.fire('warning', "you don't have the permission for insert the invoice data", 'warning');return
    }

    // if(this.INVOICEFORM.invalid)
    // {
    //   return false;
    // }

    this.showloader = true;


    if (this.dep.ICode.value.split(':')[0] == '01' || this.dep.ICode.value.split(':')[0] == '08') {



      let Commoditylist: string[] = [];
      let ResSpacelist: string[] = [];

      let POInvoicelist: string[] = [];
      let Ratelist: string[] = [];
      let Totallist: string[] = [];

      let PerOfReslist: string[] = [];
      for (let i = 0; i < this.I01.length; i++) {

        Commoditylist.push(this.I01.value[i].Commodity);
        ResSpacelist.push(this.I01.value[i].ResSpace);
        POInvoicelist.push(this.I01.value[i].POInvoice);
        Ratelist.push(this.I01.value[i].Rate);
        Totallist.push(this.I01.value[i].Total);
      }


      for (let j = 0; j < this.pr.length; j++) {
        PerOfReslist.push(this.pr.value[j].PRes);
      }

      req.TYPEID = "102";
      req.DIRECTION_ID = "42";
      this.methodname = "FCI42";
      req.INPUT_01 = sessionStorage.getItem("WID")+this.dep.ICode.value.split(':')[0] +this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.datef.format(this.dep.DOI.value);
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = "9866"
      req.INPUT_07 = this.dep0108.Month.value;
      req.INPUT_08 = this.dep0108.Year.value;
      req.INPUT_09 = "SP0000001";

      req.INPUT_10 = Commoditylist.join(',');
      req.INPUT_11 = ResSpacelist.join(',');

      req.INPUT_12 = POInvoicelist.join(',');
      req.INPUT_13 = Ratelist.join(',');
      req.INPUT_14 = Totallist.join(',');
     
      if (this.dep.ICode.value.split(':')[0] == '08') {
        req.INPUT_15 = this.dep0108.CGST.value;
        req.INPUT_16 = this.dep0108.SGST.value;
        req.INPUT_17 = this.dep0108.IGST.value;
        
      req.INPUT_23 = this.dep0108.TatTax.value;
      }
     


      req.INPUT_18 = this.dep0108.Month.value;
      req.INPUT_19 = this.dep0108.Year.value;
      req.INPUT_20 = this.dep0108.RebPer.value;
      req.INPUT_21 = this.dep0108.RebateValue.value;
     
      req.INPUT_22 = PerOfReslist.join(',');

      req.INPUT_24 = this.dep0108.TotInvValue.value;

      req.INPUT_25 = this.dep.Depositor.value;
      req.INPUT_26 = this.dep.address.value;
      req.INPUT_27 = this.dep.City.value;
      req.INPUT_28 = this.dep.State.value;
      req.INPUT_29 = this.dep.GST.value;

      req.INPUT_30 = this.dep.Submitted.value;
      // req.INPUT_30 = this.dep0108.LDPer.value;
      // req.INPUT_31 = this.dep0108.LDValue.value;
    }
    else if (this.dep.ICode.value.split(':')[0] == '02' || this.dep.ICode.value.split(':')[0] == '09') {

      let PerOfReslist: string[] = [];
      let Datelist: string[] = [];
      let OBlist: string[] = [];
      let Receiptlist: string[] = [];
      let GClist: string[] = [];
      let Totallist: string[] = [];
      let EORlist: string[] = [];

      let Deliverieslist: string[] = [];
      let GRlist: string[] = [];
      let Balancelist: string[] = [];
      let ADEORlist: string[] = [];
      let CBalancelist: string[] = [];
      let POSlist: string[] = [];


      let NODlist: string[] = [];
      let Monthlist: string[] = [];

      let Weeklist: string[] = [];
      let Ratelist: string[] = [];
      let Amountlist: string[] = [];

// if(  this.I02.length != this.pr.length )
// {
//   Swal.fire('warning', "N"+"umber of Period of reservation and Number of Period Of Invoice Must be Same".toLowerCase(), 'warning');return
// }

      for (let i = 0; i < this.I02.length; i++) {

        Datelist.push(this.I02.value[i].Date);
        OBlist.push(this.I02.value[i].OB);
        Receiptlist.push(this.I02.value[i].Receipt);
        GClist.push(this.I02.value[i].GC);
        Totallist.push(this.I02.value[i].Total);
        EORlist.push(this.I02.value[i].EOR);
        Deliverieslist.push(this.I02.value[i].Deliveries);
        GRlist.push(this.I02.value[i].GR);
        Balancelist.push(this.I02.value[i].Balance);
        ADEORlist.push(this.I02.value[i].ADEOR);
        CBalancelist.push(this.I02.value[i].CBalance);
        POSlist.push(this.I02.value[i].POS);
        NODlist.push(this.I02.value[i].NOD);
        Monthlist.push(this.I02.value[i].Month);
        Weeklist.push(this.I02.value[i].Week);
        Ratelist.push(this.I02.value[i].Rate);
        Amountlist.push(this.I02.value[i].Amount);
      }
      for (let j = 0; j < this.pr.length; j++) {


        PerOfReslist.push(this.pr.value[j].PRes);

      }

      req.TYPEID = "103";
      req.DIRECTION_ID = "105";
      this.methodname = "Invoices";
      req.INPUT_01 =  sessionStorage.getItem("WID")+ this.dep.ICode.value.split(':')[0] +this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.datef.format(this.dep.DOI.value);
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = "9866"
      req.INPUT_07 = this.dep0209.Month.value;
      req.INPUT_08 = this.dep0209.Year.value;
      req.INPUT_09 = "SP0000001"

      req.INPUT_10 = PerOfReslist.join(',');
      req.INPUT_11 = Datelist.join(',');
      req.INPUT_12 = OBlist.join(',');
      req.INPUT_13 = Receiptlist.join(',');
      req.INPUT_14 = GClist.join(',');

      req.INPUT_15 = EORlist.join(',');
      req.INPUT_16 = Deliverieslist.join(',');
      req.INPUT_17 = GRlist.join(',');
      req.INPUT_18 = Balancelist.join(',');
      req.INPUT_19 = ADEORlist.join(',');
      req.INPUT_20 = CBalancelist.join(',');
      req.INPUT_21 = POSlist.join(',');
      req.INPUT_22 = NODlist.join(',');
      req.INPUT_23 = Monthlist.join(',');
      req.INPUT_24 = Monthlist.join(',');
      req.INPUT_25 = Weeklist.join(',');
      req.INPUT_26 = Ratelist.join(',');
      req.INPUT_27 = Amountlist.join(',');

      req.INPUT_28 = this.dep0209.TatTax.value;
      req.INPUT_29 = this.dep0209.RebPer.value;
      req.INPUT_30 = this.dep0209.RebateValue.value;
      req.INPUT_31 = this.dep0209.TotStrCharges.value;
      req.INPUT_32 = this.dep0209.InsCharges.value;
      req.INPUT_33 = this.dep0209.TotInvValue.value;

      req.INPUT_34 = this.dep.Depositor.value;
      req.INPUT_35 = this.dep.address.value;
      req.INPUT_36 = this.dep.City.value;
      req.INPUT_37 = this.dep.State.value;
      req.INPUT_38 = this.dep.GST.value;

      req.INPUT_39 = this.dep0209.CGST.value;
      req.INPUT_40 = this.dep0209.SGST.value;
      req.INPUT_41 = this.dep0209.IGST.value;

      req.INPUT_42 = this.dep0209.Month.value;
      req.INPUT_43 = this.dep0209.Commodity.value;
      req.INPUT_44 = this.dep0209.Reserved.value;
      req.INPUT_45 = Totallist.join(',');
      req.INPUT_46 = this.dep.Submitted.value;
    }


    else if (this.dep.ICode.value.split(':')[0] == '12' || this.dep.ICode.value.split(':')[0] == '13' || this.dep.ICode.value.split(':')[0] == '05' || this.dep.ICode.value.split(':')[0] == '06') {

      let Particularlist: string[] = [];
      let amountlist: string[] = [];

      let PerOfReslist: string[] = [];

      for (let i = 0; i < this.I05.length; i++) {

        Particularlist.push(this.I05.value[i].DebitCreditParticulars);
        amountlist.push(this.I05.value[i].Total);

      }


      for (let j = 0; j < this.pr.length; j++) {
        PerOfReslist.push(this.pr.value[j].PRes);
      }

      req.TYPEID = "101";
      req.DIRECTION_ID = "43";
      this.methodname = "Invoice43";
      req.INPUT_01 = sessionStorage.getItem("WID")+this.dep.ICode.value.split(':')[0]+this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.datef.format(this.dep.DOI.value);
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = "9866"
      // req.INPUT_07 =  this.dep0108.Month.value;
      // req.INPUT_08 =  this.dep0108.Month.value;
      req.INPUT_09 = "SP0000001";

      req.INPUT_10 = PerOfReslist.join(',');
      req.INPUT_11 = Particularlist.join(',');
      req.INPUT_12 = amountlist.join(',');

      req.INPUT_13 = this.dep05061213.SupNo.value;
      req.INPUT_14 = this.dep05061213.SupDate.value;
      req.INPUT_15 = this.dep05061213.TotInvValue.value;


      if (this.dep.ICode.value.split(':')[0] == '12' || this.dep.ICode.value.split(':')[0] == '13') {

        req.INPUT_16 = this.dep05061213.TatTax.value;


        req.INPUT_17 = this.dep05061213.CGST.value;
        req.INPUT_18 = this.dep05061213.SGST.value;
        req.INPUT_19 = this.dep05061213.IGST.value;
      }

      req.INPUT_20 = "Test Remarks";

      req.INPUT_21 = this.dep.Depositor.value;
      req.INPUT_22 = this.dep.address.value;
      req.INPUT_23 = this.dep.City.value;
      req.INPUT_24 = this.dep.State.value;
      req.INPUT_25 = this.dep.GST.value;
      req.INPUT_26 = this.dep.Submitted.value;

    }
    else if (this.dep.ICode.value.split(':')[0] == '14' || this.dep.ICode.value.split(':')[0] == '15' || this.dep.ICode.value.split(':')[0] == '16' || this.dep.ICode.value.split(':')[0] == '17') {



      req.TYPEID = "101";
      req.DIRECTION_ID = "44";
      this.methodname = "Invoice44";
      req.INPUT_01 =  sessionStorage.getItem("WID")+this.dep.ICode.value.split(':')[0]+this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.datef.format(this.dep.DOI.value);
      // req.INPUT_05 =  this.dep.SRes.value;
      req.INPUT_06 = "9866"
      // req.INPUT_07 =  this.dep0108.Month.value;
      // req.INPUT_08 =  this.dep0108.Month.value;
      req.INPUT_09 = "SP0000001";

      req.INPUT_10 = this.dep14151617.DOS.value;

      req.INPUT_12 = this.dep14151617.Total.value;
if(this.dep14151617.TatTax.value)
{
      req.INPUT_13 = this.dep14151617.TatTax.value;
}
if(this.dep14151617.CGST.value)
{
      req.INPUT_14 = this.dep14151617.CGST.value;
}

if(this.dep14151617.SGST.value)
{
      req.INPUT_14 = this.dep14151617.SGST.value;
}


if(this.dep14151617.IGST.value)
{
      req.INPUT_14 = this.dep14151617.IGST.value;
}
      
       


      req.INPUT_17 = this.dep14151617.TotInvValue.value;
      req.INPUT_18 = "Test Remarks";


      req.INPUT_19 = this.dep.Depositor.value;
      req.INPUT_20 = this.dep.address.value;
      req.INPUT_21 = this.dep.City.value;
      req.INPUT_22 = this.dep.State.value;
      req.INPUT_23 = this.dep.GST.value;
      req.INPUT_24 = this.dep.Submitted.value;
    }

    else if (this.dep.ICode.value.split(':')[0] == '03' || this.dep.ICode.value.split(':')[0] == '10') {

      let Commoditylist: string[] = [];
      let WHRlist: string[] = [];

      let DoDepositlist: string[] = [];
      let CRTlist: string[] = [];
      let DODeliverylist: string[] = [];

      let NOBagslist: string[] = [];

      let ROBagslist: string[] = [];
      let NODayslist: string[] = [];
      let Totallist: string[] = [];
      let PerOfReslist: string[] = [];

      let Monthlist: string[] = [];
      let Weeklist: string[] = [];

      let rebperlist: string[] = [];
      let rebvallist: string[] = [];
      for (let i = 0; i < this.I03.length; i++) {

        Commoditylist.push(this.I03.value[i].Commodity);
        WHRlist.push(this.I03.value[i].WHR);
        DoDepositlist.push(this.I03.value[i].DoDeposit);
        CRTlist.push(this.I03.value[i].CRT);
        DODeliverylist.push(this.I03.value[i].DODelivery);

        NOBagslist.push(this.I03.value[i].NOBags);
        ROBagslist.push(this.I03.value[i].ROBags);
        NODayslist.push(this.I03.value[i].NODays);
        Totallist.push(this.I03.value[i].Total);

        Monthlist.push(this.I03.value[i].Month);
        Weeklist.push(this.I03.value[i].Week);



        rebperlist.push(this.I03.value[i].RebatePer);
        rebvallist.push(this.I03.value[i].RebateVal);
      }
      for (let j = 0; j < this.pr.length; j++) {
        PerOfReslist.push(this.pr.value[j].PRes);
      }
      req.TYPEID = "101";
      req.DIRECTION_ID = "106";
      this.methodname = "Invoices";
      req.INPUT_01 =  sessionStorage.getItem("WID")+this.dep.ICode.value.split(':')[0] +this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.datef.format(this.dep.DOI.value);
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = "9866"
      // req.INPUT_07 =  this.dep0108.Month.value;
      // req.INPUT_08 =  this.dep0108.Month.value;
      req.INPUT_09 = "SP0000001";

      req.INPUT_10 = PerOfReslist.join(',');
      req.INPUT_11 = Commoditylist.join(',');

      req.INPUT_12 = WHRlist.join(',');
      req.INPUT_13 = DoDepositlist.join(',');
      req.INPUT_14 = CRTlist.join(',');

      req.INPUT_15 = DODeliverylist.join(',');
      req.INPUT_16 = NOBagslist.join(',');
      req.INPUT_17 = ROBagslist.join(',');


      req.INPUT_18 = Monthlist.join(',');
      req.INPUT_19 = Weeklist.join(',');
      req.INPUT_20 = NODayslist.join(',');
      req.INPUT_21 = Totallist.join(',');
      req.INPUT_22 = rebperlist.join(',');

      req.INPUT_23 = this.dep0310.VOS.value;
      req.INPUT_24 = this.dep0310.NOD.value;
      req.INPUT_25 = this.dep0310.Rate.value;
      if (this.dep.ICode.value.split(':')[0] == '10') {
        req.INPUT_26 = this.dep0310.TatTax.value;
        
      req.INPUT_28 = this.dep0310.CGST.value;
      req.INPUT_29 = this.dep0310.SGST.value;
      req.INPUT_30 = this.dep0310.IGST.value;
      }
      req.INPUT_27 = this.dep0310.TotInvValue.value;

      req.INPUT_31 = "Remarks";
      req.INPUT_32 = this.dep.Depositor.value;
      req.INPUT_33 = this.dep.address.value;
      req.INPUT_34 = this.dep.City.value;
      req.INPUT_35 = this.dep.State.value;
      req.INPUT_36 = this.dep.GST.value;
      req.INPUT_37 = rebvallist.join(',');
      req.INPUT_38 = this.dep0310.InsurValue.value;
      req.INPUT_39 = this.dep.Submitted.value;
    }

    else if (this.dep.ICode.value.split(':')[0] == '07') {



      let Commoditylist: string[] = [];
      let stockstorelist: string[] = [];

      let MaxStockGtylist: string[] = [];
      let Ratelist: string[] = [];
      let VOSlist:string[]=[];
      let ROIlist:string[]=[];
      let Totallist: string[] = [];

      let PerOfReslist: string[] = [];
      for (let i = 0; i < this.I07.length; i++) {

        Commoditylist.push(this.I07.value[i].Commodity);
        stockstorelist.push(this.I07.value[i].stockstore);
        MaxStockGtylist.push(this.I07.value[i].MaxStockGty);
        Ratelist.push(this.I07.value[i].Rate);
       
        VOSlist.push(this.I07.value[i].VOS);
        ROIlist.push(this.I07.value[i].ROI);
        Totallist.push(this.I07.value[i].Total);
      }


      for (let j = 0; j < this.pr.length; j++) {
        PerOfReslist.push(this.pr.value[j].PRes);
      }

      req.TYPEID = "101";
      req.DIRECTION_ID = "45";
      this.methodname = "Invoice45";
      req.INPUT_01 = sessionStorage.getItem("WID")+this.dep.ICode.value.split(':')[0] +this.dep.InvSerNo.value;
      req.INPUT_02 = this.dep.ICode.value.split(':')[0];
      req.INPUT_03 = this.workLocationCode;
      req.INPUT_04 = this.datef.format(this.dep.DOI.value);
      req.INPUT_05 = this.dep.SRes.value;
      req.INPUT_06 = "9866"
      req.INPUT_07 = this.dep07.Month.value;
      req.INPUT_08 = this.dep07.Year.value;
      req.INPUT_09 = "SP0000001";
      req.INPUT_10 = PerOfReslist.join(',');

      req.INPUT_11 = Commoditylist.join(',');
      req.INPUT_12 = stockstorelist.join(',');

      req.INPUT_13 = MaxStockGtylist.join(',');
      req.INPUT_14 = Ratelist.join(',');
      req.INPUT_15 = VOSlist.join(',');
      req.INPUT_16=ROIlist.join(',');
      req.INPUT_17=Totallist.join(',');
      req.INPUT_18 = this.dep07.TatTax.value;
      req.INPUT_19 = this.dep07.TotInvValue.value;


      req.INPUT_20 = this.dep07.CGST.value;
      req.INPUT_21 = this.dep07.SGST.value;
      req.INPUT_22 = this.dep07.IGST.value;


      req.INPUT_23 ="Remarks";

      req.INPUT_19 = this.dep07.Month.value; 
      req.INPUT_24 = this.dep.Depositor.value;
      req.INPUT_25 = this.dep.address.value;
      req.INPUT_26 = this.dep.City.value;
      req.INPUT_27 = this.dep.State.value;
      req.INPUT_28 = this.dep.GST.value;
      req.INPUT_29 = this.dep07.Month.value;

        req.INPUT_30 = this.dep07.RebPer.value;
       req.INPUT_31 = this.dep07.RebateValue.value;
       req.INPUT_32 = this.dep.Submitted.value;


      // req.INPUT_30 = this.dep0108.LDPer.value;
      // req.INPUT_31 = this.dep0108.LDValue.value;
    }
    debugger;
    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, this.methodname).subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Invoice Details Submitted Successfully !!!", 'success');
          this.reloadCurrentRoute();

        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  ServiceProviderList: any[];
  ServiceProvider() {
    this.ServiceProviderList = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "41";
    req.TYPEID = "INVOICES_CODES_GET";
    //req.INPUT_01 =this.workLocationCode; 
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.ServiceProviderList = data.Details;
        console.log(data.Details);
      }
    },
      error => console.log(error));
  }

  cgstsgst:any;
  igst:any;


  GSTRatesList: any[];
  GSTRates() {
    this.GSTRatesList = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "41";
    req.TYPEID = "GST_RATES";
    req.INPUT_01 = this.workLocationCode;
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.GSTRatesList = data.Details;
        for(var i=0;i<this.GSTRatesList.length;i++){
          

if(this.GSTRatesList[i].iteM_NAME.includes('IGST'))
{
this.igst=this.GSTRatesList[i].pM_RATE;
}
else{
  this.cgstsgst=this.GSTRatesList[i].pM_RATE;
}
          
        }
        console.log(data.Details);
      }
    },
      error => console.log(error));
  }
  incdec: any;
  invselectlist: any[];

  reqapp(val) {
    if (val == '1') {
      this.invoicediv = false;
    } else
      this.invoicediv = true;
  }
  invchange() {
    this.IDes = "";
    this.ISN="";
    if(this.isWHManager != "1")
    {
      this.dep.ICode.setValue('');
      Swal.fire('warning', "you don't have the permission for insert the invoice data", 'warning');return
    }

    this.invselectlist = this.Invoicecodes.filter(doc => doc.iteM_ID == this.dep.ICode.value.split(':')[0]);
    console.log(this.invselectlist);
    this.IDes = this.invselectlist[0].iteM_NAME;

this.ISN=sessionStorage.getItem("WID")+ this.dep.ICode.value.split(':')[0];

    if (this.dep.ICode.value.split(':')[0] == '12' || this.dep.ICode.value.split(':')[0] == '05') {
      this.incdec = "Increase";
    }
    else {
      this.incdec = "Decrease";
    }
  }

  mothlist: any[];
  LoadMonths() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.mothlist = data.Details;
      }
    },
      error => console.log(error));
  }



  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_08 = this.invform.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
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
    this.invform.Whname.setValue(null);

    this.istable = false;
    this.LoadWhDetails(val);
  }


  ISN: any;
  InvoiceRegList:any[];
  GetDetails() {
    this.InvoiceRegList = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "46";
    req.TYPEID = "GET_INVOICE";
    if (sessionStorage.getItem("logUserworkLocationtype") == "Regional" || sessionStorage.getItem("logUserworkLocationtype") == "Head Office") {
      req.INPUT_01=this.invform.Whname.value;
    }
    else
    {    req.INPUT_01=this.workLocationCode;}
    req.INPUT_02= this.invform.ICode.value;
    req.INPUT_03=this.invform.month.value;
    req.INPUT_04=this.invform.year.value;    
  
    this.InvoiceRegList = [];
    this.service.postData(req, "AssetReg46").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.InvoiceRegList = data.Details;
        console.log( this.InvoiceRegList);

        this.istable=true;
        this.gridApi.setRowData(this.InvoiceRegList);
      }
      else{
        
        this.istable=false;
        this.gridApi.setRowData(this.InvoiceRegList);
      }
    },
      error => console.log(error));
  }
  yearlist:any[];
  LoadYears() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }
    },
      error => console.log(error));
  }
  FromChange(l) {
    debugger;
    this.memo = false;
    l++;
    for (let k = 0; l <= this.b.length - 1; l++) {
      this.b.removeAt(l);
    }
  }
  
  avgbagchange()
  {
    this.memo = false;
    this.weight.reset();
    this.weight.clear();
  }
  AddBag(i) {
    this.memo = false;
    debugger;
    //if (this.QtyForm.invalid) {
    //  return false;
    //}
    console.log(this.b.length);
    if (this.b.length >= 1) {

      if (Number(this.b.value[this.b.length - 1].To) < Number(this.b.value[this.b.length - 1].From)) {
        Swal.fire('warning', "Please Enter Valid Range", 'warning'); return;
      }
      // if (Number(this.b.value[this.b.length - 1].To) > Number(this.dep.NoOfBags.value)) {
      //   Swal.fire('warning', "Range must be less than the Number of total bags", 'warning'); return;
      // }
    }


    this.b.push(this.formBuilder.group({
      BagWeight: ['', Validators.required],
      From: ['', Validators.required],
      To: ['', Validators.required],
    }));



    if (this.b.length == 1) {
      this.b.controls[0].patchValue({

        From: 1,
      });
    }
    else {
      this.b.controls[this.b.length - 1].patchValue({

        From: Number(this.b.value[this.b.length - 2].To) + 1,
      });
    }


  }
  RemoveBag(index) {
    debugger;
  for(let i=this.b.length;index <= i;i--)
  {
    this.b.removeAt(i);
  }
  }

  memo: boolean = false;
   check: boolean = false;

   avgtweight:any;
    avgnweight:any;
     totnweight:any;
     totgweight:any;
     tottweight:any;
  avgqtyweight:any;
  per10: any;
  
  public rowseledted: object;
  AddBagWeight() {
    if(!this.Main.CONSIGNMENT_BAGS.value)
    {
      this.memo = false;
      return;
    }
    this.check=false;
    this.weight.reset();
    this.weight.clear();
    this.weightempty.reset();
    this.weightempty.clear();

    debugger;
    //if (this.QtyForm.invalid) {
    //  return false;
    //}

   
    // if ((Number(this.b.value[0].To) < Number(this.b.value[0].From)) || (Number((this.b.value[this.b.length - 1].To) < Number(this.b.value[this.b.length - 1].From)))) {
    //   Swal.fire('warning', "Please Enter Valid Range", 'warning'); return;
    // }

    // if ((Number(this.b.value[0].To) > Number(this.dep.NoOfBags.value))) {
    //   Swal.fire('warning', "Range must be less than the Number of total bags", 'warning'); return;
    // }
    // if ((Number(this.b.value[this.b.length - 1].To) > Number(this.dep.NoOfBags.value))) {
    //   Swal.fire('warning', "Range must be less than the Number of total bags", 'warning'); return;
    // }
    // if (Number(this.b.value[this.b.length - 1].To) < Number(this.per10)) {
    //   Swal.fire('warning', 'Please Examine the minimum 10 percentage in total bags', 'warning');
    //   return;
    // }
     this.memo = true;
this.check=true;


     //CHANGED CODE START
    let ic = Math.round((10/100)*(this.Main.CONSIGNMENT_BAGS.value));
    //alert (ic);
     for (let i = 0; i < ic ; i++) {
       if (i >= 0) {
          this.weight.push(this.formBuilder.group({
            ABagWeight: ['', Validators.required],
          }));
        }
    }
    let iec = Math.round((2/100)*(this.Main.CONSIGNMENT_BAGS.value));
    //alert(iec);
     for (let i = 0; i < iec ; i++) {
       if (i >= 0) {
          this.weightempty.push(this.formBuilder.group({
            ABagEmptyWeight: ['', Validators.required],
          }));
        }
    }
  }



  Save1()
  {
    debugger
    if (!this.Main.WAREHOUSE_CODE) {
      Swal.fire('warning', "Please Enter Name of the Depot", 'warning'); return;
    }
    if (!this.Main.REGISTRATION_ID) {
      Swal.fire('warning', "Please Enter REGISTRATION_ID code", 'warning'); return;
    }
    if (!this.Main.MILLER_CODE.value) {
      Swal.fire('warning', "Please Enter MILLER_CODE", 'warning'); return;
    }
    if (!this.Main.SOURCE_OF_RECEIPT.value) {
      Swal.fire('warning', "Please Enter SOURCE_OF_RECEIPT", 'warning'); return;
    }
    if (!this.Main.ACK_NUMBER.value) {
      Swal.fire('warning', "Please Enter ACK_NUMBER", 'warning'); return;
    }
    if (!this.Main.DUMPING_DATE.value) {
      Swal.fire('warning', "Please Enter DUMPING_DATE", 'warning'); return;
    }
    if (!this.Main.NO_OF_BAGS.value) {
      Swal.fire('warning', "Please Enter NO_OF_BAGS", 'warning'); return;
    }
    if (!this.Main.CONSIGNMENT_BAGS.value) {
      Swal.fire('warning', "Please Enter CONSIGNMENT_BAGS", 'warning'); return;
    }
    // if (!this.Main.COMMODITY_CODE.value) {
    //   Swal.fire('warning', "Please Enter COMMODITY_CODE", 'warning'); return;
    // }
    if (!this.Main.VARIETY_ID.value) {
      Swal.fire('warning', "Please Enter VARIETY_ID", 'warning'); return;
    }
    if (!this.Main.GRADE_ID.value) {
      Swal.fire('warning', "Please Enter GRADE_ID", 'warning'); return;
    }
    if (!this.Main.CROP_YEAR.value) {
      Swal.fire('warning', "Please Enter CROP_YEAR", 'warning'); return;
    }
    if (!this.Main.DATE_OF_ACCEPTANCE.value) {
      Swal.fire('warning', "Please Enter DATE_OF_ACCEPTANCE", 'warning'); return;
    }
    if (!this.Main.DATE_OF_STACKING.value) {
      Swal.fire('warning', "Please Enter DATE_OF_STACKING", 'warning'); return;
    }
    if (!this.Main.DELIVERY_ORDER_NO.value) {
      Swal.fire('warning', "Please Enter DELIVERY_ORDER_NO", 'warning'); return;
    }
    if (!this.Main.TRUCK_SHEET_NO.value) {
      Swal.fire('warning', "Please Enter TRUCK_SHEET_NO", 'warning'); return;
    }
    if (!this.Main.DISPATCHING_CENTER.value) {
      Swal.fire('warning', "Please Enter DISPATCHING_CENTER", 'warning'); return;
    }
    if (!this.Main.CONSIGNEE.value) {
      Swal.fire('warning', "Please Enter CONSIGNEE", 'warning'); return;
    }
    if (!this.Main.DESTINATION.value) {
      Swal.fire('warning', "Please Enter DESTINATION", 'warning'); return;
    }
    

    if (!this.Main.DUMPING_AREA.value) {
      Swal.fire('warning', "Please Enter DUMPING_AREA", 'warning'); return;
    }
    if (!this.Main.CONSIGNOR.value) {
      Swal.fire('warning', "Please Enter CONSIGNOR", 'warning'); return;
    }
    if (!this.Main.COMPARTMENT_ID.value) {
      Swal.fire('warning', "Please Enter COMPARTMENT_ID", 'warning'); return;
    }
    if (!this.Main.STACK_ID.value) {
      Swal.fire('warning', "Please Enter STACK_ID", 'warning'); return;
    }
    if (!this.Main.CONDITION_OF_BAGS.value) {
      Swal.fire('warning', "Please Enter CONDITION_OF_BAGS", 'warning'); return;
    }
    if (!this.Main.TYPE_OF_BAGS_USED.value) {
      Swal.fire('warning', "Please Enter TYPE_OF_BAGS_USED", 'warning'); return;
    }
    if (!this.Main.GROSS_WEIGHT.value) {
      Swal.fire('warning', "Please Enter GROSS_WEIGHT", 'warning'); return;
    }
    if (!this.Main.AVG_GROSS_WEIGHT_BAG.value) {
      Swal.fire('warning', "Please Enter AVG_GROSS_WEIGHT_BAG", 'warning'); return;
    }
    if (!this.Main.AVG_WEIGHT_BAG.value) {
      Swal.fire('warning', "Please Enter AVG_WEIGHT_BAG", 'warning'); return;
    }
    if (!this.Main.TARE_WEIGHT.value) {
      Swal.fire('warning', "Please Enter TARE_WEIGHT", 'warning'); return;
    }
    if (this.weight.length > 0)
    {
      for (let i = 0; i< this.weight.length; i++)
      {
        if(!this.weight.value[i].ABagWeight)
        {
          Swal.fire('warning', "Please Enter Bag weight at "+i, 'warning'); return;
        }
      }
    }
    if (this.weightempty.length > 0)
    {
      for (let i = 0; i< this.weightempty.length; i++)
      {
        if(!this.weightempty.value[i].ABagEmptyWeight)
        {
          Swal.fire('warning', "Please Enter Gunny weight at "+i, 'warning'); return;
        }
      }
    }
    if (this.TW.length > 0)
    {
      for (let i = 0; i< this.TW.length; i++)
      {
        if(!this.TW.value[i].Truck)
        {
          Swal.fire('warning', "Please Enter Truck number at "+i, 'warning'); return;
        }
        if(!this.TW.value[i].Waybill)
        {
          Swal.fire('warning', "Please Enter Waybill number at "+i, 'warning'); return;
        }
      }
    }
    debugger
    //alert(12345);
    let BAGS_WEIGHT: string[] = [];
    let GUNNY_WEIGHT: string[] = [];
    let VEHICLE_NUMBER: string[] = [];
    let WAY_BILL_NO: string[] = [];
    for (let i = 0; i < this.weight.length; i++) {
      BAGS_WEIGHT.push(this.weight.value[i].ABagWeight);
    }
    for (let i = 0; i < this.weightempty.length; i++) {
      GUNNY_WEIGHT.push(this.weightempty.value[i].ABagEmptyWeight);
    }
    for (let i = 0; i < this.TW.length; i++) {
      VEHICLE_NUMBER.push(this.TW.value[i].Truck);
      WAY_BILL_NO.push(this.TW.value[i].Waybill)
    }
    
    const req = new InputRequest();
    req.TYPEID = "101";
    req.DIRECTION_ID = "108";
    req.INPUT_02 = this.Main.WAREHOUSE_CODE.value;
    req.INPUT_03 = this.Main.REGISTRATION_ID.value;
    req.INPUT_04 = this.Main.MILLER_CODE.value;
    req.INPUT_05 = this.Main.SOURCE_OF_RECEIPT.value;
    req.INPUT_06 = this.Main.ACK_NUMBER.value;
    req.INPUT_07 = this.datef.format(this.Main.DUMPING_DATE.value);
    req.INPUT_08 = this.Main.NO_OF_BAGS.value;
    req.INPUT_09 = this.Main.CONSIGNMENT_BAGS.value;
    req.INPUT_10 = null;

    req.INPUT_11 = this.Main.VARIETY_ID.value;
    //req.INPUT_12 = "GRD123";
    req.INPUT_12 = this.Main.GRADE_ID.value;
    req.INPUT_13 = this.Main.CROP_YEAR.value;
    req.INPUT_14 = this.datef.format(this.Main.DATE_OF_ACCEPTANCE.value);
    req.INPUT_15 = this.datef.format(this.Main.DATE_OF_STACKING.value);
    req.INPUT_16 = this.Main.DELIVERY_ORDER_NO.value;
    req.INPUT_17 = this.Main.TRUCK_SHEET_NO.value;
    req.INPUT_18 = this.Main.DISPATCHING_CENTER.value;
    req.INPUT_19 = this.Main.CONSIGNEE.value;
    req.INPUT_20 = this.Main.DESTINATION.value;


    req.INPUT_21 = this.Main.DUMPING_AREA.value;
    req.INPUT_22 = this.Main.CONSIGNOR.value;
    req.INPUT_23 = this.Main.COMPARTMENT_ID.value;
    req.INPUT_24 = this.Main.STACK_ID.value;
    req.INPUT_25 = this.Main.CONDITION_OF_BAGS.value;
    req.INPUT_26 = this.Main.TYPE_OF_BAGS_USED.value;
    req.INPUT_27 = this.Main.GROSS_WEIGHT.value;
    req.INPUT_28 = this.Main.AVG_GROSS_WEIGHT_BAG.value;
    req.INPUT_29 = this.Main.AVG_WEIGHT_BAG.value;
    req.INPUT_30 = this.Main.TARE_WEIGHT.value;

    req.INPUT_31 = this.Main.NET_WEIGHT.value;
    req.INPUT_32 = this.Main.MOISTURE.value;
    req.INPUT_33 = this.Main.QUANITY_DEDUCTION.value;
    req.INPUT_34 = this.Main.MODE_OF_WEIGHTMENT.value;
    req.INPUT_35 = this.Main.PER_OF_MOISTURE.value;

    
    req.INPUT_36 = BAGS_WEIGHT.join(',');;
    req.INPUT_37 = GUNNY_WEIGHT.join(',');;
    req.INPUT_38 = VEHICLE_NUMBER.join(',');;
    req.INPUT_39 = WAY_BILL_NO.join(',');;


    req.INPUT_40 = this.Main.AVG_WTOF_TWOPERCENT_GUNNIES.value;
    req.INPUT_41 = this.Main.WEIGHBRIDGE_WEIGHT.value;
    req.INPUT_42 = this.Main.TARE_WEIGHT_OF_TOTAL_GUNNIES.value;
    req.INPUT_43 = this.Main.NET_WEIGHT_OF_CONSIGNMENT.value;
    req.INPUT_44 = this.Main.WT_AFTER_VALUECUTDEDUCTION.value;
    req.INPUT_45 = this.Main.TOTAL_WEIGHT_OF_CONSIGNMENT.value;
    
  req.USER_NAME = this.logUserName;
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "GetlitigationDetails").subscribe(data => {
    this.showloader = false;
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
      let result = data.Details[0];
      if (result.rtN_ID === 1) {
        Swal.fire('success', "FCI Weigh Check Memo Submitted Successfully !!!", 'success');
        this.reloadCurrentRoute();

      }
      else {
        Swal.fire('warning', result.statuS_TEXT, 'warning');
        }

      }
      else
      Swal.fire('warning', data.StatusMessage, 'warning');
    },
    error => console.log(error));
  }
  

  numberOnly(evt): boolean {
    var charCode = (evt.which) ? evt.which : evt.keyCode;
          if (charCode != 46 && charCode > 31 
            && (charCode < 48 || charCode > 57))
          {
             return false;
          }
          return true;
    // const charCode = (event.which) ? event.which : event.keyCode;
    // if (charCode > 31 && (charCode < 48 || charCode > 57)) {
    //   return false;
    // }
    // return true;
  }

  AddBag1(i) {
    debugger
    this.TW.push(this.formBuilder.group({
      Truck: ['', Validators.required],
      Waybill: ['', Validators.required],
    }));
  }
  RemoveBag1(index) {
    debugger;
    this.TW.removeAt(index);
  }





  


  // GetLevelDetails()
  // {
  //   this.GetLevel1Details();
  //   this.level1=true;
  //   this.level2=false;
  //   this.level3=false;
  // }
  // gridApiLevel1: any;
  // gridColumnApiLevel1: any;
  // InvoiceLevel1List:any[];
  // BindDataLevel1(params) {
  //   debugger
  //   this.gridApiLevel1 = params.api;
  //   this.gridColumnApiLevel1 = params.columnApi;
  //   params.api.setRowData(this.InvoiceLevel1List);
  // }
  // GetLevel1Details() {
  //   if (!this.Level.Month.value) {
  //     Swal.fire('warning', "Please select Month", 'warning'); return;
  //   }
  //   if (!this.Level.Year.value) {
  //     Swal.fire('warning', "Please select Year", 'warning'); return;
  //   }
  //   this.InvoiceLevel1List = [];
  //   this.showloader = true;
  //   const req = new InputRequest();
  //   req.DIRECTION_ID = "47";
  //   req.TYPEID = "HEAD_OFFICE";
  //   req.INPUT_01=this.Level.Month.value;
  //   req.INPUT_02=this.Level.Year.value;
  //   this.InvoiceLevel1List = [];
  //   this.service.postData(req, "DepartmentReports").subscribe(data => {
  //     this.showloader = false;
  //     if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
  //       this.InvoiceLevel1List = data.Details;
  //       console.log( this.InvoiceLevel1List);

  //       this.istable=true;
  //       this.gridApiLevel1.setRowData(this.InvoiceLevel1List);
  //     }
  //     else{
        
  //       this.istable=false;
  //       this.gridApiLevel1.setRowData(this.InvoiceLevel1List);
  //     }
  //   },
  //     error => console.log(error));
  // }
  
  // columnDefsLevel1 = [
  //   { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
  //   // {
  //   //   headerName: 'Depositor Name', width: 500, field: 'sR_NAME',  onCellClicked: this.makeCellClicked.bind(this),
      
  //   //   tooltipField: "sR_NAME", headerTooltip: "region"
  //   // },
  //   { headerName: 'Depositor Name',width:500,field: 'sR_NAME' },
  //   { headerName: 'Invoice Serial No',width:200,field: 'invoicE_SERIAL_NO' },
  //   { headerName: 'Amount Has To Be Recovered',width:200,field: 'haS_TO_BE_RECOVERED' },
  //   { headerName: 'Count Invoice Serial No',width:200,field: 'counT_INVOICE_SERIAL_NO' },
  //   { headerName: 'Amount To Be Recovered',width:200,field: 'amounT_TO_BE_RECOVERED' },
  //   { headerName: 'Amount Recovered',width:200,field: 'amounT_RECOVERED' },
  // ];
  // dataclickedLevel1(event)
  // { 
  //   this.GetLevel2Details(event.node.data.sR_NAME);
  //   this.level1= false;
  //   this.level2 = true;
  //   this.level3 = false;
  // }
  // gridApiLevel2: any;
  // gridColumnApiLevel2: any;
  // InvoiceLevel2List:any[];
  // BindDataLevel2(params) {
  //   debugger
  //   this.gridApiLevel2 = params.api;
  //   this.gridColumnApiLevel2 = params.columnApi;
  //   params.api.setRowData(this.InvoiceLevel2List);
  //   this.GetLevel2Details(params.node.data.sR_NAME);
  // }
  // GetLevel2Details(DepostiotName) {
  //   debugger
  //   if (!this.Level.Month.value) {
  //     Swal.fire('warning', "Please select Month", 'warning'); return;
  //   }
  //   if (!this.Level.Year.value) {
  //     Swal.fire('warning', "Please select Year", 'warning'); return;
  //   }
  //   this.InvoiceLevel2List = [];
  //   this.showloader = true;
  //   const req = new InputRequest();
  //   req.DIRECTION_ID = "47";
  //   req.TYPEID = "REGION_WISE";
  //   req.INPUT_01=this.Level.Month.value;
  //   req.INPUT_02=this.Level.Year.value;
  //   req.INPUT_03=DepostiotName;
  //   //req.INPUT_04=this.workLocationCode;
  //   this.InvoiceLevel2List = [];
  //   this.service.postData(req, "DepartmentReports").subscribe(data => {
  //     this.showloader = false;
  //     if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
  //       this.InvoiceLevel2List = data.Details;
  //       console.log( this.InvoiceLevel2List);

  //       this.istable=true;
  //       this.gridApiLevel2.setRowData(this.InvoiceLevel2List);
  //     }
  //     else{
        
  //       this.istable=false;
  //       this.gridApiLevel2.setRowData(this.InvoiceLevel2List);
  //     }
  //   },
  //     error => console.log(error));
  // }
  // columnDefsLevel2 = [
  //   { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
  //   { headerName: 'Region Name',width:200,field: 'regioN_NAME'},
  //   { headerName: 'Depositor Name',width:500,field: 'sR_NAME'},
  //   { headerName: 'Invoice Serial No',width:200,field: 'invoicE_SERIAL_NO' },
  //   { headerName: 'Amount Has To Be Recovered',width:200,field: 'haS_TO_BE_RECOVERED' },
  //   { headerName: 'Count Invoice Serial No',width:200,field: 'counT_INVOICE_SERIAL_NO' },
  //   { headerName: 'Amount To Be Recovered',width:200,field: 'amounT_TO_BE_RECOVERED' },
  //   { headerName: 'Amount Recovered',width:200,field: 'amounT_RECOVERED' },

  // ];
  // dataclickedLevel2(event)
  // { 
  //   this.GetLevel3Details(event.node.data.regioN_CODE);
  //   this.level1= false;
  //   this.level2 = false;
  //   this.level3 = true;
  // }
  // gridApiLevel3: any;
  // gridColumnApiLevel3: any;
  // InvoiceLevel3List:any[];
  // BindDataLevel3(params) {
  //   debugger
  //   this.gridApiLevel3 = params.api;
  //   this.gridColumnApiLevel3 = params.columnApi;
  //   params.api.setRowData(this.InvoiceLevel3List);
  //   this.GetLevel3Details(params.node.data.regioN_CODE);
  // }
  // GetLevel3Details(RegionName) {
  //   debugger
  //   if (!this.Level.Month.value) {
  //     Swal.fire('warning', "Please select Month", 'warning'); return;
  //   }
  //   if (!this.Level.Year.value) {
  //     Swal.fire('warning', "Please select Year", 'warning'); return;
  //   }
  //   this.InvoiceLevel3List = [];
  //   this.showloader = true;
  //   const req = new InputRequest();
  //   req.DIRECTION_ID = "47";
  //   req.TYPEID = "WAREHOUSE_WISE";
  //   req.INPUT_01=RegionName;
  //   req.INPUT_02=this.Level.Month.value;
  //   req.INPUT_03=this.Level.Year.value;
  //   //req.INPUT_04=this.workLocationCode;
  //   this.InvoiceLevel3List = [];
  //   this.service.postData(req, "DepartmentReports").subscribe(data => {
  //     this.showloader = false;
  //     if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
  //       this.InvoiceLevel3List = data.Details;
  //       console.log( this.InvoiceLevel3List);

  //       this.istable=true;
  //       this.gridApiLevel3.setRowData(this.InvoiceLevel3List);
  //     }
  //     else{
        
  //       this.istable=false;
  //       this.gridApiLevel3.setRowData(this.InvoiceLevel3List);
  //     }
  //   },
  //     error => console.log(error));
  // }
  // columnDefsLevel3 = [
  //   { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
  //   { headerName: 'Warehouse Name',width:200,field: 'warehousE_NAME' },
  //   { headerName: 'Depositor Name',width:500,field: 'sR_NAME'},
  //   { headerName: 'Invoice Serial No',width:500,field: 'invoicE_SERIAL_NO'},
  //   { headerName: 'Amount Has To Be Recovered',width:200,field: 'haS_TO_BE_RECOVERED' },
  //   { headerName: 'Count Invoice Serial No',width:200,field: 'counT_INVOICE_SERIAL_NO' },
  //   { headerName: 'Amount To Be Recovered',width:200,field: 'amounT_TO_BE_RECOVERED' },
  //   { headerName: 'Amount Recovered',width:200,field: 'amounT_RECOVERED' },
  // ];
  // level1:boolean = true;
  // level2:boolean = false;
  // level3:boolean = false;
  // Back()
  // {
  //   if(this.level2)
  //   {
  //     this.level1=true;
  //     this.level2=false;
  //     this.level3=false;
  //   }
  //   if(this.level3)
  //   {
  //     this.level1=false;
  //     this.level2=true;
  //     this.level3=false;
  //   }
  // }
  // LevelForm:FormGroup;
  // get Level() {return this.LevelForm.controls;}


//date start
minDate: string;
getCurrentDate(): Date {
    return new Date();
}
//date end

 

} 


