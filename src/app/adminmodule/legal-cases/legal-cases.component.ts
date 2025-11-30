import { Component, OnInit, ViewChild } from '@angular/core';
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
    selector: 'app-legal-cases',
    templateUrl: './legal-cases.component.html',
    styleUrls: ['./legal-cases.component.css']
})
export class LegalCasesComponent implements OnInit {
    length: any;

    constructor(

        private formBuilder: FormBuilder,
        private service: CommonServices,
        private router: Router,
        private spinnerService: NgxSpinnerService,
        private datef: CustomDateParserFormatter,
        private sanitizer: DomSanitizer,





    ) {

        this.defaultColDef = {
            unSortIcon: true,
            editable: false,
            sortable: true,
            //flex: 1,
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


    NgbDateStruct: any;

    ngOnInit(): void {

        let now: Date = new Date();
        this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }


        this.LegalForm = this.formBuilder.group({
            section: [null, Validators.required],
            CaseNo: [null, Validators.required],
            NameOfTheCourt: [null, Validators.required],
            petitioner: [null, Validators.required],
            respondent: [null, Validators.required],
            SubjectInBrief: [null, Validators.required],
            orders: [null],
            ImperiumOrderIssuedFlag: [null],
            ImperiumOrderIssuedDetail: [null],
            ImperiumOrderIssuedDocument: [null],
            CounterAffidavitFiledFlag: [null],
            CounterAffidavitFiledDate: [null],
            CounterAffidavitFiledDocument: [null],
            StatusOfInteriumOrdersImplemented: [null],
            StatusOfInteriumOrdersChallenged: [null],
            StatusOfInteriumOrdersDocument: [null],
            DateOfLastPostingOfCase: [null, Validators.required],
            status: [null, Validators.required],
            NameOfTheCourtOther: [null, Validators.required],
            CaseCategory: [null, Validators.required],
            FiledDate: [null, Validators.required],
            AnyUpdatesRequired: [null, Validators.required],
            NexthearingDate: [null, Validators.required],
            GmRemarks: [null, Validators.required],
            OrderCopy: [null, Validators.required],
            NextHearingarray: new FormArray([
                this.formBuilder.group({
                    Sno1: [null, Validators.required],
                    Status1: [null, Validators.required],
                    GmRemarks1: [null, Validators.required],
                    AnyUpdatesRequired1: [null, Validators.required],
                    NexthearingDate1: [null, Validators.required],
                    NextHearingFile1: [null],
                    Flag: [null],
                })
            ])

        });
        this.GetDetails();
        this.LoadSections();
    }


    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: "Name of the Section", width: 150, field: 'sectioN_NAME' },

