import { Component, OnInit, ViewChild, EventEmitter, Output, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { HttpEventType } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
    selector: 'app-LegalCaseManagement',
    templateUrl: './LegalCaseManagement.component.html',
    styleUrls: ['./LegalCaseManagement.component.css']
})
export class LegalCaseManagementComponent implements OnInit {
    @ViewChild('LegalCaseModal') public LegalCaseModal: ModalDirective;
    @ViewChild('LegalCaseModalEdit') public LegalCaseModalEdit: ModalDirective;

    logUserrole: string = sessionStorage.getItem("logUserrole");
    logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
    isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
    logUserName: string = sessionStorage.getItem("logUserCode");
    isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
    workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
    IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
    IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
    IsPerView: string = sessionStorage.getItem("IsPerView");
    logUserSectionID: string = sessionStorage.getItem("logUserSectionID");

    LegalCaseForm: FormGroup;
    LegalCaseFormEdit: FormGroup;
    FirstLevelActionform: FormGroup;
    EnquiryDetailsform: FormGroup;
    ShowcaseNoticeform: FormGroup;
    ExplDetailsform: FormGroup;
    ChargeMemoform: FormGroup;
    showloader: boolean = false;



    public defaultColDef;
    public components;
    WarehousedateList1: any[];


    get LegalCase() { return this.LegalCaseForm.controls; }
    get LegalCaseEdit() { return this.LegalCaseFormEdit.controls; }
    get FirstLeveAction() { return this.FirstLevelActionform.controls; }
    get EnquiryDetails() { return this.EnquiryDetailsform.controls; }
    get ShowcaseNotice() { return this.ShowcaseNoticeform.controls; }
    get ExplDetails() { return this.ExplDetailsform.controls; }
    get ChargeMemo() { return this.ChargeMemoform.controls; }
    constructor(private service: CommonServices, private router: Router, private formBuilder: FormBuilder, private sanitizer: DomSanitizer, private EncrDecr: EncrDecrServiceService, private datef: CustomDateParserFormatter,) {

        this.components = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },

        };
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
        debugger
        this.LoadWhDetailsfr();
        this.LoadLegalCaseManagementList();
        this.LegalCaseForm = this.formBuilder.group({
            SectionName: [null],
            FileNo: [null],
            CaseType: [null],
            EmployeeName: [null],
            Designation: [null],
            EmpCode: [null],
            Issueheldat: [null],
            MonthofLoss: [null],
            yearofLoss: [null],
            DepositorType: [null],
            Commodity: [null],
            Variety: [null],
            QtyofStorageloss: [null],
            PercentatofLoss: [null],
            PeriodofStorageinDays: [null],
            WhTypeName1: [null],
            Presentplaceofworking: [null],
            BriefnoteonCaseDetails: [null],
            LossofAmount: [null],
            Upload: [null],
            WhTypeName: [null],
            RegionName: [null],
            WLType: [null],
        });

        this.LegalCaseFormEdit = this.formBuilder.group({
            SectionName: [null],
            FileNo: [null],
            CaseType: [null],
            EmployeeName: [null],
            Designation: [null],
            EmpCode: [null],
            Issueheldat: [null],
            MonthofLoss: [null],
            yearofLoss: [null],
            DepositorType: [null],
            Commodity: [null],
            Variety: [null],
            QtyofStorageloss: [null],
            PercentatofLoss: [null],
            PeriodofStorageinDays: [null],
            WhTypeName1: [null],
            Presentplaceofworking: [null],
            BriefnoteonCaseDetails: [null],
            LossofAmount: [null],
            Upload: [null],
            WhTypeName: [null],
            RegionName: [null],
            WLType: [null],
        });

        this.FirstLevelActionform = this.formBuilder.group({
            EmpName: [null],
            Designationtype: [null],
            WhTypeName1: [null],
            Presentofworking: [null],
            Date: [null],
            WLType: [null],
            UploadPDF: [null],
        });

        this.EnquiryDetailsform = this.formBuilder.group({
            EnquiryReport: [null],
            DateReportSubmission: [null],
            StorageCharges: [null],
            Remarks: [null],
            UploadERD: [null],
            Type: [null]

        });
        this.ShowcaseNoticeform = this.formBuilder.group({
            SCNoticeDetails: [null],
            SCNoticeDate: [null],
            UploadSC: [null]
        });
        this.ExplDetailsform = this.formBuilder.group({
            ExplDetails: [null],
            ExplDetalisDate: [null],
            UploadExp: [null]

        });
        this.ChargeMemoform = this.formBuilder.group({
            ChargeMemoDetails: [null],
            ChargeMemoDate: [null],
            UploadCharge: [null],

        })
    }




    columnDefs = [
        { headerName: 'S No', unSortIcon: false, width: 70, cellRenderer: 'rowIdRenderer', floatingFilter: true },
        //{ cellStyle: { textAlign: 'left' }, headerName: 'Case Id', width: 150, field: 'casE_ID' },
        {
            headerName: 'Case Id', width: 150, field: 'casE_ID', onCellClicked: this.EditSLMISEdit.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue;cursor:pointer;">' + params.value + '</u>'; //params.value;
            }
        },
        { cellStyle: { textAlign: 'left' }, headerName: 'Section Name', width: 150, field: 'sectioN_NAME' },
        { cellStyle: { textAlign: 'left' }, headerName: 'File No', width: 150, field: 'filE_NO' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Case Type', width: 150, field: 'casE_TYPE' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Name of the Employee', width: 150, field: 'emP_NAME' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Designation', width: 150, field: 'designation' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Emp Code', width: 150, field: 'emP_CODE' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Issue held at', width: 150, field: 'issuE_HELD_AT' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Month and Year  of Loss', width: 150, field: 'month' },
        // { headerName: 'year of Loss', width: 150, field: 'year' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Depositor Type', width: 150, field: 'depositoR_TYPE' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Commodity Name', width: 150, field: 'commodity' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Variety Name', width: 150, field: 'variety' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Qty of Storage Loss (MTs)', width: 150, field: 'qtY_STORAGE_LOSS_MTS' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Percentage of Loss %', width: 150, field: 'peR_LOSS' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Period of Storage (in Days)', width: 150, field: 'perioD_OF_STORAGE' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Present Place of Working', width: 150, field: 'presenT_PLACE' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Brief Note on Case Details', width: 150, field: 'brieF_NOTE' },
        { cellStyle: { textAlign: 'left' }, headerName: 'Loss of Amount', width: 150, field: 'losS_AMOUNT' },
        {
            headerName: 'Document', width: 150, field: 'uploaD_COPY', onCellClicked: this.LegalDocClick.bind(this),
            cellRenderer: function (params) {
                return params.value === null ? 'N/A' : '<u style="color:blue;cursor:pointer;">View</u>';
            }
        },
        {
            headerName: 'Action', width: 150, onCellClicked: this.EditSLMIS.bind(this),
            cellRenderer: function (params) {
                return params.value === null ? 'N/A' : '<u style="color:blue;cursor:pointer;">Edit</u>';
            }
        },
    ];
    frameworkComponents: any;
    gridApi: any;
    gridColumnApi: any;


    // SaveLegalCase()
    // {

    // }

    reloadCurrentRoute() {
        let currentUrl = this.router.url;
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this.router.navigate([currentUrl]);
        });
    }
    UpdateLegal() {
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "102";
        if (!this.LegalCase.LossofAmount.value) {
            Swal.fire('Please enter Loss of Amount');
            this.showloader = false;
            return;
        }
        req.INPUT_01 = this.LegalCase.LossofAmount.value;
        req.INPUT_02 = this.trxid;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.showloader = false;
                Swal.fire('success', 'Updated Successfully', 'success');
                this.reloadCurrentRoute();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));
    }
    SaveLegalCase() {
        debugger;
        if (this.editBool) {
            this.UpdateLegal();
        }
        else {
            this.showloader = true;
            const req = new InputRequest();
            req.DIRECTION_ID = "56";
            req.TYPEID = "101";
            if (!this.LegalCase.SectionName.value) {
                Swal.fire('Please enter Section Name');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.FileNo.value) {
                Swal.fire('Please enter File No');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.CaseType.value) {
                Swal.fire('Please enter Case Type');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.EmployeeName.value) {
                Swal.fire('Please enter Employee Name');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.Designation.value) {
                Swal.fire('Please enter Designation');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.EmpCode.value) {
                Swal.fire('Please enter Employee Code');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.Issueheldat.value) {
                Swal.fire('Please enter Issue held at');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.MonthofLoss.value) {
                Swal.fire('Please enter Month of Loss');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.yearofLoss.value) {
                Swal.fire('Please enter Year of Loss');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.DepositorType.value) {
                Swal.fire('Please enter Depositor Type');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.Commodity.value) {
                Swal.fire('Please enter Commodity');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.Variety.value) {
                Swal.fire('Please enter Variety');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.QtyofStorageloss.value) {
                Swal.fire('Please enter Qty of Storage loss');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.PercentatofLoss.value) {
                Swal.fire('Please enter Percentage of Loss');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.PeriodofStorageinDays.value) {
                Swal.fire('Please enter Period of Storage in Days');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.Presentplaceofworking.value) {
                Swal.fire('Please enter Present place of working');
                this.showloader = false;
                return;

            }
            else if (!this.LegalCase.BriefnoteonCaseDetails.value) {
                Swal.fire('Please enter Brief note on Case Details');
                this.showloader = false;
                return;

            }
            // else if(!this.LegalCase.LossofAmount.value)
            // {
            //     Swal.fire('Please enter Loss of Amount');
            //     this.showloader = false;
            //     return;

            // }

            req.INPUT_01 = this.LegalCase.SectionName.value;
            req.INPUT_02 = this.LegalCase.FileNo.value;
            req.INPUT_03 = this.LegalCase.CaseType.value;
            req.INPUT_04 = this.LegalCase.EmployeeName.value;
            req.INPUT_05 = this.LegalCase.Designation.value;
            req.INPUT_06 = this.LegalCase.EmpCode.value;
            req.INPUT_07 = this.LegalCase.Issueheldat.value;
            req.INPUT_08 = this.LegalCase.MonthofLoss.value;
            req.INPUT_09 = this.LegalCase.yearofLoss.value;
            req.INPUT_10 = this.LegalCase.DepositorType.value;
            req.INPUT_11 = this.LegalCase.Commodity.value;
            req.INPUT_12 = this.LegalCase.Variety.value;
            req.INPUT_13 = this.LegalCase.QtyofStorageloss.value;
            req.INPUT_14 = this.LegalCase.PercentatofLoss.value;
            req.INPUT_15 = this.LegalCase.PeriodofStorageinDays.value;
            req.INPUT_16 = this.LegalCase.Presentplaceofworking.value;
            req.INPUT_17 = this.LegalCase.BriefnoteonCaseDetails.value;
            req.INPUT_18 = this.LegalCase.LossofAmount.value;
            req.INPUT_19 = this.LegalCase.Upload.value;
            this.service.postData(req, "DepartmentReports").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
                if (data.StatusCode == "100") {
                    this.showloader = false;
                    // Records Inserted Successfully. 
                    Swal.fire('success', "Case Id:" + this.LegalCase.yearofLoss.value + '' + this.LegalCase.MonthofLoss.value + '' + (this.LegalCaseManagementList.length + 1).toString().padStart(3, '0') + ' Genarated Successfully', 'success');
                    this.reloadCurrentRoute();
                }
                else {
                    Swal.fire('warning', data.statuS_TEXT, 'warning');
                }

            },
                error => console.log(error));
            this.showloader = false;
        }
    }




    AddLegalCase() {
        this.editBool = false;
        this.GetcommoditiesGrouplist();
        this.GetVarietylist();
        this.LoadWhDetails('WHTYPE');
        this.LoadWhDetails1('WHTYPE');
        this.LoadWLNameList();
        this.LoadYears();
        this.LoadMonths();
        this.LoadDepositor();
        this.LoadDesig();
        this.LoadEmp();
        //this.LegalCaseForm.reset();
        this.LegalCaseModal.show();
    }
    WLTypeList: any[];
    LoadWLNameList() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "50";
        req.TYPEID = "SECTION_GET";
        req.INPUT_01 = "HEAD_OFFICE";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.WLTypeList = data.Details;
                this.showloader = false;
            }
        },
            error => console.log(error));
        this.showloader = false;
    }



    BindData(params) {
        debugger
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.LegalCaseManagementList);
    }
    LegalCaseManagementList: any[];
    LoadLegalCaseManagementList() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "LEGEL_CASE_GET";
        this.LegalCaseManagementList = [];
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.LegalCaseManagementList = data.Details;
                console.log(this.LegalCaseManagementList, 'list')
                this.gridApi.setRowData(this.LegalCaseManagementList);
            }
            else {
                this.gridApi.setRowData(this.LegalCaseManagementList);
                Swal.fire('warning', data.StatusMessage, 'warning');
            }
        },
            error => console.log(error));
    }



    WarehouseList: any[];
    WarehouseTypeList: any[];
    LoadWhDetails(val) {
        debugger
        const req = new InputRequest();
        req.INPUT_01 = val;
        if (val == "Warehouses") {
            req.INPUT_08 = this.LegalCase.WhTypeName.value;
        }
        this.service.postData(req, "GetWHDetails").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                if (val == "WHTYPE")
                    this.WarehouseTypeList = data.Details;
                else
                    this.WarehouseList = data.Details;
            }
        },
            error => console.log(error));
    }
    LoadWarehouses(val) {
        this.LoadWhDetails(val);
    }
    LoadWarehouses1(val) {
        this.LoadWhDetails1(val);
    }


    WarehouseList1: any[];
    WarehouseTypeList1: any[];
    LoadWhDetails1(val) {
        debugger
        const req = new InputRequest();
        req.INPUT_01 = val;
        if (val == "Warehouses") {
            req.INPUT_08 = this.FirstLeveAction.WhTypeName1.value;
        }
        this.service.postData(req, "GetWHDetails").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                if (val == "WHTYPE")
                    this.WarehouseTypeList1 = data.Details;
                else
                    this.WarehouseList1 = data.Details;
            }
        },
            error => console.log(error));
    }
    Commoditytypes: any[];
    Varietytypes: any[];
    GetcommoditiesGrouplist() {
        this.showloader = true;
        const req = new InputRequest();
        req.TYPEID = "COMMODITY_VIEW";
        this.service.postData(req, "Getcommodities").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.Commoditytypes = data.Details;
                this.showloader = false;
                this.GetVarietylist();
            }
            else {
                this.showloader = false;
                Swal.fire("info", data.StatusMessage, "info");
            }
        },
            error => console.log(error));
    }
    GetVarietylist() {
        this.showloader = true;
        const req = new InputRequest();
        req.TYPEID = "VARIETY_VIEW";
        this.service.postData(req, "GetVarietylist").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.Varietytypes = data.Details;
                this.showloader = false;
            }
            else {
                this.showloader = false;
                Swal.fire("info", data.StatusMessage, "info");
            }
        },
            error => console.log(error));
    }


    preview: string = "";
    seldocpath2: any;
    seldoctype2: any;
    progressbar: boolean = false;
    public progress: number;
    doc_change: boolean = false;
    public message: string;
    seldoccat2: string = "";
    uploadFile(event, x) {
        debugger
        this.seldocpath2 = "";
        this.seldoctype2 = "";
        this.showloader = true;
        if (event.target.files && event.target.files[0]) {
            let filetype = event.target.files[0].type;
            let filesize = event.target.files[0].size;
            if (event.target.files.length === 0) {
                return false;
            }
            if (filetype != 'application/pdf' && filetype != 'application/PDF') {
                Swal.fire('info', 'Please upload pdf files only', 'info');
                this.LegalCaseForm.controls.Upload.setValue('');
                return false;
            }
            if (filesize > 52428800) {
                Swal.fire('info', 'File size must be upto 50 MB', 'info');
                return false;
            }
            const reader = new FileReader();
            reader.onload = () => {
                if (this.seldoctype2 == "PDF") {
                    const result = reader.result as string;
                    const blob = this.service.s_sd((result).split(',')[1], this.seldoccat2);
                    const blobUrl = URL.createObjectURL(blob);
                    this.seldocpath2 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
                }
                else {
                    this.seldocpath2 = reader.result as string;
                    this.preview = this.seldocpath2;
                }
            }
            reader.readAsDataURL(<File>event.target.files[0])
            let fileToUpload = <File>event.target.files[0];
            const formData = new FormData();
            formData.append('file', fileToUpload, fileToUpload.name);
            formData.append('pagename', x);
            this.service.UploadFile(formData, "EncryptFileUpload")
                .subscribe(event => {
                    if (event.status == '500') {
                        this.showloader = false;
                        this.seldocpath2 = '';
                        this.progressbar = false;
                        Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
                        return;
                    }
                    else {
                        if (event.type === HttpEventType.UploadProgress)
                            this.progress = Math.round(100 * event.loaded / event.total);
                        else if (event.type === HttpEventType.Response) {
                            this.doc_change = true;
                            this.message = 'Upload success.';
                            if(x == "LegalCaseManagement")
                            {
                                this.uploadFinished(event.body, "LegCase_DOC", x);
                            }
                            else if(x == "LegalCaseManagement1")
                            {
                                this.uploadFinished(event.body, "LegCase_DOC1", x);
                            }
                            else if(x == "LegalCaseManagement2")
                            {
                                this.uploadFinished(event.body, "LegCase_DOC2", x);
                            }
                            else if(x == "LegalCaseManagement3")
                            {
                                this.uploadFinished(event.body, "LegCase_DOC3", x);
                            }
                            else if(x == "LegalCaseManagement4")
                            {
                                this.uploadFinished(event.body, "LegCase_DOC4", x);
                            }
                            else if(x == "LegalCaseManagement5")
                            {
                                this.uploadFinished(event.body, "LegCase_DOC5", x);
                            }
                        }
                    }
                });
        };
        this.showloader = false;
    }



    LegalDocClick(event) {
        debugger
        this.decryptFile(event.node.data.uploaD_COPY);
    }


    public uploadFinished(event, doctype, x) {
        debugger
        if (doctype == 'LegCase_DOC') {
            this.LegalCaseForm.controls.Upload.setValue(event.fullPath);
        }
        else if (doctype == 'LegCase_DOC1') {
            this.FirstLevelActionform.controls.UploadPDF.setValue(event.fullPath);
        }
        else if (doctype == 'LegCase_DOC2') {
            this.EnquiryDetailsform.controls.UploadERD.setValue(event.fullPath);
        }
        else if (doctype == 'LegCase_DOC3') {
            this.ShowcaseNoticeform.controls.UploadSC.setValue(event.fullPath);
        }
        else if (doctype == 'LegCase_DOC4') {
            this.ExplDetailsform.controls.UploadExp.setValue(event.fullPath);
        }
        else if (doctype == 'LegCase_DOC5') {
            this.ChargeMemoform.controls.UploadCharge.setValue(event.fullPath);
        }
    }


    hrefdata: any;
    showDocpath: any;
    decryptFile(filepath) {
        debugger
        this.showloader = true;
        if (filepath) {
            this.service.decryptFile(filepath, "DecryptFile")
                .subscribe(data => {
                    let blob: any;
                    console.log(data.docBase64);
                    if (data.docBase64.includes('application/pdf')) {
                        blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
                    }
                    const blobUrl = URL.createObjectURL(blob);
                    this.hrefdata = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
                    this.showloader = false;
                    window.open(blobUrl, '_blank');
                },
                    error => {
                        console.log(error);
                        this.showDocpath = "";
                    });
        }
        else {
            this.showDocpath = "";
        }
    }

    mothlist: any[];
    LoadMonths() {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = 'Months';
        //req.INPUT_02 = this.workLocationCode;  
        this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.mothlist = data.Details;
            }
        },
            error => console.log(error));
    }
    yearlist: any[];
    LoadYears() {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = 'Years';


        this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.yearlist = data.Details;
            }
        },
            error => console.log(error));
    }
    EmpCodelist: any[];
    EmpCode: any;
    empNameChange() {
        debugger
        this.EmpCodelist = this.Emplist.filter(x => x.emP_NAME === this.LegalCase.EmployeeName.value);
        this.EmpCode = this.EmpCodelist[0].emP_ID;
        this.LegalCase.EmpCode.patchValue(this.EmpCode);
    }
    empNameClear() {
        this.LegalCase.EmpCode.reset();
    }
    Emplist: any[];
    LoadEmp() {
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "EMP_GET";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.Emplist = data.Details;
            }
        },
            error => console.log(error));
    }
    Desiglist: any[];
    LoadDesig() {
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "DESIGNATION_GET";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.Desiglist = data.Details;
            }
        },
            error => console.log(error));
    }

    Depositorlist: any[];
    LoadDepositor() {
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "DEPOSITOR_GET";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.Depositorlist = data.Details;
            }
        },
            error => console.log(error));
    }
    // wltype: boolean = false;
    typewl: boolean = false;
    // wltypeh: boolean = false;
    typehwl: boolean = false;

    WarehousedataList1: any[];
    LoadWLTypeList1() {
        debugger;
        const req = new InputRequest();
        req.DIRECTION_ID = "50";
        req.TYPEID = "SECTION_GET";
        this.WarehousedataList1 = [];
        if (this.FirstLeveAction.WLType.value == "HEAD_OFFICE") {
            this.typewl = false;
            this.typehwl = true;
            req.INPUT_01 = "HEAD_OFFICE";
        }
        else if (this.FirstLeveAction.WLType.value == "RM_OFFICE") {
            this.typewl = false;
            this.typehwl = true;
            req.INPUT_01 = "RM_OFFICE";
        }
        else if (this.FirstLeveAction.WLType.value == "WAREHOUSE") {
            this.typehwl = false;
            this.typewl = true;
        }
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.WarehousedataList1 = data.Details;
            }
        },
            error => console.log(error));
    }

    wltype: boolean = false;
    wltypeh: boolean = false;
    LoadWLTypeList() {
        debugger;
        const req = new InputRequest();
        req.DIRECTION_ID = "50";
        req.TYPEID = "SECTION_GET";
        this.WarehouseList1 = [];
        if (this.LegalCase.WLType.value == "HEAD_OFFICE") {
            this.wltype = false;
            this.wltypeh = true;
            req.INPUT_01 = "HEAD_OFFICE";
        }
        else if (this.LegalCase.WLType.value == "RM_OFFICE") {
            this.wltype = false;
            this.wltypeh = true;
            req.INPUT_01 = "RM_OFFICE";
        }
        else if (this.LegalCase.WLType.value == "WAREHOUSE") {
            this.wltypeh = false;
            this.wltype = true;
        }
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.WarehouseList1 = data.Details;
            }
        },
            error => console.log(error));
    }
    cleardrop() {
        this.WarehouseList1 = [];
        this.wltype = false;
        this.wltypeh = false;
    }
    editBool: boolean = false;
    CaseId: any;
    trxid: any;
    EditSLMIS(event) {
        //casE_ID
        this.editBool = true;
        this.CaseId = event.node.data.casE_ID;
        this.trxid = event.node.data.trX_ID;
        this.LegalCase.SectionName.patchValue(event.node.data.sectioN_NAME);
        this.LegalCase.FileNo.patchValue(event.node.data.filE_NO);
        this.LegalCase.CaseType.patchValue(event.node.data.casE_TYPE);
        this.LegalCase.EmployeeName.patchValue(event.node.data.emP_NAME);
        this.LegalCase.Designation.patchValue(event.node.data.designation);
        this.LegalCase.EmpCode.patchValue(event.node.data.emP_CODE);
        this.LegalCase.Issueheldat.patchValue(event.node.data.issuE_HELD_AT);
        this.LegalCase.MonthofLoss.patchValue(event.node.data.month);
        this.LegalCase.yearofLoss.patchValue(event.node.data.year);
        this.LegalCase.DepositorType.patchValue(event.node.data.depositoR_TYPE);
        this.LegalCase.Commodity.patchValue(event.node.data.commodity);
        this.LegalCase.Variety.patchValue(event.node.data.variety);
        this.LegalCase.QtyofStorageloss.patchValue(event.node.data.qtY_STORAGE_LOSS_MTS);
        this.LegalCase.PercentatofLoss.patchValue(event.node.data.peR_LOSS);
        this.LegalCase.PeriodofStorageinDays.patchValue(event.node.data.perioD_OF_STORAGE);
        this.LegalCase.Presentplaceofworking.patchValue(event.node.data.presenT_PLACE);
        this.LegalCase.BriefnoteonCaseDetails.patchValue(event.node.data.brieF_NOTE);
        this.LegalCase.LossofAmount.patchValue(event.node.data.losS_AMOUNT);
        this.LegalCaseModal.show();
    }
    editBoolEdit: boolean = false;
    CaseIdEdit: any;
    trxidEdit: any;
    chargE_MEMO_FILE_FLAG: boolean = false;
    eO_PO_FILE_FLAG: boolean = false;
    enquirY_DETAILS_FILE_FLAG: boolean = false;
    sC_FILE_FLAG: boolean = false;
    exP_FILE_FLAG: boolean = false;

    chargE_MEMO_FILE: any;
    eO_PO_FILE: any;
    enquirY_DETAILS_FILE: any;
    sC_FILE: any;
    exP_FILE: any;

    furtherBool: boolean = false;
    EditSLMISEdit(event) {
        //casE_ID
        debugger
        this.editBoolEdit = true;
        this.CaseIdEdit = event.node.data.casE_ID;
        this.trxidEdit = event.node.data.trX_ID;

        this.chargE_MEMO_FILE_FLAG = event.node.data.chargE_MEMO_FILE_FLAG == 1 ? true : false;
        this.eO_PO_FILE_FLAG = event.node.data.eO_PO_FILE_FLAG == 1 ? true : false;
        this.enquirY_DETAILS_FILE_FLAG = event.node.data.enquirY_DETAILS_FILE_FLAG == 1 ? true : false;
        this.sC_FILE_FLAG = event.node.data.sC_FILE_FLAG == 1 ? true : false;
        this.exP_FILE_FLAG = event.node.data.exP_FILE_FLAG == 1 ? true : false;
        this.furtherBool = event.node.data.anY_FURTHER == 'Yes' ? true : false;



        if (this.chargE_MEMO_FILE_FLAG) {
            this.ChargeMemo.ChargeMemoDetails.setValue(event.node.data.chargE_MEMO_DETAILS);
            this.ChargeMemo.ChargeMemoDate.setValue(event.node.data.chargE_MEMO_DATE);
            //this.ChargeMemo.UploadCharge.setValue(event.node.data.chargE_MEMO_FILE_PATH);
            this.chargE_MEMO_FILE = event.node.data.chargE_MEMO_FILE_PATH;
        }
        else {
            this.ChargeMemoform.reset();
        }
        if (this.eO_PO_FILE_FLAG) {
            this.FirstLeveAction.EmpName.setValue(event.node.data.eO_PO_IO_NAME);
            this.FirstLeveAction.Designationtype.setValue(event.node.data.eO_PO_IO_DESIGNATION);
            this.FirstLeveAction.Presentofworking.setValue(event.node.data.eO_PO_IO_PLACE);
            this.FirstLeveAction.Date.setValue(event.node.data.datE_OF);
            //this.FirstLeveAction.UploadPDF.setValue(event.node.data.eO_PO_FILE_PATH);
            this.eO_PO_FILE = event.node.data.eO_PO_FILE_PATH;



        }
        else {

            this.FirstLevelActionform.reset();
        }
        if (this.enquirY_DETAILS_FILE_FLAG) {

            this.EnquiryDetails.EnquiryReport.setValue(event.node.data.enquirY_REPORT);
            this.EnquiryDetails.DateReportSubmission.patchValue(event.node.data.datE_SUBMISSION);//.setValue(event.node.data.exP_REPORT_DATE);
            this.EnquiryDetails.StorageCharges.setValue(event.node.data.storagE_CHARGES);
            this.EnquiryDetails.Type.setValue(event.node.data.anY_FURTHER);
            if (event.node.data.anY_FURTHER == "Yes") {
                this.furtherdata = true;
            }
            else {
                this.furtherdata = false;
            }
            this.EnquiryDetails.Remarks.setValue(event.node.data.remarks);
            //this.EnquiryDetails.UploadERD.setValue(event.node.data.enquirY_DETAILS_FILE_PATH);

            this.enquirY_DETAILS_FILE = event.node.data.enquirY_DETAILS_FILE_PATH;




        }
        else {
            this.EnquiryDetailsform.reset();

        }
        if (this.sC_FILE_FLAG) {

            this.ShowcaseNotice.SCNoticeDetails.setValue(event.node.data.sC_NOTICE_DETAILS);
            this.ShowcaseNotice.SCNoticeDate.setValue(event.node.data.sC_NOTICE_DATE);
            //this.ShowcaseNotice.UploadSC.setValue(event.node.data.sC_FILE_PATH);

            this.sC_FILE = event.node.data.sC_FILE_PATH;


        }
        else {

            this.ShowcaseNoticeform.reset();
        }
        if (this.exP_FILE_FLAG) {

            this.ExplDetails.ExplDetails.setValue(event.node.data.exP_REPORT_DETAILS);
            this.ExplDetails.ExplDetalisDate.setValue(event.node.data.exP_REPORT_DATE);
            //this.ExplDetails.UploadExp.setValue(event.node.data.exP_FILE_PATH);

            this.exP_FILE = event.node.data.exP_FILE_PATH;


        }
        else {

            this.ExplDetailsform.reset();
        }


        this.LegalCaseEdit.SectionName.patchValue(event.node.data.sectioN_NAME);
        this.LegalCaseEdit.FileNo.patchValue(event.node.data.filE_NO);
        this.LegalCaseEdit.CaseType.patchValue(event.node.data.casE_TYPE);
        this.LegalCaseEdit.EmployeeName.patchValue(event.node.data.emP_NAME);
        this.LegalCaseEdit.Designation.patchValue(event.node.data.designation);
        this.LegalCaseEdit.EmpCode.patchValue(event.node.data.emP_CODE);
        this.LegalCaseEdit.Issueheldat.patchValue(event.node.data.issuE_HELD_AT);
        this.LegalCaseEdit.MonthofLoss.patchValue(event.node.data.month);
        this.LegalCaseEdit.yearofLoss.patchValue(event.node.data.year);
        this.LegalCaseEdit.DepositorType.patchValue(event.node.data.depositoR_TYPE);
        this.LegalCaseEdit.Commodity.patchValue(event.node.data.commodity);
        this.LegalCaseEdit.Variety.patchValue(event.node.data.variety);
        this.LegalCaseEdit.QtyofStorageloss.patchValue(event.node.data.qtY_STORAGE_LOSS_MTS);
        this.LegalCaseEdit.PercentatofLoss.patchValue(event.node.data.peR_LOSS);
        this.LegalCaseEdit.PeriodofStorageinDays.patchValue(event.node.data.perioD_OF_STORAGE);
        this.LegalCaseEdit.Presentplaceofworking.patchValue(event.node.data.presenT_PLACE);
        this.LegalCaseEdit.BriefnoteonCaseDetails.patchValue(event.node.data.brieF_NOTE);
        this.LegalCaseEdit.LossofAmount.patchValue(event.node.data.losS_AMOUNT);
        this.LegalCaseModalEdit.show();
    }
    closeLegalCaseModal() {
        this.LegalCaseModal.hide();
        this.LegalCaseForm.reset();
    }

    closeLegalCaseModalEdit() {
        this.LegalCaseModalEdit.hide();
        this.LegalCaseForm.reset();
    }


    re = 0 + 1; Eq = 0 + 1; SC = 0 + 1; Exp = 0 + 1; CM = 0 + 1;
    Regionclick() {

        if (this.re == 1) {
            this.re++;
            this.LoadDesig();
            this.LoadEmp();
            this.LoadWhDetails('WHTYPE');
            this.LoadWhDetails1('WHTYPE');
            //this.AddLegalCase();
        }
        else {
            this.showloader = false;
            this.re = 0;
        }
    }
    Enquiryclick() {
        if (this.Eq == 1) {
            this.Eq++

        } else {
            this.showloader = false;
            this.Eq = 0
        }
    }
    Showcaseclick() {
        debugger
        if (this.SC == 1 || this.SC == 2) {
            this.SC++
        } else { this.showloader = false; this.SC = 0 }
    }
    Explclick() {
        if (this.Exp == 1) { this.Exp++; } else { this.showloader = false; this.Exp = 0; }
    }
    ChargeMemoclick() {
        if (this.CM == 1) { this.CM++; } else { this.showloader = false; this.CM = 0 }

    }

    furtherdata: boolean = true;

    FurtherAction() {
        debugger;
        if (this.EnquiryDetails.Type.value == 'Yes') {
            this.furtherdata = true;
        } else if (this.EnquiryDetails.Type.value == 'No') {

            this.furtherdata = false;


        }

    }
    minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }

    submitLeveAction() {
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "103";
        req.INPUT_01 = this.FirstLeveAction.EmpName.value;
        req.INPUT_02 = this.FirstLeveAction.Designationtype.value;
        req.INPUT_03 = this.FirstLeveAction.Presentofworking.value;
        req.INPUT_04 = this.datef.format(this.FirstLeveAction.Date.value);
        req.INPUT_05 = this.FirstLeveAction.UploadPDF.value;
        //req.INPUT_05 = "test";
        req.INPUT_06 = this.trxidEdit;
        req.INPUT_07 = this.CaseIdEdit;

        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.showloader = false;
                Swal.fire('success', 'Updated Successfully', 'success');

            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));

    }

    Enquirysubmit() {
        debugger;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "104";
        req.INPUT_01 = this.EnquiryDetails.EnquiryReport.value;
        req.INPUT_02 = this.datef.format(this.EnquiryDetails.DateReportSubmission.value);
        req.INPUT_03 = this.EnquiryDetails.StorageCharges.value;
        req.INPUT_04 = this.EnquiryDetails.Type.value;
        req.INPUT_05 = this.EnquiryDetails.Remarks.value;
        req.INPUT_06 = this.EnquiryDetails.UploadERD.value;
        //req.INPUT_06 = "test"
        req.INPUT_07 = this.trxidEdit;
        req.INPUT_08 = this.CaseIdEdit;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.showloader = false;
                Swal.fire('success', 'Updated Successfully', 'success');
                this.reloadCurrentRoute();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));

    }
    Showcasesubmit() {
        debugger;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "105";
        req.INPUT_01 = this.ShowcaseNotice.SCNoticeDetails.value;
        req.INPUT_02 = this.datef.format(this.ShowcaseNotice.SCNoticeDate.value);
        req.INPUT_03 = this.ShowcaseNotice.UploadSC.value;
        //req.INPUT_03 = "test"
        req.INPUT_04 = this.trxidEdit;
        req.INPUT_05 = this.CaseIdEdit;

        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.showloader = false;
                Swal.fire('success', 'Updated Successfully', 'success');
                this.reloadCurrentRoute();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));

    }
    Explsubmit() {
        debugger;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "106";
        req.INPUT_01 = this.ExplDetails.ExplDetails.value;
        req.INPUT_02 = this.datef.format(this.ExplDetails.ExplDetalisDate.value);
        req.INPUT_03 = this.ExplDetails.UploadExp.value;
        //req.INPUT_03 = "test";
        req.INPUT_04 = this.trxidEdit;
        req.INPUT_05 = this.CaseIdEdit;

        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.showloader = false;
                Swal.fire('success', 'Updated Successfully', 'success');
                this.reloadCurrentRoute();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));

    }
    ChargeMemosubmit() {
        debugger;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "107";
        req.INPUT_01 = this.ChargeMemo.ChargeMemoDetails.value;
        req.INPUT_02 = this.datef.format(this.ChargeMemo.ChargeMemoDate.value);
        req.INPUT_03 = this.ChargeMemo.UploadCharge.value;
        //req.INPUT_03 = "test";
        req.INPUT_04 = this.trxidEdit;
        req.INPUT_05 = this.CaseIdEdit;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.showloader = false;
                Swal.fire('success', 'Updated Successfully', 'success');
                this.reloadCurrentRoute();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));

    }
    WarehouseListfr: any[];
    LoadWhDetailsfr() {
        debugger
        const req = new InputRequest();
        req.INPUT_01 = "Warehouses";
        this.service.postData(req, "GetWHDetails").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.WarehouseListfr = data.Details;
            }
        },
            error => console.log(error));
    }

    LegalDocClickEdit(i) {
        debugger
        if (i == 1) {
            if (this.chargE_MEMO_FILE != "" || this.chargE_MEMO_FILE != null) {
                this.decryptFile(this.chargE_MEMO_FILE);
            }
            else {
                Swal.fire('No file exist!');
            }
        }
        else if (i == 2) {
            if (this.eO_PO_FILE != "" || this.eO_PO_FILE != null) {
                this.decryptFile(this.eO_PO_FILE);
            }
            else {
                Swal.fire('No file exist!');
            }

        }
        else if (i == 3) {
            if (this.enquirY_DETAILS_FILE != "" || this.enquirY_DETAILS_FILE != null) {
                this.decryptFile(this.enquirY_DETAILS_FILE);
            }
            else {
                Swal.fire('No file exist!');
            }
        }
        else if (i == 4) {
            if (this.sC_FILE != "" || this.sC_FILE != null) {
                this.decryptFile(this.sC_FILE);
            }
            else {
                Swal.fire('No file exist!');
            }
        }
        else if (i == 5) {
            if (this.exP_FILE != "" || this.exP_FILE != null) {
                this.decryptFile(this.exP_FILE);
            }
            else {
                Swal.fire('No file exist!');
            }
        }
    }




    DownloadPDF()
    {
      debugger
      const jsPDF = require('jspdf').jsPDF;
      var doc = new jsPDF();
      doc.autoTable({html:'#example',styles: {
        // Apply styles to the table
        fillColor: [255, 255, 255], // Background color of the table
        textColor: [0, 0, 0], // Text color
        fontStyle: 'normal', // Font style: normal, bold, italic, bolditalic
        overflow: 'linebreak', // Overflow: 'visible', 'hidden', 'linebreak', 'ellipsize' or 'ellipsize', 'linebreak'
        lineWidth: 0.2, // Width of the table border lines
    },
    showHead: 'firstPage'
  });
      doc.save('table.pdf');
    }
    

    
  @ViewChild('table1') table1: ElementRef;
  generateHTMLTableWithHighlight1(): string {
    const table = this.table1.nativeElement;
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
  ExportDataAsExcel1(): void {
    const htmlTable = this.generateHTMLTableWithHighlight1();
    const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'SLIMS.xls';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.reloadCurrentRoute();
  }
}