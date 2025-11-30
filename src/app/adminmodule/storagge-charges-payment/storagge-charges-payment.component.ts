// import { Component, ViewChild } from '@angular/core';
// import { FormGroup, FormArray, Validators, FormBuilder } from '@angular/forms';
// import { Router } from '@angular/router';
// import { AgGridAngular } from 'ag-grid-angular';
// import { ModalDirective } from 'ngx-bootstrap/modal';
// import { CommonServices } from '../../Services/common.services';
// import { InputRequest } from '../../Interfaces/employee';
// import Swal from 'sweetalert2';
import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { AgGridAngular } from 'ag-grid-angular';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DomSanitizer } from '@angular/platform-browser';
import { HttpClient, HttpEventType } from '@angular/common/http';


@Component({
    selector: 'app-storagge-charges-payment',
    templateUrl: './storagge-charges-payment.component.html',
    styleUrls: ['./storagge-charges-payment.component.css'],
})
export class StoraggeChargesPaymentComponent {
    logUserrole: string = sessionStorage.getItem("logUserrole");
    isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
    workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
    gridApi: any;
    gridColumnApi: any;
    gridApi1: any;
    gridColumnApi1: any;
    frameworkComponents: any;
    public components;
    public defaultColDef;
    public icons;
    StockDetails: any[];
    showloader: boolean = false;
    WHTypelist: any[];
    whlist: any[];
    WHTypelist1: any[];
    whlist1: any[];
    NgbDateStruct: any;
    isdiv: boolean = false;
    isSubmit: boolean = false;
    istable: boolean = false;
    istable1: boolean = false;
    pdfbtn: boolean = false;
    GstPattern = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$";
    radname: any;
    InvoiceReportForm1: FormGroup;
    @ViewChild('ViewModal') public ViewModal: ModalDirective;
    @ViewChild('agGrid') agGrid: AgGridAngular;
    @ViewChild('SaveLevelModal') public SaveLevelModal: ModalDirective;
    columnDefs1 = [
        { headerName: 'S No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: 'Name of the Region', width: 100, field: 'regioN_NAME' },
        { headerName: 'Name of the Warehouse', width: 200, field: 'warehousE_NAME' },
        { headerName: 'Date of Invoice', width: 200, field: 'datE_OF_INVOICE' },
        { headerName: 'Period of Invoice', width: 200, field: 'perioD_OF_INVOICE' },
        { headerName: 'Invoice Code', width: 200, field: 'invoicE_CODE' },
        { headerName: 'Name of the Commodity', width: 200, field: 'namE_OF_THE_COMMODITY' },
        { headerName: 'Invoice Number', width: 200, field: 'invoicE_SERIAL_NO' },
        { headerName: 'Total Invoice Value', width: 100, field: 'totaL_INVOICE_VALUE' },
        { headerName: 'Amount Received', width: 100, field: 'amounT_RECEIVED' },
        { headerName: 'Name of the bank', width: 100, field: 'banK_NAME' },
        { headerName: 'Bank UTR/REF No/Payment Id', width: 100, field: 'banK_PAYMENT_ID' },
        { headerName: 'Date of Payment Realization', width: 100, field: 'paymenT_DATE' },
        { headerName: 'SWC Receipt Number', width: 100, field: 'swC_RECEIPT_NO' },
        { headerName: 'SWC Receipt Date', width: 100, field: 'swC_RECEIPT_DATE' },
        { headerName: 'Balance Amount', width: 100, field: 'balancE_AMOUNT' },
        { headerName: 'Reason for short Payment', width: 100, field: 'reasons' },
        { headerName: 'Any Action Required(Y/N)', width: 100, field: 'anY_ACTION' },
        { headerName: 'Remarks', width: 100, field: 'remarks' },
        {
            headerName: 'Action', width: 140, onCellClicked: this.EditClick.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue">Edit</u>';
            }
        },
    ];
    @ViewChild('worksheeRequestFormModal') public worksheeRequestFormModal: ModalDirective;
    get scp() { return this.STORAGECHARGESPAYMENTForm.controls; }
    RFFClose() {
        this.worksheeRequestFormModal.hide();
        this.STORAGECHARGESPAYMENTForm.reset();
    }
    Submit() { 
        debugger
        const req = new InputRequest();
        req.DIRECTION_ID = "64";
        req.TYPEID = "103";
        req.INPUT_01 = this.scp.invoicenumber.value;

        // let amountreceived: string[] = [];
        // let nameofbank: string[] = [];
        // let utrpaymentID: string[] = [];
        // let dateofpaymentrealizat: string[] = [];
        // let balanceamount: string[] = [];
        // let reasonsforshort: string[] = [];
        // let anyaction: string[] = [];
        // let remarks: string[] = [];
        // for (let i = 0; i < this.PRA.length; i++) {
        //     amountreceived.push(this.PRA.value[i].amountreceived);
        //     nameofbank.push(this.PRA.value[i].nameofbank);
        //     utrpaymentID.push(this.PRA.value[i].utrpaymentID);
        //     dateofpaymentrealizat.push(this.PRA.value[i].dateofpaymentrealizat);
        //     balanceamount.push(this.PRA.value[i].balanceamount);
        //     reasonsforshort.push(this.PRA.value[i].reasonsforshort);
        //     anyaction.push(this.PRA.value[i].anyaction);
        //     remarks.push(this.PRA.value[i].remarks);
        // }
        for(let i = 0; i < this.PRA.length; i++)
        {
            if(this.PRA.value[i].amountreceived == null || this.PRA.value[i].amountreceived == '')
            {
                Swal.fire('warning','Please enter amount received in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
            if(this.PRA.value[i].nameofbank == null || this.PRA.value[i].nameofbank == '')
            {
                Swal.fire('warning','Please enter name of the bank in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
            if(this.PRA.value[i].utrpaymentID == null || this.PRA.value[i].utrpaymentID == '')
            {
                Swal.fire('warning','Please enter payment id in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
            if(this.PRA.value[i].dateofpaymentrealizat == null || this.PRA.value[i].dateofpaymentrealizat == '')
            {
                Swal.fire('warning','Please enter date of payment realization in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
            if(this.PRA.value[i].swcreceiptnumber == null || this.PRA.value[i].swcreceiptnumber == '')
            {
                Swal.fire('warning','Please enter swc receipt number in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
            if(this.PRA.value[i].swcreceiptdate == null || this.PRA.value[i].swcreceiptdate == '')
            {
                Swal.fire('warning','Please select swc receipt date in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
            if(this.PRA.value[i].balanceamount == null || this.PRA.value[i].balanceamount == '')
            {
                Swal.fire('warning','Please enter balance amount in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
            if(this.PRA.value[i].reasonsforshort == null || this.PRA.value[i].reasonsforshort == '')
            {
                Swal.fire('warning','Please enter reason for short payment in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
            if(this.PRA.value[i].anyaction == null || this.PRA.value[i].anyaction == '')
            {
                Swal.fire('warning','Please select any action required in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
            if(this.PRA.value[i].remarks == null || this.PRA.value[i].remarks == '')
            {
                Swal.fire('warning','Please enter remarks in row '+Number(i+1)+' of Received Payment Details','warning');
                return false;
            }
        }
        req.INPUT_02 = this.PRA.value[this.PRA.length-1].amountreceived;
        req.INPUT_03 = this.PRA.value[this.PRA.length-1].nameofbank;
        req.INPUT_04 = this.PRA.value[this.PRA.length-1].utrpaymentID;
        req.INPUT_05 = this.datef.format(this.PRA.value[this.PRA.length-1].dateofpaymentrealizat);
        req.INPUT_06 = this.PRA.value[this.PRA.length-1].balanceamount;
        req.INPUT_07 = this.PRA.value[this.PRA.length-1].reasonsforshort;
        req.INPUT_08 = this.PRA.value[this.PRA.length-1].anyaction;
        req.INPUT_09 = this.PRA.value[this.PRA.length-1].remarks;
        req.INPUT_10 = this.PRA.value[this.PRA.length-1].swcreceiptnumber;
        req.INPUT_11 = this.datef.format(this.PRA.value[this.PRA.length-1].swcreceiptdate);
        this.showloader = true;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
            if (data.StatusCode == "100") {
                Swal.fire('success',data.Details[0].statuS_TEXT,'success');
                this.GetDetails1();
            }
            else {
                Swal.fire('warning',data.Details[0].statuS_TEXT,'warning');
            }
            this.worksheeRequestFormModal.hide();
            this.STORAGECHARGESPAYMENTForm.reset();
            this.showloader = false;
        },
            error => console.log(error));
    }
    isplusbutton:any;
    arrlength:any;
    EditClick(x) {
        debugger
        this.worksheeRequestFormModal.show();
        this.scp.NameOFREGION.setValue(x.node.data.regioN_NAME);
        this.scp.NAMEODTHEWWAREHOUSE.setValue(x.node.data.warehousE_NAME);
        this.scp.DATEOFInvoice.setValue(x.node.data.datE_OF_INVOICE);
        this.scp.periodicnvoice.setValue(x.node.data.perioD_OF_INVOICE);        
        this.scp.invoicecode.setValue(x.node.data.invoicE_CODE);
        this.scp.nameofthecommodity.setValue(x.node.data.namE_OF_THE_COMMODITY);
        this.scp.invoicenumber.setValue(x.node.data.invoicE_SERIAL_NO);
        this.scp.totalinvoicevalue.setValue(x.node.data.totaL_INVOICE_VALUE);
        let length = 0;
        if(x.node.data.amounT_RECEIVED != null)
        {
            length = x.node.data.amounT_RECEIVED.split(',').length;
        }
        this.arrlength = Number(length);
        if (length >= 1) {  
            this.PRA.clear();
            for (let i = 0; i < length; i++) {
                this.PRA.push(this.formBuilder.group({
                    amountreceived: [null],
                    nameofbank: [null],
                    utrpaymentID: [null],
                    dateofpaymentrealizat: [null],
                    balanceamount: [null],
                    reasonsforshort: [null],
                    anyaction: [null],
                    remarks: [null],
                    inserT_STATUS: [null],
                    swcreceiptnumber:[null],
                    swcreceiptdate:[null]
                }));
                this.PRA.controls[i].patchValue({
                    amountreceived: x.node.data.amounT_RECEIVED.split(',')[i],
                    nameofbank: x.node.data.banK_NAME.split(',')[i],
                    utrpaymentID: x.node.data.banK_PAYMENT_ID.split(',')[i],
                    dateofpaymentrealizat: x.node.data.paymenT_DATE.split(',')[i],
                    balanceamount: x.node.data.balancE_AMOUNT.split(',')[i],
                    reasonsforshort: x.node.data.reasons.split(',')[i],
                    anyaction: x.node.data.anY_ACTION.split(',')[i],
                    remarks: x.node.data.remarks.split(',')[i],
                    inserT_STATUS: x.node.data.inserT_STATUS.split(',')[i],
                    swcreceiptnumber: x.node.data.swC_RECEIPT_NO.split(',')[i],
                    swcreceiptdate: x.node.data.swC_RECEIPT_DATE.split(',')[i]
                });
            }
            let inab = length - 1;
            this.inab = Number(inab);
            this.isplusbutton = this.PRA.value[inab].anyaction;
            this.PINSSTAT = this.PRA.value[inab].inserT_STATUS;
            if(this.isplusbutton == 'YES')
            {
                this.AddPayment();
            }
        }
        else
        {
            this.PRA.clear();
            this.AddPayment();
        }
        // this.scp.amountreceived.setValue(x.node.data.amounT_RECEIVED);
        // this.scp.nameofbank.setValue(x.node.data.banK_NAME);
        // this.scp.utrpaymentID.setValue(x.node.data.banK_PAYMENT_ID);
        // this.scp.dateofpaymentrealizat.setValue(x.node.data.paymenT_DATE);
        // this.scp.balanceamount.setValue(x.node.data.balancE_AMOUNT);
        // this.scp.reasonsforshort.setValue(x.node.data.reasons);
        // this.scp.anyaction.setValue(x.node.data.anY_ACTION);
        // this.scp.remarks.setValue(x.node.data.remarks);
    }
    AmountReceivedInput(i){
        debugger
        if(i == 0)
        {
            let balamount = Number(this.scp.totalinvoicevalue.value) - Number(this.PRA.value[i].amountreceived); 
            balamount = parseFloat(balamount.toFixed(2));
            if(Number(this.scp.totalinvoicevalue.value) < Number(this.PRA.value[i].amountreceived)){
                this.PRA.controls[i].patchValue({amountreceived:null});
                this.PRA.controls[i].patchValue({balanceamount:null});
                Swal.fire('warning','Amount received cannot be more than total invoice value','warning');
                return false;
            }
            this.PRA.controls[i].patchValue({balanceamount:balamount});
        }
        else{
            let balamount = Number(this.PRA.value[i-1].balanceamount) - Number(this.PRA.value[i].amountreceived); 
            balamount = parseFloat(balamount.toFixed(2));
            if(Number(Number(this.PRA.value[i-1].balanceamount) < Number(this.PRA.value[i].amountreceived))){
                this.PRA.controls[i].patchValue({amountreceived:null});
                this.PRA.controls[i].patchValue({balanceamount:null});
                Swal.fire('warning','Amount received cannot be more than balance amount','warning');
                return false;
            }
            this.PRA.controls[i].patchValue({balanceamount:balamount});
        }
    }
    PINSSTAT:any;
    inab:any;

    constructor(
        private service: CommonServices,
        private router: Router,
        private formBuilder: FormBuilder,
        private datef: CustomDateParserFormatter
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

    lname: any;
    STORAGECHARGESPAYMENTForm: FormGroup;
    ngOnInit(): void {
        this.STORAGECHARGESPAYMENTForm = this.formBuilder.group({
            NameOFREGION: [null, Validators.required],
            NAMEODTHEWWAREHOUSE: [null, Validators.required],
            DATEOFInvoice: [null, Validators.required],
            periodicnvoice: [null, Validators.required],
            invoicecode: [null],
            nameofthecommodity: [null],
            invoicenumber: [null],
            totalinvoicevalue: [null],
            paymentreceived: new FormArray([
                this.formBuilder.group({
                    amountreceived: [null],
                    nameofbank: [null],
                    utrpaymentID: [null],
                    dateofpaymentrealizat: [null],
                    balanceamount: [null],
                    reasonsforshort: [null],
                    anyaction: [null],
                    remarks: [null],
                    inserT_STATUS: [null],
                    swcreceiptnumber:[null],
                    swcreceiptdate:[null]
                })
            ])
        });
        this.lname = sessionStorage.getItem('logUserworkLocationName');
        let now: Date = new Date();
        this.today = now.toISOString().split('T')[0]; // Format: yyyy-MM-dd
        this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
        this.InvoiceReportForm1 = this.formBuilder.group({
            WHtype: [''],
            Whname: [''],
            ICode: [''],
            month: [''],
            year: [''],
            Region: ['']
        });
        if (sessionStorage.getItem("logUserworkLocationtype") == "Regional" || sessionStorage.getItem("logUserworkLocationtype") == "Head Office") {
            this.isdiv = true;
            this.radname = "1";
            this.LoadWhDetails1('WHTYPE');
        }
        else {
            this.radname = "0";
            this.isdiv = false;
            this.GetDetails1();
        }
        this.InvoiceCodeGSTMaster();
        this.LoadMonths();
        this.LoadYears();
        this.getregionlist();
    }
    today: string;
    SACtag: boolean = false;
    get invform1() { return this.InvoiceReportForm1.controls; }
    get PRA() { return this.scp.paymentreceived as FormArray; }
    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.InvoiceRegList);
    }
     AddPayment() {
        this.PRA.push(this.formBuilder.group({
            amountreceived: [null],
            nameofbank: [null],
            utrpaymentID: [null],
            dateofpaymentrealizat: [null],
            balanceamount: [null],
            reasonsforshort: [null],
            anyaction: [null],
            remarks: [null],
            inserT_STATUS: [null],
            swcreceiptnumber:[null],
            swcreceiptdate:[null]
        }));
    }
    RemovePayment(index) {
        this.PRA.removeAt(index);
    }
    Regiontypes: any;
    getregionlist() {
        const req = new InputRequest();
        req.INPUT_01 = "REGIONAL";
        this.showloader = true;
        this.service.postData(req, "GetMasterDetails").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.Regiontypes = data.Details;
                if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") {
                    this.RegBool = true;
                    this.invform1.Region.patchValue(sessionStorage.getItem("logUserworkLocationCode"));
                }
                else {
                    this.RegBool = false;
                }
            }
            else {
                Swal.fire("info", data.StatusMessage, "info");
            }
        },
            error => console.log(error));
    }
    BindData1(params) {
        this.gridApi1 = params.api;
        this.gridColumnApi1 = params.columnApi;
        params.api.setRowData(this.InvoiceRegList1);
    }
    hrefdata: any;
    url: any;
    pdfpath: any;
    base64: any;
    Download(params) {
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "46";
        req.TYPEID = "GET_INVOICE_DATA";
        req.INPUT_01 = params.data.invoicE_SERIAL_NO;
        req.INPUT_02 = params.data.invoicE_CODE;
        this.service.postData(req, "APSWCMapsInvoiceServiceConsume").subscribe(data => {
            this.showloader = false;
            if (data.Status == "Success") {
                var b = this.service.s_sd(data.CertIssuerData.docBase64, 'application/pdf');
                var l = document.createElement('a');
                l.href = window.URL.createObjectURL(b);
                l.download = "Invoice" + "_" + params.data.invoicE_CODE + "_" + params.data.invoicE_SERIAL_NO + ".pdf";
                document.body.appendChild(l);
                l.click();
                document.body.removeChild(l);
            }
            else
                Swal.fire('warning', data.Reason, 'warning');

        },
            error => console.log(error));
    }
    Base64return() {
        return this.hrefdata;
    }
    RMFATAG: any;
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
    LoadWhDetails1(val) {
        debugger
        if (this.invform1.Region.value == "ALL" && this.invform1.WHtype.value == "ALL") {
            this.invform1.Whname.patchValue("ALL");
        }
        else if (this.invform1.Region.value != "ALL" && this.invform1.WHtype.value == "ALL") {
            const req = new InputRequest();
            req.DIRECTION_ID = "50";
            req.TYPEID = "REGIONAL_OFFICE";
            req.INPUT_01 = "WAREHOUSE";
            req.INPUT_02 = this.invform1.Region.value;
            this.showloader = true;
            this.service.postData(req, "DepartmentReports").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.whlist1 = data.Details;
                }
            },
                error => console.log(error));
        }
        else if ((this.invform1.Region.value == "ALL" && this.invform1.WHtype.value != "ALL") || val == "WHTYPE") {
            this.showloader = true;
            const req = new InputRequest();
            req.INPUT_01 = val;
            req.INPUT_08 = this.invform1.WHtype.value;
            this.service.postData(req, "GetWHDetails").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    if (val == "WHTYPE")
                        this.WHTypelist1 = data.Details;
                    else
                        this.whlist1 = data.Details;
                }

            },
                error => console.log(error));
        }
        else {
            const req = new InputRequest();
            req.DIRECTION_ID = "58";
            req.TYPEID = "GET_WAREHOUSES";
            req.INPUT_01 = this.invform1.Region.value;
            req.INPUT_02 = this.invform1.WHtype.value;
            this.showloader = true;
            this.service.postData(req, "DepartmentReports").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.whlist1 = data.Details;
                }
            },
                error => console.log(error));
        }
    }
    LoadWarehouses1(val) {
        this.invform1.Whname.setValue(null);
        this.istable1 = false;
        this.LoadWhDetails1(val);
    }
    ISN: any;
    InvoiceRegList: any = [];
    InvoiceRegList1: any = [];
    exportval: any = "NONE";
    RegBool: boolean = false;
    GetDetails1() {
        debugger
        this.InvoiceRegList1 = [];
        this.showloader = true;
        const req = new InputRequest();
        //req.DIRECTION_ID = "46";
        //req.TYPEID = "GET_INVOICE";
        req.DIRECTION_ID = "64";
        req.TYPEID = "INVOICE_BANK_DETAILS";
        if (sessionStorage.getItem("logUserworkLocationtype") == "Regional" || sessionStorage.getItem("logUserworkLocationtype") == "Head Office") {
            req.INPUT_01 = this.invform1.Whname.value == 'ALL' ? null : this.invform1.Whname.value;
        }
        else { req.INPUT_01 = this.workLocationCode; }
        req.INPUT_02 = this.invform1.ICode.value == 'ALL' ? null : this.invform1.ICode.value;
        req.INPUT_03 = this.invform1.month.value;
        req.INPUT_04 = this.invform1.year.value;
        req.INPUT_05 = this.invform1.Region.value == 'ALL' ? null : this.invform1.Region.value;
        req.INPUT_06 = this.invform1.WHtype.value == 'ALL' ? null : this.invform1.WHtype.value;
        this.InvoiceRegList1 = [];
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.InvoiceRegList1 = data.Details;
                console.log(this.InvoiceRegList1);
                if (this.InvoiceRegList1.length > 0) {
                    this.exportval = "SS"
                }
                else {
                    this.exportval = "NONE"
                }
                this.istable1 = true;
                this.gridApi1.setRowData(this.InvoiceRegList1);
            }
            else {
                this.istable1 = false;
                this.gridApi1.setRowData(this.InvoiceRegList1);
            }
        },
            error => console.log(error));
    }
    yearlist: any[];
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






          @ViewChild('table1_') table1_: ElementRef;
      generateHTMLTableWithHighlight1_(): string {
        const table = this.table1_.nativeElement;
        const rows = table.getElementsByTagName('tr');
    
        for (let i = 0; i < rows.length; i++) {
          const cells = rows[i].getElementsByTagName('td');
          const cellsh = rows[i].getElementsByTagName('th');
          for (let j = 0; j < cells.length; j++) {
            //cells[j].style.backgroundColor = 'grey';
            cells[j].style.border = '1px solid black';// Change color as per preference
            if (j != 0) {
              cells[j].style.textAlign = 'center';
            }
          }
          for (let j = 0; j < cellsh.length; j++) {
            cellsh[j].style.backgroundColor = '#808080';
            cellsh[j].style.color = 'white';
            cellsh[j].style.border = '1px solid black';// Change color as per preference
          }
        }
    
        return table.outerHTML;
      }
      ExportDataAsExcel1_(): void {
          const htmlTable = this.generateHTMLTableWithHighlight1_();
          const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
          const url = URL.createObjectURL(blob);
      
          const a = document.createElement('a');
          a.href = url;
          a.download = 'StorageChargesPayment.xls';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          window.location.href = this.service.sidemenuurl + '/storagechargespayment';
      }
    
}