        { headerName: 'Case No/Main Number', width: 150, field: 'casE_NO' },
        { headerName: 'Name of the Court', width: 150, field: 'namE_OF_THE_COURT' },
        { headerName: 'Petitioner', width: 150, field: 'petitioner' },
        { headerName: 'Respondent', width: 150, field: 'respondent' },
        { headerName: 'Case Category', width: 150, field: 'casE_CATEGORY' },
        { headerName: 'Filed Date', width: 150, field: 'fileD_DATE' },
        { headerName: 'Brief History of Case', width: 300, field: 'subjecT_IN_BRIEF' },
        { headerName: 'Order Details', width: 300, field: 'orders' },
        {
            headerName: 'Order Copy', width: 200, field: 'ordeR_COPY', onCellClicked: this.OrderCopyClick.bind(this),
            cellRenderer: function (params) {
                return params.value === null ? 'N/A' : '<u style="color:blue;cursor:pointer;">View</u>';
                //return '<u style="color:blue">View</u>';
                //return '<u style="color:blue">' + params.value + '</u>';
            }
        },
        {
            headerName: 'Interim Orders Issued', width: 220,
            children: [
                { headerName: 'Yes/No', field: 'interiM_OI_YES_NO', width: 100 },
                { headerName: 'If yes,details', field: 'interiM_OI_YES_DETAILS', width: 120 },
                {
                    headerName: 'Document', width: 200, field: 'interiM_OI_DOCUMENT_PATH', onCellClicked: this.InteriumClick.bind(this),
                    cellRenderer: function (params) {
                        return params.value === null ? 'N/A' : '<u style="color:blue;cursor:pointer;">View</u>';
                        //return '<u style="color:blue">View</u>';
                        //' + params.value + '
                    }
                }
            ]
        },
        {
            headerName: 'Counter Affidavit Filed', width: 220,
            children: [
                { headerName: 'Yes/No', field: 'counteR_AFFIDAVIT_FILED', width: 100 },
                { headerName: 'Date', field: 'counteR_AFFIDAVIT_DATE', width: 120 },
                {
                    headerName: 'Document', width: 200, field: 'counteR_AFFIDAVIT_DOCUMENT', onCellClicked: this.CounterClick.bind(this),
                    cellRenderer: function (params) {
                        return params.value === null ? 'N/A' : '<u style="color:blue;cursor:pointer;">View</u>';
                        //return '<u style="color:blue">View</u>';
                        //return '<u style="color:blue">' + params.value + '</u>';
                    }
                }
            ]
        },
        {
            headerName: ' Status of Interim Orders ', width: 220,
            children: [
                { headerName: 'Implemented', field: 'statuS_IO_IMPLEMENTED', width: 100 },
                { headerName: 'Challenged', field: 'statuS_IO_CHALLENGED', width: 120 },
                {
                    headerName: 'Document', width: 200, field: 'statuS_IO_DOCUMENT_PATH', onCellClicked: this.StatusClick.bind(this),
                    cellRenderer: function (params) {
                        return params.value === null ? 'N/A' : '<u style="color:blue;cursor:pointer;">View</u>';
                        //return '<u style="color:blue">View</u>';
                        //return '<u style="color:blue">' + params.value + '</u>';
                    }
                }
            ]
        },
        { headerName: 'Date of last posting of Case', width: 300, field: 'datE_LPC' },
        { headerName: 'Status', width: 200, field: 'status' },
        { headerName: 'G.M.Remarks', width: 200, field: 'gM_REMARKS' },
        { headerName: 'Any Updates Required', width: 200, field: 'anY_UPDATES_REQUIRED' },
        { headerName: 'Next hearing date', width: 200, field: 'anY_UPDATES_REQUIRED_DATE' },
        // {
        //     headerName: ' Status of Interim Orders ', width: 220,
        //     children: [
        //         { headerName: 'Implemented', field: 'statuS_IO_IMPLEMENTED', width: 100 },
        //         { headerName: 'Challenged', field: 'statuS_IO_CHALLENGED', width: 120 },

