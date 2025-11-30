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
import { event } from 'jquery';
@Component({
    selector: 'app-AGAuditinformation',
    templateUrl: './AGAuditinformation.component.html',
    styleUrls: ['./AGAuditinformation.component.css']
})
export class AGAuditinformationComponent implements OnInit {
    @ViewChild('AGAuditModal') public AGAuditModal: ModalDirective;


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


    showloader: boolean = false;



    public defaultColDef;
    public components;
    WarehousedateList1: any[];



    constructor(
        private service: CommonServices,
        private router: Router,
        private formBuilder: FormBuilder,
        private sanitizer: DomSanitizer,
        private EncrDecr: EncrDecrServiceService,
        private datef: CustomDateParserFormatter,) {

        this.financialYears = this.generateFinancialYears();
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
        this.Auditform = this.formBuilder.group({
            DraftParaNo: [null, Validators.required],
            OBSDocumentfile: [null, Validators.required],
            FinancialYear: [null, Validators.required],
            AGObjection: [null, Validators.required],
            AmountInvolved: [null, Validators.required],
            Actiontaken: [null, Validators.required],
            ReportReplyfile: [null, Validators.required],
            Statusobservation: [null, Validators.required],
            IfDroppedfile: [null, Validators.required],

            worklocationarray: new FormArray([
                this.formBuilder.group({
                    FurtherAction: [null, Validators.required],
                    ActiontakenAPSWC: [null, Validators.required],
                    ActionReportAPSWCfile: [null, Validators.required],
                    ActionReportAPSWCfileUptFlag: [null, Validators.required],
                })
            ])
        })

        this.LoadAuditList();

    }
    gridApi: any;
    gridColumnApi: any;
    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.AuditList);

    }
    DocClickobs(event) { this.decryptFile1(event.node.data.obS_DOCUMENT); }
    DocClickReport(event) { this.decryptFile1(event.node.data.actioN_REPORT_APSWC); }
    DocClickDropeed(event) { this.decryptFile1(event.node.data.iF_DROPEED); }
    DocClickAction(event) { this.decryptFile1(event.node.data.iF_YES_ACTION_REPORT_APSWC); }

    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },

        {
            headerName: 'Draft Para No/OBS No', width: 200, field: 'obS_NO', onCellClicked: this.EditAudit.bind(this),
            cellRenderer: function (params) {
                //return '<u style="color:blue">View</u>';
                return '<u style="color:blue">' + params.value + '</u>';
            }
        },

        {
            headerName: 'OBS Document', width: 200, field: 'obS_DOCUMENT', onCellClicked: this.DocClickobs.bind(this),
            cellRenderer: function (params) {
                //return '<u style="color:blue">' + params.value + '</u>';
                return '<u style="color:blue">view</u>';
            }
        },


        { headerName: 'Financial Year', width: 150, field: 'financiaL_YEAR' },
        { headerName: 'AG Objection', width: 150, field: 'aG_OBJECTION' },
        { headerName: 'Amount Involved', width: 200, field: 'amounT_INVOLVED' },


        { headerName: 'Action taken by the APSWC', width: 250, field: 'actioN_APSWC' },
        {
            headerName: 'Action taken Report/Reply from APSWC', width: 200, field: 'actioN_REPORT_APSWC', onCellClicked: this.DocClickReport.bind(this),
            cellRenderer: function (params) {
                //return '<u style="color:blue">' + params.value + '</u>';
                return '<u style="color:blue">view</u>';
            }
        },

        { headerName: 'Status of Observation from AG', width: 200, field: 'statuS_OBSERVE_AG' },


        {
            headerName: 'If Dropped', width: 200, field: 'iF_DROPEED', onCellClicked: this.DocClickDropeed.bind(this),
            cellRenderer: function (params) {
                //return '<u style="color:blue">' + params.value + '</u>';
                return '<u style="color:blue">view</u>';
            }
        },

        { headerName: 'Further action Required', width: 200, field: 'furtheR_ACTION' },
        { headerName: 'Action taken by the APSWC', width: 200, field: 'iF_YES_ACTION_APSWC' },



        {
            headerName: 'Action report from the APSWC', width: 200, field: 'iF_YES_ACTION_REPORT_APSWC', onCellClicked: this.DocClickAction.bind(this),
            cellRenderer: function (params) {
                //return '<u style="color:blue">' + params.value + '</u>';
                return '<u style="color:blue">view</u>';
            }
        },



    ]


    edit: boolean = false;
    obS_DOCUMENTfile: any;
    actioN_REPORT_APSWCfile: any
    iF_DROPEEDfile: any;
    updatess: any;
    iF_YES_ACTION_REPORT_APSWCfile: any;

    AddAudit() {

        this.Auditform.reset();
        this.AGADT.reset();
        this.AGADT.clear();
        this.Addfurtheraction();
        this.AGAuditModal.show();
        this.edit = false;
    }
    closeAGAuditModal() {
        this.AGAuditModal.hide();
        this.Auditform.reset();

    }
    trx: any;
    EditAudit(event) {
        debugger;
        this.Auditform.reset();
        this.AGADT.reset();
        this.AGADT.clear();
        this.AGAuditModal.show();
        this.edit = true;
        this.Audit.DraftParaNo.patchValue(event.node.data.obS_NO);
        this.Audit.FinancialYear.patchValue(event.node.data.financiaL_YEAR);
        this.Audit.AGObjection.patchValue(event.node.data.aG_OBJECTION);
        this.Audit.AmountInvolved.patchValue(event.node.data.amounT_INVOLVED);
        this.Audit.Actiontaken.patchValue(event.node.data.actioN_APSWC);
        this.Audit.Statusobservation.patchValue(event.node.data.statuS_OBSERVE_AG);
        this.obS_DOCUMENTfile = event.node.data.obS_DOCUMENT;
        this.actioN_REPORT_APSWCfile = event.node.data.actioN_REPORT_APSWC;
        this.iF_DROPEEDfile = event.node.data.iF_DROPEED;
        this.iF_YES_ACTION_REPORT_APSWCfile = event.node.data.iF_YES_ACTION_REPORT_APSWC;
        this.trx = event.node.data.trX_ID;


        let length = event.node.data.iF_YES_ACTION_APSWC.split('||').length;

        if (event.node.data.updatE_FLAG == 'Yes') {

        }

        if (length >= 1) {
            for (let i = 0; i < length; i++) {
                this.AGADT.push(this.formBuilder.group({
                    //  Sno1: [null, Validators.required],
                    FurtherAction: [null, Validators.required],
                    ActiontakenAPSWC: [null, Validators.required],
                    ActionReportAPSWCfile: [null, Validators.required],
                    ActionReportAPSWCfileUptFlag: [null, Validators.required],

                }));
                this.AGADT.controls[i].patchValue({
                    // Sno1: event.node.data.snO1.split('||')[i],
                    FurtherAction: event.node.data.furtheR_ACTION.split('||')[i],
                    ActiontakenAPSWC: event.node.data.iF_YES_ACTION_APSWC.split('||')[i],
                    ActionReportAPSWCfile: event.node.data.iF_YES_ACTION_REPORT_APSWC.split('||')[i],
                    ActionReportAPSWCfileUptFlag: event.node.data.updatE_FLAG.split('||')[i],

                });


            }
        }
        if (event.node.data.furtheR_ACTION.includes('No')) {

        }
        else {
            this.Addfurtheraction();
        }



    }
    Addfurtheraction() {
        this.Updatepage = true;
        this.AGADT.push(this.formBuilder.group({
            FurtherAction: [null, Validators.required],
            ActiontakenAPSWC: [null, Validators.required],
            ActionReportAPSWCfile: [null],
            ActionReportAPSWCfileUptFlag: [null],

        }));
    }

    Auditform: FormGroup;
    isSubmit: boolean = false;
    Updatepage: boolean = false;
    financialYears: string[];

    get Audit() { return this.Auditform.controls; }
    get AGADT() { return this.Audit.worklocationarray as FormArray; }


    further: boolean = false;
    furtherRequiredFlagyes() {
        if (this.Audit.FurtherAction.value == "Yes") {
            this.further = true;

        }
        else if (this.Audit.FurtherAction.value == "No") {
            this.further = false;

        }
    }
    Dropped: boolean = false;
    statusofObservation() {
        if (this.Audit.Statusobservation.value == "Dropped") {
            this.Dropped = true;

        }
        else if (this.Audit.Statusobservation.value == "Pending") {
            this.Dropped = false;

        }
    }

    generateFinancialYears(): string[] {
        const years = [];
        const currentYear = new Date().getFullYear();
        // Assuming financial year starts from April
        const startYear = new Date().getMonth() >= 3 ? currentYear : currentYear - 1;
        //for (let i = startYear-50; i < currentYear; i++) {
        for (let i = 2000; i < currentYear; i++) {
            years.push(`${i}-${i + 1}`);
        }
        return years;
    }

    editbool: boolean = false;
    preview: string = "";
    seldocpath2: any;
    seldoctype2: any;
    hrefdata: any;

    progressbar: boolean = false;
    public progress1: number;
    public progress2: number;
    public progress3: number;
    public progress: number;
    doc_change: boolean = false;
    public message1: string;
    public message2: string;
    public message3: string;
    public message: string;
    seldoccat2: string = "";

    reloadCurrentRoute() {
        let currentUrl = this.router.url;
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this.router.navigate([currentUrl]);
        });
    }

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
                this.showloader = false;
                if (x == "OBSDocumentfile") {
                    this.Auditform.controls.OBSDocumentfile.setValue('');
                }
                else if (x == "ReportReplyfile") {
                    this.Auditform.controls.ReportReplyfile.setValue('');
                }
                else if (x == "IfDroppedfile") {
                    this.Auditform.controls.IfDroppedfile.setValue('');
                }
                else if (x == "ActionReportAPSWCfile") {
                    this.Auditform.controls.ActionReportAPSWCfile.setValue('');
                }
                return false;
            }

            if (filesize > 52428800) {
                Swal.fire('info', 'File size must be upto 50 MB', 'info');
                this.Auditform.controls.OBSDocumentfile.setValue('');
                this.Auditform.controls.ReportReplyfile.setValue('');
                this.Auditform.controls.IfDroppedfile.setValue('');
                this.Auditform.controls.ActionReportAPSWCfile.setValue('');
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
            if (x == "OBSDocumentfile") {
                formData.append('pagename', "OBSDocumentfile");
            }
            else if (x == "ReportReplyfile") {
                formData.append('pagename', "ReportReplyfile");
            }
            else if (x == "IfDroppedfile") {
                formData.append('pagename', "IfDroppedfile");
            }
            else if (x == "ActionReportAPSWCfile") {
                formData.append('pagename', "ActionReportAPSWCfile");
            }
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
                        if (event.type === HttpEventType.UploadProgress) {
                            if (x == 'OBSDocumentfile') {
                                this.progress1 = Math.round(100 * event.loaded / event.total);
                                this.message1 = 'Upload success.';
                            }
                            if (x == 'ReportReplyfile') {
                                this.progress2 = Math.round(100 * event.loaded / event.total);
                                this.message2 = 'Upload success.';
                            }
                            if (x == 'IfDroppedfile') {
                                this.progress3 = Math.round(100 * event.loaded / event.total);
                                this.message3 = 'Upload success.';
                            }

                        }
                        else if (event.type === HttpEventType.Response) {
                            this.doc_change = true;

                            if (x == "OBSDocumentfile") {
                                this.uploadFinished(event.body, "OBSDocument_DOC", x);
                            }
                            else if (x == "ReportReplyfile") {
                                this.uploadFinished(event.body, "ReportReply_DOC", x);
                            }
                            else if (x == "IfDroppedfile") {
                                this.uploadFinished(event.body, "IfDropped_DOC", x);
                            }
                            // else if (x == "ActionReportAPSWCfile") {
                            //     this.uploadFinished1(event.body, "ActionReportAPSWC_DOC", x);
                            // }
                        }
                    }
                });
        };

        this.showloader = false;

    }

    uploadFileInArr(event, i, j) {
        // this.Authstatus = "";
        debugger
        this.seldocpath2 = "";
        this.seldoctype2 = "";
        if (event.target.files && event.target.files[0]) {
            let filetype = event.target.files[0].type;
            let filesize = event.target.files[0].size;

            if (event.target.files.length === 0) {
                return false;
            }
            if (filetype != 'application/pdf' && filetype != 'application/PDF') {
                Swal.fire('info', 'Please upload pdf files only', 'info');
                this.Auditform.controls.upload.setValue('');
                return false;
            }

            if (filesize > 10615705) {
                Swal.fire('info', 'File size must be upto 10 MB', 'info');
                this.Auditform.controls.upload.setValue('');
                return false;
            }

            //   this.seldoccat2 = filetype;
            //   if (filetype == 'image/jpeg' || filetype == 'image/png')
            //     this.seldoctype2 = 'IMAGE';
            //   else
            //     this.seldoctype2 = 'PDF';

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
            formData.append('pagename', "AG_Audit");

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
                            this.uploadFinished1(event.body, "ActionReportAPSWC_DOC", i, j);


                        }
                    }

                });


            // }
        };

    }

    AgauditDocClickEdit(i) {
        debugger

        if (i == 4) {

            if (this.iF_YES_ACTION_REPORT_APSWCfile != "" || this.iF_YES_ACTION_REPORT_APSWCfile != null) {
                this.decryptFile1(this.iF_YES_ACTION_REPORT_APSWCfile);
            }
            else {

                Swal.fire('No file exist!');
            }
        }
        else {
            this.iF_YES_ACTION_REPORT_APSWCfile = true;
        }



    }

    public uploadFinished1 = (event, doctype, i, j) => {
        debugger
        this.AGADT.controls[j].patchValue({
            ActionReportAPSWCfile: event.fullPath
        });


    }
    public uploadFinished(event, doctype, x) {
        debugger
        if (doctype == 'OBSDocument_DOC') {
            this.Audit.OBSDocumentfile.setValue(event.fullPath);
            this.decryptFile1(event.fullPath);
        }
        else if (doctype == 'ReportReply_DOC') {
            this.Audit.ReportReplyfile.setValue(event.fullPath);
            this.decryptFile1(event.fullPath);
        }
        else if (doctype == 'IfDropped_DOC') {
            this.Audit.IfDroppedfile.setValue(event.fullPath);
            this.decryptFile1(event.fullPath);
        }

    }


    showDocpath: any;
    decryptFile1(filepath) {
        debugger
        this.showloader = true;
        if (filepath) {
            this.service.decryptFile(filepath, "DecryptFile")
                .subscribe(data => {
                    let blob: any;
                    //console.log(data.docBase64);

                    if (data.docBase64.includes('application/pdf')) {
                        blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");

                    }

                    const blobUrl = URL.createObjectURL(blob);
                    this.hrefdata = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
                    this.showloader = false;
                    window.open(blobUrl, '_blank');
                    //this.router.navigate([]).then(result => {  window.open(this.hrefdata, '_blank'); });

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
    AuditDocClickEdit(i) {
        if (i == 1) {
            if (this.obS_DOCUMENTfile != "" || this.obS_DOCUMENTfile != null) {
                this.decryptFile1(this.obS_DOCUMENTfile);
            }
            else {
                Swal.fire('No file exist!');
            }
        }
        else if (i == 2) {
            if (this.actioN_REPORT_APSWCfile != "" || this.actioN_REPORT_APSWCfile != null) {
                this.decryptFile1(this.actioN_REPORT_APSWCfile);
            }
            else {
                Swal.fire('No file exist!');
            }

        }
        else if (i == 3) {
            if (this.iF_DROPEEDfile != "" || this.iF_DROPEEDfile != null) {
                this.decryptFile1(this.iF_DROPEEDfile);
            }
            else {
                Swal.fire('No file exist!');
            }
        }
        // else if (i == 4) {
        //     if (this.iF_YES_ACTION_REPORT_APSWCfile != "" || this.iF_YES_ACTION_REPORT_APSWCfile != null) {
        //         this.decryptFile1(this.iF_YES_ACTION_REPORT_APSWCfile);
        //     }
        //     else {
        //         Swal.fire('No file exist!');
        //     }
        // }


    }


    SaveAudit() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        let FurtherActionlist: string[] = [];
        let ActiontakenAPSWClist: string[] = [];
        let ActionReportAPSWCfileList: string[] = [];
        let ActionReportAPSWCfileListUptFlag: string[] = [];

        for (let i = 0; i < this.AGADT.length; i++) {

            FurtherActionlist.push(this.AGADT.value[i].FurtherAction);
            ActiontakenAPSWClist.push(this.AGADT.value[i].ActiontakenAPSWC);
            ActionReportAPSWCfileList.push(this.AGADT.value[i].ActionReportAPSWCfile);
            ActionReportAPSWCfileListUptFlag.push('Yes');

        }

        req.DIRECTION_ID = "57";
        req.TYPEID = "107";
        if (this.Audit.DraftParaNo.value == null || this.Audit.DraftParaNo.value == '') {
            Swal.fire('Please enter Draft Para No/OBS No ');
            this.showloader = false;
            return;

        }
        if (this.Audit.OBSDocumentfile.value == null || this.Audit.OBSDocumentfile.value == '') {
            Swal.fire('Please  Upload Document');
            this.showloader = false;
            return;
        }
        if (this.Audit.FinancialYear.value == null || this.Audit.FinancialYear.value == '') {
            Swal.fire('Please select Financial Year');
            this.showloader = false;
            return;
        }
        if (this.Audit.AGObjection.value == null || this.Audit.AGObjection.value == '') {
            Swal.fire('Please enter AG Objection');
            this.showloader = false;
            return;
        }
        if (this.Audit.AmountInvolved.value == null || this.Audit.AmountInvolved.value == '') {
            Swal.fire('Please enter Amount Involved');
            this.showloader = false;
            return;
        }
        if (this.Audit.Actiontaken.value == null || this.Audit.Actiontaken.value == '') {
            Swal.fire('Please  enter   Action taken by the APSWC');
            this.showloader = false;
            return;
        }
        if (this.Audit.ReportReplyfile.value == null || this.Audit.ReportReplyfile.value == '') {
            Swal.fire('Please Upload the Action taken report/Reply from APSWC Document');
            this.showloader = false;
            return;
        }
        if (this.Audit.Statusobservation.value == null || this.Audit.Statusobservation.value == '') {
            Swal.fire('Please select Status of observation from AG');
            this.showloader = false;
            return;
        }
        if (this.Audit.Statusobservation.value == "Dropped") {
            if (this.Audit.IfDroppedfile.value == null || this.Audit.IfDroppedfile.value == '') {
                Swal.fire('Please Upload If Dropped Document');
                this.showloader = false;
                return;
            }


        }


        // if (this.Audit.FurtherAction.value == null || this.Audit.FurtherAction.value == '') {
        //     Swal.fire('Please select  Further Action');
        //     this.showloader = false;
        //     return;
        // }
        // if (this.Audit.ActiontakenAPSWC.value == null || this.Audit.ActiontakenAPSWC.value == '') {
        //     Swal.fire('Please enter Action taken by the APSWC');
        //     this.showloader = false;
        //     return;
        // }
        // if (this.Audit.ActionReportAPSWCfile.value == null || this.Audit.ActionReportAPSWCfile.value == '') {
        //     Swal.fire('Please Upload  Action Report from the APSWC Document');
        //     this.showloader = false;
        //     return;
        // }
        req.INPUT_01 = this.Audit.DraftParaNo.value;
        req.INPUT_02 = this.Audit.OBSDocumentfile.value;
        req.INPUT_03 = this.Audit.FinancialYear.value;
        req.INPUT_04 = this.Audit.AGObjection.value;
        req.INPUT_05 = this.Audit.AmountInvolved.value;
        req.INPUT_06 = this.Audit.Actiontaken.value;
        req.INPUT_07 = this.Audit.ReportReplyfile.value;
        req.INPUT_08 = this.Audit.Statusobservation.value;
        req.INPUT_09 = this.Audit.IfDroppedfile.value;
        // req.INPUT_10 = this.Audit.FurtherAction.value;
        // req.INPUT_11 = this.Audit.ActiontakenAPSWC.value;
        // req.INPUT_12 = this.Audit.ActionReportAPSWCfile.value;
        req.INPUT_10 = FurtherActionlist.join('||');
        req.INPUT_11 = ActiontakenAPSWClist.join('||');
        req.INPUT_12 = ActionReportAPSWCfileList.join('||');
        req.INPUT_13 = ActionReportAPSWCfileListUptFlag.join('||');

        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                Swal.fire('success', 'Submitted Successfully', 'success');
                this.LoadAuditList();
                this.reloadCurrentRoute()

            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));

    }

    AuditList: any[];
    LoadAuditList() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "57";
        req.TYPEID = "AUDIT_GET";
        this.AuditList = [];
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.AuditList = data.Details;

                this.gridApi.setRowData(this.AuditList);
            }
            else {
                this.gridApi.setRowData(this.AuditList);
                Swal.fire('warning', data.StatusMessage, 'warning');
            }
        },
            error => console.log(error));
    }


    UpdateAudit() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        let FurtherActionlist: string[] = [];
        let ActiontakenAPSWClist: string[] = [];
        let ActionReportAPSWCfileList: string[] = [];
        let ActionReportAPSWCfileListUptFlag: string[] = [];
        for (let i = 0; i < this.AGADT.length; i++) {
            FurtherActionlist.push(this.AGADT.value[i].FurtherAction);
            ActiontakenAPSWClist.push(this.AGADT.value[i].ActiontakenAPSWC);
            ActionReportAPSWCfileList.push(this.AGADT.value[i].ActionReportAPSWCfile);
            ActionReportAPSWCfileListUptFlag.push('Yes');
        }
        req.DIRECTION_ID = "57";
        req.TYPEID = "108";
        req.INPUT_01 = FurtherActionlist.join('||');
        req.INPUT_02 = ActiontakenAPSWClist.join('||');
        req.INPUT_03 = ActionReportAPSWCfileList.join('||');
        req.INPUT_04 = ActionReportAPSWCfileListUptFlag.join('||');
        req.INPUT_05 = this.trx;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                Swal.fire('success', 'Record Updated Successfully', 'success');
                this.LoadAuditList();
                this.AGAuditModal.hide();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));

    }



}