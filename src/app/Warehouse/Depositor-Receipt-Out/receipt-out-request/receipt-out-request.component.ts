import { HttpEventType } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import Swal from 'sweetalert2';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';

@Component({
  selector: 'app-receipt-out-request',
  templateUrl: './receipt-out-request.component.html',
  styleUrls: ['./receipt-out-request.component.css']
})
export class ReceiptOutRequestComponent implements OnInit {
  @ViewChild('agGrid') agGrid: AgGridAngular;
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  logUserName: string = sessionStorage.getItem("logUserName");

  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    //{ headerName: 'Depositor ID', width: 100, field: 'registratioN_ID', hide: (this.IsPerAdd != "1"), checkboxSelection: true, },
    {
      headerName: 'Depositor ID', width: 100, field: 'registratioN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Depositor ID", headerTooltip: "Depositor ID",
    },
    { headerName: 'Depositor ID', width: 100, field: 'registratioN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Warehouse Name', width: 100, field: 'warehousE_NAME', hide: (this.logusertype == "WAREHOUSE") },
    { headerName: 'Depositor Name', width: 300, field: 'registraioN_NAME' },
    { headerName: 'Commidity Name', width: 200, field: 'commodity' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
   // { headerName: 'Stack In Date', width: 200, field: 'stacK_IN_DATE' },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },
    { headerName: 'No Of Bags', width: 100, field: 'bags' },
    { headerName: "Weight(MT's)", width: 100, field: 'weight' }

  ];


