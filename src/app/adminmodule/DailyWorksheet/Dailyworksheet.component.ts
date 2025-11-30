import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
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
// import { event } from 'jquery';
// import * as jsPDF from 'jspdf'; 
// import * as html2canvas from 'html2canvas';
import 'jspdf-autotable';

@Component({
    selector: 'app-Dailyworksheet',
    templateUrl: './Dailyworksheet.component.html',
    styleUrls: ['./Dailyworksheet.component.css']
})
export class DailyworksheetComponent implements OnInit {
    LogUserId: string = sessionStorage.getItem("logUserCode");
    logUserName: string = sessionStorage.getItem("logUserCode");
    logUserrole: string = sessionStorage.getItem("logUserrole");
    logUsersection: string = sessionStorage.getItem("logUserSectionID");

    DesignationList: string;
    NDTcirculation: number;
    constructor(
        private formBuilder: FormBuilder,
        private service: CommonServices,
        private router: Router,
        private spinnerService: NgxSpinnerService,
        private datef: CustomDateParserFormatter,
        private sanitizer: DomSanitizer,
        private http: HttpClient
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
        debugger
        this.LogUserId;
        this.GetForm = this.formBuilder.group({
            type: [null]
        });
        this.worksheeRequestForm = this.formBuilder.group({
            Name: [null, Validators.required],
            Designation: [null, Validators.required],
            EMPId: [null, Validators.required],
            NameoftheSection: [null, Validators.required],
            ReportingOfficer: [null],

            Fileno: [null],
            Section: [null],
            Subject: [null],
            FileCurrentreceived: [null],
            FileCirculatedon: [null],
            FileCirculationtype: [null],
            BriefDescription: [null],

            Filesentto: [null],
            NDTcirculation: [null],
            Remarksifany: [null],
            type: [null]


        });
        this.GetEmployeeDetails();
        this.LoadSection();
        this.GetDetails();
        this.RFF.type.patchValue('File');
        this.typeChange();
    }
    columnDefsF = [
        { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: 'Employee ID', width: 200, field: 'emP_CODE' },
        { headerName: 'Employee Name', width: 200, field: 'emP_NAME' },
        { headerName: 'Designation', width: 200, field: 'designation' },
        { headerName: 'Activity Type', width: 200, field: 'filE_TYPE' },
        { headerName: 'Fileno', width: 200, field: 'filE_NO' },
        { headerName: 'Section Name', width: 200, field: 'namE_OF_THE_SECTION' },
        { headerName: 'Subject', width: 200, field: 'subject' },
        { headerName: 'File/Current Received On', width: 200, field: 'filE_CURRENT_RECIEVED_ON' },
        { headerName: 'File Circulated On', width: 200, field: 'filE_CIRCULATED_ON' },
        { headerName: 'File Circulation Type', width: 200, field: 'filE_CIRCULATION_TYPE' },
        { headerName: 'Brief Description on file/Nature of Work', width: 200, field: 'brieF_DESCRIPTION_ON_FILE' },
        { headerName: 'No of days taken for Circulation of File', width: 200, field: 'nO_OF_DAYS_TAKEN_FOR_CALCULATION_OF_FILE' },
        { headerName: 'Remarks', width: 200, field: 'remarks' },
    ];
    columnDefsT = [
        { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: 'Employee ID', width: 200, field: 'emP_CODE' },
        { headerName: 'Employee Name', width: 200, field: 'emP_NAME' },
        { headerName: 'Designation', width: 200, field: 'designation' },
        { headerName: 'Activity Type', width: 200, field: 'filE_TYPE' },
        { headerName: 'Task Detials', width: 200, field: 'filE_NO' },
        { headerName: 'Section Name', width: 200, field: 'namE_OF_THE_SECTION' },
        { headerName: 'Subject', width: 200, field: 'subject' },
        { headerName: 'Task Initiated On', width: 200, field: 'filE_CURRENT_RECIEVED_ON' },
        { headerName: 'Task Processed On', width: 200, field: 'filE_CIRCULATED_ON' },
        { headerName: 'Task Circulation Type', width: 200, field: 'filE_CIRCULATION_TYPE' },
        { headerName: 'Brief Description on Task/Nature of Work', width: 200, field: 'brieF_DESCRIPTION_ON_FILE' },
        { headerName: 'No of days taken for Circulation of Task', width: 200, field: 'nO_OF_DAYS_TAKEN_FOR_CALCULATION_OF_FILE' },
        { headerName: 'Remarks', width: 200, field: 'remarks' },
    ];
    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: 'Employee ID', width: 200, field: 'emP_CODE' },
        { headerName: 'Employee Name', width: 200, field: 'emP_NAME' },
        { headerName: 'Designation', width: 200, field: 'designation' },
        { headerName: 'Activity Type', width: 200, field: 'filE_TYPE' },
        { headerName: 'File/Task Details', width: 200, field: 'filE_NO' },
        { headerName: 'Section Name', width: 200, field: 'namE_OF_THE_SECTION' },
        { headerName: 'Subject', width: 200, field: 'subject' },
        { headerName: 'File/Task Received On', width: 200, field: 'filE_CURRENT_RECIEVED_ON' },
        { headerName: 'File/Task Circulated On', width: 200, field: 'filE_CIRCULATED_ON' },
        { headerName: 'File/Task Circulation Type', width: 200, field: 'filE_CIRCULATION_TYPE' },
        { headerName: 'Brief Description on (File/Task)/Nature of Work', width: 200, field: 'brieF_DESCRIPTION_ON_FILE' },
        { headerName: 'No of days taken for Circulation of File/Task', width: 200, field: 'nO_OF_DAYS_TAKEN_FOR_CALCULATION_OF_FILE' },
        { headerName: 'Remarks', width: 200, field: 'remarks' },
    ];

    frameworkComponents: any;
    public defaultColDef;
    pdfbtn: boolean;
    showloader: boolean = false;
    worksheeRequestForm: FormGroup;
    GetForm: FormGroup;
    isSubmit: boolean = false;
    public components;
    gridApi: any;
    gridColumnApi: any;
    @ViewChild('worksheeRequestFormModal') public worksheeRequestFormModal: ModalDirective;
    get RFF() { return this.worksheeRequestForm.controls; }
    get GetF() { return this.GetForm.controls; }

    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData();
    }
    Submit() {
        debugger;
        if (this.RFF.Fileno.value == null || this.RFF.Fileno.value == '') {
            Swal.fire('Please enter File No ');
            return;
        }
        if (this.RFF.Section.value == null || this.RFF.Section.value == '') {
            Swal.fire('Please Select Section Name ');
            return;
        }
        if (this.RFF.Subject.value == null || this.RFF.Subject.value == '') {
            Swal.fire('Please enter Subject ');
            return;
        }
        if (this.RFF.FileCurrentreceived.value == null || this.RFF.FileCurrentreceived.value == '') {
            Swal.fire('Please enter File/Current Received on');
            return;
        }
        if (this.RFF.FileCirculatedon.value == null || this.RFF.FileCirculatedon.value == '') {
            Swal.fire('Please enter File Circulated on');
            return;
        }
        if (this.RFF.FileCirculationtype.value == null || this.RFF.FileCirculationtype.value == '') {
            Swal.fire('Please Select File Circulation type ');
            return;
        }
        if (this.RFF.BriefDescription.value == null || this.RFF.BriefDescription.value == '') {
            Swal.fire('Please enter Brief Description on file/Nature of work');
            return;
        }
        if (this.RFF.Filesentto.value == null || this.RFF.Filesentto.value == '') {
            Swal.fire('Please enter File sent to');
            return;
        }
        const req = new InputRequest();
        req.DIRECTION_ID = "59";
        req.TYPEID = "102";
        req.INPUT_01 = this.RFF.Name.value;
        req.INPUT_02 = this.logUserrole;
        req.INPUT_03 = this.RFF.EMPId.value;
        req.INPUT_04 = this.logUsersection;
        //req.INPUT_04 = this.RFF.NameoftheSection.value;
        req.INPUT_05 = this.reportingId;
        req.INPUT_06 = this.validateInput(this.RFF.Fileno.value).toString()
//        req.INPUT_06 = this.RFF.Fileno.value;
        req.INPUT_07 = this.RFF.Section.value;
        req.INPUT_08 = this.RFF.Subject.value;
        req.INPUT_09 = this.RFF.FileCurrentreceived.value;
        req.INPUT_10 = this.RFF.FileCirculatedon.value;
        req.INPUT_11 = this.RFF.FileCirculationtype.value;
        req.INPUT_12 = this.RFF.BriefDescription.value;
        req.INPUT_13 = this.RFF.Filesentto.value;
        req.INPUT_14 = this.RFF.NDTcirculation.value;
        req.INPUT_15 = this.RFF.Remarksifany.value;
        req.INPUT_16 = this.RFF.type.value;
        this.showloader = true;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            debugger
            if (data.statusCode == "401") {
                Swal.fire('warning', 'UnAuthorized User', 'warning');
                this.router.navigate(['/Login']);
                return;
            }
            if (data.StatusCode == "100") {
                Swal.fire('success', 'Submitted Successfully', 'success');
                this.worksheeRequestFormModal.hide();
                this.worksheeRequestForm.reset();
                this.GetDetails();
                this.GetEmployeeDetails();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));
    }
    RequestFormlist: any;
    GetDetails() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "59";
        req.TYPEID = "DAILY_WORKSHEET";
        if(this.GetF.type.value != '')
        {
            req.INPUT_01 = this.GetF.type.value;
        }
        this.RequestFormlist = [];
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.RequestFormlist = data.Details;
                this.gridApi.setRowData(this.RequestFormlist),
                this.spinnerService.hide();
                this.GetEmployeeDetails();
            }
        },
            error => console.log(error));
    }


    Add() {
        debugger;
        // this.worksheeRequestForm.reset();


        this.RFF.Designation.patchValue(sessionStorage.getItem("logUserDesigName"));

        this.RFF.Name.patchValue(sessionStorage.getItem("EmployeeName"));
        this.RFF.EMPId.patchValue(sessionStorage.getItem("logUserName") == null || sessionStorage.getItem("logUserName") == 'null' ? "" : sessionStorage.getItem("logUserName"));
        this.RFF.NameoftheSection.patchValue(sessionStorage.getItem("logUserSectionName") == "null" ? "" : sessionStorage.getItem("logUserSectionName"));


        this.RFF.ReportingOfficer.patchValue(this.reportingName);

        this.worksheeRequestFormModal.show();
    }
    RFFClose() {
        this.worksheeRequestFormModal.hide();
        this.worksheeRequestForm.reset();
    }
    minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }
    reportingId: any;
    reportingName: any;
    GetEmployeeDetails() {

        const req = new InputRequest();
        req.INPUT_01 = this.logUserName;
        this.service.postData(req, "GetEmployeeDetails").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                const empdata = data.Details[0];
                if (empdata) {

                    this.reportingId = data.Details[0].reportinG_OFFICER;
                    this.reportingName = data.Details[0].reportinG_OFFICER_NAME;
                    // this.RFF.ReportingOfficer.setValue(data.Details[0].reportinG_OFFICER);


                }
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');

        },
            error => console.log(error));


    }




    GetNoOfdays() {
        debugger
        const req = new InputRequest();
        req.INPUT_01 = this.RFF.FileCurrentReceived.value;
        req.INPUT_02 = this.RFF.FileCirculatedOn.value;
        //req.INPUT_03 = this.FFCL.LeaveDay.value;
        req.INPUT_04 = sessionStorage.getItem("logUserworkLocationName");
        req.CALL_SOURCE = "WEB";
        req.USER_NAME = this.logUserName;
        this.showloader = true;
        this.service.postData(req, "GetNoOfDays").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                let result = data.Details[0];
                if (result.nO_OF_DAYS != null && result.nO_OF_DAYS != "" && result.nO_OF_DAYS > 0) {
                    this.RFF.NDTcirculation.patchValue(result.nO_OF_DAYS.toString());
                }
                else {
                    this.RFF.NDTcirculation.patchValue('0');
                    Swal.fire('warning', "Error in Get NoDays...!", 'warning');
                }
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');
        },
            error => console.log(error));
    }



    sections: any[];
    LoadSection() {
        this.spinnerService.show();
        const req = new InputRequest();
        req.DIRECTION_ID = "50";
        req.TYPEID = "SECTION_GET";
        req.INPUT_01 = "HEAD_OFFICE";
        this.showloader = true;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.sections = data.Details;
            }
        },
            error => console.log(error));
    }
    EmpIdListLeave: any[];
    LoacEmployees() {
        this.spinnerService.show();
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "50";
        req.TYPEID = "REGIONAL_OFFICE";
        req.INPUT_01 = "HEAD_OFFICE";
        req.INPUT_02 = this.RFF.Section.value;
        req.INPUT_03 = "0";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.EmpIdListLeave = data.Details;
            }
        },
            error => console.log(error));
    }

    onDateChange() {
        debugger;
        const { FileCurrentreceived, FileCirculatedon } = this.worksheeRequestForm.value;
        const startDate = new Date(FileCurrentreceived);
        const endDate = new Date(FileCirculatedon);
        if (startDate > endDate) {
            Swal.fire("Warning", "The File Current received Date must be greater than or equal to the File Circulated On Date", "warning");
            this.worksheeRequestForm.patchValue({
                FileCurrentreceived: null,
                FileCirculatedon: null,
            });
            return false;
        } 
        else {
            this.calculateDays(FileCurrentreceived, FileCirculatedon);
        }
    }
    numberOfDays: number; 
    calculateDays(FileCurrentreceived: string, FileCirculatedon: string) {
        debugger;
        if (FileCurrentreceived && FileCirculatedon) {
            const oneDay = 24 * 60 * 60 * 1000;
            const start = new Date(FileCurrentreceived).getTime();
            const end = new Date(FileCirculatedon).getTime();
            const diffInTime = end - start;
            this.numberOfDays = Math.round(diffInTime / oneDay) + 1;
            this.RFF.NDTcirculation.patchValue(this.numberOfDays)
        } else {
            this.numberOfDays = 0;
        }
    }
    FTD:any;
    FromDate:any;
    ToDate:any;
    BDN:any;
    SentTo:any;
    CirculationType:any;
    NoOfDays:any;
    typeChange()
    {
        if(this.RFF.type.value == 'Task')
        {
            this.FTD = "Task Details";
            this.FromDate = "Task on";
            this.ToDate = "Task Initiated on";
            this.BDN = "Brief Description on Task/Nature of Work";
            this.SentTo = "Task Sent to";
            this.CirculationType = "Task Circulation Type";
            this.NoOfDays = "No of Days taken for Circulation of Task";
            this.RFF.FileCirculationtype.patchValue("Manual");
        }
        else if(this.RFF.type.value == 'File')
        {
            this.FTD = "File Number"
            this.FromDate = "File Received on";
            this.ToDate = "File Circulated on";
            this.BDN = "Brief Description on File/Nature of Work";
            this.SentTo = "File Sent to";
            this.CirculationType = "File Circulation Type";
            this.NoOfDays = "No of Days taken for Circulation of File";
            this.RFF.FileCirculationtype.patchValue("");
        }
    }
    typemain()
    {
        this.gridApi.setRowData([]);
    }
    
    maxDate:any;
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
                this.maxDate = data.Details[0].currdate.split('-').reverse().join('-');
            } else {
                Swal.fire('warning', data.StatusMessage, 'warning');
            }
        }, error => console.log(error));
    }
    reloadCurrentRoute() {
        let currentUrl = this.router.url;
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this.router.navigate([currentUrl]);
        });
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
        a.download = 'DailyWorkSheet.xls';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.reloadCurrentRoute();
    }



    downloadPDF() {

        debugger
        const jsPDF = require('jspdf').jsPDF;
        var doc = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: [240, 420]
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


    validateInput(data: any) {
        debugger
       
        const regex = /^[a-zA-Z0-9\/,\-_]+$/;

        if (!regex.test(data)) {
            Swal.fire('Error', 'Invalid characters detected! Only alphanumeric, /, ,, -, and _ are allowed.', 'error');
            return null;
        }

        return data;
    }

}