        //     ]
        // },
        {
            headerName: 'Action', width: 100, onCellClicked: this.EditClick.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue;cursor:pointer;">Edit</u>';
                //return '<u style="color:blue">View</u>';
                //return '<u style="color:blue">' + params.value + '</u>';
            }
        }
        //{ headerName: 'Upload', width: 200, field: '' },

    ];

    frameworkComponents: any;
    public defaultColDef;
    pdfbtn: boolean;
    showloader: boolean = false;
    LegalForm: FormGroup;
    isSubmit: boolean = false;
    Sectionlist: any[];
    //SectionDetails: any[];
    public components;
    gridApi: any;
    gridColumnApi: any;


    @ViewChild('LegalModal') public LegalModal: ModalDirective;


    get leg() { return this.LegalForm.controls; }

    get NexthearingArr() { return this.leg.NextHearingarray as FormArray; }

    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.Caselist);

    }

    yes: boolean = false;
    ImperiumOrderIssuedFlagyes() {
        if (this.leg.ImperiumOrderIssuedFlag.value == "Yes") {
            this.yes = true;

        }
        else if (this.leg.ImperiumOrderIssuedFlag.value == "No") {
            this.yes = false;

        }
    }

    LoadSections() {
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "50";
        req.TYPEID = "SECTION_GET";
        req.INPUT_01 = "HEAD_OFFICE";

        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.Sectionlist = data.Details;
                this.spinnerService.hide();
            }
        },
            error => console.log(error));


    }



    Submit() {

        this.showloader = true;
        if (this.leg.section.value == null || this.leg.section.value == "") {
            Swal.fire('Please Select Section');
            return;
        }
        if (this.leg.CaseNo.value == null || this.leg.CaseNo.value == "") {
            Swal.fire('Please enter Case No');
            return;
        }
        if (this.leg.NameOfTheCourt.value == null || this.leg.NameOfTheCourt.value == "") {
            Swal.fire('Please enter Name Of The Court');
            return;
        }
        if (this.leg.NameOfTheCourt.value == "Others") {
            if (this.leg.NameOfTheCourtOther.value == null || this.leg.NameOfTheCourtOther.value == "") {
                Swal.fire('Please enter Name of the Court');
                return;
            }
        }
        if (this.leg.petitioner.value == null || this.leg.petitioner.value == "") {
            Swal.fire('Please enter petitioner');
            return;
        }
        if (this.leg.respondent.value == null || this.leg.respondent.value == "") {
            Swal.fire('Please enter respondent');
            return;
        }
        if (this.leg.CaseCategory.value == null || this.leg.CaseCategory.value == "") {
            Swal.fire('Please enter Case Category');
            return;
        }
        if (this.leg.FiledDate.value == null || this.leg.FiledDate.value == "") {
            Swal.fire('Please enter Filed Date');
            return;
        }
        if (this.leg.SubjectInBrief.value == null || this.leg.SubjectInBrief.value == "") {
            Swal.fire('Please enter Brief history of case');
            return;
        }
        if (this.leg.orders.value == null || this.leg.orders.value == "") {
            Swal.fire('Please enter orders');
            return;
        }
        if (this.leg.ImperiumOrderIssuedFlag.value == null || this.leg.ImperiumOrderIssuedFlag.value == "") {
            Swal.fire('Please select Imperium Order Issued');
            return;
        }
        else if (this.leg.ImperiumOrderIssuedFlag.value == "Yes") {
            if (this.leg.ImperiumOrderIssuedDetail.value == null || this.leg.ImperiumOrderIssuedDetail.value == "") {
                Swal.fire('Please enter Imperium Order Issued Detail');
                return;
            }
        }





        if (this.leg.status.value == null || this.leg.status.value == "") {
            Swal.fire('Please enter status');
            return;
        }
        if (this.leg.AnyUpdatesRequired.value == null || this.leg.AnyUpdatesRequired.value == "") {
            Swal.fire('Pleases select Any Updates Required');
            return;
        }

        // if(this.leg.AnyUpdatesRequired.value == 'Yes')
        // {
        //   if (this.leg.NexthearingDate.value == null || this.leg.NexthearingDate.value == "") {
        //     Swal.fire('Pleases select next hearing date');
        //     return;
        //   }
        // }
        if (this.leg.GmRemarks.value == null || this.leg.GmRemarks.value == "") {
            Swal.fire('Please enter GM Remarks');
            return;
        }



        this.isSubmit = true;

        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "52";
        req.TYPEID = "102";
        req.INPUT_01 = this.leg.section.value;
        req.INPUT_02 = this.leg.CaseNo.value;
        if (this.leg.NameOfTheCourt.value == "Others") {
            req.INPUT_03 = this.leg.NameOfTheCourtOther.value
        }
        else {
            req.INPUT_03 = this.leg.NameOfTheCourt.value;
        }
        req.INPUT_04 = this.leg.petitioner.value;
        req.INPUT_05 = this.leg.respondent.value;
        req.INPUT_06 = this.leg.SubjectInBrief.value;
        req.INPUT_07 = this.leg.orders.value;
        req.INPUT_08 = this.leg.ImperiumOrderIssuedFlag.value;
        req.INPUT_09 = this.leg.ImperiumOrderIssuedDetail.value;
        req.INPUT_10 = this.leg.StatusOfInteriumOrdersImplemented.value;
        req.INPUT_11 = this.leg.StatusOfInteriumOrdersChallenged.value;
        req.INPUT_12 = this.datef.format(this.leg.DateOfLastPostingOfCase.value);
        req.INPUT_13 = this.leg.status.value;
        req.INPUT_14 = this.leg.ImperiumOrderIssuedDocument.value;;
        req.INPUT_15 = this.leg.StatusOfInteriumOrdersDocument.value;
        req.INPUT_16 = this.leg.CounterAffidavitFiledFlag.value;
        req.INPUT_17 = this.datef.format(this.leg.CounterAffidavitFiledDate.value);
        req.INPUT_18 = this.leg.CounterAffidavitFiledDocument.value;


        req.INPUT_19 = this.leg.NameOfTheCourtOther.value;
        req.INPUT_20 = this.leg.CaseCategory.value;
        req.INPUT_21 = this.datef.format(this.leg.FiledDate.value);

        req.INPUT_22 = this.leg.OrderCopy.value;
        req.INPUT_23 = this.leg.AnyUpdatesRequired.value;
        req.INPUT_24 = this.datef.format(this.leg.NexthearingDate.value);
        req.INPUT_25 = this.leg.GmRemarks.value;

        //  req.INPUT_14= this.leg.upload.value;                               

        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                //this.Sectionlist = data.Details;
                this.spinnerService.hide();
                this.LegalModal.hide();

                Swal.fire("success", "Data Inserted Successfully", "success");

            }

            else {
                Swal.fire('warning', data.StatusMessage, 'warning');
            }
        },
            error => console.log(error));



        //this.LoadDetails();

    }


    Caselist: any;
    GetDetails() {
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "52";
        req.TYPEID = "COURT_CASE_GET";

        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.Caselist = data.Details;
                this.gridApi.setRowData(this.Caselist),
                    this.spinnerService.hide();
            }
        },
            error => console.log(error));


    }

    reloadCurrentRoute() {
        let currentUrl = this.router.url;
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this.router.navigate([currentUrl]);
        });
    }





    Add() {

        this.LegalModal.show();
    }

    LegalClose() {
        this.LegalModal.hide();
        this.LegalForm.reset();

        this.reloadCurrentRoute();


        // this.leg.NextHearingarray.();

    }
    preview: string = "";
    seldocpath2: any;
    seldoctype2: any;
    hrefdata: any;

    progressbar: boolean = false;
    public progress: number;
    doc_change: boolean = false;
    public message: string;
    seldoccat2: string = "";



    uploadFile(event, i) {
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
                this.LegalForm.controls.upload.setValue('');
                return false;
            }

            if (filesize > 10615705) {
                Swal.fire('info', 'File size must be upto 10 MB', 'info');
                this.LegalForm.controls.upload.setValue('');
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
            formData.append('pagename', "LegalCases");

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
                            this.uploadFinished(event.body, "LC_DOC", i);


                        }
                    }

                });


            // }
        };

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
                this.LegalForm.controls.upload.setValue('');
                return false;
            }

            if (filesize > 10615705) {
                Swal.fire('info', 'File size must be upto 10 MB', 'info');
                this.LegalForm.controls.upload.setValue('');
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
            formData.append('pagename', "LegalCases");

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
                            this.uploadFinished1(event.body, "LC_DOC", i, j);


                        }
                    }

                });


            // }
        };

    }


    // uploadFile1(event) {
    //   // this.Authstatus = "";
    //    this.seldocpath2 = "";
    //    this.seldoctype2 = "";
    //   if (event.target.files && event.target.files[0]) {
    //     let filetype = event.target.files[0].type;
    //     let filesize = event.target.files[0].size;

    //     if (event.target.files.length === 0) {
    //       return false;
    //     }
    //     if (filetype != 'application/pdf' && filetype != 'application/PDF') {
    //       Swal.fire('info', 'Please upload pdf files only', 'info');
    //       this.LegalForm.controls.upload.setValue('');
    //       return false;
    //     }

    //     if (filesize > 10615705) {
    //       Swal.fire('info', 'File size must be upto 10 MB', 'info');
    //       this.LegalForm.controls.upload.setValue('');
    //       return false;
    //     }

    //     this.seldoccat2 = filetype;
    //     if (filetype == 'image/jpeg' || filetype == 'image/png')
    //       this.seldoctype2 = 'IMAGE';
    //     else
    //       this.seldoctype2 = 'PDF';

    //     const reader = new FileReader();
    //     reader.onload = () => {
    //       if (this.seldoctype2 == "PDF") {
    //         const result = reader.result as string;
    //         const blob = this.service.s_sd((result).split(',')[1], this.seldoccat2);
    //         const blobUrl = URL.createObjectURL(blob);
    //         this.seldocpath2 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
    //       }
    //       else {
    //         this.seldocpath2 = reader.result as string;
    //         this.preview = this.seldocpath2;
    //       }

    //     }
    //     reader.readAsDataURL(<File>event.target.files[0])

    //     let fileToUpload = <File>event.target.files[0];
    //     const formData = new FormData();

    //   //   formData.append('file', fileToUpload, fileToUpload.name);
    //   //   formData.append('pagename', "DeadStockformsubmission");

    //      this.service.UploadFile(formData, "EncryptFileUpload")
    //        .subscribe(event => {
    //          if (event.status == '500') {
    //            this.showloader = false;
    //            this.seldocpath2 = '';
    //            this.progressbar = false;
    //            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
    //            return;
    //          }
    //         else {
    //         if (event.type === HttpEventType.UploadProgress)
    //           this.progress = Math.round(100 * event.loaded / event.total);
    //         else if (event.type === HttpEventType.Response) {
    //           this.doc_change = true;
    //           this.message = 'Upload success.';
    //           this.uploadFinished(event.body, "LC_DOC");


    //         }
    //       }

    //       });


    //   // }
    // };

    // }

    public uploadFinished1 = (event, doctype, i, j) => {
        debugger
        this.NexthearingArr.controls[i].patchValue({
            NextHearingFile1: event.fullPath
        });

    }

    public uploadFinished = (event, doctype, i) => {
        debugger
        if (doctype == 'LC_DOC') {
            if (i == 'ImperiumOrderIssuedDocument') {
                this.leg.ImperiumOrderIssuedDocument.setValue(event.fullPath);
            }
            else if (i == 'CounterAffidavitFiledDocument') {
                this.leg.CounterAffidavitFiledDocument.setValue(event.fullPath);
            }
            else if (i == 'StatusOfInteriumOrdersDocument') {
                this.leg.StatusOfInteriumOrdersDocument.setValue(event.fullPath);
            }
            else if (i == 'OrderCopy') {
                this.leg.OrderCopy.setValue(event.fullPath);
            }
        }

    }

    showDocpath: any;
    decryptFile1(filepath) {
        debugger;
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
                    //this.router.navigate([]).then(result => {  window.open(this.hrefdata, '_blank'); });

                },
                    error => {
                        console.log(error);
                        this.showDocpath = "";
                    });
        }
        else
            this.showDocpath = "";
    }
    InteriumClick(event) {
        //event.node.data.interiM_OI_DOCUMENT_PATH;
        this.decryptFile1(event.node.data.interiM_OI_DOCUMENT_PATH);
        //this.router.navigate([]).then(result => {  window.open(event.node.data.interiM_OI_DOCUMENT_PATH); });
    }
    CounterClick(event) {
        this.decryptFile1(event.node.data.counteR_AFFIDAVIT_DOCUMENT);
        //event.node.data.counteR_AFFIDAVIT_DOCUMENT;
    }
    StatusClick(event) {
        this.decryptFile1(event.node.data.statuS_IO_DOCUMENT_PATH);
        //event.node.data.statuS_IO_DOCUMENT_PATH;
    }
    OrderCopyClick(event) {
        this.decryptFile1(event.node.data.ordeR_COPY);
    }

    Downloadpdf() {
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "52";
        req.TYPEID = "COURT_CASE_GET";
        this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
            this.showloader = false;
            if (data.Status == "Success") {
                var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
                var l = document.createElement('a');
                l.href = window.URL.createObjectURL(b);
                l.download = "LegalCases" + ".pdf";
                document.body.appendChild(l);
                l.click();
                document.body.removeChild(l);


            }
            else
                Swal.fire('warning', data.Reason, 'warning');

        },
            error => console.log(error));


    }
    AnyUpdatesRequiredBool: boolean = false;
    AnyUpdatesRequiredChange() {
        if (this.leg.AnyUpdatesRequired.value == 'Yes') {
            this.AnyUpdatesRequiredBool = true;
        }
        else {
            this.AnyUpdatesRequiredBool = false;
        }
    }

    AddEdit: boolean = false;
    AddUpdate() {
        this.AddEdit = true;
        this.Updatepage = true;
        this.nexT_HEARING_FILE_UPLOAD = true
        this.NexthearingArr.push(this.formBuilder.group({
            Sno1: [null, Validators.required],
            Status1: [null, Validators.required],
            GmRemarks1: [null, Validators.required],
            AnyUpdatesRequired1: [null, Validators.required],
            NexthearingDate1: [null, Validators.required],
            NextHearingFile1: [null],
            Flag: [null],
        }));
    }
    RemoveUpdate(index) {
        this.NexthearingArr.removeAt(index);
    }
    LCEdit: boolean = false;
    NHDEdit: boolean = false;
    Updatepage: boolean = false;
    TrxId: any;
    updatess:any;
    EditClick(event) {
        debugger;
        //snO1

        this.AddEdit = false;
        this.NexthearingArr.clear();
        if(this.NexthearingArr.length == 0)
        {
            this.AddUpdate();
        }
        this.Updatepage = false;
        this.LCEdit = true;
        this.NHDEdit = true;
        this.LegalModal.show();
        this.TrxId = event.node.data.trX_ID;
        this.leg.section.patchValue(event.node.data.sectioN_NAME);
        this.leg.CaseNo.patchValue(event.node.data.casE_NO);
        this.leg.NameOfTheCourt.patchValue(event.node.data.namE_OF_THE_COURT);
        this.leg.petitioner.patchValue(event.node.data.petitioner);
        this.leg.respondent.patchValue(event.node.data.respondent);
        this.leg.SubjectInBrief.patchValue(event.node.data.subjecT_IN_BRIEF);
        this.leg.orders.patchValue(event.node.data.orders);
        this.leg.ImperiumOrderIssuedFlag.patchValue(event.node.data.interiM_OI_YES_NO);
        this.leg.ImperiumOrderIssuedDetail.patchValue(event.node.data.interiM_OI_YES_DETAILS);
        this.leg.StatusOfInteriumOrdersImplemented.patchValue(event.node.data.statuS_IO_IMPLEMENTED);
        this.leg.StatusOfInteriumOrdersChallenged.patchValue(event.node.data.statuS_IO_CHALLENGED);
        this.leg.DateOfLastPostingOfCase.patchValue(event.node.data.datE_LPC);
        this.leg.status.patchValue(event.node.data.status);
        this.leg.ImperiumOrderIssuedDocument.patchValue(event.node.data.interiM_OI_DOCUMENT_PATH);
        this.leg.StatusOfInteriumOrdersDocument.patchValue(event.node.data.statuS_IO_DOCUMENT_PATH);
        this.leg.CounterAffidavitFiledFlag.patchValue(event.node.data.counteR_AFFIDAVIT_FILED);
        this.leg.CounterAffidavitFiledDate.patchValue(event.node.data.counteR_AFFIDAVIT_DATE);
        this.leg.CounterAffidavitFiledDocument.patchValue(event.node.data.counteR_AFFIDAVIT_DOCUMENT);
        if (event.node.data.namE_OF_THE_COURT != "HC of AP" && event.node.data.namE_OF_THE_COURT != "Supreme Court") {
            this.leg.NameOfTheCourtOther.patchValue(event.node.data.namE_OF_THE_COURT);
        }
        this.leg.CaseCategory.patchValue(event.node.data.casE_CATEGORY);
        this.leg.FiledDate.setValue(event.node.data.fileD_DATE);
        this.leg.OrderCopy.patchValue(event.node.data.ordeR_COPY);
        this.leg.AnyUpdatesRequired.patchValue(event.node.data.anY_UPDATES_REQUIRED);
        this.leg.NexthearingDate.patchValue(event.node.data.anY_UPDATES_REQUIRED_DATE);
        this.leg.GmRemarks.patchValue(event.node.data.gM_REMARKS);
        //event.node.data.statuS_IO_DOCUMENT_PATH;
        if(event.node.data.anY_UPDATE_REQUIRED_01.includes('No'))
        {
            this.updatess = 'n';
        }
        let length = event.node.data.nexT_HEARING_DATE_01.split('||').length;
        // this.nexT_HEARING_FILE_UPLOAD = false;

        this.nexT_HEARING_FILE_UPLOAD = event.node.data.nexT_HEARING_FILE_UPLOAD_01 == 1 ? true : false;

        if (length >= 1) {
            for (let i = 0; i < length; i++) {
                this.NexthearingArr.push(this.formBuilder.group({
                    Sno1: [null, Validators.required],
                    Status1: [null, Validators.required],
                    GmRemarks1: [null, Validators.required],
                    AnyUpdatesRequired1: [null, Validators.required],
                    NexthearingDate1: [null, Validators.required],
                    NextHearingFile1: [null],
                    Flag: [null],
                }));
                this.NexthearingArr.controls[i].patchValue({
                    Sno1: event.node.data.snO1.split('||')[i],
                    Status1: event.node.data.statuS_01.split('||')[i],
                    GmRemarks1: event.node.data.gM_REMARKS_01.split('||')[i],
                    AnyUpdatesRequired1: event.node.data.anY_UPDATE_REQUIRED_01.split('||')[i],
                    NexthearingDate1: event.node.data.nexT_HEARING_DATE_01.split('||')[i] == 'undefined-ed-ed'?'':event.node.data.nexT_HEARING_DATE_01.split('||')[i],
                    NextHearingFile1: event.node.data.nexT_HEARING_FILE_UPLOAD_01.split('||')[i],
                    Flag: event.node.data.updatE_FLAG.split('||')[i],
                });
            }
        }
        else {
            this.NexthearingArr.push(this.formBuilder.group({
                Sno1: [null, Validators.required],
                Status1: [null, Validators.required],
                GmRemarks1: [null, Validators.required],
                AnyUpdatesRequired1: [null, Validators.required],
                NexthearingDate1: [null, Validators.required],
                NextHearingFile1: [null],
                Flag: [null],
            }));
        }


        this.nexT_HEARING_FILE = event.node.data.nexT_HEARING_FILE_UPLOAD_01;
    }

    nexT_HEARING_FILE_UPLOAD: boolean = false
    nexT_HEARING_FILE: any;
    LegalDocClickEdit(i) {
        debugger

        if (i == 1) {

            if (this.nexT_HEARING_FILE != null || this.nexT_HEARING_FILE != " ") {
                this.decryptFile1(this.nexT_HEARING_FILE);
            }
            else {

                Swal.fire('No file exist!');
            }
        }
        else {
            this.nexT_HEARING_FILE_UPLOAD = true;
        }



    }


    Update() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "52";
        req.TYPEID = "108";

        let SNoList: string[] = [];
        let StatusList: string[] = [];
        let GmRemarksList: string[] = [];
        let AnyUpdatesList: string[] = [];
        let NextHearingList: string[] = [];
        let UploadFile: string[] = [];
        let FlagList: string[] = [];
        for (let i = 0; i < this.NexthearingArr.length; i++) {
            SNoList.push(this.NexthearingArr.value[i].Sno1);
            StatusList.push(this.NexthearingArr.value[i].Status1);
            GmRemarksList.push(this.NexthearingArr.value[i].GmRemarks1);
            AnyUpdatesList.push(this.NexthearingArr.value[i].AnyUpdatesRequired1);
            NextHearingList.push(this.datef.format(this.NexthearingArr.value[i].NexthearingDate1));
            UploadFile.push(this.NexthearingArr.value[i].NextHearingFile1);
            FlagList.push('1');
        }
        req.INPUT_01 = GmRemarksList.join('||');
        req.INPUT_02 = StatusList.join('||');
        req.INPUT_03 = AnyUpdatesList.join('||');
        req.INPUT_04 = NextHearingList.join('||');
        req.INPUT_05 = UploadFile.join('||');
        req.INPUT_06 = SNoList.join('||');
        req.INPUT_08 = FlagList.join('||');
        req.INPUT_07 = this.TrxId;

        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.LegalModal.hide();
                Swal.fire("success", "Data Updated Successfully", "success");
                this.GetDetails();
            }
            else {
                Swal.fire('warning', data.StatusMessage, 'warning');
            }
        },
            error => console.log(error));
    }

        downloadPDF() {

        debugger
        const jsPDF = require('jspdf').jsPDF;
        var doc = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            //: [240, 420]
        });
        doc.autoTable({
            html: '#example', styles: {
                textColor: [0, 0, 0],
                fontSize: 6,
                fontStyle: 'normal',
                overflow: 'linebreak',
                lineWidth: 0.2,
                halign: 'center'
            },
            columnStyles: {
                0: { cellWidth: 5 },
                1: { cellWidth: 15 },
                2: { cellWidth: 15 },
                3: { cellWidth: 15 },
                4: { cellWidth: 15 },
                5: { cellWidth: 20 },
                6: { cellWidth: 35 },
                7: { cellWidth: 10 },
                8: { cellWidth: 10 },
                9: { cellWidth: 12 },
                10: { cellWidth: 35 },
                11: { cellWidth: 10 },
                12: { cellWidth: 13 },

            },
            didParseCell: function (data) {
                if (data.row.index === 0) {
                    data.cell.styles.fontStyle = 'bold';
                    data.cell.styles.fontSize = 20;
                    data.cell.styles.halign = 'center';
                    data.cell.styles.lineWidth = 0;
                }
                if (data.row.index === 1) {
                    data.cell.styles.fontSize = 15;
                    data.cell.styles.halign = 'center';
                    data.cell.styles.lineWidth = 0;
                }
                if (data.row.index === 2) {
                    data.cell.styles.fontSize = 12;
                    data.cell.styles.halign = 'center';
                    data.cell.styles.lineWidth = 0;
                }
                if (data.row.index === 3) {
                    data.cell.styles.fontStyle = 'bold';
                    data.cell.styles.fontSize = 7;
                    data.cell.styles.halign = 'center';
                }
                if (data.row.index > 3) {
                    data.cell.styles.fontSize = 6;
                    data.cell.styles.halign = 'center';
                }
            },
        });
        doc.save('table.pdf');
    }
}
