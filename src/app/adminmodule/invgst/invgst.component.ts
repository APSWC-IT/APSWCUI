import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { Router } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import Swal from 'sweetalert2';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
@Component({
    selector: 'app-invgst',
    templateUrl: './invgst.component.html',
    styleUrls: ['./invgst.component.css']
})
export class invgstComponent implements OnInit {
    LogUserId: string = sessionStorage.getItem("logUserCode");
    logUserName: string = sessionStorage.getItem("logUserCode");
    logUserrole: string = sessionStorage.getItem("logUserrole");
    logUsersection: string = sessionStorage.getItem("logUserSectionID");
    logUserDesignation: string = sessionStorage.getItem("logUserDesigName");
    DesignationList: string;
    NDTcirculation: number;
    constructor(
        private formBuilder: FormBuilder,
        private service: CommonServices,
        private router: Router,
        private datef: CustomDateParserFormatter,
        private uidservice: AadharValidateService,
    ) {
        this.defaultColDef = {
            unSortIcon: true,
            editable: false,
            sortable: true,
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
        this.components = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };
    }
    ngOnInit(): void {
        this.perForm = this.formBuilder.group({
            GSTIN: [null],
            TradeLegalName: [null],
            TaxpayerAddress: [null],
            District: [null],
            PANNo: [null],
            Aadhaar: [null],
            Mobile: [null],
            BankAccountNo: [null],
            IFSC: [null],
            NameoftheBank: [null],
            BranchName: [null],
            InvoiceNumber: [null],
            InvoiceDate: [null],
            InvoiceValue: [null],
            PlaceofSupply: [null],
            TaxableValue: [null],
            IGST: [null],
            CGST: [null],
            SGST: [null],
            Cess: [null],
            Month: [null],
            Year: [null],
            state: [null],
            DistrictText: [null]
        });
        const now = new Date();
        this.today = now.toISOString().split('T')[0]; // Format: yyyy-MM-dd
        this.GetDetails();
        this.LoadDistricts();
        this.LoadMonths();
        this.LoadYears();
        this.LoadStates();        
    }
    today: string;
    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 50, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: 'GSTIN', width: 150, field: 'gsT_IN_NUMBER' },
        { headerName: 'Trade/Legal Name', width: 150, field: 'tradE_NAME' },
        { headerName: 'Taxpayer Address', width: 150, field: 'taX_PAYER_ADDRESS' },
        { headerName: 'District', width: 150, field: 'district' },
        { headerName: 'State', width: 150, field: 'state' },
        { headerName: 'PAN No', width: 150, field: 'paN_NUMBER' },
        { headerName: 'Aadhaar No', width: 150, field: 'aadhaR_NUMBER' },
        { headerName: 'Mobile No', width: 150, field: 'mobilE_NUMBER' },
        { headerName: 'Bank Account No', width: 150, field: 'banK_ACCOUNT_NO' },
        { headerName: 'IFSC Code', width: 150, field: 'ifsC_CODE' },
        { headerName: 'Name of the Bank', width: 150, field: 'banK_NAME' },
        { headerName: 'Branch Name', width: 150, field: 'banK_BRANCH' },
        { headerName: 'Invoice Number', width: 150, field: 'invoicE_NUMBER' },
        { headerName: 'Invoice Date', width: 150, field: 'invoicE_DATE' },
        { headerName: 'Invoice Value(₹)', width: 150, field: 'invoicE_VALUE' },
        { headerName: 'Place of Supply', width: 150, field: 'supplY_PLACE' },
        { headerName: 'Taxable Value (₹)', width: 150, field: 'taX_VALUE' },
        { headerName: 'IGST', width: 150, field: 'igst' },
        { headerName: 'CGST', width: 150, field: 'cgst' },
        { headerName: 'SGST', width: 150, field: 'sgst' },
        { headerName: 'Cess', width: 150, field: 'cess' },
        { headerName: 'Month', width: 150, field: 'month' },
        { headerName: 'Year', width: 150, field: 'year' }
    ];
    frameworkComponents: any;
    public defaultColDef;
    pdfbtn: boolean;
    showloader: boolean = false;
    perForm: FormGroup;
    isSubmit: boolean = false;
    public components;
    gridApi: any;
    gridColumnApi: any;
    @ViewChild('perModal') public perModal: ModalDirective;
    get TD() { return this.perForm.controls; }

    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.IncGSTlist);
    }
    Submit() {
        debugger;
        // if (this.TD.GSTIN.value == null || this.TD.GSTIN.value == '') {
        //     Swal.fire('Please enter GSTIN number');
        //     return;
        // }
        if (this.TD.TradeLegalName.value == null || this.TD.TradeLegalName.value == '') {
            Swal.fire('Please enter Trade Legal Name');
            return;
        }
        if (this.TD.TaxpayerAddress.value == null || this.TD.TaxpayerAddress.value == '') {
            Swal.fire('Please enter Tax payer Address');
            return;
        }
        if (this.TD.state.value == null || this.TD.state.value == '') {
            Swal.fire('Please select state');
            return;
        }
        if (this.TD.District.value == null || this.TD.District.value == '') {
            if(this.TD.state.value == 'Andhra Pradesh')
            {
                Swal.fire('Please select District');
                return;
            }
        }
        if(this.TD.DistrictText.value == '' || this.TD.DistrictText.value == null)
        {
            if(this.TD.state.value != 'Andhra Pradesh')
            {
                Swal.fire('Please enter District');
                return;
            }
        }
        if (this.TD.PANNo.value == null || this.TD.PANNo.value == '') {
            Swal.fire('Please enter PAN No');
            return;
        }
        // if (this.TD.Aadhaar.value == null || this.TD.Aadhaar.value == '') {
        //     Swal.fire('Please enter Aadhaar');
        //     return;
        // }
        if (this.TD.Mobile.value == null || this.TD.Mobile.value == '') {
            Swal.fire('Please enter Mobile');
            return;
        }
        if (this.TD.BankAccountNo.value == null || this.TD.BankAccountNo.value == '') {
            Swal.fire('Please enter BankAccountNo');
            return;
        }
        if (this.TD.IFSC.value == null || this.TD.IFSC.value == '') {
            Swal.fire('Please enter IFSC');
            return;
        }
        if (this.TD.NameoftheBank.value == null || this.TD.NameoftheBank.value == '') {
            Swal.fire('Please enter Name of the Bank');
            return;
        }
        if (this.TD.BranchName.value == null || this.TD.BranchName.value == '') {
            Swal.fire('Please enter Branch Name');
            return;
        }
        if (this.TD.InvoiceNumber.value == null || this.TD.InvoiceNumber.value == '') {
            Swal.fire('Please enter Invoice Number');
            return;
        }
        if (this.TD.InvoiceDate.value == null || this.TD.InvoiceDate.value == '') {
            Swal.fire('Please enter Invoice Date');
            return;
        }
        if (this.TD.InvoiceValue.value == null || this.TD.InvoiceValue.value == '') {
            Swal.fire('Please enter Invoice Value');
            return;
        }
        if (this.TD.PlaceofSupply.value == null || this.TD.PlaceofSupply.value == '') {
            Swal.fire('Please enter Place of Supply');
            return;
        }
        if (this.TD.TaxableValue.value == null || this.TD.TaxableValue.value == '') {
            Swal.fire('Please enter Taxable Value');
            return;
        }
        if (this.TD.IGST.value == null || this.TD.IGST.value == '') {
            Swal.fire('Please enter IGST');
            return;
        }
        if (this.TD.CGST.value == null || this.TD.CGST.value == '') {
            Swal.fire('Please enter CGST');
            return;
        }
        if (this.TD.SGST.value == null || this.TD.SGST.value == '') {
            Swal.fire('Please enter SGST');
            return;
        }
        if (this.TD.Cess.value == null || this.TD.Cess.value == '') {
            Swal.fire('Please enter Cess');
            return;
        }
        if (this.TD.Month.value == null || this.TD.Month.value == '') {
            Swal.fire('Please enter Month');
            return;
        }
        if (this.TD.Year.value == null || this.TD.Year.value == '') {
            Swal.fire('Please enter Year');
            return;
        }
        const req = new InputRequest();
        req.DIRECTION_ID = "64";
        req.TYPEID = "105";
        req.INPUT_01 = this.TD.GSTIN.value;
        req.INPUT_02 = this.TD.TradeLegalName.value;
        req.INPUT_03 = this.TD.TaxpayerAddress.value;
        req.INPUT_04 = this.TD.state.value == 'Andhra Pradesh' ? this.TD.District.value : this.TD.DistrictText.value;
        req.INPUT_05 = this.TD.PANNo.value;
        req.INPUT_06 = this.TD.Aadhaar.value;
        req.INPUT_07 = this.TD.Mobile.value;
        req.INPUT_08 = this.TD.BankAccountNo.value;
        req.INPUT_09 = this.TD.IFSC.value;
        req.INPUT_10 = this.TD.NameoftheBank.value;
        req.INPUT_11 = this.TD.BranchName.value;
        req.INPUT_12 = this.TD.state.value;
        req.INPUT_13 = this.TD.InvoiceNumber.value;
        req.INPUT_14 = this.datef.format(this.TD.InvoiceDate.value);
        req.INPUT_15 = this.TD.InvoiceValue.value;
        req.INPUT_16 = this.TD.PlaceofSupply.value;
        req.INPUT_17 = this.TD.TaxableValue.value;
        req.INPUT_18 = this.TD.IGST.value;
        req.INPUT_19 = this.TD.CGST.value;
        req.INPUT_20 = this.TD.SGST.value;
        req.INPUT_21 = this.TD.Cess.value;
        req.INPUT_22 = this.TD.Month.value;
        req.INPUT_23 = this.TD.Year.value;
        this.showloader = true;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            debugger;
            if (data.statusCode == "401") {
                Swal.fire('warning', 'UnAuthorized User', 'warning');
                this.router.navigate(['/Login']);
                return;
            }
            if (data.StatusCode == "100") {
                Swal.fire('success', 'Submitted Successfully', 'success');
                this.perModal.hide();
                this.perForm.reset();
                this.GetDetails();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));
    }
    IncGSTlist: any;
    GetDetails() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "64";
        req.TYPEID = "GST_INVOICE_DETAILS_GET";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.IncGSTlist = data.Details;
                this.gridApi.setRowData(this.IncGSTlist);
            }
        },
            error => console.log(error));
    }
    Add() {
        this.perModal.show();
        this.perForm.reset();
    }
    TDClose() {
        this.perModal.hide();
        this.perForm.reset();
    }
    workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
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
    @ViewChild('table1') table1: ElementRef;
    generateHTMLTableWithHighlight1(): string {
        const table = this.table1.nativeElement;
        const rows = table.getElementsByTagName('tr');
        for (let i = 0; i < rows.length; i++) {
            const cells = rows[i].getElementsByTagName('td');
            const cellsh = rows[i].getElementsByTagName('th');
            for (let j = 0; j < cells.length; j++) {
                cells[j].style.border = '1px solid black';
                if (j != 0) {
                    cells[j].style.textAlign = 'left';
                }
            }
            for (let j = 0; j < cellsh.length; j++) {
                cellsh[j].style.backgroundColor = '#808080';
                cellsh[j].style.color = 'white';
                cellsh[j].style.border = '1px solid black';
            }
        }
        return table.outerHTML;
    }
    ExportToExcel(): void {
        const htmlTable = this.generateHTMLTableWithHighlight1();
        const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Updation of Procurement of Services.xls';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        window.location.href = this.service.sidemenuurl + '/invgst';
    }
    LoadStates() {
        this.service.getData("GetStates").subscribe(data => {
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            this.states = data.Details;
          }
        },
            error => console.log(error));
    }
    states: any[];
    districts:any[];
    LoadDistricts() {
        this.service.getData("GetDistricts").subscribe(data => {
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            this.districts = data.Details;
          }
        },
            error => console.log(error));
    }
    onCessInput(event: any): void {
        const input = event.target;
        const value = input.value;
        // Allow only valid decimal number with max 2 digits after decimal
        const regex = /^\d*\.?\d{0,2}$/;
        if (!regex.test(value)) {
            // Remove the last entered character if it makes the value invalid
            input.value = value.slice(0, -1);
        }
    }
    uidstatus:boolean;
    uidvalidate(Aadhaar) {
        if (Aadhaar.length == 12) {
            this.uidstatus = this.uidservice.validate(Aadhaar);
            if(this.uidstatus == false)
            {
                Swal.fire('warning','Please enter a valid aadhaar number','warning');
                this.TD.Aadhaar.patchValue('');
                this.showloader = false;
                return false;
            }
        }
        else
        {
            Swal.fire('warning','Please enter a valid aadhaar number','warning');
            this.TD.Aadhaar.patchValue('');
            this.showloader = false;
            return false;
        }
    }
    panValidator(pan){
        if (pan.length == 10) {
            const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
            const value = pan;
            if (value && !panRegex.test(value.toUpperCase())) {
                Swal.fire('warning','Please enter a valid pan number','warning');
                this.TD.PANNo.patchValue('');
                this.showloader = false;
                return false;
            }
        }
        else
        {
            Swal.fire('warning','Please enter a valid pan number','warning');
            this.TD.PANNo.patchValue('');
            this.showloader = false;
            return false;
        }
    }
    mobilechange(mobile)
    {
        if(mobile.length != 10)
        {
            Swal.fire('warning','Please enter a 10 digit mobile number','warning');
            this.TD.Mobile.patchValue('');
            this.showloader = false;
            return false;
        }
    }
    gstValidator(gst){
        if (gst.length == 15) {
            const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
            const value = gst;
            if (value && !gstRegex.test(value.toUpperCase())) {
                Swal.fire('warning','Please enter a valid GSTIN number','warning');
                this.TD.GSTIN.patchValue('');
                this.showloader = false;
                return false;
            }
        }
        else
        {
            Swal.fire('warning','Please enter a valid GSTIN number','warning');
            this.TD.GSTIN.patchValue('');
            this.showloader = false;
            return false;
        }
    }
    ifscValidator(ifsc){
        if (ifsc.length == 11) {
            const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/;
            const value = ifsc;
            if (value && !ifscRegex.test(value.toUpperCase())) {
                Swal.fire('warning','Please enter a valid IFSC code','warning');
                this.TD.IFSC.patchValue('');
                this.showloader = false;
                return false;
            }
        }
        else
        {
            Swal.fire('warning','Please enter a valid IFSC code','warning');
            this.TD.IFSC.patchValue('');
            this.showloader = false;
            return false;
        }
    }
}