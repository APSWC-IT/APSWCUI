import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup} from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-todolist',
    templateUrl: './todolist.component.html',
    styleUrls: ['./todolist.component.css']
})
export class todolistComponent implements OnInit {
    LogUserId: string = sessionStorage.getItem("logUserCode");
    logUserName: string = sessionStorage.getItem("logUserCode");
    logUserrole: string = sessionStorage.getItem("logUserrole");
    logUsersection: string = sessionStorage.getItem("logUserSectionID");
    logUserDesignation:string = sessionStorage.getItem("logUserDesigName");
    DesignationList: string;
    NDTcirculation: number;
    constructor(
        private formBuilder: FormBuilder,
        private service: CommonServices,
        private router: Router,
        private spinnerService: NgxSpinnerService,
        private datef: CustomDateParserFormatter
    ) 
    {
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
        this.todolistForm = this.formBuilder.group({
            Section: [null],
            Subject: [null],
            natureofwork: [null],
            duedate: [null],
            status: [null],
            remarks: [null]
        });
        this.LoadSection();
        this.GetDetails();
        if(this.logUserDesignation == "General Manager" || this.logUserDesignation == "Secretary" || this.logUserDesignation == "Executive Engineer" || this.logUserDesignation == "GENERAL MANAGER IC" || this.logUserDesignation == "SECRETARY INCHARGE" || this.logUserDesignation == "Executive Engineer Incharge")
        {
            this.GmBool = true;
        }
        if(this.logUserDesignation == "VC & MD" || this.logUserName == "APSWC0007" || this.logUserName == "APSWC0599")
        {
            this.MdBool = true;
        }
    }
    MdBool:boolean;
    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 50, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: 'Section', width: 170, field: 'section' },
        { headerName: 'Subject', width: 170, field: 'subject' },
        { headerName: 'Nature Of Work', width: 170, field: 'naturE_OF_WORK' },
        { headerName: 'Due Date for Completion', width: 170, field: 'duE_DATE' },
        { headerName: 'Status', width: 170, field: 'status' },
        { headerName: 'Remarks by Funcional Head', width: 170, field: 'remarks' },
        {
            headerName: 'Action', width: 100, onCellClicked: this.editClick.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue">Edit</u>';
            }
        },
    ];
    frameworkComponents: any;
    public defaultColDef;
    pdfbtn: boolean;
    showloader: boolean = false;
    todolistForm: FormGroup;
    isSubmit: boolean = false;
    public components;
    gridApi: any;
    gridColumnApi: any;
    @ViewChild('todolistModal') public todolistModal: ModalDirective;
    get TD() { return this.todolistForm.controls; }

    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData();
    }
    Submit(i) {
        debugger;
        if (this.TD.Section.value == null || this.TD.Section.value == '') {
            Swal.fire('Please select section');
            return;
        }
        if (this.TD.Subject.value == null || this.TD.Subject.value == '') {
            Swal.fire('Please enter subject');
            return;
        }
        if (this.TD.natureofwork.value == null || this.TD.natureofwork.value == '') {
            Swal.fire('Please enter nature of work');
            return;
        }
        if (this.TD.duedate.value == null || this.TD.duedate.value == '') {
            Swal.fire('Please select due date for completion');
            return;
        }
        if (this.TD.status.value == null || this.TD.status.value == '') {
            Swal.fire('Please select status');
            return;
        }
        const req = new InputRequest();
        if(i == 'save')
        {
            req.DIRECTION_ID = "59";
            req.TYPEID = "103";
            req.INPUT_01 = this.TD.Section.value;
            req.INPUT_02 = this.TD.Subject.value;
            req.INPUT_03 = this.TD.natureofwork.value;
            req.INPUT_04 = this.datef.format(this.TD.duedate.value);;
            req.INPUT_05 = this.TD.status.value;
        }
        else if(i == 'update')
        {
            req.DIRECTION_ID = "59";
            req.TYPEID = "104";
            req.INPUT_01 = this.TrxId
            req.INPUT_02 = this.TD.natureofwork.value;
            req.INPUT_03 = this.datef.format(this.TD.duedate.value);;
            req.INPUT_04 = this.TD.status.value;
            req.INPUT_05 = this.TD.remarks.value;
        }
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
                this.todolistModal.hide();
                this.todolistForm.reset();
                this.GetDetails();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));
    }
    ToDolist: any;
    GetDetails() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "59";
        req.TYPEID = "TODO_LIST";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.ToDolist = data.Details;
                this.gridApi.setRowData(this.ToDolist);
            }
        },
            error => console.log(error));
    }
    Add() {
        this.todolistModal.show();
        this.todolistForm.reset();
        this.editbool = false;
    }
    TDClose() {
        this.todolistModal.hide();
        this.todolistForm.reset();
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
    editbool:boolean=false;
    TrxId:any;
    GmBool:boolean;
    editClick(event)
    {
        this.editbool = true;
        this.todolistModal.show();
        this.TrxId = event.node.data.trX_ID;
        this.TD.Section.patchValue(event.node.data.section);
        this.TD.Subject.patchValue(event.node.data.subject);
        this.TD.natureofwork.patchValue(event.node.data.naturE_OF_WORK);
        this.TD.duedate.setValue(this.datef.parse2(event.node.data.duE_DATE));
        //this.TD.duedate.setValue(this.datef.parse(event.node.data.duE_DATE));
        //this.TD.duedate.patchValue(event.node.data.duE_DATE);
        this.TD.status.patchValue(event.node.data.status);
        this.TD.remarks.patchValue(event.node.data.remarks);
    }
    Downloadpdf() {  
        const req = new InputRequest(); 
        req.DIRECTION_ID = "59";
        req.TYPEID = "TODO_LIST";
        this.showloader = true;
        this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
          this.showloader = false;
          if (data.Status == "Success") {
            var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
            var l = document.createElement('a');
            l.href = window.URL.createObjectURL(b);
            l.download = "ToDoList" + ".pdf";
            document.body.appendChild(l);
            l.click();
            document.body.removeChild(l);
          }
          else
          
            Swal.fire('warning', data.Reason, 'warning');  
        },
          error => console.log(error)); 
    }
}