  columnDefsR = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },

    { headerName: 'RR/DD Number', width: 100, field: 'deliverY_ORDER_NUM' },
    { headerName: 'Release Order Date', width: 100, field: 'deliveR_DATE' },
    { headerName: 'Release Quantity(MTs)', width: 100, field: 'deliveR_QTY' },
    { headerName: 'Depositor Name', width: 300, field: 'name' },
    { headerName: 'Commodity Group', width: 100, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 100, field: 'commoditY_NAME' },
    { headerName: "Variety", width: 100, field: 'varietY_NAME' }

  ];

  columnDefsT = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },

    { headerName: 'Godown Name', width: 100, field: 'godowN_NAME' },
    { headerName: 'Compartment Name', width: 130, field: 'compartmenT_NAME' },
    { headerName: 'Stack Name', width: 100, field: 'stacK_NAME' },
    { headerName: 'Commodity Group', width: 130, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 130, field: 'commodity' },
    { headerName: 'Stack Type Name', width: 100, field: 'stacK_TYPE_NAME' },
 
    { headerName: 'Stack In Bags/Units', width: 100, field: 'nO_OF_BAGS' },
    { headerName: 'Stack In Weight(MTs)', width: 100, field: 'weight' },
 

  ];


  

  columnDefsReg = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    //{ headerName: 'RR/DD Number', width: 150, field: 'deliverY_ORDER_NUM'},
    {
      headerName: 'RR/DD Number', width: 100, field: 'deliverY_ORDER_NUM',onCellClicked: this.makeRDClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "RR/DD Number", headerTooltip: "RR/DD Number",
    },
    { headerName: 'Status', width: 100, field: 'statuS_TEXT' },
    { headerName: 'RO Quantity(MTs)', width: 100, field: 'deliveR_QTY' },
    { headerName: 'Issued Quantity(MTs)', width: 100, field: 'weight' },
    { headerName: 'Remaining Quantity(MTs)', width: 100, field: 'remaininG_QTY' },
    { headerName: 'Depositor Name', width: 150, field: 'name' },
    { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 140, field: 'commoditY_NAME' },
    { headerName: "Variety", width: 150, field: 'varietY_NAME' }

  ];
 

  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('millermodel') public millermodel: ModalDirective;
  
  @ViewChild('Regmodel') public Regmodel: ModalDirective;


  
  DepositorrowData = [];
  public defaultColDef;
  dipositors: any = [];
  transports: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];

  gridColumnApi1: any = [];
  gridApi1: any = [];

  gridColumnApiR: any = [];
  gridApiR: any = [];

  gridColumnApiReg: any = [];
  gridApiReg: any = [];
  frameworkComponents: any;
  public components;
  selbookids: string = "";
  seldepids: string = "";
  showloader: boolean = false;
  fer: boolean = false;
  DepForm: FormGroup;

  ROForm: FormGroup;
  message: string = "";
  progress: number = 0;
  selregtypes: any = [];
  selcomids: any = [];
  selwarehse: any = [];
  preview: string = "";
  seldocpath: any;
  seldoctype: string = "";
  seldoccat: string = "";

  SectionID: any;
  code: any;
  Accesstoken: any;
  FilesDD: any;
  Docpath: any;
  Authstatus: any;
  UploadFilesDD: any;
  IssuedDocView: boolean = true;
  rrSubmit: boolean = false;
  ctype: boolean = false;
  viewbtnname: any;
  uri: any;
  DigiDetails: any[];
  showDocpath: any;
  hrefdata: any;
  Details: any;
  name: any;
  dob: any;
  gender: any;

  constructor(private datef: CustomDateParserFormatter, private router: Router, private service: CommonServices, private formBuilder: FormBuilder, private sanitizer: DomSanitizer,
    private digiservice: DigiServices) {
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


    this.ROForm = this.formBuilder.group({
      ronumber: ['', Validators.required],
      rrdate: [null, Validators.required],
      partyname: [null, Validators.required],
      roquantity: ['', Validators.required],
      DepositorName: [null, Validators.required],

      commoditygroup: [null, Validators.required],
      commodity: [null, Validators.required],
      Variety: [null, Validators.required],
     
      GST: [''],
      rrDocPath: [''],
      sgDocPath: [''],

    });
    this.DepForm = this.formBuilder.group({
      girdate: [null],
      ronumber: [null],
      radname: [null, Validators.required],
      DocPath: [''],
      RegDoc: [''],
      FERroquantity: [''],
      FERronumber: [''],
      FERrrdate: [''],
      FERpartyname: [''],
      Variety: [null],
      grade: [null],
      radtrans:[null, Validators.required],
      centype: [null, Validators.required],
      CropYear: [null, Validators.required],
      DepositorName: [null],
      ResId: [null],
    });

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
  }
  NgbDateStruct: any;
  
  currentyear:number;currentmonth:number;currentday:number;
  ngOnInit(): void {
    this.getTime();
    this.LoadDepositors();
    this.loadComiditydetails();
    this.GetCropYearlist();
    this.LoadDistricts();
    this.DepositorLoad();
    this.dep.radtrans.setValue("0");
    let now: Date = new Date();
   // this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
   this.currentyear = now.getFullYear();
   this.currentmonth = now.getMonth() + 1;
   this.currentday = now.getDate();
  }

  get dep() { return this.DepForm.controls; }
  get rr() { return this.ROForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //params.api.setRowData(this.DepositorrowData);
    //this.gridApi.sizeColumnsToFit();
    this.LoadDepositorList()
  }
  public rowseledted: object;
  commtype: string = "";


  BindDataR(params) {
    this.gridApiR = params.api;
    this.gridColumnApiR = params.columnApi;
    //params.api.setRowData(this.DepositorrowData);
    //this.gridApi.sizeColumnsToFit();
    this.GETRONumbers()
  }

  
  BindDataReg(params) {
    this.gridApiReg = params.api;
    this.gridColumnApiReg = params.columnApi;
   
   // this.ROReg()
  }

  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    //params.api.setRowData(this.DepositorrowData);
    //this.gridApi.sizeColumnsToFit();
    //this.GetTokenInfo();
  }
  GetTokenInfo() {
    this.showloader = true;
    const rowsleted = this.rowseledted as any;
    let obj: any = {
      "USER_NAME": sessionStorage.getItem("logUserCode"),
      "INPUT_01": rowsleted.bookinG_ID,
      "INPUT_02": rowsleted.registratioN_ID,
      "INPUT_03": rowsleted.warehousE_ID,
      "INPUT_04": rowsleted.commoditY_ID
    }

    this.service.postData(obj, "GetStackInCommodities").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.gridApi1.setRowData(data.Details);

        //this.commodities = data.Details;
        //this.FillStackinDetails(data.Details);
      }
    },
      error => console.log(error));
  }


  getSelectedRows(): void {
    const selectedNodes = this.agGrid.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.selbookids = selectedData.map(node => `${node.bookinG_ID}`).join(',');
    this.seldepids = selectedData.map(node => `${node.registratioN_ID}`).join(',');
    this.selregtypes = selectedData.map(node => `${node.registratioN_TYPE}`).join(',');
    this.selcomids = selectedData.map(node => `${node.commoditY_ID}`).join(',');
    this.selwarehse = selectedData.map(node => `${node.warehousE_ID}`).join(',');

  }
  makeCellClicked(event) {
    this.fer = false;
    if (this.IsPerAdd == "1") {
      this.rowseledted = {};
      if (event.node.selected == true) {
        this.dep.ronumber.setValue(null);
        this.dep.Variety.setValue(null);
        this.dep.grade.setValue(null);

        this.dep.ResId.setValue(null);
        this.dep.DepositorName.setValue(null);
        this.rqty="";
        this.rowseledted = event.node.data;
        this.GetTokenInfo();

        //this.dep.NoOfBags.setValue(event.node.data.bags);
        this.selbookids = event.node.data.bookinG_ID;
        this.seldepids = event.node.data.registratioN_ID;
        this.selregtypes = event.node.data.registratioN_TYPE;

        this.selcomids = event.node.data.commoditY_ID;
        this.selwarehse = event.node.data.warehousE_CODE;
        this.commtype = event.node.data.commoditY_TYPE;
        if ((event.node.data.commoditY_TYPE).toUpperCase() == "NON-AGRO" || (event.node.data.commoditY_TYPE).toUpperCase() == "NON AGRO") {
          this.fer = true;
        }
        if( event.node.data.registratioN_ID == 'STA00001')
        {
         this.ctype = true;
         
        this.dep.centype.setValue(null);
        
        }
        else
        {
        this.ctype = false;
        this.dep.centype.setValue((event.node.data.commoditY_TYPE).toUpperCase());
        }
        this.dep.radtrans.setValue("0");
        
        this.LoadVarietGrade('VARIETY');
      }
    }
  }

  LoadDepositorList() {
    debugger
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": (this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUsercode), "INPUT_02": this.logusertype }

    this.service.postData(obj, "GetStackinDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.dipositors = data.Details;
        this.gridApi.setRowData(this.dipositors);
      }
      else
        this.gridApi.setRowData(this.dipositors);

    },
      error => console.log(error));

      window.dispatchEvent(new Event('resize'));
  }

  seldocpathsg: any;
  seldoctypesg: any;

  seldocpathrr: any;
  seldoccatsg: any;

  seldoctyperr: any;
  seldoccatrr: any;

  progressrr: any;
  progresssg: any;
  messagesg: any;
  messagerr: any;
  uploadFile(event, target) {

    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;
      let doctype = "";
      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF' && filetype != 'image/jpeg' && filetype != 'image/png') {
        Swal.fire('info', 'Please upload jpeg,jpg,png,pdf files only', 'info');
        return false;
      }

      if (filetype != 'image/jpeg' || filetype != 'image/png')
        doctype = 'IMAGE';
      else
        doctype = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        return false;
      }


      if (target == "DOC") {
        this.seldocpath = "";
        this.seldoctype = "";
        this.seldoccat = "";
        this.message = "";
        this.seldoccat = filetype;
        if (filetype == 'image/jpeg' || filetype == 'image/png')
          this.seldoctype = 'IMAGE';
        else
          this.seldoctype = 'PDF';
      }
      else if (target == "RR") {

        this.seldocpathrr = "";
        this.seldoctyperr = "";
        this.seldoccatrr = ""
        this.messagerr = "";
        this.seldoccatrr = filetype;
        if (filetype == 'image/jpeg' || filetype == 'image/png')
          this.seldoctyperr = 'IMAGE';
        else
          this.seldoctyperr = 'PDF';
      }
      else {
        this.seldocpathsg = "";
        this.seldoctypesg = "";
        this.seldoccatsg = ""
        this.messagesg = "";
        this.seldoccatsg = filetype;
        if (filetype == 'image/jpeg' || filetype == 'image/png')
          this.seldoctypesg = 'IMAGE';
        else
          this.seldoctypesg = 'PDF';
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (target == "DOC") {
          if (this.seldoctype == "PDF") {
            const result = reader.result as string;
            const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
            const blobUrl = URL.createObjectURL(blob);
            this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          }
          else {
            this.seldocpath = reader.result as string;
            this.preview = this.seldocpath;
          }
        }
        else if (target == "RR") {
          if (this.seldoctyperr == "PDF") {
            const result = reader.result as string;
            const blob = this.service.s_sd((result).split(',')[1], this.seldoccatrr);
            const blobUrl = URL.createObjectURL(blob);
            this.seldocpathrr = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          }
          else {
            this.seldocpathrr = reader.result as string;
            this.preview = this.seldocpathrr;
          }

        }
        else if (target == "SG") {
          if (this.seldoctypesg == "PDF") {
            const result = reader.result as string;
            const blob = this.service.s_sd((result).split(',')[1], this.seldoccatsg);
            const blobUrl = URL.createObjectURL(blob);
            this.seldocpathsg = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          }
          else {
            this.seldocpathsg = reader.result as string;
            this.preview = this.seldocpathsg;
          }
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "ReceiptOutRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            if (target == "DOC") {
              this.showloader = false;
              this.seldoctype = '';
              this.progress = 0;
            }
            else if (target == "RR") {
              this.showloader = false;
              this.seldoctyperr = '';
              this.progressrr = 0;
            }
            else if (target == "SG") {
              this.showloader = false;
              this.seldoctypesg = '';
              this.progresssg = 0;
            }
            // this.Rdoc_change1=false;

            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {

            if (target == "DOC") {

              if (event.type === HttpEventType.UploadProgress)
                this.progress = Math.round(100 * event.loaded / event.total);
              else if (event.type === HttpEventType.Response) {
                this.message = 'Upload success.'
                this.uploadFinished(event.body, target);
              }
            }
            else if (target == "RR") {
              if (event.type === HttpEventType.UploadProgress)
                this.progressrr = Math.round(100 * event.loaded / event.total);
              else if (event.type === HttpEventType.Response) {
                this.messagerr = 'Upload success.'
                this.uploadFinished(event.body, target);
              }
            }
            else if (target == "SG") {
              if (event.type === HttpEventType.UploadProgress)
                this.progresssg = Math.round(100 * event.loaded / event.total);
              else if (event.type === HttpEventType.Response) {
                this.messagesg = 'Upload success.'
                this.uploadFinished(event.body, target);
              }

            }

          }
        });
    }
  }

  public uploadFinished = (event, target) => {
    if (target == "DOC")
      this.dep.DocPath.setValue(event.fullPath);
    else if (target == "RR")
      this.rr.rrDocPath.setValue(event.fullPath);
    else if (target == "SG")
      this.rr.sgDocPath.setValue(event.fullPath);
  }
  rqty:any;
  rrchange()
  {
    this.rqty=this.dep.ronumber.value.split(":")[1];
  }
  ReceiptOutRequest() {
    if(this.dep.radtrans.value=="1" )
    {    Swal.fire({
         title: 'Are Sure is it Book Transfer Transaction ,Yes?',
         icon: 'info',
         showDenyButton: true,
         showCancelButton: true,
         confirmButtonText: 'Save',
         denyButtonText: `Don't save`,
       }).then((result) => {
         /* Read more about isConfirmed, isDenied below */
         if (result.isConfirmed) {
           this.submitfinal();
         } else if (result.isDenied) {
             return false
         }
       })
     }
   
     else
     {
       this.submitfinal() ;
     }
     
  }



  submitfinal()
  {
 //this.getSelectedRows();

 if (!this.selbookids) {
  Swal.fire('warning', "Please Select at least One Depositor", 'warning');
  return false;
}

// if (!this.dep.DocPath.value && this.Authstatus != "1") {
//   Swal.fire('warning', "Please Upload Document", 'warning');
//   return false;
// }

if (this.fer == true) {

  if (!this.dep.FERronumber.value) {
    Swal.fire('warning', "Please select RO Number", 'warning');
    return false;
  }

  if (!this.dep.FERroquantity.value) {
    Swal.fire('warning', "Please select RO Quantity", 'warning');
    return false;
  }

  if (!this.dep.FERrrdate.value) {
    Swal.fire('warning', "Please select RO Date", 'warning');
    return false;
  }

  if (!this.dep.FERpartyname.value) {
    Swal.fire('warning', "Please enter Party Name", 'warning');
    return false;
  }

}
else {
  if (!this.dep.ronumber.value) {
    Swal.fire('warning', "Please select RO/DD Number", 'warning');
    return false;
  }
  if (!this.dep.radname.value) {
    Swal.fire('warning', "Please select Goods Out Request Date", 'warning');
    return false;
  }

}
if (!this.dep.Variety.value) {
  Swal.fire('warning', "Please select Variety", 'warning');
  return false;
}
if (!this.dep.grade.value) {
  Swal.fire('warning', "Please select Grade", 'warning');
  return false;
}



if (this.dep.radname.value == "0") {
  if (!this.dep.girdate.value) {
    Swal.fire('warning', "Please select Goods Out Request Date", 'warning');
    return false;
  }
}
if (!this.dep.centype.value) {
  Swal.fire('warning', "Please select Goods In Request Commodity Type", 'warning');
  return false;
}
if (!this.dep.CropYear.value) {
  Swal.fire('warning', "Please select Crop Year", 'warning');
  return false;
}
 

// // stop here if form is invalid
// if (this.DepForm.invalid) {
//   return false;
// }
const rowsleted = this.rowseledted as any;
this.showloader = true;
const req = new InputRequest();
req.INPUT_01 = (this.logusertype == 'WAREHOUSE' ? this.workLocationCode : this.selwarehse);
req.INPUT_02 = this.seldepids;
req.INPUT_03 = this.selbookids;
req.INPUT_04 = "2";
req.INPUT_05 = (this.Authstatus == 1 ? this.Docpath : this.dep.DocPath.value);
req.INPUT_06 = this.selregtypes;
req.INPUT_07 = this.selcomids;
if (this.dep.radname.value == "0") {
  req.INPUT_09 = this.datef.format(this.dep.girdate.value);
}

req.INPUT_10 = "1";

req.INPUT_15 = this.dep.radname.value;

req.INPUT_19 = this.dep.Variety.value.split(":")[0];
req.INPUT_20 = this.dep.grade.value.split(":")[0];
if (this.fer == true) {
  req.INPUT_14 = this.dep.FERronumber.value;
  req.INPUT_16 = this.dep.FERroquantity.value;
  req.INPUT_17 = this.datef.format(this.dep.FERrrdate.value);
  req.INPUT_18 = this.dep.FERpartyname.value;

}
else {
  req.INPUT_14 = this.dep.ronumber.value.split(":")[0];
  req.INPUT_16 = this.rqty;
}


req.INPUT_21 = this.dep.radtrans.value; 
req.INPUT_22 = this.dep.centype.value;
req.INPUT_23 = this.dep.CropYear.value;


if(this.dep.radtrans.value == "1")
{
  if (!this.dep.DepositorName.value) {
    Swal.fire('warning', "Please select depositor name", 'warning');
    return false;
  }
  if (!this.dep.ResId.value) {
    Swal.fire('warning', "Please select reservation id", 'warning');
    return false;
  } 
  req.INPUT_24 = this.dep.DepositorName.value;
  req.INPUT_25 = this.dep.ResId.value;
}

req.USER_NAME = this.logUsercode;
req.CALL_SOURCE = "WEB";

this.service.postData(req, "SaveReceiptOutRequest").subscribe(data => {
  this.showloader = false;

  if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
    this.Authstatus = "";
    Swal.fire('success', "Goods Out Request Token " + data.Details[0].tokeN_ID + " Generated Successfully !!!", 'success');
    //this.reloadCurrentRoute();
    if (this.logusertype == "WAREHOUSE") {
      if (this.dep.centype.value.toUpperCase().includes('NON')) {
        //this.router.navigate(['/FerOutGateIn']);
        //window.location.href = this.service.sidemenuurl + '/FerOutGateIn';
        window.location.href = this.service.sidemenuurl + '/ReceiptOutFertilizer';
      }
      else {

        //this.router.navigate(['/OutGateIn']);
        //window.location.href = this.service.sidemenuurl + '/OutGateIn';
        window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
      }
    }
    else
      this.reloadCurrentRoute();
  }
  else
    Swal.fire('warning', data.StatusMessage, 'warning');

},
  error => console.log(error));

  }


  SubmitRODetails() {
    if (this.ROForm.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.rr.ronumber.value;
    req.INPUT_02 = this.datef.format(this.rr.rrdate.value);
    req.INPUT_03 = this.rr.roquantity.value;
    req.INPUT_04 = this.rr.DepositorName.value;
    req.INPUT_05 = this.rr.commodity.value.split(":")[1];
    req.INPUT_06 = this.rr.commoditygroup.value.split(":")[0];
    req.INPUT_07 = this.rr.GST.value;
    req.INPUT_08 = this.rr.sgDocPath.value;
    req.INPUT_09 = this.workLocationCode;
    req.INPUT_10 = this.rr.rrDocPath.value;
    req.INPUT_11 = this.rr.Variety.value.split(":")[0];
    req.INPUT_12 = this.rr.partyname.value;

    req.TYPEID = "317";
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "ReleaseOrder").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Authstatus = "";
        Swal.fire('success', "Release Order Inserted Successfully !!!", 'success');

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

  Docpriview(val) {

    this.previewModal.show();

  }

  //// DigiLocker code
  CallDigilock() {
    if (!this.FilesDD && !this.UploadFilesDD) {
      this.showloader = true;
      var pagename = "Goods_Out_Request";
      //this.digiservice.Digilock(pagename,(function(a) {
      this.digiservice.Digilock(pagename, (a, b) => {


        if (b != "101") {
          this.Accesstoken = b;
          this.FilesDD = a.UserFiles.items;
          if (a.UserUploadFiles)
            this.UploadFilesDD = a.UserUploadFiles.items;
          this.FilesList.show();
          this.showloader = false;
        }
        else {
          this.showloader = false;
        }
      });
    }
    else {
      this.FilesList.show();
    }
  }

  ShowFiles(val, mimer, num, name) {
    this.showloader = true;
    this.digiservice.ShowFiles(val, mimer, num, name, this.Accesstoken, (a, b) => {
      this.Docpath = a;
      this.decryptFile1(this.Docpath);
      this.uri = b;
      this.Authstatus = "1";
      this.viewbtnname = name.substring(0, 5);
      this.FilesList.hide();
      this.showloader = false;
    });
  }


  decryptFile1(filepath) {
    if (filepath) {
      this.showloader = true;
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {
          let blob: any;
          console.log(data.docBase64);

          if (data.docBase64.includes('application/pdf')) {
            blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");

          }
          else if (data.docBase64.includes('image/png')) {
            blob = this.service.s_sd((data.docBase64).split(',')[1], "image/png");

          }
          else if (data.docBase64.includes('image/jpg') || data.docBase64.includes('image/jpeg')) {
            blob = this.service.s_sd((data.docBase64).split(',')[1], "image/jpg");
          }
          const blobUrl = URL.createObjectURL(blob);
          this.hrefdata = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          this.showloader = false;

        },
          error => {
            console.log(error);
            this.showDocpath = "";
            this.showloader = false;
          });
    }
    else
      this.showDocpath = "";
  }

  GetDetails(uri) {
    this.showloader = true;
    this.digiservice.GetDetails(uri, this.Accesstoken, (a) => {
      console.log(a);
      if (a.Status == "Success") {

        //this.Details=a.CertIssuerData.Certificate.IssuedTo.Person;
        if (this.viewbtnname == "Aadha") {
          this.name = a.CertIssuerData.KycRes.UidData.Poi.name;
          this.gender = a.CertIssuerData.KycRes.UidData.Poi.gender;
          this.dob = a.CertIssuerData.KycRes.UidData.Poi.dob;
        }
        else {
          this.name = a.CertIssuerData.Certificate.IssuedTo.Person.name;
          this.gender = a.CertIssuerData.Certificate.IssuedTo.Person.gender;
          this.dob = a.CertIssuerData.Certificate.IssuedTo.Person.dob;
        }



        this.showloader = false;
        this.DetailList.show();

      }
      else {
        this.showloader = false;
      }
    });
  }

  ViewDoc() {
    // window.open(this.showDocpath, '_blank');
    // const link = 'data:image/jpeg;base64,'+this.showDocpath;
    // var newWindow = window.open();
    // newWindow.document.write('<img src="' + link + '" />');
    //var splitted = this.showDocpath.split(",", 10);
    //const blob = b64toBlob(this.showDocpath, splitted[0]);
    var path = this.showDocpath.split(',')
    var b = this.service.s_sd(path[1], 'application/pdf');
    var l = document.createElement('a');
    l.href = window.URL.createObjectURL(b);
    l.download = "Document" + ".pdf";
    document.body.appendChild(l);
    l.click();
    document.body.removeChild(l);
  }

  DocDivClick(val) {
    this.IssuedDocView = val;
  }

  hideFilesList() {
    this.FilesList.hide();
  }

  hideDetailList() {
    this.DetailList.hide();

  }



  CommoList: any[];
  LoadCommodities(val) {
    this.CommoList = [];
    const req = new InputRequest();

    this.showloader = true;
    if (this.logusertype == "WAREHOUSE") {
      req.INPUT_01 = val;
      req.INPUT_02 = this.workLocationCode;
      req.INPUT_03 = this.rr.DepositorName.value;
    }
    else {
      req.INPUT_01 = val;
      req.INPUT_02 = this.workLocationCode;
      req.INPUT_03 = this.rr.DepositorName.value;
    }
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.CommoList = data.Details;
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })

  }
  DeposiList: any[];

  LoadDepositors() {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    this.DeposiList = [];

    req.INPUT_01 = "Farmers";
    req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        // this.DeposiList = data.Details?.filter(dep => (dep.registratioN_ID.substring(0, 3) == 'STA'
        //   || dep.registratioN_ID.substring(0, 3) == 'CEN' || dep.registratioN_ID.substring(0, 3) == 'PSU'));
        this.DeposiList = data.Details;
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })
  }
  Commoditylist: any[];

  LoadCommodity() {

    this.Commoditylist = [];

    if (this.rr.commoditygroup.value) {
      this.showloader = true;
      const req = new InputRequest();

      req.INPUT_01 = this.rr.commoditygroup.value.split(":")[0];
      req.INPUT_02 = "COMMODITY";
      this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Commoditylist = data.Details;

          for (let i = 0; i < this.Commoditylist.length; i++) {
            this.Commoditylist[i].BindingValue = (this.Commoditylist[i]['reC_ID'] + ":" + this.Commoditylist[i]['commoditY_CODE'] + ":" + this.Commoditylist[i]['commoditY_NAME'] + ":" + this.Commoditylist[i]['packagE_TYPE'] + ":" + this.Commoditylist[i]['neT_WEIGHT']);

          }

         
        }

      },

        error => console.log(error));
    }

  }
  Fcomd_vartylist: any[]; gradelist: any[]; insurancelist: any[];
  LoadVarietGrade(val) {
    this.showloader = true;
    const rowsleted = this.rowseledted as any;
    const req = new InputRequest();
    if (val == "VARIETY") {
      this.comd_vartylist = [];
   
      req.INPUT_01 = rowsleted.commoditY_GROUP.trim();
      req.INPUT_02 = rowsleted.commoditY_CODE.trim();
      req.INPUT_04 = val;
    }
    else if (val == "INSURANCE") {
this.insurancelist=[];
      req.INPUT_01 = rowsleted.commoditY_GROUP.trim();
      req.INPUT_02 = rowsleted.commoditY_CODE.trim();
      
      //req.INPUT_06 =   slctddata.starT_DATE.replace("T00:00:00", "");
      req.INPUT_04 = "GRADE";
      req.INPUT_07 = val;
      req.INPUT_08 = rowsleted.registratioN_ID.trim();
      req.INPUT_09 = this.dep.Variety.value.split(":")[0];
      req.INPUT_10 = this.dep.grade.value.split(":")[0];
    }

    else {
      this.dep.ronumber.setValue('');
      this.GETRONumbersDrop();
      this.dep.grade.setValue(null);
   
      if (!this.dep.Variety.value) {
        return false;
      }
      this.gradelist = [];
      req.INPUT_01 = rowsleted.commoditY_GROUP.trim();
      req.INPUT_02 = rowsleted.commoditY_CODE.trim();
      req.INPUT_03 = this.dep.Variety.value.split(":")[0];
      req.INPUT_04 = val;
    }

    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.Fcomd_vartylist = data.Details;
       else if (val == "INSURANCE")
          {
             this.insurancelist = data.Details;
            // this.qualty.Comisurancevalue.setValue(data.Details[0].insurancE_VALUE);
          }
        else
          this.gradelist = data.Details;



      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;

  }
  GradeChange()
  {
    
    this.dep.ronumber.setValue('');
    this.dep.CropYear.setValue('');
    this.LoadVarietGrade( "INSURANCE");
  }

  comd_vartylist: any[];
  loadvarieties() {

    let val = "VARIETY";
    const req = new InputRequest();
    if (val == "VARIETY") {

      req.INPUT_01 = this.rr.commoditygroup.value.split(":")[0];
      req.INPUT_02 = this.rr.commodity.value.split(":")[1];
      req.INPUT_04 = val;
    }


    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;


      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;

  }
  Commoditygrouplist: any[];
  loadComiditydetails() {
    this.showloader = true;
    const req = new InputRequest();

    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commoditygrouplist = data.Details;
      }
    },
      error => console.log(error));


  }
  AddRO() {
    this.ROForm.reset();

    this.seldocpath = "";
    this.seldoctype = "";
    this.seldoccat = ""
    this.message = "";


    this.seldocpathrr = "";
    this.seldoctyperr = "";
    this.seldoccatrr = ""

    this.seldocpathsg = "";
    this.seldoctypesg = "";
    this.seldoccatsg = ""
    this.messagesg = "";

    this.millermodel.show();
  }


  rolist: any[];
  GETRONumbers() {


    this.showloader = true;
    const req = new InputRequest();

    req.INPUT_01 = this.workLocationCode;
    req.TYPEID = "GET_DELIVERY_ORDER_DETAILS";
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "ReleaseOrder").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        console.log(data.Details);

        this.rolist = data.Details;
        this.gridApiR.setRowData(this.rolist);
      }
      else {
        this.gridApiR.setRowData(this.rolist);

        // Swal.fire('warning', data.StatusMessage, 'warning');
      }

    },
      error => console.log(error));

  }

  CropChange()
  {
    
    this.dep.ronumber.setValue('');
  }

  rolistd: any[];
  GETRONumbersDrop() {

    this.rolistd=[];
    this.dep.ronumber.setValue('');
    this.showloader = true;
    const req = new InputRequest();


    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.seldepids;
    req.INPUT_03 = this.selcomids;
    req.INPUT_04 = this.dep.Variety.value.split(":")[0];
    //req.DIRECTION_ID = '56';
    req.DIRECTION_ID = '58';
    req.TYPEID = "PENDING_DELIVERY_NO";
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    //this.service.postData(req, "ReleaseOrder").subscribe(data => {
    this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        console.log(data.Details);

        this.rolistd = data.Details;
      }


    },
      error => console.log(error));

  }
  roglist:any[];
  ROReg()
  {
    
    this.showloader = true;
    const req = new InputRequest();
     this.roglist=[];
    req.INPUT_01 = this.workLocationCode;
    req.TYPEID = "RO_REGISTER_LIST";
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "ReleaseOrder").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        console.log(data.Details);
        this.Regmodel.show();
        this.roglist = data.Details;
        this.gridApiReg.setRowData(this.roglist);
      }
      else {
        this.gridApiReg.setRowData(this.roglist);

        // Swal.fire('warning', data.StatusMessage, 'warning');
      }

    },
      error => console.log(error));
  }


  cropyearlist:any[];
  GetCropYearlist() {


    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "CROP_YEAR"; 
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.cropyearlist = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }
  districts:any[];
  
  LoadDistricts() {
    this.service.getData("GetDistricts").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.districts = data.Details;

      }

    },
      error => console.log(error));
  }

  
  
  reqapp(val) {
    if (val == '1') { 
      
    }
    
    if (val == '0') {  

      this.dep.girdate.setValue('');
    const req = new InputRequest();
    req.DIRECTION_ID = "40";
    req.TYPEID = "PREVIOUS_DATES";

    this.service.postData(req, "CashReceipt40").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning');
       this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        
       this.NgbDateStruct = { year: Number(data.Details[0].previouS_FIFTEEN.split('-')[2]), month: Number(data.Details[0].previouS_FIFTEEN.split('-')[1]), day: Number(data.Details[0].previouS_FIFTEEN.split('-')[0]) }
        
        console.log(data);
      }

    },
      error => console.log(error));


    }



  }

  

  makeRDClicked(event) {
    debugger
    if (event.node.data.statuS_TEXT == 'ACTIVE') {

      
    Swal.fire({
      title: 'Do you want to Inactive the RO/DD('+event.node.data.deliverY_ORDER_NUM+')?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Yes',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) { 




        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = "0";
        req.INPUT_02 = this.workLocationCode;
        req.INPUT_03 = event.node.data.deliverY_ORDER_NUM;
        req.INPUT_04 = event.node.data.trX_ID;
        req.TYPEID = "301";
        req.DIRECTION_ID = "46";
        this.service.postData(req, "AssetReg46").subscribe(data => {
          this.showloader = false;
          if (data.StatusCode == "100") {
            let result = data.Details[0];
            if (result.rtN_ID === 1) {
              Swal.fire('Record updated sucessfully');
              this.ROReg();
            }
            else {
              Swal.fire('warning', result.rtN_STATUS, 'warning'); return;
            }
          }
        },
          error => console.log(error));


      } else if (result.isDenied) {
        return;
      }
    })




    }
    else{
      Swal.fire('warning', 'RO/DD is already inactive state', 'warning'); return;
    }
  }

  
  ReservationLoad(){
    this.showloader = true;
    this.dep.ResId.setValue('');
    this.Reslist=[];
    const req = new InputRequest();
    req.TYPEID = "WH_SPACE_RESER_LIST";
    req.INPUT_01 = this.workLocationCode;
    debugger
    if(this.dep.DepositorName.value == this.seldepids)
    {
      Swal.fire('warning', "You can't select same depositor,Please select different depositor", 'warning');
      this.showloader = false;
      return false;
      
    }

    req.INPUT_02 = this.dep.DepositorName.value;
    req.DIRECTION_ID = "41";
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Reslist = data.Details;
          //this.
        }
      },
        error => console.log(error));
    }
    Reslist:any = [];


    Deposlist:any[];
    DepositorLoad(){
      this.Deposlist=[];
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "WH_DEPOSITOR_LIST";
    req.DIRECTION_ID = "41";
    req.INPUT_01 = this.workLocationCode;
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Deposlist = data.Details;
        }
      },
        error => console.log(error));
    }




    // maxDate: string;
    // minDate: string;
    // getCurrentDate(): string {
    //     const currentDate = new Date();
    //     return currentDate.toISOString().split('T')[0]; // Format to YYYY-MM-DD
    // }
    // getMinDate(): string {
    //     const currentDate = new Date();
    //     const pastDate = new Date(currentDate);
    //     pastDate.setDate(pastDate.getDate() - 14); // Subtract 15 days
    //     return pastDate.toISOString().split('T')[0]; // Format to YYYY-MM-DD
    // }

    maxDate: string;
    minDate: string;

    subtractDays(dateString: string, days: number): string {
        // Split the input date string into day, month, and year components
        const [day, month, year] = dateString.split('-').map(Number);

        // Create a Date object
        const date = new Date(year, month - 1, day);

        // Subtract the specified number of days
        date.setDate(date.getDate() - days);

        // Format the resulting date into "yyyy-mm-dd" format
        const formattedDate = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, '0'),
            String(date.getDate()).padStart(2, '0')
        ].join('-');

        return formattedDate;
    }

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
                //this.minDate = this.subtractDays(data.Details[0].currdate, 15);
                //if(this.logUserName == "APSWC0249")
                // if(this.logUserName == "APSWC0027")
                // {
                //   this.minDate = "2025-02-03";
                // }
                // else 
                // if(this.logUserName == "APSWC0253")
                // {
                //   this.minDate = "2025-04-25";
                // }
                // else if(this.logUserName == "APSWC0176")
                // {
                //   this.minDate = "2025-03-16";
                // }
                // else if(this.logUserName == "APSWC0183")
                // {
                //   this.minDate = "2025-01-31";
                // }
                // else if(this.logUserName == "APSWC0123")
                // {
                //   this.minDate = "2025-03-27";
                // }
                // if(this.logUserName == "APSWC0176")
                // {
                //   this.minDate = "2025-06-13";
                // }
                // else if(this.logUserName == "APSWC0437")
                // {
                //   this.minDate = "2025-07-04";
                // }
                // else if(this.logUserName == "APSWC0276")
                // {
                //   this.minDate = "2025-04-05";
                // }
                // else if(this.logUserName == "APSWC0286")
                // {
                //   this.minDate = "2025-02-12";
                // }
                // else if(this.logUserName == "APSWC0277")
                // {
                //   this.minDate = "2025-01-23";
                // }
                // else if(this.logUserName == "APSWC0479")
                // {
                //   this.minDate = "2024-11-01";
                // }
                // else if(this.logUserName == "APSWC0119")
                // {
                //   this.minDate = "2025-06-07";
                // }
                // else 
                if(this.logUserName == "APSWC0027")
                {
                  this.minDate = "2025-06-23";
                }
                // else if(this.logUserName == "APSWC0176")
                // {
                //   this.minDate = "2025-06-13";
                // }
                else
                {
                  this.minDate = this.subtractDays(data.Details[0].currdate, 15);
                }
                this.maxDate = data.Details[0].currdate.split('-').reverse().join('-');
            } else {
                Swal.fire('warning', data.StatusMessage, 'warning');
            }
        }, error => console.log(error));
    }
}
