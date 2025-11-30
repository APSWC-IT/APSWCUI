import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { AgGridAngular } from 'ag-grid-angular';
// import { ClientSideRowModelModule } from 'ag-grid-community';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ModalModule } from 'ngx-bootstrap/modal';
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import Swal from 'sweetalert2';
import { CustomDateParserFormatter } from '../../custome-directives/dateformat';
import { InputRequest } from '../../Interfaces/employee';
import { CommonServices } from '../../Services/common.services';

@Component({
    selector: 'app-apwos-transaction-details',

    templateUrl: './apwos-transaction-details.component.html',
    styleUrls: ['./apwos-transaction-details.component.css']
})
export class ApwosTransactionDetailsComponent {
    logUserrole: string = sessionStorage.getItem("logUserrole");
    logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
    isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
    logUserName: string = sessionStorage.getItem("logUserCode");
    isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
    workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
    logUserworkLocationtype = sessionStorage.getItem("logUserworkLocationtype");

    wroklocationname = sessionStorage.getItem("logUserworkLocationName");
    IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
    IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
    IsPerView: string = sessionStorage.getItem("IsPerView");

    public defaultColDef;
    public components;
    gridApi: any;
    gridColumnApi: any;
    showloader: boolean = false;
    transactiondetailsdata: any = [];
    whlist: any[];
    WHTypelist: any[] = [];
    isdiv: boolean = false;

    apwosForm1: FormGroup;
    constructor(
        private formBuilder: FormBuilder,
        private service: CommonServices,
        private router: Router,
        private spinnerService: NgxSpinnerService,
        private datef: CustomDateParserFormatter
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

    }
    ngOnInit() {
        if (this.logUserworkLocationtype == "Regional") {
            this.isdiv = true;
        }

        this.apwosForm1 = this.formBuilder.group({

            Region: [''],
            WHtype: [''],
            Whname: ['']
        });
        this.getregionlist();
        this.LoadWhDetails('WHTYPE');
        // this.GetDetails();
    }
    get APWOSform1() { return this.apwosForm1.controls; }
    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 50, cellRenderer: 'rowIdRenderer', floatingFilter: false, valueGetter: (params) => params.node.rowIndex + 1, },
        { headerName: 'Region Name', width: 200, field: 'regioN_NAME' },
        { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
        { headerName: 'Transaction Type', width: 200, field: 'transactioN_TYPE' },
        { headerName: 'Token Number', width: 200, field: 'tokeN_ID' },
        { headerName: 'Depositor Name', width: 300, field: 'depositoR_NAME' },
        { headerName: 'Godown No ', width: 300, field: 'godowN_NO' },
        { headerName: 'Compartment No', width: 200, field: 'compartmenT_NO' },
        { headerName: 'Stack No', width: 250, field: 'stacK_NO' },
        { headerName: 'Commodity Name', width: 250, field: 'commoditY_NAME' },
        { headerName: 'Variety Name', width: 200, field: 'varietY_NAME' },
        { headerName: 'Grade Name', width: 200, field: 'gradE_NAME' },
        { headerName: 'Crop Year', width: 200, field: 'croP_YEAR_NAME' },
        { headerName: 'No of Bags', width: 200, field: 'nO_OF_BAGS' },
        { headerName: 'Weight', width: 200, field: 'weight' },
        { headerName: 'Actual Transaction Date', width: 200, field: 'actuaL_TRANSACTION_DATE' },
        { headerName: 'Details Updated In APWOS', width: 200, field: 'detailS_UPDATED_IN_APOWS' },

    ];

    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.transactiondetailsdata);
    }

    Regiontypes: any;
    getregionlist() {
        const req = new InputRequest();
        req.INPUT_01 = "REGIONAL";
        this.showloader = true;
        this.service.postData(req, "GetMasterDetails").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                debugger
                this.Regiontypes = data.Details;
                // if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") {
                //     this.RegBool = true;
                //     this.invform1.Region.patchValue(sessionStorage.getItem("logUserworkLocationCode"));
                //     this.invform.Region.patchValue(sessionStorage.getItem("logUserworkLocationCode"));
                // }
                // else {
                //     this.RegBool = false;
                // }
            }
            else {
                Swal.fire("info", data.StatusMessage, "info");
            }
        },
            error => console.log(error));
    }

    istable: boolean = false;
    LoadWarehouses(val) {
        debugger;
        this.APWOSform1.Whname.setValue(null);
        this.whlist = [];

        this.istable = false;
        this.LoadWhDetails(val);

    }





    LoadWhDetails(val) {
        debugger
        if (this.APWOSform1.Region.value == "ALL" && this.APWOSform1.WHtype.value == "ALL") {
            this.APWOSform1.Whname.patchValue("ALL");

        }
        else if (this.APWOSform1.Region.value != "ALL" && this.APWOSform1.WHtype.value == "ALL") {
            const req = new InputRequest();
            req.DIRECTION_ID = "50";
            req.TYPEID = "REGIONAL_OFFICE";
            req.INPUT_01 = "WAREHOUSE";
            req.INPUT_02 = this.logUserworkLocationtype == "Regional" ? this.workLocationCode : this.APWOSform1.Region.value;
            this.showloader = true;
            this.service.postData(req, "DepartmentReports").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.whlist = data.Details;
                }
            },
                error => console.log(error));
        }
        else if ((this.APWOSform1.Region.value == "ALL" && this.APWOSform1.WHtype.value != "ALL") || val == "WHTYPE") {
            this.showloader = true;
            const req = new InputRequest();
            req.INPUT_01 = val;
            req.INPUT_08 = this.APWOSform1.WHtype.value;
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
        else {
            const req = new InputRequest();
            req.DIRECTION_ID = "58";
            req.TYPEID = "GET_WAREHOUSES";
            req.INPUT_01 = this.logUserworkLocationtype == "Regional" ? this.workLocationCode : this.APWOSform1.Region.value;
            req.INPUT_02 = this.APWOSform1.WHtype.value;
            this.showloader = true;
            this.service.postData(req, "DepartmentReports").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.whlist = data.Details;
                }
            },
                error => console.log(error));
        }
    }




    GetDetails() {
        debugger
        if(this.logUserworkLocationtype != "Regional")
        {
            if (this.APWOSform1.Region.value == "" || this.APWOSform1.Region.value == null) {
                Swal.fire("warning", "Please Select Region Name", "warning");
                return false;
            }
        }
        if (this.APWOSform1.WHtype.value == "" || this.APWOSform1.WHtype.value == null) {
            Swal.fire("warning", "Please Select Warehouse Type", "warning");
            return false;
        }
        if (this.APWOSform1.Whname.value == "" || this.APWOSform1.Whname.value == null) {
            Swal.fire("warning", "Please Select Warehouse Name", "warning");
            return false;
        }
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = this.APWOSform1.Whname.value == "ALL" ? "0" : this.APWOSform1.Whname.value;
        req.INPUT_02 = this.logUserworkLocationtype == "Regional" ? this.workLocationCode : this.APWOSform1.Region.value;
        req.DIRECTION_ID = "64";
        req.TYPEID = "LATE_TRANSACTION_GET";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.transactiondetailsdata = data.Details;

                this.gridApi.setRowData(this.transactiondetailsdata),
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
        a.download = ' APWOS Delay Transaction Details.xls';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        //this.reloadCurrentRoute();
    }



}
