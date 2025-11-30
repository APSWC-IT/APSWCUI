import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DeleteButtnrenderComponent } from 'src/app/custome-directives/delete-buttnrender/delete-buttnrender.component';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';

@Component({
    selector: 'app-DepositorReceiptIn',
    templateUrl: './DepositorReceiptIn.component.html',
    styleUrls: ['./DepositorReceiptIn.component.css']
})
export class DepositorReceiptInComponent implements OnInit {
    @ViewChild('agGrid') agGrid: AgGridAngular;
    logUserrole: string = sessionStorage.getItem("logUserrole");
    isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
    logUsercode: string = sessionStorage.getItem("logUserCode");
    workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
    IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
    IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
    IsPerView: string = sessionStorage.getItem("IsPerView");
    logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

    showloader: boolean = false;
    isSubmit: boolean = false;
    DepForm: FormGroup;
    ConForm: FormGroup;
    public defaultColDef;

    columnDefs = [
        { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
        {
            headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue">' + params.value + '</u>';
            },
            tooltipField: "TokenId", headerTooltip: "Token Id"
        },
        { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
        { headerName: 'Depositor Name', width: 200, field: 'name' },
        { headerName: 'Reservation ID', width: 180, field: 'bookinG_ID' },
        { headerName: 'Commodity Group', width: 180, field: 'commoditY_GROUP' },
        { headerName: 'Commodity Name', width: 200, field: 'commodity' },
        { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },
        { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true }

        // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME'},
        // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS' }


    ];

    DepositorrowData = [];

    dipositors: any = [];
    transports: any = [];
    gridColumnApi: any = [];
    gridApi: any = [];
    frameworkComponents: any;
    public components;
    selbookids: string = "";
    seldepids: string = "";
    isTable: boolean = false;
    tokens: any = [];
    public rowseledted: object;

    @ViewChild('ConformModalG') public ConformModalG: ModalDirective;

    constructor(private router: Router, private service: CommonServices, private formBuilder: FormBuilder,
        private datef: CustomDateParserFormatter) {
        if (!this.logUserrole || this.isPasswordChanged == "0") {
            this.router.navigate(['/Login']);
            return;
        }

        this.ConForm = this.formBuilder.group({


        });

        this.DepForm = this.formBuilder.group({
            MOTransport: [null, Validators.required],
            VehicleNo: ['', Validators.required],
            TruckType: [''],
            WaybillNo: ['', Validators.required],
            hours: ['', Validators.required],
            minutes: ['', Validators.required],
            ampm: ['', Validators.required],

        });

        this.components = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };


        //Weighment In start
        this.frameworkComponentsWeighmentIn = {
            buttonRendererWeighmentIn: DeleteButtnrenderComponent,
        }

        this.ConFormWeighmentIn = this.formBuilder.group({

        });

        this.DepFormWeighmentIn = this.formBuilder.group({
            //TokenNo: [null, Validators.required],
            VWeight: ['', Validators.required],
            wWeight: [''],
        });

        this.defaultColDefWeighmentIn = {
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

        this.componentsWeighmentIn = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };
        //Weighment In end



        //Dumping Start
        this.frameworkComponentsDumping = {
            buttonRendererDumping: DeleteButtnrenderComponent,
        }

        this.DepFormDumping = this.formBuilder.group({
            GodownName: [null, Validators.required],
            CompartmentName: [null, Validators.required],
            NoOfBags: ['', Validators.required],
            gunnyweight: ['', Validators.required],
        });

        this.defaultColDefDumping = {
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

        this.componentsDumping = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };
        //Dumping End


        //Weighment Out Start
        this.frameworkComponentsWeighmentOut = {
            buttonRendererWeighmentOut: DeleteButtnrenderComponent,
        }

        this.WehoutFormWeighmentOut = this.formBuilder.group({
            //Tknid: [null, Validators.required],
            TarWeight: ['', Validators.required],
            EmptyBagsWeight: ['', Validators.required],
            ConsignmentNo: [''],
            ConsignmentD: [null],
            ConsignmentT: [null, Validators.required],
            ConsignmentS: [null, Validators.required],
            Consignment: ['', Validators.required],
            grswght: [''],
            Netwght: [''],
            Commowght: [''],
            wWeight: [''],
            wWeight1: [''],
        });

        this.defaultColDefWeighmentOut = {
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

        this.componentsWeighmentOut = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };
        //Weighment Out End

        //Gate out pass start
        this.defaultColDefGateoutPass = {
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
        this.componentsGateoutPass = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };

        this.DepFormGateoutPass = this.formBuilder.group({
            //TokenNo: [null, Validators.required],
            MOT: [''],
            VehicleNO: [''],
            TruckType: [''],
            hours: ['', Validators.required],
            minutes: ['', Validators.required],
            ampm: ['', Validators.required],
        });
        //Gate out pass end

        //Quality Examination Start


        this.frameworkComponentsQualityExamination = {
            buttonRendererQualityExamination: DeleteButtnrenderComponent,
        }


        this.defaultColDefQualityExamination = {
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

        this.componentsQualityExamination = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };

        this.QualtyFormQualityExamination = this.formBuilder.group({
            //Tknid: [null, Validators.required],
            //DepositorName: [null, Validators.required],
            commoditygroup: ['', Validators.required],
            //commodity: [null, Validators.required],
            grade: [null, Validators.required],
            Variety: [null, Validators.required],
            CropYear: [null, Validators.required],
            Comisurancevalue: ['', Validators.required],
            QLDate: [null],
            Category: [''],
            IsActpt_reject: [''],
            reject_rmks: [''],
            Qparms: new FormArray([
                this.formBuilder.group({
                    PramID: ['', Validators.required],
                    PramName: ['', Validators.required],
                    pramvalue: ['', Validators.required],
                    pramentervalue: [''],


                })
            ])

        });


        //Quality Examination End

        //Quantity Examination start

        this.frameworkComponentsQuantityExamination = {
            buttonRendererQuantityExamination: DeleteButtnrenderComponent,
        }

        this.defaultColDefQuantityExamination = {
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

        this.componentsQuantityExamination = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };

        this.DepFormQuantityExamination = this.formBuilder.group({
            NoOfBags: ['', Validators.required],
            ABagWeight: ['', Validators.required],
            AvgBagWeight: ['', Validators.required],
            DiffBagWeight: [null, Validators.required],
            SourceOfReceipt: ['', Validators.required],
            CropYear: [''],
            NameConsignor: ['', Validators.required],
            ConOfBags: [null, Validators.required],
            QEDate: [null],
            ackno: ['', Validators.required],
            Ispart: ['', Validators.required],
            PBagWeight: [''],
            flowtype: [''],
            cw: [''],
            dcw: [''],
            ncw: [''],
        });

        this.QtyFormQuantityExamination = this.formBuilder.group({
            bags: this.formBuilder.array([
                this.formBuilder.group({
                    BagWeight: ['', Validators.required],
                    From: ['1', Validators.required],
                    To: ['', Validators.required],


                })
            ])
        });




        this.QuantityCheckQuantityExamination = this.formBuilder.group({
            records: this.formBuilder.array([
                this.formBuilder.group({
                    ABagWeight: ['', Validators.required],



                })
            ])
        });

        //Quantity Examination End

        //stack in start

        this.frameworkComponentsStackIn = {
            buttonRendererStackIn: DeleteButtnrenderComponent,
        }


        this.defaultColDefStackIn = {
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

        this.componentsStackIn = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };

        this.DepFormStackIn = this.formBuilder.group({
            CommodityCode: [''],
            TokenNo: [''],
            CommodityName: [''],
            DepositorName: [''],
            ContractType: [''],
            MOT: [''],
            VehicleNO: [''],
            HTCompanyName: [null],
            ServiceName: [null],
            BagWeight: [''],
            ServicePrice: [null],
            MarketValue: [null],
            ackno: [''],
            GunnyBags: [''],
            SEDate: [null],
            WRDate: [null],
            rno: [''],
            stackings: new FormArray([
                this.formBuilder.group({
                    GodownName: [null, Validators.required],
                    GodownNameD: [null],
                    CompartmentNameD: [null],
                    CompartmentName: [null, Validators.required],
                    StackType: [null, Validators.required],
                    StackName: [null, Validators.required],
                    BagsCnt: ['', Validators.required],
                    EWeight: ['', Validators.required],
                    VWeight: [''],
                })
            ])
        });

        //stack in end

    }
    //ConformModal
    toggleCollapse(collapseId: string) {
        this.activeCollapse = this.activeCollapse === collapseId ? '' : collapseId;
        if(collapseId == 'collapse1')
        {
            this.LoadTrasnport();
        }
        else if(collapseId == 'collapse2')
        {
            this.depWeighmentIn.wWeight.setValue("0");
        }
        else if(collapseId == 'collapse3')
        {
            
        }
        else if(collapseId == 'collapse4')
        {
            this.depWeighmentOut.wWeight.setValue("0");
            this.depWeighmentOut.wWeight1.setValue("0");
            this.LoadMillerListWeighmentOut();
        }
        else if(collapseId == 'collapse5')
        {
            
        }
        else if(collapseId == 'collapse6')
        {
        }
        else if(collapseId == 'collapse7')
        {
         
            this.isTableQuantityExamination = true;
            this.depQuantityExamination.NoOfBags.setValue('0');
            //this.depQuantityExamination.flowtype.patchValue('20');
            this.depQuantityExamination.flowtype.patchValue('10');
            this.LoadMillerListQuantityExamination();
            this.PreviousDateQuantityExamination();   
        }
        else if(collapseId == 'collapse8')
        {
            this.LoadGodownsStackIn();
            this.LoadStackTypesStackIn();
            this.LoadHTCompanyServicesStackIn();
            this.PreviousDateQuantityExamination();
        }
    }
    ngOnInit(): void {
        this.toggleCollapse('collapse1');
        
        let now: Date = new Date();
        let currdate = now.getFullYear() + "-" + (now.getMonth() + 1) + "-" + now.getDate();
        //this.dep.GInDate.setValue(currdate);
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


        //weighment in

        //dumping

        //weighment out


        //quantity examination



        //stack in start

        //this.PreviousDateStackIn();
        this.getTime();
    }

    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        //params.api.setRowData(this.DepositorrowData);
        //this.gridApi.sizeColumnsToFit();
        this.LoadTokens()
    }

    LoadTokens() {
        this.tokens = [];
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }
        this.tokens = [];
        this.service.postData(obj, "GetReceiptInTokens").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.tokens = data.Details;
                this.gridApi.setRowData(this.tokens);
            }
            else {

                console.log(data.StatusMessage);
                this.gridApi.setRowData(this.tokens);

            }
        },
            error => console.log(error));
    }

    token: any;
    makeCellClicked(event) {
        if (this.IsPerAdd == "1") {
            this.dep.MOTransport.setValue(null);
            this.dep.VehicleNo.setValue('');
            this.dep.WaybillNo.setValue('');
            if (event.node.selected == true) {
                this.rowseledted = {};
                this.isTable = true;

                this.rowseledted = event.node.data;
                this.token = "";
                this.token = event.node.data.tokeN_ID;

            }
        }
        this.Loadhoursminutes();


    }


    onSelectionChanged(event) {
        var rowCount = event.api.getSelectedNodes().length;
        //window.alert('selection changed, ' + rowCount + ' rows selected');
    }

    get dep() { return this.DepForm.controls; }
    get dep1() { return this.ConForm.controls; }


    getSelectedRows(): void {
        const selectedNodes = this.agGrid.api.getSelectedNodes();
        const selectedData = selectedNodes.map(node => node.data);
        this.selbookids = selectedData.map(node => `${node.bookinG_ID}`).join(',');
        this.seldepids = selectedData.map(node => `${node.registereD_ID}`).join(',');
    }

    LoadDepositorList() {
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }

        this.service.postData(obj, "GetSpaceReservationDetails").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.dipositors = data.Details;
                this.gridApi.setRowData(this.dipositors);
            }
            else
                this.gridApi.setRowData(this.dipositors);

        },
            error => console.log(error));
    }

    LoadTrasnport() {
        this.showloader = true;
        this.service.getData("GetTransportDetails").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.transports = data.Details;
            }
        },
            error => console.log(error));
    }

    SaveGateInDetails(stype) {

        const savetype: string = stype;

        //this.getSelectedRows();
        this.isSubmit = true;

        // stop here if form is invalid
        if (this.DepForm.invalid) {
            return false;
        }

        // if (!this.selbookids) {
        //   Swal.fire('warning', "Please Select at least One Depositor", 'warning');
        //   return false;
        // }

        this.showloader = true;
        const req = new InputRequest();
        const rowsleted = this.rowseledted as any;
        req.INPUT_01 = rowsleted.tokeN_ID;//this.dep.TokenNo.value;
        req.INPUT_02 = this.workLocationCode;//wh id
        req.INPUT_03 = this.dep.VehicleNo.value;
        req.INPUT_04 = this.dep.MOTransport.value.split(":")[0]; //this.dep.MOTransport.value;
        req.INPUT_05 = 'LOADED' //this.dep.TruckType.value;
        req.INPUT_06 = "1";//Receipt In
        req.INPUT_07 = rowsleted.bookinG_ID;//Booking id      
        req.INPUT_08 = rowsleted.registereD_ID;//Farmer id
        req.INPUT_09 = rowsleted.registratioN_TYPE;//registration type
        req.INPUT_10 = rowsleted.commodity_id;
        req.INPUT_12 = this.dep.WaybillNo.value;
        req.INPUT_13 = rowsleted.wM_TOKEN_ID;//wagon re-quest id

        req.INPUT_14 = this.dep.hours.value + ":" + this.dep.minutes.value + " " + this.dep.ampm.value;

        //commodity_id
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        console.log(req,'receipt in gov-psu gate in');
        this.service.postData(req, "SaveGateIn").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                Swal.fire('success', "Token : " + rowsleted.tokeN_ID + ", Gate IN Deatils Saved Successfully !!!", 'success');
                if (savetype == 'save')
                    window.location.href = this.service.sidemenuurl + '/GateInnew';
                else
                    //window.location.href = this.service.sidemenuurl + '/WeighmentIn';
                {    
                    this.ConformModalG.hide();
                    this.isTable = false;
                    this.isSubmit = false;
                    this.DepForm.reset();
                    this.LoadTokens();
                    this.LoadTokensWeighmentIn();
                    this.toggleCollapse('collapse2');
                }
                //this.router.navigate(['/WeighmentIn']);

            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');

        },
            error => console.log(error));

    }

    wbn: any; vno: any; Mtp: any;

    type: any;
    confirmation() {
        // this.type="";
        //this.type=stype;
        this.ConformModalG.show();
        this.wbn = this.dep.WaybillNo.value;
        this.vno = this.dep.VehicleNo.value;
        this.Mtp = this.dep.MOTransport.value.split(":")[1];



        const rowsleted = this.rowseledted as any;
        this.git = rowsleted.inserteD_ON.replace("T00:00:00", "") + " " + this.dep.hours.value + ":" + this.dep.minutes.value + " " + this.dep.ampm.value;
    }
    git: any;

    hidepreview() {
        this.ConformModalG.hide();
    }
    Backdtl() {
        this.ConformModalG.hide();
    }








    hourslist: any[];
    minuteslist: any[];
    ampmlist: any[];
    Loadhoursminutes() {

        this.showloader = true;
        const req = new InputRequest();
        req.TYPEID = "NUMBERS_GET";
        req.DIRECTION_ID = "37";

        req.INPUT_01 = "12";
        this.service.postData(req, "SFSP37").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.hourslist = data.Details;
            }
            this.loadminut();
        },
            error => console.log(error));




    }

    loadminut() {

        this.showloader = true;
        const req = new InputRequest();
        req.TYPEID = "NUMBERS_GET";
        req.DIRECTION_ID = "37";
        req.INPUT_01 = "59";
        this.service.postData(req, "SFSP37").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.minuteslist = data.Details;
            }

        },
            error => console.log(error));
    }

    ///Weighment In Start


    @ViewChild('agGrid') agGridWeighmentIn: AgGridAngular;
    isSubmitWeighmentIn: boolean = false;

    ConFormWeighmentIn: FormGroup;

    DepFormWeighmentIn: FormGroup;
    tokensWeighmentIn: any = [];
    tokeninfoWeighmentIn: any = [];

    isTableWeighmentIn: boolean = false;
    gridColumnApiWeighmentIn: any = [];
    gridApiWeighmentIn: any = [];
    public rowseledtedWeighmentIn: object;
    frameworkComponentsWeighmentIn: any;
    public componentsWeighmentIn;
    public defaultColDefWeighmentIn;

    columnDefsWeighmentIn = [
        { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
        {
            headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedWeighmentIn.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue">' + params.value + '</u>';
            },
            tooltipField: "TokenId", headerTooltip: "Token Id"
        },
        { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
        { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME' },
        { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
        { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
        // { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
        { headerName: 'Commodity Name', width: 180, field: 'commodity' },
        { headerName: 'Contract Type', width: 120, field: 'contracT_TYPE_NAME' },
        // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME' },
        // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS },   
        { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME' },

        { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true },
        { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"), width: 100, floatingFilter: false, cellRenderer: 'buttonRendererWeighmentIn' }


    ];

    @ViewChild('ConformModalWWeighmentIn') public ConformModalWWeighmentIn: ModalDirective;
    // constructor(private router: Router, private service: CommonServices, private formBuilder: FormBuilder) {


    // }

    dataclickedWeighmentIn(params) {
        if (params.colDef.cellRenderer == "buttonRendererWeighmentIn") {
            this.DeleteTokenWeighmentIn(params);
        }
    }

    tokeNWeighmentIn: any;
    DeleteTokenWeighmentIn(row): void {
        const data = row.data;
        this.tokeNWeighmentIn = data.tokeN_ID;
        Swal.fire({
            title: 'If Token was deleted ,It will moved to Gate In Stage',
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            denyButtonText: `Don't delete`,
        }).then((result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
                this.FinalDeleteWeighmentIn();
            } else if (result.isDenied) {
                return false
            }
        })
    }
    FinalDeleteWeighmentIn() {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = this.workLocationCode;
        req.INPUT_02 = this.tokeNWeighmentIn;
        req.DIRECTION_ID = "30";

        this.service.postData(req, "TokenDelete").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                // this.reloadCurrentRoute();
                // this.router.navigate(['/GateIn']);
                Swal.fire(data.Details[0].statuS_TEXT);
                //Swal.fire('success', "Token : " + this.tokeNWeighmentIn + " , Weighment IN Deatils Deleted Successfully !!!", 'success');
                //this.NavigateGateIn();
                //this.router.navigate(['/GateIn']);
                window.location.href = this.service.sidemenuurl + '/GateInnew';

                return;
                //this.router.navigate(['/WeighmentIn']);

            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');
        },
            error => console.log(error));
    }

    NavigateGateInWeighmentIn() {
        let currentUrl = "/GateIn";// this.router.url;
        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this.router.navigate([currentUrl]);
        });
    }

    // ngOnInit(): void {
    //   this.depWeighmentIn.wWeight.setValue("0");
    // }

    BindDataWeighmentIn(params) {
        this.gridApiWeighmentIn = params.api;
        this.gridColumnApiWeighmentIn = params.columnApi;

        this.LoadTokensWeighmentIn();
    }


    get depWeighmentIn() { return this.DepFormWeighmentIn.controls; }

    LoadTokensWeighmentIn() {
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }
        this.tokensWeighmentIn = [];
        this.service.postData(obj, "GetTokens").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.tokensWeighmentIn = data.Details;
                this.gridApiWeighmentIn.setRowData(this.tokensWeighmentIn);
            }
            else {

                console.log(data.StatusMessage);
                this.gridApiWeighmentIn.setRowData(this.tokensWeighmentIn);

            }
        },
            error => console.log(error));
    }
    tokenWeighmentIn: any;
    makeCellClickedWeighmentIn(event) {
        if (this.IsPerAdd == "1") {
            this.depWeighmentIn.VWeight.setValue('');
            // this.dep.wWeight.setValue('');
            if (event.node.selected == true) {
                this.rowseledtedWeighmentIn = {};
                this.isTableWeighmentIn = true;

                this.rowseledtedWeighmentIn = event.node.data;
                this.tokenWeighmentIn = "";
                this.tokenWeighmentIn = event.node.data.tokeN_ID;
            }
        }


    }
    grasskgWeighmentIn: any;
    grosschangeWeighmentIn() {
        this.grasskgWeighmentIn = Number((this.depWeighmentIn.VWeight.value * 1000).toFixed(3));
    }

    onSelectionChangedWeighmentIn(event) {
        var rowCount = event.api.getSelectedNodesWeighmentIn().length;
        //window.alert('selection changed, ' + rowCount + ' rows selected');
    }

    GetTokenInfoWeighmentIn(event) {
        this.tokeninfoWeighmentIn = [];
        if (event) {
            this.showloader = true;
            let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": event }

            this.service.postData(obj, "GetTokenInfo").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.tokeninfoWeighmentIn = data.Details;
                }
            },
                error => console.log(error));
        }

    }
    hidepreviewWeighmentIn() {
        this.ConformModalWWeighmentIn.hide();
    }
    BackdtlWeighmentIn() {
        this.ConformModalWWeighmentIn.hide();
    }
    WwhtWeighmentIn: any=0; VwhtWeighmentIn: any; MtpWeighmentIn: any;
    confirmationWeighmentIn() {
        // this.type="";
        //this.type=stype;
        this.ConformModalWWeighmentIn.show();
        this.VwhtWeighmentIn = this.depWeighmentIn.VWeight.value;
        this.WwhtWeighmentIn = this.depWeighmentIn.wWeight.value;

    }

    SaveWeightDetailsWeighmentIn(stype) {
        const savetype: string = stype;
        this.isSubmitWeighmentIn = true;
        const rowsleted = this.rowseledtedWeighmentIn as any;
        const req = new InputRequest();
        // stop here if form is invalid
        if (this.DepFormWeighmentIn.invalid) {
            return false;
        }
        if (!rowsleted.tokeN_ID.includes('BK')) {
            if (Number(this.depWeighmentIn.VWeight.value) > 99) {
                Swal.fire('warning', 'Please enter valid Gross weight in MTs', 'warning'); return false;
            }
        }


        this.showloader = true;

        req.INPUT_01 = rowsleted.tokeN_ID;//this.dep.TokenNo.value;
        req.INPUT_02 = this.workLocationCode;
        req.INPUT_03 = this.depWeighmentIn.VWeight.value;//Gross weight in MT
        req.INPUT_04 = "1";//Receipt In
        req.INPUT_05 = rowsleted.wM_TOKEN_ID;
        req.INPUT_06 = this.depWeighmentIn.wWeight.value;
        req.INPUT_07 = this.wupdateWeighmentIn;//wagon request id
        req.INPUT_09 = this.grasskgWeighmentIn//(parseFloat(this.dep.VWeight.value) * 1000).toString();//Gross weight in kgs
        req.INPUT_10 = (parseFloat(this.depWeighmentIn.wWeight.value) / 1000).toString();//weighbridge weight in MTs

        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        console.log(req,'receipt in gov-psu weighment in');
        this.service.postData(req, "SaveWeighmentIn").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Weighment IN Deatils Saved Successfully !!!", 'success');
                if (savetype == 'save')
                {
                    this.isSubmitWeighmentIn = false;
                    this.isTableWeighmentIn = false;
                    this.DepFormWeighmentIn.reset();
                    this.ConformModalWWeighmentIn.hide();
                    this.LoadTokensWeighmentIn();
                    this.LoadTokensDumping();
                }    //window.location.href = this.service.sidemenuurl + '/GateInnew';
                else
                {
                    //this.router.navigate(['/Dumping']);
                    this.isSubmitWeighmentIn = false;
                    this.isTableWeighmentIn = false;
                    this.DepFormWeighmentIn.reset();
                    this.ConformModalWWeighmentIn.hide();
                this.LoadTokensWeighmentIn();
                this.LoadTokensDumping();
                this.toggleCollapse('collapse3');
            }
                //window.location.href = this.service.sidemenuurl + '/Dumping';

            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');

        },
            error => console.log(error));
    }



    wupdateWeighmentIn: any;

    wuWeighmentIn: boolean = false;
    CapturewWeighmentIn() {


        this.showloader = true;
        const rowsleted = this.rowseledted as any;
        const req = new InputRequest();
        req.INPUT_01 = this.workLocationCode;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";

        this.service.postData(req, "GetWH_View").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                if (data.Details[0].wB_WEIGHT) {
                    this.depWeighmentIn.wWeight.setValue(data.Details[0].wB_WEIGHT);
                    this.wupdateWeighmentIn = data.Details[0].wB_WEIGHT_UD_DATE;
                    this.wuWeighmentIn = true;
                }
                else {
                    this.depWeighmentIn.wWeight.setValue('0');
                    this.wuWeighmentIn = false;
                }

            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');
        },
            error => console.log(error));
    }

    ///Weighment In End

    //--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Dumping Start


    @ViewChild('agGridDumping') agGridDumping: AgGridAngular;
    isSubmitDumping: boolean = false;

    DepFormDumping: FormGroup;
    tokensDumping: any = [];
    tokeninfoDumping: any = [];


    isTableDumping: boolean = false;
    gridColumnApiDumping: any = [];
    gridApiDumping: any = [];
    public rowseledtedDumping: object;
    frameworkComponentsDumping: any;
    public componentsDumping;
    godownsDumping: any = [];
    comartmentsDumping: any = [];
    public defaultColDefDumping;

    columnDefsDumping = [
        { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
        {
            headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedDumping.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue">' + params.value + '</u>';
            },
            tooltipField: "TokenId", headerTooltip: "Token Id"
        },
        { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
        { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME' },
        { headerName: 'Reservation ID', width: 120, field: 'bookinG_ID' },
        { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
        // { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
        { headerName: 'Commodity Name', width: 200, field: 'commodity' },
        { headerName: 'Contract Type', width: 100, field: 'contracT_TYPE_NAME' },
        // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME' },
        // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS' },   
        { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME' },

        { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true },
        { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"), width: 100, floatingFilter: false, cellRenderer: 'buttonRendererDumping' }


    ];

    @ViewChild('ConformModalDDumping') public ConformModalDDumping: ModalDirective;

    dataclickedDumping(params) {
        if (params.colDef.cellRenderer == "buttonRendererDumping") {
            this.DeleteTokenDumping(params);
        }
    }

    tokeNDumping: any;
    DeleteTokenDumping(row): void {
        const data = row.data;
        this.tokeNDumping = data.tokeN_ID;
        Swal.fire({
            title: 'If Token was deleted ,It will moved to Gate In Stage',
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            denyButtonText: `Don't delete`,
        }).then((result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
                this.FinalDelete();
            } else if (result.isDenied) {
                return false
            }
        })
    }
    FinalDelete() {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = this.workLocationCode;
        req.INPUT_02 = this.tokeNDumping;
        req.DIRECTION_ID = "30";

        this.service.postData(req, "TokenDelete").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    Swal.fire(data.Details[0].statuS_TEXT);
            
                //Swal.fire('success', "Token : " + this.tokeNDumping + " , Dumping Deatils Deleted Successfully !!!", 'success');
                window.location.href = this.service.sidemenuurl + '/GateInnew';
                //this.router.navigate(['/GateIn']);
                return;
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');
        },
            error => console.log(error));
    }


    BindDataDumping(params) {
        this.gridApiDumping = params.api;
        this.gridColumnApiDumping = params.columnApi;

        this.LoadTokensDumping();
        this.LoadGodownsDumping();
    }


    get depDumping() { return this.DepFormDumping.controls; }

    LoadTokensDumping() {
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }
        this.tokensDumping = [];
        this.service.postData(obj, "GetDumpingTokens").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.tokensDumping = data.Details;
                this.gridApiDumping.setRowData(this.tokensDumping);
            }
            else {

                console.log(data.StatusMessage);
                this.gridApiDumping.setRowData(this.tokensDumping);

            }
        },
            error => console.log(error));
    }

    tokenDumping: any;
    makeCellClickedDumping(event) {
        if (this.IsPerAdd == "1") {
            this.depDumping.GodownName.setValue(null);
            this.depDumping.CompartmentName.setValue(null);
            this.depDumping.NoOfBags.setValue('');
            this.depDumping.gunnyweight.setValue('');

            if (event.node.selected == true) {
                this.rowseledtedDumping = {};
                this.isTableDumping = true;

                this.rowseledtedDumping = event.node.data;

                this.tokenDumping = "";
                this.tokenDumping = event.node.data.tokeN_ID;

                this.LoadConsignmentDumping(event.node.data.consigneR_NO);

            }
        }


    }

    onSelectionChangedDumping(event) {
        var rowCount = event.api.getSelectedNodes().length;
        //window.alert('selection changed, ' + rowCount + ' rows selected');
    }

    LoadGodownsDumping() {
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }

        this.service.postData(obj, "GetGodowns").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.godownsDumping = data.Details;
            }
        },
            error => console.log(error));
    }

    GetCompartmentInfoDumping(event) {
        this.comartmentsDumping = [];
        let gname = this.depDumping.GodownName.value.split(":")[0];
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": gname }

        this.service.postData(obj, "GetCompartments").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.comartmentsDumping = data.Details;
            }
        },
            error => console.log(error));

    }

    cNDumping: any; gNDumping: any; nBDumping: any; gWDumping: any;
    confirmationDumping() {

        this.ConformModalDDumping.show();
        this.gNDumping = this.depDumping.GodownName.value.split(":")[1];
        this.cNDumping = this.depDumping.CompartmentName.value.split(":")[1];
        this.nBDumping = this.depDumping.NoOfBags.value;
        this.gWDumping = this.depDumping.gunnyweight.value;
    }

    hidepreviewDumping() {
        this.ConformModalDDumping.hide();
    }
    BackdtlDumping() {
        this.ConformModalDDumping.hide();
    }

    SaveDumpingDetailsDumping(stype) {
        const savetype: string = stype;
        this.isSubmitDumping = true;

        // stop here if form is invalid
        if (this.DepFormDumping.invalid) {
            return false;
        }

        this.showloader = true;
        const rowsleted = this.rowseledtedDumping as any;
        const req = new InputRequest();
        req.INPUT_01 = rowsleted.tokeN_ID;//this.dep.TokenNo.value;
        req.INPUT_02 = this.workLocationCode;
        req.INPUT_03 = this.depDumping.GodownName.value.split(":")[0];
        req.INPUT_04 = this.depDumping.CompartmentName.value.split(":")[0];
        req.INPUT_05 = rowsleted.bookinG_ID;
        req.INPUT_06 = rowsleted.reservatioN_ID;
        req.INPUT_07 = rowsleted.commoditY_ID;
        req.INPUT_08 = rowsleted.wM_TOKEN_ID;//wagon request id
        req.INPUT_09 = this.depDumping.NoOfBags.value;
        req.INPUT_10 = this.depDumping.gunnyweight.value;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        console.log(req,'receipt in gov-psu dumping');
        this.service.postData(req, "SaveDumping").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Dumping Deatils Saved Successfully !!!", 'success');
                if (savetype == 'save')
                {
                    this.isSubmitDumping = false;
                    this.isTableDumping = false;
                    this.DepFormDumping.reset();
                    
                    this.ConformModalDDumping.hide();
                    this.LoadTokensDumping();
                    this.LoadTokensWeighmentOut();
                }
                    //window.location.href = this.service.sidemenuurl + '/GateInnew';
                else
                {    //this.router.navigate(['/Weighmentout']);                    
                this.isSubmitDumping = false;
                    this.isTableDumping = false;
                    this.DepFormDumping.reset();

                    this.ConformModalDDumping.hide();
                this.LoadTokensDumping();
                this.LoadTokensWeighmentOut();
                this.toggleCollapse('collapse4');
            }
                //window.location.href = this.service.sidemenuurl + '/Weighmentout';
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');

        },
            error => console.log(error));
    }

    consignlistDumping: any[];
    LoadConsignmentDumping(val) {
        this.showloader = true;

        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "TYPEID": "CONSIGNER_BAGS_CHECK", "INPUT_01": val, "INPUT_02": (this.workLocationCode == "WAREHOUSE" ? this.workLocationCode : this.logUsercode) }

        this.service.postData(obj, "MillerData").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.consignlistDumping = data.Details;

                console.log(data.Details);

            }



        },
            error => console.log(error));
    }

    noofbagsDumping() {
        if ((Number(this.consignlistDumping[0].nO_OF_BAGS) + Number(this.depDumping.NoOfBags.value)) > 580) {
            Swal.fire('warning', 'Sum Of No of Bags of single consignment number must be less than 580 Bags', 'warning');
            this.depDumping.NoOfBags.setValue('');
            return;
        }

    }
    //Dumping End

    //--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Weighment Out Start

    @ViewChild('agGridWeighmentOut') agGridWeighmentOut: AgGridAngular;
    isSubmitWeighmentOut: boolean = false;

    isTableWeighmentOut: boolean = false;
    WehoutFormWeighmentOut: FormGroup;
    TokenlistWeighmentOut: any = [];
    tokeninfoWeighmentOut: any = [];
    public defaultColDefWeighmentOut;

    gridColumnApiWeighmentOut: any = [];
    gridApiWeighmentOut: any = [];
    public rowseledtedWeighmentOut: object;
    frameworkComponentsWeighmentOut: any;
    public componentsWeighmentOut;


    columnDefsWeighmentOut = [
        { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
        {
            headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedWeighmentOut.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue">' + params.value + '</u>';
            },
            tooltipField: "TokenId", headerTooltip: "Token Id"
        },
        { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
        { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME' },
        { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
        //{ headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
        { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
        { headerName: 'No Of Bags', width: 100, field: 'bags' },


        { headerName: 'Commodity Name', width: 200, field: 'commodity' },
        { headerName: 'Contract Type', width: 100, field: 'contracT_TYPE_NAME' },
        // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME' },
        // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS' },   
        { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME' },

        { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true },
        { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"), width: 100, floatingFilter: false, cellRenderer: 'buttonRendererWeighmentOut' }

    ];

    @ViewChild('ConformModalWIWeighmentOut') public ConformModalWIWeighmentOut: ModalDirective;

    BindDataWeighmentOut(params) {
        this.gridApiWeighmentOut = params.api;
        this.gridColumnApiWeighmentOut = params.columnApi;

        this.LoadTokensWeighmentOut();
    }


    dataclickedWeighmentOut(params) {
        if (params.colDef.cellRenderer == "buttonRendererWeighmentOut") {
            this.DeleteTokenWeighmentOut(params);
        }
    }

    tokeNWeighmentOut: any;
    DeleteTokenWeighmentOut(row): void {
        const data = row.data;
        this.tokeNWeighmentOut = data.tokeN_ID;
        Swal.fire({
            title: 'If Token was deleted ,It will moved to Gate In Stage',
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            denyButtonText: `Don't delete`,
        }).then((result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
                this.FinalDeleteWeighmentOut();
            } else if (result.isDenied) {
                return false
            }
        })
    }
    FinalDeleteWeighmentOut() {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = this.workLocationCode;
        req.INPUT_02 = this.tokeNWeighmentOut;
        req.DIRECTION_ID = "30";

        this.service.postData(req, "TokenDelete").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    Swal.fire(data.Details[0].statuS_TEXT);
            
                //Swal.fire('success', "Token : " + this.tokeNWeighmentOut + " , Weighment Out Deatils Deleted Successfully !!!", 'success');
                //this.router.navigate(['/GateIn']);
                window.location.href = this.service.sidemenuurl + '/GateInnew';
                return;
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');
        },
            error => console.log(error));
    }


    get depWeighmentOut() { return this.WehoutFormWeighmentOut.controls; }

    LoadTokensWeighmentOut() {
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": "WEIGHT_OUTTKN" }
        this.TokenlistWeighmentOut = [];
        this.service.postData(obj, "Weighment_OUTTokenList").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.TokenlistWeighmentOut = data.Details;
                this.gridApiWeighmentOut.setRowData(this.TokenlistWeighmentOut);
            }
            else {

                console.log(data.StatusMessage);
                this.gridApiWeighmentOut.setRowData(this.TokenlistWeighmentOut);

            }
        },
            error => console.log(error));
    }
    tokenWeighmentOut: any;
    makeCellClickedWeighmentOut(event) {
        if (this.IsPerAdd == "1") {
            this.depWeighmentOut.TarWeight.setValue("");
            this.depWeighmentOut.Netwght.setValue("");

            if (event.node.selected == true) {
                this.rowseledtedWeighmentOut = {};
                this.isTableWeighmentOut = true;
                this.depWeighmentOut.grswght.setValue(event.node.data.grosS_WEIGHT);
                //this.depWeighmentOut.EmptyBagsWeight.setValue();
                this.depWeighmentOut.EmptyBagsWeight.setValue(((Number(event.node.data.eacH_EMPTY_GUNNY_WEIGHT) * Number(event.node.data.bags)) / 1000).toFixed(3));
                this.rowseledtedWeighmentOut = event.node.data;

                this.tokenWeighmentOut = "";
                this.tokenWeighmentOut = event.node.data.tokeN_ID;

            }

        }

    }


    onSelectionChangedWeighmentOut(event) {
        var rowCount = event.api.getSelectedNodes().length;
        //window.alert('selection changed, ' + rowCount + ' rows selected');
    }
    dropdownWeighmentOut: boolean = false;
    ConChangTypeWeighmentOut() {
        this.depWeighmentOut.ConsignmentS.setValue(null);
        this.depWeighmentOut.Consignment.setValue(null);
        this.depWeighmentOut.ConsignmentD.setValue(null);
        this.depWeighmentOut.ConsignmentNo.setValue('');

        this.dropdownWeighmentOut = false;
    }
    ConChangWeighmentOut() {
        this.depWeighmentOut.Consignment.setValue(null);
        this.depWeighmentOut.ConsignmentD.setValue(null);
        this.depWeighmentOut.ConsignmentNo.setValue('');
        if (!this.depWeighmentOut.ConsignmentS.value && !this.depWeighmentOut.ConsignmentT.value) {
            Swal.fire('warning', "Please Select Consenment Type", 'warning');
            return false;
        }
        if (this.depWeighmentOut.ConsignmentT.value == "Partial" && this.depWeighmentOut.ConsignmentS.value != "1") {
            this.dropdownWeighmentOut = true;
        }
        else if (this.depWeighmentOut.ConsignmentT.value == "Full" && this.depWeighmentOut.ConsignmentS.value != "1") {
            this.dropdownWeighmentOut = true;
        }
        else {
            this.dropdownWeighmentOut = false;
        }

    }

    millerlistWeighmentOut: any[];
    LoadMillerListWeighmentOut() {

        this.showloader = true;

        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "TYPEID": "RICE_MILLERS_MASTER", "INPUT_01": this.workLocationCode }

        this.service.postData(obj, "MillerData").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.millerlistWeighmentOut = data.Details;


            }


        },
            error => console.log(error));
    }


    consignlistWeighmentOut: any[];
    LoadConsignmentWeighmentOut() {
        if (!this.depWeighmentOut.Consignment.value) {
            return false;
        }
        this.showloader = true;

        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "TYPEID": "PENDING_CONSIGNER_NO", "INPUT_01": this.workLocationCode, "INPUT_02": this.depWeighmentOut.Consignment.value.split(":")[0] }

        this.service.postData(obj, "MillerData").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.consignlistWeighmentOut = data.Details;


            }



        },
            error => console.log(error));
    }


    GetTokenInfoWeighmentOut(event) {
        this.tokeninfoWeighmentOut = [];
        if (event) {
            this.showloader = true;
            let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": event, "INPUT_02": "COMDLISTOFTKN" }

            this.service.postData(obj, "Weighment_OUTTokenList").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.tokeninfoWeighmentOut = data.Details;
                    this.filldetailsWeighmentOut(this.tokeninfoWeighmentOut)
                    this.isTableWeighmentOut = true;
                }
            },
                error => console.log(error));
        }

    }

    filldetailsWeighmentOut(data: any) {

        this.depWeighmentOut.grswght.setValue(data[0].grosS_WEIGHT);
    }
    tarkgWeighmentOut: any;
    LoadnetweghtWeighmentOut(val) {
        const grossweight = Number(this.depWeighmentOut.grswght.value);
        const tareweight = Number(this.depWeighmentOut.TarWeight.value);
        if (tareweight >= grossweight) {
            Swal.fire('info', "Tare Weight is Not Greater than Gross Weight !!!", 'info');
            this.depWeighmentOut.TarWeight.setValue("");
            this.depWeighmentOut.Netwght.setValue("");
            return false;

        }
        else {
            this.depWeighmentOut.Netwght.setValue((Number(this.depWeighmentOut.grswght.value) - Number(this.depWeighmentOut.TarWeight.value)).toFixed(3))
            if (this.depWeighmentOut.EmptyBagsWeight.value) {
                this.depWeighmentOut.Commowght.setValue((Number(this.depWeighmentOut.Netwght.value) - Number(this.depWeighmentOut.EmptyBagsWeight.value)).toFixed(3))
            }
        }

        this.tarkgWeighmentOut = Number((this.depWeighmentOut.TarWeight.value * 1000).toFixed(3));
        this.LoadCommweghtWeighmentOut('');

    }

    LoadCommweghtWeighmentOut(val) {
        const netweight = Number(this.depWeighmentOut.Netwght.value);
        const empweight = Number(this.depWeighmentOut.EmptyBagsWeight.value);
        if (empweight >= netweight) {
            Swal.fire('info', "Empty Bags Weight is Not Greater than Net Weight !!!", 'info');
            this.depWeighmentOut.empweight.setValue("");
            this.depWeighmentOut.netweight.setValue("");
            return false;

        }
        else {
            this.depWeighmentOut.Commowght.setValue((Number(this.depWeighmentOut.Netwght.value) - Number(this.depWeighmentOut.EmptyBagsWeight.value)).toFixed(3))
        }
    }


    twtruckWeighmentOut: any; twetrucKWeighmentOut: any; gWWeighmentOut: any; nwotWeighmentOut: any; gbWWeighmentOut: any;
    cWWeighmentOut: any; iscCWeighmentOut: any; sNWeighmentOut: any; mppNWeighmentOut: any; cNWeighmentOut: any; cnDWeighmentOut: any;
    confirmationWeighmentOut() {
        this.ConformModalWIWeighmentOut.show();
        this.twtruckWeighmentOut = this.depWeighmentOut.wWeight.value;//.split(":")[1];
        this.twetrucKWeighmentOut = this.depWeighmentOut.TarWeight.value;//.split(":")[1];  wWeight1
        this.gWWeighmentOut = this.depWeighmentOut.grswght.value;
        this.nwotWeighmentOut = this.depWeighmentOut.Netwght.value;
        this.gbWWeighmentOut = this.depWeighmentOut.EmptyBagsWeight.value;

        this.cWWeighmentOut = this.depWeighmentOut.Commowght.value;

        if (this.depWeighmentOut.ConsignmentT.value == "Full") {
            this.iscCWeighmentOut = "Yes";
        }
        else {
            this.iscCWeighmentOut = "No";
        }

        if (this.depWeighmentOut.ConsignmentS.value == "1") {
            this.sNWeighmentOut = "First";
        }
        else if (this.depWeighmentOut.ConsignmentS.value == "2") {
            this.sNWeighmentOut = "Second";
        }
        else if (this.depWeighmentOut.ConsignmentS.value == "3") {
            this.sNWeighmentOut = "Third";
        }
        else if (this.depWeighmentOut.ConsignmentS.value == "4") {
            this.sNWeighmentOut = "Fourth";
        }



        this.mppNWeighmentOut = this.depWeighmentOut.Consignment.value.split(":")[1];

        if (this.dropdownWeighmentOut == true) {
            this.cnDWeighmentOut = this.depWeighmentOut.ConsignmentD.value;
        }
        else {
            this.cNWeighmentOut = this.depWeighmentOut.ConsignmentNo.value;
        }

    }

    hidepreviewWeighmentOut() {
        this.ConformModalWIWeighmentOut.hide();
    }
    BackdtlWeighmentOut() {
        this.ConformModalWIWeighmentOut.hide();
    }
    SaveWeightDetailsWeighmentOut(stype) {
        const savingtype: string = stype;
        this.isSubmitWeighmentOut = true;
        const rowsleted = this.rowseledtedWeighmentOut as any;
        const req = new InputRequest();
        // stop here if form is invalid
        if (this.WehoutFormWeighmentOut.invalid) {
            return false;
        }
        if (!rowsleted.tokeN_ID.includes('BK')) {
            if (Number(this.depWeighmentOut.TarWeight.value) > 60) {
                Swal.fire('warning', 'Please enter valid Empty Vehicle weight in MTs', 'warning'); return false;
            }
        }


        if (Number(this.depWeighmentOut.TarWeight.value) > Number(this.depWeighmentOut.grswght.value)) {
            Swal.fire('warning', "Empty Vehicle Weight not greater than Gross Weight", 'warning');
            return false;
        }

        if (!this.depWeighmentOut.ConsignmentT.value) {
            Swal.fire('warning', "Please Consignment Type ", 'warning');
            return false;
        }

        if (!this.depWeighmentOut.ConsignmentS.value) {
            Swal.fire('warning', "Please Shipment Number ", 'warning');
            return false;
        }
        if (!this.depWeighmentOut.Consignment.value) {
            Swal.fire('warning', "Please Consignment Name ", 'warning');
            return false;
        }


        if (this.dropdownWeighmentOut == true) {
            if (!this.depWeighmentOut.ConsignmentD.value) {
                Swal.fire('warning', "Please select  Consignment Number", 'warning');
                return false;
            }
        }
        else {
            if (!this.depWeighmentOut.ConsignmentNo.value) {
                Swal.fire('warning', "Please enter  Consignment Number", 'warning');
                return false;
            }
        }
        this.showloader = true;

        req.INPUT_01 = this.depWeighmentOut.TarWeight.value;
        req.INPUT_02 = rowsleted.tokeN_ID;//this.dep.Tknid.value;
        req.INPUT_03 = "0"; //this.dep.EmptyBagsWeight.value;    
        req.INPUT_04 = this.depWeighmentOut.Netwght.value;
        req.INPUT_05 = this.workLocationCode;
        req.INPUT_06 = "1";
        req.INPUT_07 = this.depWeighmentOut.Commowght.value;
        req.INPUT_08 = this.depWeighmentOut.EmptyBagsWeight.value;
        // req.INPUT_09 = rowsleted.wM_TOKEN_ID;//wagon request id


        req.INPUT_09 = this.depWeighmentOut.wWeight.value;
        req.INPUT_10 = this.wupdateWeighmentOut;
        req.INPUT_11 = this.depWeighmentOut.wWeight1.value;
        req.INPUT_12 = this.wupdateWeighmentOut;

        req.INPUT_14 = this.tarkgWeighmentOut; // (parseFloat(this.dep.TarWeight.value) * 1000).toString();//Tare weight in kgs 
        req.INPUT_15 = (parseFloat(this.depWeighmentOut.wWeight.value) / 1000).toString();//weighbridge weight in MTs

        req.INPUT_19 = this.depWeighmentOut.Consignment.value.split(":")[0];
        req.INPUT_16 = this.depWeighmentOut.ConsignmentT.value;
        req.INPUT_17 = this.depWeighmentOut.ConsignmentS.value;
        if (this.dropdownWeighmentOut == true) {

            req.INPUT_18 = this.depWeighmentOut.ConsignmentD.value;

        }
        else {

            req.INPUT_18 = this.depWeighmentOut.ConsignmentNo.value;
        }

        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        console.log(req,'receipt in gov-psu weighment out');
        this.service.postData(req, "SaveWeighmentOut").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Weighment Out Deatils Saved Successfully !!!", 'success');
                if (savingtype == 'save')
                {
                    this.isSubmitWeighmentOut = false;
                    this.isTableWeighmentOut = false;
                    this.WehoutFormWeighmentOut.reset();
                    this.ConformModalWIWeighmentOut.hide();
                    this.LoadTokensWeighmentOut();
                    this.LoadTokensGateoutPass();
                    
                }    //window.location.href = this.service.sidemenuurl + '/GateInnew';
                else
                    //this.router.navigate(['/GateOut']);
                {
                    this.isSubmitWeighmentOut = false;
                    this.isTableWeighmentOut = false;
                    this.WehoutFormWeighmentOut.reset();
                        this.ConformModalWIWeighmentOut.hide();
                    this.LoadTokensWeighmentOut();
                    this.LoadTokensGateoutPass();
                    this.toggleCollapse('collapse5');
                    
                }//window.location.href = this.service.sidemenuurl + '/GateOut';
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');

        },
            error => console.log(error));
    }





    wupdateWeighmentOut: any;

    wuWeighmentOut: boolean = false;

    wupdate1WeighmentOut: any;

    wu1WeighmentOut: boolean = false;
    CapturewWeighmentOut(val) {


        this.showloader = true;
        const rowsleted = this.rowseledted as any;
        const req = new InputRequest();
        req.INPUT_01 = this.workLocationCode;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";

        this.service.postData(req, "GetWH_View").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                if (data.Details[0].wB_WEIGHT) {
                    if (val == "tare") {
                        this.depWeighmentOut.wWeight.setValue(data.Details[0].wB_WEIGHT);
                        this.wupdateWeighmentOut = data.Details[0].wB_WEIGHT_UD_DATE;
                        this.wuWeighmentOut = true;
                    }
                    else if (val == "gunny") {
                        this.depWeighmentOut.wWeight1.setValue(data.Details[0].wB_WEIGHT);
                        this.wupdate1WeighmentOut = data.Details[0].wB_WEIGHT_UD_DATE;
                        this.wu1WeighmentOut = true;
                    }

                }
                else {
                    if (val == "tare") {
                        this.depWeighmentOut.wWeight.setValue(0);

                        this.wuWeighmentOut = false;

                    }
                    else if (val == "gunny") {

                        this.depWeighmentOut.wWeight1.setValue(0);

                        this.wu1WeighmentOut = false;
                    }

                }

            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');
        },
            error => console.log(error));
    }


    //Weighment Out End

    //--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Gate Out Pass Start
    @ViewChild('agGridGateoutPass') agGridGateoutPass: AgGridAngular;
    isSubmitGateoutPass: boolean = false;
    DepFormGateoutPass: FormGroup;
    tokensGateoutPass: any = [];

    isTableGateoutPass: boolean = false;
    gridColumnApiGateoutPass: any = [];
    gridApiGateoutPass: any = [];
    public rowseledtedGateoutPass: object;
    frameworkComponentsGateoutPass: any;
    public componentsGateoutPass;
    public defaultColDefGateoutPass;

    columnDefsGateoutPass = [
        { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
        {
            headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedGateoutPass.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue">' + params.value + '</u>';
            },
            tooltipField: "TokenId", headerTooltip: "Token Id"
        },
        // { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), checkboxSelection: true, }, 

        { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
        { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME' },
        { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
        // { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
        { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
        { headerName: 'No Of Bags', width: 100, field: 'nO_OF_BAGS' },
        { headerName: 'Consignment Number', width: 150, field: 'consigneR_NO', },

        { headerName: 'Miller Name', width: 150, field: 'milleR_NAME', },
        { headerName: 'Commodity Name', width: 200, field: 'commodity' },
        { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },
        // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME'  },
        // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS'  },
        { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME' },

        { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true }

    ];
    @ViewChild('ConformModalGOGateoutPass') public ConformModalGOGateoutPass: ModalDirective;

    BindDataGateoutPass(params) {
        this.gridApiGateoutPass = params.api;
        this.gridColumnApiGateoutPass = params.columnApi;
        this.LoadTokensGateoutPass();
    }

    makeCellClickedGateoutPass(event) {
        if (this.IsPerAdd == "1") {
            if (event.node.selected == true) {
                this.rowseledtedGateoutPass = {};
                this.isTableGateoutPass = true;

                this.rowseledtedGateoutPass = event.node.data;

            }


        }
        this.LoadhoursminutesGateoutPass();

    }

    onSelectionChangedGateoutPass(event) {
        var rowCount = event.api.getSelectedNodes().length;
        //window.alert('selection changed, ' + rowCount + ' rows selected');
    }


    get depGateoutPass() { return this.DepFormGateoutPass.controls; }

    LoadTokensGateoutPass() {
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }
        this.tokensGateoutPass = [];
        this.service.postData(obj, "GetGateoutTokens").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.tokensGateoutPass = data.Details;
                this.gridApiGateoutPass.setRowData(this.tokensGateoutPass);
            }
            else {

                console.log(data.StatusMessage);
                this.gridApiGateoutPass.setRowData(this.tokensGateoutPass);

            }
        },
            error => console.log(error));
    }

    GetTokenInfoGateoutPass(event) {
        this.ClearDetailsGateoutPass();
        if (event) {
            this.showloader = true;
            let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": event }

            this.service.postData(obj, "GetTokenInfo").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.FillDetailsGateoutPass(data.Details[0]);
                }
            },
                error => console.log(error));
        }
    }

    ClearDetailsGateoutPass() {
        this.depGateoutPass.MOT.setValue('');
        this.depGateoutPass.VehicleNO.setValue('');
        this.depGateoutPass.TruckType.setValue(null);
    }

    FillDetailsGateoutPass(data) {
        this.depGateoutPass.MOT.setValue(data.modE_OF_TRANSPORT_NAME);
        this.depGateoutPass.VehicleNO.setValue(data.vehiclE_NUMBER);
    }
    tokenssGateoutPass: any; whtokensGateoutPass: any;
    getSelectedRowsGateoutPass(): void {
        const selectedNodes = this.agGridGateoutPass.api.getSelectedNodes();
        const selectedData = selectedNodes.map(node => node.data);
        this.tokenssGateoutPass = selectedData.map(node => `${node.tokeN_ID}`).join(',');
        this.whtokensGateoutPass = selectedData.map(node => `${node.wM_TOKEN_ID}`).join(',');


    }
    hidepreviewGateoutPass() {
        this.ConformModalGOGateoutPass.hide();
    }
    confirmationGateoutPass() {
        this.ConformModalGOGateoutPass.show();

        const rowsleted = this.rowseledtedGateoutPass as any;
        this.tokenssGateoutPass = rowsleted.tokeN_ID;
        this.gitGateoutPass = rowsleted.inserteD_ON.replace("T00:00:00", "") + " " + this.depGateoutPass.hours.value + ":" + this.depGateoutPass.minutes.value + " " + this.depGateoutPass.ampm.value;
    }
    gitGateoutPass: any;

    BackdtlGateoutPass() {
        this.ConformModalGOGateoutPass.hide();
    }
    SaveGateOutGateoutPass(stype) {
        this.isSubmitGateoutPass = true;
        const savetype = stype;
        // stop here if form is invalid
        if (this.DepFormGateoutPass.invalid) {
            return false;
        }

        this.showloader = true;
        const req = new InputRequest();
        const rowsleted = this.rowseledtedGateoutPass as any;
        req.INPUT_01 = rowsleted.tokeN_ID;//this.dep.TokenNo.value;
        req.INPUT_02 = 'EMPTY';//this.dep.TruckType.value;
        req.INPUT_03 = "1";//Receipt In
        //req.INPUT_04 = rowsleted.wM_TOKEN_ID;//wagon request id

        req.INPUT_04 = this.depGateoutPass.hours.value + ":" + this.depGateoutPass.minutes.value + " " + this.depGateoutPass.ampm.value;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        console.log(req,'receipt in gov-psu gate out');
        this.service.postData(req, "SaveGateOut").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Gate Out Deatils Saved Successfully !!!", 'success');
                if (savetype == 'save')
                {
                    
                    this.ConformModalGOGateoutPass.hide();
                this.LoadTokensGateoutPass();
                this.loadtokenlistQualityExamination();

                    this.isSubmitGateoutPass = false;
                    this.isTableGateoutPass = false;
                    this.DepFormGateoutPass.reset();
                }    //window.location.href = this.service.sidemenuurl + '/GateInnew';
                else
                {
                    
                    this.isSubmitGateoutPass = false;
                    this.isTableGateoutPass = false;
                    this.DepFormGateoutPass.reset();
                    this.ConformModalGOGateoutPass.hide();
                    this.LoadTokensGateoutPass();
                    this.loadtokenlistQualityExamination();
                    this.toggleCollapse('collapse6');
                    
                }
                    //window.location.href = this.service.sidemenuurl + '/QualityExamination';
                //this.router.navigate(['/QualityExamination']);
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');

        },
            error => console.log(error));

    }



    hourslistGateoutPass: any[];
    minuteslistGateoutPass: any[];
    ampmlistGateoutPass: any[];
    LoadhoursminutesGateoutPass() {

        this.showloader = true;
        const req = new InputRequest();
        req.TYPEID = "NUMBERS_GET";
        req.DIRECTION_ID = "37";

        req.INPUT_01 = "12";
        this.service.postData(req, "SFSP37").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.hourslistGateoutPass = data.Details;
            }
            this.loadminutGateoutPass();
        },
            error => console.log(error));




    }

    loadminutGateoutPass() {

        this.showloader = true;
        const req = new InputRequest();
        req.TYPEID = "NUMBERS_GET";
        req.DIRECTION_ID = "37";
        req.INPUT_01 = "59";
        this.service.postData(req, "SFSP37").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.minuteslistGateoutPass = data.Details;
            }

        },
            error => console.log(error));
    }

    //Gate Out Pass End

    //--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Quality Examination

    @ViewChild('agGridQualityExamination') agGridQualityExamination: AgGridAngular;

    isSubmitQualityExamination: boolean = false;
    istableQualityExamination: boolean = false;
    QLTagQualityExamination: boolean = false;
    QualtyFormQualityExamination: FormGroup;
    QparmsQualityExamination: FormArray;
    insurancelistQualityExamination: any[];
    TokenlistQualityExamination: any[];
    dep_comf_listQualityExamination: any[];
    comd_vartylistQualityExamination: any[];
    gradelistQualityExamination: any[];
    qualtypramlistQualityExamination: any[];
    comdtylistQualityExamination: any[];
    isactive_flagQualityExamination: boolean = false;

    gridColumnApiQualityExamination: any = [];
    gridApiQualityExamination: any = [];
    public rowseledtedQualityExamination: object;
    frameworkComponentsQualityExamination: any;
    public componentsQualityExamination;
    public defaultColDefQualityExamination;

    columnDefsQualityExamination = [
        { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },


        { headerName: 'Check Box', width: 60, hide: (this.IsPerAdd != "1"), checkboxSelection: true, },

        { headerName: 'Token ID', width: 100, field: 'tokeN_ID' },
        { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME', },
        // { headerName: 'Acknowledgement Number', width: 100, field: 'acK_NUMBER', },
        { headerName: 'Miller/Procurement Name', width: 150, field: 'milleR_NAME', },
        { headerName: 'Consignment Number', width: 150, field: 'consigneR_NO', },

        { headerName: 'No Of Bags', width: 100, field: 'nO_OF_BAGS', },
        { headerName: 'Commodity Name', width: 200, field: 'commodity', },
        { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', },


        { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },

        { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
        // { headerName: 'Quantity Type',  width: 150, field: 'quantitY_TYPE_NAME',   },

        { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },

        { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true },
        { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"), width: 100, floatingFilter: false, cellRenderer: 'buttonRendererQualityExamination' }



    ];


    currentyearQualityExamination: number; currentmonthQualityExamination: number; currentdayQualityExamination: number;
    NgbDateStructQualityExamination: any;


    BindDataQualityExamination(params) {
        this.gridApiQualityExamination = params.api;
        this.gridColumnApiQualityExamination = params.columnApi;

        this.loadtokenlistQualityExamination()
    }

    cropyearlistQualityExamination: any[];
    GetCropYearlistQualityExamination() {


        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = "CROP_YEAR";
        this.service.postData(req, "GetMasterDetails").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.cropyearlistQualityExamination = data.Details;

                this.showloader = false;

            }
            else {
                this.showloader = false;
                Swal.fire("info", data.StatusMessage, "info");
            }


        },
            error => console.log(error));

    }



    dataclickedQualityExamination(params) {
        if (params.colDef.cellRenderer == "buttonRendererQualityExamination") {
            this.DeleteTokenQualityExamination(params);
        }
    }

    tokeNQualityExamination: any;
    DeleteTokenQualityExamination(row): void {
        const data = row.data;
        this.tokeNQualityExamination = data.tokeN_ID;
        Swal.fire({
            title: 'If Token was deleted ,It will moved to Gate In Stage',
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            denyButtonText: `Don't delete`,
        }).then((result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
                this.FinalDeleteQualityExamination();
            } else if (result.isDenied) {
                return false
            }
        })
    }
    FinalDeleteQualityExamination() {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = this.workLocationCode;
        req.INPUT_02 = this.tokeNQualityExamination;
        req.DIRECTION_ID = "30";

        this.service.postData(req, "TokenDelete").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    Swal.fire(data.Details[0].statuS_TEXT);
            
                //Swal.fire('success', "Token : " + this.tokeNQualityExamination + " , Dumping Deatils Deleted Successfully !!!", 'success');
                //this.router.navigate(['/GateIn']);
                window.location.href = this.service.sidemenuurl + '/GateInnew';
                return;
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');
        },
            error => console.log(error));
    }


    loadtokenlistQualityExamination() {
        this.showloader = true;
        const req = new InputRequest();
        this.TokenlistQualityExamination = [];
        req.INPUT_01 = this.workLocationCode;
        req.INPUT_02 = "WEIGHT_INTKN";
        this.service.postData(req, "WeighmentTokenList").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

                this.TokenlistQualityExamination = data.Details;
                this.gridApiQualityExamination.setRowData(this.TokenlistQualityExamination);
                this.showloader = false;

            }
            else {
                //Swal.fire('warning', data.StatusMessage, 'warning');
                console.log(data.StatusMessage);
                this.gridApiQualityExamination.setRowData(this.TokenlistQualityExamination);
                this.showloader = false;
            }

        },

            error => console.log(error));
        this.showloader = false;


    }


    makeCellClickedQualityExamination(event) {
        this.QLTagQualityExamination = false;
        if (this.IsPerAdd == "1") {
            this.comd_vartylistQualityExamination = [];
            this.gradelistQualityExamination = [];
            this.istableQualityExamination = false;
            this.isactive_flagQualityExamination = false;
            this.qualtypramlistQualityExamination = [];
            this.insurancelistQualityExamination = [];
            this.qualtyQualityExamination.Variety.setValue(null);
            this.qualtyQualityExamination.commoditygroup.setValue("");
            this.qualtyQualityExamination.grade.setValue(null);
            this.qualtyQualityExamination.CropYear.setValue(null);
            this.qualtyQualityExamination.Category.setValue(null);
            this.qualtyQualityExamination.Comisurancevalue.setValue('');
            this.qualtyQualityExamination.IsActpt_reject.setValue("");
            this.qualtyQualityExamination.reject_rmks.setValue("");
            this.showloader = true;
            if (event.node.selected == true) {
                this.rowseledtedQualityExamination = {};
                if (event.node.data.iS_PREVIOUS_TODAY == "1") {
                    this.QLTagQualityExamination = true;
                }
                else
                    this.QLTagQualityExamination = true;


                this.rowseledtedQualityExamination = event.node.data;


                if (event.node.data.tokeN_ID.includes('BK')) {
                    this.LoadBookTranferDataQualityExamination();
                }
                else {

                    this.loadvarietiesQualityExamination(event.node.data, "VARIETY");
                }


            }



        }
        this.getSelectedRowsQualityExamination();
        this.PreviousDateQualityExamination();
    }

    onSelectionChangedQualityExamination(event) {
        var rowCount = event.api.getSelectedNodes().length;
        //window.alert('selection changed, ' + rowCount + ' rows selected');
        debugger;

    }

    tokenQualityExamination: any;
    netweightTQualityExamination: any; commweightQualityExamination: any; bagsQualityExamination: any; selwarehseQualityExamination: any; ispreviousQualityExamination: any;
    tokeN_IDlistQualityExamination: any; bookinG_IDlistQualityExamination: any; reservatioN_IDlistQualityExamination: any; commoditY_CODElistQualityExamination: any; commoditY_GROUPlistQualityExamination: any;
    commoditylistQualityExamination: any; commodity_idlistQualityExamination: any; registratioN_TYPElistQualityExamination: any; consigneR_NOlistQualityExamination: any;
    firstconsignerQualityExamination: any; uniquelistQualityExamination: any[]; milleR_NAMElistQualityExamination: any; uniqueMlistQualityExamination: any[];commweightStackIn:any;noofBagsStackIn:any;
    getSelectedRowsQualityExamination(): void {
        debugger;
        // this.QLTag=false;
        // if (this.IsPerAdd == "1") {
        //   this.comd_vartylist = [];
        //   this.gradelist = [];
        //   this.istable = false;
        //   this.isactive_flag = false;
        //   this.qualtypramlist = [];
        //   this.insurancelist=[];
        //   this.qualty.Variety.setValue(null);
        //   this.qualty.commoditygroup.setValue("");
        //   this.qualty.grade.setValue(null);
        //   this.qualty.CropYear.setValue(null);
        //   this.qualty.Category.setValue(null);
        //   this.qualty.Comisurancevalue.setValue('');
        //   this.qualty.IsActpt_reject.setValue("");
        //   this.qualty.reject_rmks.setValue("");
        //   this.showloader = true;

        // }




        // this.rowseledted = {};
        this.uniquelistQualityExamination = [];
        this.uniqueMlistQualityExamination = [];

        // this.ClearBookingDatails();
        const selectedNodes = this.agGridQualityExamination.api.getSelectedNodes();
        const selectedData = selectedNodes.map(node => node.data);
        //  this.netweightT = selectedData.map(node => `${node.neT_WEIGHT}`).join(',');
        this.commweightStackIn = selectedData.map(node => `${node.commoditY_WEIGHT}`).join(',');
        this.noofBagsStackIn = selectedData.map(node => `${node.nO_OF_BAGS}`).join(',');
        //   this.bags = selectedData.map(node => `${node.bags}`).join(',');
        this.ispreviousQualityExamination = selectedData.map(node => `${node.iS_PREVIOUS_TODAY}`).join(',');
        this.selwarehseQualityExamination = selectedData.map(node => `${node.warehousE_ID}`).join(',');
        this.tokeN_IDlistQualityExamination = selectedData.map(node => `${node.tokeN_ID}`).join(',');
        this.bookinG_IDlistQualityExamination = selectedData.map(node => `${node.bookinG_ID}`).join(',');
        this.reservatioN_IDlistQualityExamination = selectedData.map(node => `${node.reservatioN_ID}`).join(',');
        this.commoditY_CODElistQualityExamination = selectedData.map(node => `${node.commoditY_CODE}`).join(',');
        this.commoditY_GROUPlistQualityExamination = selectedData.map(node => `${node.commoditY_GROUP}`).join(',');
        this.commoditylistQualityExamination = selectedData.map(node => `${node.commodity}`).join(',');
        this.commodity_idlistQualityExamination = selectedData.map(node => `${node.commodity_id}`).join(',');
        this.registratioN_TYPElistQualityExamination = selectedData.map(node => `${node.registratioN_TYPE}`).join(',');
        this.consigneR_NOlistQualityExamination = selectedData.map(node => `${node.consigneR_NO}`).join(',');
        this.milleR_NAMElistQualityExamination = selectedData.map(node => `${node.milleR_NAME}`).join(',');


        this.tokenQualityExamination = "";
        this.tokenQualityExamination = this.tokeN_IDlistQualityExamination;
        console.log(selectedData);
        // this.rowseledted = {};
        // if( this.isprevious.split(',')[0] == "1")
        // {
        //   this.QLTag=false;
        // }
        // else
        //   this.QLTag=true;
        // this.loadvarieties(selectedData[0], "VARIETY");
        // this.rowseledted = selectedData[0];




        //  if(this.consigneR_NOlist.split(',') > 0)
        //  {
        //this.firstconsigner=this.consigneR_NOlist.split(',')[0];
        //  const map = this.consigneR_NOlist.split(',').reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());
        //  console.log([map.keys()]);
        debugger
        let unique = this.consigneR_NOlistQualityExamination.split(',').filter((item, i, ar) => ar.indexOf(item) === i);

        let uniqueM;
        if (this.consigneR_NOlistQualityExamination.split(',').length > 1) {
            if ((this.milleR_NAMElistQualityExamination.match(/,/g) || []).length > (this.consigneR_NOlistQualityExamination.match(/,/g) || []).length) {
                //if(number % 2 == 0)
                uniqueM = this.splitStringWithSecondCommaQualityExamination(this.milleR_NAMElistQualityExamination).filter((item, i, ar) => ar.indexOf(item) === i);
            }
            else {
                uniqueM = this.milleR_NAMElistQualityExamination.split(',').filter((item, i, ar) => ar.indexOf(item) === i);
            }
        }
        else {
            uniqueM = this.milleR_NAMElistQualityExamination.split(',').filter((item, i, ar) => ar.indexOf(item) === i);
        }

        //let uniqueM = this.milleR_NAMElist.split(',').filter((item, i, ar) => ar.indexOf(item) === i);

        this.uniquelistQualityExamination = unique;
        this.uniqueMlistQualityExamination = uniqueM;
        console.log(unique);

        //  }


    }


    splitStringWithSecondCommaQualityExamination(inputString: string): string[] {
        const firstCommaIndex = inputString.indexOf(',');
        if (firstCommaIndex !== -1) {
            const secondCommaIndex = inputString.indexOf(',', firstCommaIndex + 1);
            if (secondCommaIndex !== -1) {
                return [
                    inputString.substring(0, secondCommaIndex),
                    inputString.substring(secondCommaIndex + 1)
                ];
            }
        }
        return [];
    }

    loadvarietiesQualityExamination(slctddata: any, val) {


        const req = new InputRequest();
        if (val == "VARIETY") {

            req.INPUT_01 = slctddata.commoditY_CODE.trim();
            req.INPUT_02 = slctddata.commodity_id.trim();
            req.INPUT_04 = val;
        }
        else if (val == "INSURANCE") {

            req.INPUT_01 = slctddata.commoditY_CODE.trim();
            req.INPUT_02 = slctddata.commodity_id.trim();

            //req.INPUT_06 =   slctddata.starT_DATE.replace("T00:00:00", "");
            req.INPUT_04 = "GRADE";
            req.INPUT_07 = val;
            req.INPUT_08 = slctddata.reservatioN_ID.trim();
            req.INPUT_09 = this.qualtyQualityExamination.Variety.value.split(":")[0];
            req.INPUT_10 = this.qualtyQualityExamination.grade.value.split(":")[0];
        }
        else {
            this.gradelistQualityExamination = [];
            req.INPUT_01 = slctddata.commoditY_CODE.trim();
            req.INPUT_02 = slctddata.commodity_id.trim();
            req.INPUT_03 = this.qualtyQualityExamination.Variety.value.split(":")[0];
            req.INPUT_04 = val;
        }
        this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                if (val == "VARIETY")
                    this.comd_vartylistQualityExamination = data.Details;
                else if (val == "INSURANCE") {
                    this.insurancelistQualityExamination = data.Details;
                    // this.qualty.Comisurancevalue.setValue(data.Details[0].insurancE_VALUE);
                }
                else {
                    this.gradelistQualityExamination = data.Details;

                }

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



    loadgradesQualityExamination(val) {
        debugger
        if (this.uniquelistQualityExamination.length > 1) {
            Swal.fire('warning', 'Please Select single consignment number trucks only', 'warning');
            this.qualtyQualityExamination.Variety.setValue(null); return;
        }
        if (this.uniqueMlistQualityExamination.length > 1) {
            Swal.fire('warning', 'Please Select single consignment number trucks only', 'warning');
            this.qualtyQualityExamination.Variety.setValue(null); return;
        }


        const rowsleted = this.rowseledtedQualityExamination as any;
        if (rowsleted.tokeN_ID.includes('BK')) {
            this.qualtyQualityExamination.Comisurancevalue.setValue(null);
            this.qualtyQualityExamination.CropYear.setValue(null);
            this.qualtyQualityExamination.grade.setValue(null);
            return;
        }
        this.gradelistQualityExamination = [];
        this.istableQualityExamination = false;
        this.qualtyQualityExamination.CropYear.setValue("");
        this.qualtypramlistQualityExamination = [];
        this.qualtyQualityExamination.grade.setValue(null);
        this.qualtyQualityExamination.Comisurancevalue.setValue(null);

        if (this.qualtyQualityExamination.Variety.value) {
            this.showloader = true;
            this.loadvarietiesQualityExamination(this.rowseledtedQualityExamination, val)
        }
    }
    LoadQualtypramsQualityExamination() {
        debugger;

        const rowsleted = this.rowseledtedQualityExamination as any;
        if (rowsleted.tokeN_ID.includes('BK')) {
            this.qualtyQualityExamination.Comisurancevalue.setValue(null);
            this.qualtyQualityExamination.CropYear.setValue(null);
            this.qualtyQualityExamination.commoditygroup.setValue("");

        }
        else {
            this.qualtyQualityExamination.commoditygroup.setValue("");
            this.qualtyQualityExamination.CropYear.setValue("");
            this.qualtyQualityExamination.Comisurancevalue.setValue(null);
            this.loadvarietiesQualityExamination(this.rowseledtedQualityExamination, "INSURANCE");
        }


        this.qualtypramlistQualityExamination = [];
        this.QPQualityExamination.reset();
        this.QPQualityExamination.clear();
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = rowsleted.commoditY_CODE.trim();
        req.INPUT_02 = rowsleted.commodity_id.trim();
        req.INPUT_03 = this.qualtyQualityExamination.Variety.value.split(":")[0];
        req.INPUT_04 = this.qualtyQualityExamination.grade.value.split(":")[0];
        req.INPUT_05 = "QUALITY";
        this.qualtyQualityExamination.commoditygroup.setValue(rowsleted.commoditY_GROUP);
        this.service.postData(req, "GetQualityPrameters").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

                this.qualtypramlistQualityExamination = data.Details;
                this.AddQpQualityExamination();
                this.FillQPDetailsQualityExamination(this.qualtypramlistQualityExamination);
                this.showloader = false;

            }
            else {
                Swal.fire('warning', data.StatusMessage, 'warning');
                this.showloader = false;
            }

        },

            error => console.log(error));
        this.showloader = false;



    }


    isactiveQualityExamination() {

        if (this.qualtyQualityExamination.IsActpt_reject.value == '0')
            this.isactive_flagQualityExamination = true;
        else
            this.isactive_flagQualityExamination = false;



    }
    AddQpQualityExamination() {
        this.QPQualityExamination.push(this.formBuilder.group({
            PramID: ['', Validators.required],
            PramName: ['', Validators.required],
            pramvalue: ['', Validators.required],
            pramentervalue: [''],


        }));

    }


    FillQPDetailsQualityExamination(QPdata: any) {
        for (let i = 0; i < QPdata.length; i++) {
            if (i != 0) {
                this.QPQualityExamination.push(this.formBuilder.group({
                    PramID: ['', Validators.required],
                    PramName: ['', Validators.required],
                    pramvalue: ['', Validators.required],
                    pramentervalue: [''],


                }));
            }

            this.QPQualityExamination.controls[i].patchValue({
                PramID: QPdata[i].qtY_ID,
                PramName: QPdata[i].qtY_NAME,
                pramvalue: QPdata[i].percentage,
            });

        }
        this.istableQualityExamination = true;
    }

    get qualtyQualityExamination() { return this.QualtyFormQualityExamination.controls; }
    get QPQualityExamination() { return this.qualtyQualityExamination.Qparms as FormArray; }



    SaveQualityCheckingQualityExamination(stype) {
        this.isSubmitQualityExamination = true;
        const savetype: string = stype;
        if (this.uniquelistQualityExamination.length > 1) {
            Swal.fire('warning', 'Please Select single consignment number trucks only', 'warning');

            window.location.href = this.service.sidemenuurl + '/GateInnew';
        }
        if (this.QLTagQualityExamination == true) {
            if (!this.qualtyQualityExamination.QLDate.value) {
                Swal.fire('warning', 'Please Enter Quality Examination Date', 'warning');
                return;
            }
        }



        // stop here if form is invalid
        if (this.QualtyFormQualityExamination.invalid) {
            return false;
        }
        // if (!this.qualty.IsActpt_reject.value) {      
        //     Swal.fire('warning', "Please Select Goods Status", 'warning');
        //     return false;    
        // }

        // if (this.qualty.IsActpt_reject.value=='0') {
        //   if (!this.qualty.reject_rmks.value) {
        //     Swal.fire('warning', "Please Enter Rejected Remarks", 'warning');
        //     return false;
        //   }
        // }


        for (let i = 0; i < this.QPQualityExamination.length; i++) {
            if (!this.QPQualityExamination.value[i].pramentervalue) {
                Swal.fire('warning', "Please Enter All Quality Parameters", 'warning');
                return false;
            }
        }




        if (savetype == "0") {

            Swal.fire({
                title: 'Are you sure?',
                text: "You want to reject the truck!",
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, Sure!'
            }).then((result) => {
                if (result.isConfirmed) {
                    this.SubmitMethodQualityExamination(savetype);
                }
                else {
                    return false;
                }
            })
        }
        else {
            this.SubmitMethodQualityExamination(savetype);
        }

    }



    logUserName: string = sessionStorage.getItem("logUserCode");
    SubmitMethodQualityExamination(savetype) {



        let QP_idlist: string[] = [];
        let QP_namelist: string[] = [];
        let QP_ACTUALlist: string[] = [];
        let QP_ENTERlist: string[] = [];

        for (let i = 0; i < this.QPQualityExamination.length; i++) {
            if (!this.QPQualityExamination.value[i].pramentervalue) {
                Swal.fire('warning', "Please Enter All Quality Parameters", 'warning');
                return false;
            }
            QP_idlist.push(this.QPQualityExamination.value[i].PramID);
            QP_namelist.push(this.QPQualityExamination.value[i].PramName);
            QP_ACTUALlist.push(this.QPQualityExamination.value[i].pramvalue);
            QP_ENTERlist.push(this.QPQualityExamination.value[i].pramentervalue);
        }


        this.showloader = true;
        const rowsleted = this.rowseledtedQualityExamination as any;
        const bcount: string = rowsleted.bookinG_COUNT;
        const req = new InputRequest();
        // req.INPUT_01 = this.qualty.Tknid.value;
        // req.INPUT_02 = this.qualty.DepositorName.value.split(":")[1];//booking id
        // req.INPUT_03 = this.qualty.DepositorName.value.split(":")[2];//regist id
        // req.INPUT_04 = this.workLocationCode;//WHID
        // req.INPUT_05 = this.qualty.commoditygroup.value.split(":")[0];
        // req.INPUT_06 = this.qualty.commoditygroup.value.split(":")[1];
        // req.INPUT_07 = this.qualty.commodity.value.split(":")[0];
        // req.INPUT_08 = this.qualty.commodity.value.split(":")[1];

        req.INPUT_01 = this.tokeN_IDlistQualityExamination;
        req.INPUT_02 = this.bookinG_IDlistQualityExamination;//booking id
        req.INPUT_03 = this.reservatioN_IDlistQualityExamination;//regist id
        req.INPUT_04 = this.workLocationCode;//WHID
        req.INPUT_05 = this.commoditY_CODElistQualityExamination;
        req.INPUT_06 = this.commoditY_GROUPlistQualityExamination;
        req.INPUT_07 = this.commodity_idlistQualityExamination;
        req.INPUT_08 = this.commoditylistQualityExamination;
        req.INPUT_09 = this.qualtyQualityExamination.Variety.value.split(":")[0];
        req.INPUT_10 = this.qualtyQualityExamination.Variety.value.split(":")[1];
        req.INPUT_11 = this.qualtyQualityExamination.grade.value.split(":")[0];
        req.INPUT_12 = this.qualtyQualityExamination.grade.value.split(":")[1];
        req.INPUT_13 = QP_namelist.join(',');
        req.INPUT_14 = QP_idlist.join(',');
        req.INPUT_15 = QP_ACTUALlist.join(',');//percentage
        req.INPUT_16 = QP_ENTERlist.join(',');
        req.INPUT_17 = "1";//Receipt In
        req.INPUT_18 = savetype;//this.qualty.IsActpt_reject.value;
        req.INPUT_19 = this.qualtyQualityExamination.reject_rmks.value;
        req.INPUT_20 = this.registratioN_TYPElistQualityExamination;//reg type
        req.INPUT_21 = rowsleted.wM_TOKEN_ID;//wagon request id

        req.INPUT_25 = this.qualtyQualityExamination.CropYear.value.split(":")[0];
        req.INPUT_26 = this.qualtyQualityExamination.Comisurancevalue.value;
        req.INPUT_27 = this.qualtyQualityExamination.Category.value;
        if (this.QLTagQualityExamination == true) {
            req.INPUT_28 = this.qualtyQualityExamination.QLDate.value;
        }
        req.CALL_SOURCE = "WEB";
        req.USER_NAME = this.logUserName;

        console.log(req,'receipt in gov-psu quality');
        this.service.postData(req, "SaveQualityChecking").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                let result = data.Details[0];

                Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Quality Checking Details Saved Successfully !!!", 'success');

                if (savetype == '1')
                //this.router.navigate(['/QuantityExamination']);
                {
                    this.tokenQualityExamination = '';
                    this.isSubmitQualityExamination = false;
                    this.istableQualityExamination = false;
                    this.QualtyFormQualityExamination.reset();
                    this.loadtokenlistQualityExamination();
                    this.LoadTokensQuantityExamination();
                    this.toggleCollapse('collapse7');
                }
                //window.location.href = this.service.sidemenuurl + '/QuantityExamination';
                else
                {
                    this.tokenQualityExamination = '';
                    this.isSubmitQualityExamination = false;
                    this.istableQualityExamination = false;
                    this.QualtyFormQualityExamination.reset();
                    this.loadtokenlistQualityExamination();
                    this.LoadTokensQuantityExamination();
                }
                    //window.location.href = this.service.sidemenuurl + '/GateInnew';
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');

        },
            error => console.log(error));
    }








    //old--req
    LoadDep_ComodityDetailsQualityExamination() {
        this.dep_comf_listQualityExamination = [];
        this.qualtypramlistQualityExamination = [];
        this.comd_vartylistQualityExamination = [];
        this.gradelistQualityExamination = [];
        this.istableQualityExamination = false;
        this.qualtyQualityExamination.DepositorName.setValue(null);
        this.qualtyQualityExamination.commoditygroup.setValue(null);
        this.qualtyQualityExamination.commodity.setValue(null);
        this.qualtyQualityExamination.Variety.setValue(null);
        this.qualtyQualityExamination.grade.setValue(null);

        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = this.qualtyQualityExamination.Tknid.value;
        req.INPUT_02 = "COMDLISTOFTKN";
        this.service.postData(req, "WeighmentTokenList").subscribe(data => {
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

                this.dep_comf_listQualityExamination = data.Details;
                this.showloader = false;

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

    changedepstrnameQualityExamination() {

        //alert(this.qualty.DepositorName.value.split(":")[1]);
        this.istableQualityExamination = false;
        this.qualtypramlistQualityExamination = [];
        this.comd_vartylistQualityExamination = [];
        this.gradelistQualityExamination = [];
        this.comdtylistQualityExamination = [];
        this.qualtyQualityExamination.commoditygroup.setValue(null);
        this.qualtyQualityExamination.commodity.setValue(null);
        this.qualtyQualityExamination.Variety.setValue(null);
        this.qualtyQualityExamination.grade.setValue(null);
        if (this.qualtyQualityExamination.DepositorName.value) {
            this.comdtylistQualityExamination = this.dep_comf_listQualityExamination.filter(m => m.bookinG_ID == this.qualtyQualityExamination.DepositorName.value.split(":")[1]);
            this.fillcommoditysQualityExamination(this.comdtylistQualityExamination);
        }


    }
    fillcommoditysQualityExamination(slctddata: any) {
        this.qualtyQualityExamination.commoditygroup.setValue(slctddata.commoditY_CODE);
        this.qualtyQualityExamination.commodity.setValue(slctddata.commodity_id);

    }
    changecmodtygrupQualityExamination() {

        this.comd_vartylistQualityExamination = [];
        this.gradelistQualityExamination = [];
        this.istableQualityExamination = false;

        this.qualtyQualityExamination.commodity.setValue(null);
        this.qualtyQualityExamination.Variety.setValue(null);
        this.qualtyQualityExamination.grade.setValue(null);


    }


    inslistQualityExamination: any;
    cropchangeQualityExamination() {
        debugger
        const rowsleted = this.rowseledtedQualityExamination as any;
        if (rowsleted.tokeN_ID.includes('BK')) {
            this.inslistQualityExamination = this.gradelistQualityExamination.filter(x => x.grade_id == this.qualtyQualityExamination.grade.value.split(':')[0] && x.varietY_ID == this.qualtyQualityExamination.Variety.value.split(':')[0] && x.croP_YEAR == this.qualtyQualityExamination.CropYear.value.split(':')[0]);
        }
        else {

            if (this.qualtyQualityExamination.CropYear.value) {
                this.qualtyQualityExamination.Comisurancevalue.setValue(this.qualtyQualityExamination.CropYear.value.split(":")[1]);
            }
        }
        console.log(this.inslistQualityExamination);
        if (this.inslistQualityExamination.length > 0) {
            this.qualtyQualityExamination.Comisurancevalue.setValue(this.inslistQualityExamination[0].insurancE_VALUE);

        }
        else {
            this.qualtyQualityExamination.Comisurancevalue.setValue('');
        }



    }


    PreviousDateQualityExamination() {


        const req = new InputRequest();
        req.DIRECTION_ID = "40";
        req.TYPEID = "PREVIOUS_DATES";

        this.service.postData(req, "CashReceipt40").subscribe(data => {
            if (data.statusCode == "401") {
                Swal.fire('warning', 'UnAuthorized User', 'warning');
                this.router.navigate(['/Login']); return;
            } if (data.StatusCode == "100") {


                this.NgbDateStructQualityExamination = { year: Number(data.Details[0].previouS_FIFTEEN.split('-')[2]), month: Number(data.Details[0].previouS_FIFTEEN.split('-')[1]), day: Number(data.Details[0].previouS_FIFTEEN.split('-')[0]) }

                console.log(data);
            }

        },
            error => console.log(error));
    }



    LoadBookTranferDataQualityExamination() {
        this.showloader = true;
        const req = new InputRequest();
        req.TYPEID = "GET_BOOK_TRANSFER";
        const rowsleted = this.rowseledtedQualityExamination as any;
        req.INPUT_01 = rowsleted.reservatioN_ID;
        req.INPUT_02 = rowsleted.bookinG_ID;
        req.DIRECTION_ID = "47";



        this.service.postData(req, "LWC47").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                //  this.Booktranslist = data.Details.filter(x => x.commoditY_CODE == rowsleted.bookinG_ID && x.commoditY_CODE == rowsleted.registereD_ID);
                if (data.Details.length > 0) {
                    this.comd_vartylistQualityExamination = data.Details;
                    this.gradelistQualityExamination = data.Details;
                    this.insurancelistQualityExamination = data.Details;
                }
                else {

                    Swal.fire('warning', 'This Booking ID does not have Book Transfer IDs', 'warning'); return;
                }
            }
            else {

                Swal.fire('warning', 'This Booking ID does not have Book Transfer IDs', 'warning'); return;
            }
        },
            error => console.log(error));


    }

    //Ouality Examination end

    //--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

    //Ouantity Examination end

    userkeywordQuantityExamination: string = "name";
    isSubmitQuantityExamination: boolean = false;
    isRejectQuantityExamination: boolean = false;
    isQtySubmitQuantityExamination: boolean = false;
    QETagQuantityExamination: boolean = false;
    DepFormQuantityExamination: FormGroup;
    QtyFormQuantityExamination: FormGroup;
    QuantityCheckQuantityExamination: FormGroup;
    tokensQuantityExamination: any = [];
    isTableQuantityExamination: boolean = false;
    gridColumnApiQuantityExamination: any = [];
    gridApiQuantityExamination: any = [];
    public rowseledtedQuantityExamination: object;
    frameworkComponentsQuantityExamination: any;
    public componentsQuantityExamination;
    public defaultColDefQuantityExamination;
    UserslistQuantityExamination: any[];
    netWeightQuantityExamination: any = 0;
    BagsWeightQuantityExamination: any = 0;
    commoWeightQuantityExamination: any = 0;

    columnDefsQuantityExamination = [
        { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
        { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), checkboxSelection: true, },
        { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
        { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME', },
        { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', },
        { headerName: 'No Of Bags', width: 100, field: 'bags', },
        { headerName: 'Consignment Number', width: 150, field: 'consigneR_NO', },
        { headerName: 'Miller/Procurement Name', width: 150, field: 'milleR_NAME', },
        { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
        { headerName: 'Commodity Name', width: 200, field: 'commodity', },
        { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
        { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },
        { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true },
        { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"), width: 100, floatingFilter: false, cellRenderer: 'buttonRendererQuantityExamination' }
    ];
    @ViewChild('agGridQuantityExamination') agGridQuantityExamination: AgGridAngular;
    @ViewChild('previewModalQuantityExamination') public previewModalQuantityExamination: ModalDirective;

    currentyearQuantityExamination: number; currentmonthQuantityExamination: number; currentdayQuantityExamination: number;
    NgbDateStructQuantityExamination: any;


    get depQuantityExamination() { return this.DepFormQuantityExamination.controls; }
    get qtyQuantityExamination() { return this.QtyFormQuantityExamination.controls; }
    get bQuantityExamination() { return this.qtyQuantityExamination.bags as FormArray; }


    get recordQuantityExamination() { return this.QuantityCheckQuantityExamination.controls; }
    get weightQuantityExamination() { return this.recordQuantityExamination.records as FormArray; }

    BindDataQuantityExamination(params) {
        this.gridApiQuantityExamination = params.api;
        this.gridColumnApiQuantityExamination = params.columnApi;
        this.LoadTokensQuantityExamination();
    }

    dataclickedQuantityExamination(params) {
        if (params.colDef.cellRenderer == "buttonRendererQuantityExamination") {
            this.DeleteTokenQuantityExamination(params);
        }
    }

    tokeNQuantityExamination: any;
    DeleteTokenQuantityExamination(row): void {
        const data = row.data;
        this.tokeNQuantityExamination = data.tokeN_ID;
        Swal.fire({
            title: 'If Token was deleted ,It will moved to Gate In Stage',
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            denyButtonText: `Don't delete`,
        }).then((result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
                this.FinalDeleteQuantityExamination();
            } else if (result.isDenied) {
                return false
            }
        })
    }
    FinalDeleteQuantityExamination() {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = this.workLocationCode;
        req.INPUT_02 = this.tokeNQuantityExamination;
        req.DIRECTION_ID = "30";

        this.service.postData(req, "TokenDelete").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    Swal.fire(data.Details[0].statuS_TEXT);
            
                //Swal.fire('success', "Token : " + this.tokeNQuantityExamination + " , Dumping Deatils Deleted Successfully !!!", 'success');
                //this.router.navigate(['/GateIn']);
                window.location.href = this.service.sidemenuurl + '/GateInnew';
                return;
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');
        },
            error => console.log(error));
    }
    uniqueconsQuantityExamination: boolean = true;
    LoadTokensQuantityExamination() {
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }
        this.tokensQuantityExamination = [];
        this.service.postData(obj, "GetQuantityTokens").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.tokensQuantityExamination = data.Details;
                this.gridApiQuantityExamination.setRowData(this.tokensQuantityExamination);
            }
            else {

                console.log(data.StatusMessage);
                this.gridApiQuantityExamination.setRowData(this.tokensQuantityExamination);

            }
        },
            error => console.log(error));
    }
    netweightTQuantityExamination: any; commweightQuantityExamination: any; bagsQuantityExamination: any; selwarehseQuantityExamination: any; ispreviousQuantityExamination: any;
    tokeN_IDlistQuantityExamination: any; bookinG_IDlistQuantityExamination: any; reservatioN_IDlistQuantityExamination: any; commoditY_CODElistQuantityExamination: any; commoditY_GROUPlistQuantityExamination: any;
    commoditylistQuantityExamination: any; commodity_idlistQuantityExamination: any; registratioN_TYPElistQuantityExamination: any; consigneR_NOlistQuantityExamination: any;
    firstconsignerQuantityExamination: any; uniquelistQuantityExamination: any[]; milleR_NAMElistQuantityExamination: any; uniqueMlistQuantityExamination: any[];

    tokenQuantityExamination: any;
    getSelectedRowsQuantityExamination(): void {
        //this.QETag=false;
        //this.rowseledted = {};
        this.uniquelistQuantityExamination = []; this.uniqueMlistQuantityExamination = [];
        // this.ClearBookingDatails();
        const selectedNodes = this.agGridQuantityExamination.api.getSelectedNodes();
        const selectedData = selectedNodes.map(node => node.data);
        this.netweightTQuantityExamination = selectedData.map(node => `${node.neT_WEIGHT}`).join(',');
        this.commweightQuantityExamination = selectedData.map(node => `${node.commoditY_WEIGHT}`).join(',');
        this.bagsQuantityExamination = selectedData.map(node => `${node.bags}`).join(',');
        this.ispreviousQuantityExamination = selectedData.map(node => `${node.iS_PREVIOUS_TODAY}`).join(',');
        this.selwarehseQuantityExamination = selectedData.map(node => `${node.warehousE_ID}`).join(',');
        this.tokeN_IDlistQuantityExamination = selectedData.map(node => `${node.tokeN_ID}`).join(',');
        this.bookinG_IDlistQuantityExamination = selectedData.map(node => `${node.bookinG_ID}`).join(',');
        this.reservatioN_IDlistQuantityExamination = selectedData.map(node => `${node.reservatioN_ID}`).join(',');
        this.commoditY_CODElistQuantityExamination = selectedData.map(node => `${node.commoditY_CODE}`).join(',');
        this.commoditY_GROUPlistQuantityExamination = selectedData.map(node => `${node.commoditY_GROUP}`).join(',');
        this.commoditylistQuantityExamination = selectedData.map(node => `${node.commodity}`).join(',');
        this.commodity_idlistQuantityExamination = selectedData.map(node => `${node.commodity_id}`).join(',');
        this.registratioN_TYPElistQuantityExamination = selectedData.map(node => `${node.registratioN_TYPE}`).join(',');
        this.consigneR_NOlistQuantityExamination = selectedData.map(node => `${node.consigneR_NO}`).join(',');
        this.milleR_NAMElistQuantityExamination = selectedData.map(node => `${node.milleR_NAME}`).join(',');


        //  const map = this.consigneR_NOlist.split(',').reduce((acc, e) => acc.set(e, (acc.get(e) || 0) + 1), new Map());
        //  //console.log([map.keys()]);
        //  const uniqueString = [new Set(this.firstconsigner)];
        //  console.log(uniqueString);

        this.tokenQuantityExamination = "";
        this.tokenQuantityExamination = this.tokeN_IDlistQuantityExamination;

        let unique = this.consigneR_NOlistQuantityExamination.split(',').filter((item, i, ar) => ar.indexOf(item) === i);
        let uniqueM = this.milleR_NAMElistQuantityExamination.split(',').filter((item, i, ar) => ar.indexOf(item) === i);
        this.uniquelistQuantityExamination = unique;
        this.uniqueMlistQuantityExamination = uniqueM;
        console.log(unique);



        // if(this.isprevious.split(',')[0] == "1")
        // {
        //   this.QETag=false;
        // }
        // else
        //   this.QETag=true;



        this.TotalQuantityExamination();
        this.CalBagWeightQuantityExamination();

    }

    TotalQuantityExamination() {
        debugger;
        if (this.uniqueconsQuantityExamination == false) {
            Swal.fire('warning', "Please select single consignment number trips only", 'warning');
            return false;
        }
        this.netWeightQuantityExamination = Number(this.netweightTQuantityExamination.split(',').reduce((acc, cur) => acc + Number(cur), 0));
        this.commoWeightQuantityExamination = Number(this.commweightQuantityExamination.split(',').reduce((acc, cur) => acc + Number(cur), 0));
        this.depQuantityExamination.NoOfBags.setValue(this.bagsQuantityExamination.split(',').reduce((acc, cur) => acc + Number(cur), 0));
    }

    makeCellClickedQuantityExamination(event) {
        this.QETagQuantityExamination = false;
        if (this.IsPerAdd == "1") {

            this.ClearBookingDatailsQuantityExamination();
            if (event.node.selected == true) {

                this.isparttagQuantityExamination = false;
                this.rowseledtedQuantityExamination = {};
                this.isTableQuantityExamination = true;

                this.rowseledtedQuantityExamination = event.node.data;


                // this.netWeight = Number(event.node.data.neT_WEIGHT); 
                // this.commoWeight = Number(event.node.data.commoditY_WEIGHT);
                // this.dep.NoOfBags.setValue(event.node.data.bags);

                if (event.node.data.iS_PREVIOUS_TODAY == "1") {
                    this.QETagQuantityExamination = true;
                }
                else
                    this.QETagQuantityExamination = true;

                // this.CalBagWeight();
            }
        }
        this.getSelectedRowsQuantityExamination();


    }

    actbagweightchangeQuantityExamination(event) {

    }
    isparttagQuantityExamination: boolean = false;
    IsPartChangeQuantityExamination() {
        this.depQuantityExamination.PBagWeight.setValue('');
        if (this.depQuantityExamination.Ispart.value == "1") {
            this.isparttagQuantityExamination = true;
        }
        else
            this.isparttagQuantityExamination = false;
    }
    CalDiffWeightQuantityExamination(event) {
        //this.ClearBookingDatails();
        //this.getSelectedRows();

        if (Number(this.depQuantityExamination.ABagWeight.value) > 0 && Number(this.depQuantityExamination.AvgBagWeight.value) > 0) {
            this.depQuantityExamination.DiffBagWeight.setValue(((Number(this.depQuantityExamination.AvgBagWeight.value) - Number(this.depQuantityExamination.ABagWeight.value)) * 1000).toFixed(0))
            if (Number(this.depQuantityExamination.DiffBagWeight.value) < -250)
                this.isRejectQuantityExamination = true;
            else
                this.isRejectQuantityExamination = false;
        }
        else
            this.depQuantityExamination.DiffBagWeight.setValue('');
    }
    per10QuantityExamination: any;
    QuantityPreviewQuantityExamination() {
        debugger;
        this.checkQuantityExamination = true;
        if (this.uniquelistQuantityExamination.length > 1) {
            Swal.fire('warning', 'Please Select single consignment number trucks only', 'warning');
            this.depQuantityExamination.ABagWeight.setValue(''); return;
        }
        if (this.uniqueMlistQuantityExamination.length > 1) {
            Swal.fire('warning', 'Please Select single consignment number trucks only', 'warning');
            this.depQuantityExamination.ABagWeight.setValue(''); return;
        }

        if (!this.depQuantityExamination.Ispart.value) {
            Swal.fire('warning', "Please Select Partial Filled Bag Available Or Not", 'warning');
            return false;
        }
        if (this.depQuantityExamination.Ispart.value == "1") {
            if (!this.depQuantityExamination.PBagWeight.value) {
                Swal.fire('warning', "Please Enter Partially Filled Bag Weight(KGs)", 'warning'); return;
            }
        }

        if (!this.depQuantityExamination.NoOfBags.value) {
            Swal.fire('warning', "Please Enter No Of Bags", 'warning');
            return false;
        }
        if (!this.depQuantityExamination.ABagWeight.value) {
            Swal.fire('warning', "Please Enter Standard Bag Weight", 'warning');
            return false;
        }
        this.per10QuantityExamination = (Number(this.depQuantityExamination.NoOfBags.value) * 0.1);
        console.log(this.per10QuantityExamination);
        this.previewModalQuantityExamination.show();
    }
    abwQuantityExamination: any;
    CalBagWeightQuantityExamination() {
        this.depQuantityExamination.ABagWeight.setValue('');
        this.depQuantityExamination.AvgBagWeight.setValue('');
        this.depQuantityExamination.DiffBagWeight.setValue('');
        if (this.depQuantityExamination.NoOfBags.value) {
            let bagva = ((this.netWeightQuantityExamination / Number(this.depQuantityExamination.NoOfBags.value)) * 1000).toFixed(3);
            // this.dep.ABagWeight.setValue(bagva);
            this.abwQuantityExamination = bagva;
        }
        else
            // this.dep.ABagWeight.setValue('');
            this.abwQuantityExamination = '';
    }
    avgbagchangeQuantityExamination() {
        this.memoQuantityExamination = false;
        this.weightQuantityExamination.reset();
        this.weightQuantityExamination.clear();
    }
    AddBagQuantityExamination(i) {
        this.memoQuantityExamination = false;
        debugger;
        if (this.QtyFormQuantityExamination.invalid) {
            return false;
        }
        console.log(this.bQuantityExamination.length);
        if (this.bQuantityExamination.length >= 1) {

            if (Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 1].To) < Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 1].From)) {
                Swal.fire('warning', "Please Enter Valid Range", 'warning'); return;
            }
            if (Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 1].To) > Number(this.depQuantityExamination.NoOfBags.value)) {
                Swal.fire('warning', "Range must be less than the Number of total bags", 'warning'); return;
            }
        }


        this.bQuantityExamination.push(this.formBuilder.group({
            BagWeight: ['', Validators.required],
            From: ['', Validators.required],
            To: ['', Validators.required],
        }));



        if (this.bQuantityExamination.length == 1) {
            this.bQuantityExamination.controls[0].patchValue({

                From: 1,
            });
        }
        else {
            this.bQuantityExamination.controls[this.bQuantityExamination.length - 1].patchValue({

                From: Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 2].To) + 1,
            });
        }


    }
    FromChangeQuantityExamination(l) {
        debugger;
        this.memoQuantityExamination = false;
        l++;
        for (let k = 0; l <= this.bQuantityExamination.length - 1; l++) {
            this.bQuantityExamination.removeAt(l);
        }
    }
    memoQuantityExamination: boolean = false;
    checkQuantityExamination: boolean = false;

    avgtweightQuantityExamination: any;
    avgnweightQuantityExamination: any;
    totnweightQuantityExamination: any;
    totgweightQuantityExamination: any;
    tottweightQuantityExamination: any;
    avgqtyweightQuantityExamination: any;
    AddBagWeightQuantityExamination() {
        this.checkQuantityExamination = false;
        this.weightQuantityExamination.reset();
        this.weightQuantityExamination.clear();

        debugger;
        if (this.QtyFormQuantityExamination.invalid) {
            return false;
        }


        if ((Number(this.bQuantityExamination.value[0].To) < Number(this.bQuantityExamination.value[0].From)) || (Number((this.bQuantityExamination.value[this.bQuantityExamination.length - 1].To) < Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 1].From)))) {
            Swal.fire('warning', "Please Enter Valid Range", 'warning'); return;
        }
        if ((Number(this.bQuantityExamination.value[0].To) > Number(this.depQuantityExamination.NoOfBags.value))) {
            Swal.fire('warning', "Range must be less than the Number of total bags", 'warning'); return;
        }
        if ((Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 1].To) > Number(this.depQuantityExamination.NoOfBags.value))) {
            Swal.fire('warning', "Range must be less than the Number of total bags", 'warning'); return;
        }
        if (Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 1].To) < Number(this.per10QuantityExamination)) {
            Swal.fire('warning', 'Please Examine the minimum 10 percentage in total bags', 'warning');
            return;
        }
        this.memoQuantityExamination = true;
        this.checkQuantityExamination = true;


        //CHANGED CODE START

        for (let i = 0; i < this.bQuantityExamination.length; i++) {

            for (let j = Number(this.bQuantityExamination.value[i].From); j <= Number(this.bQuantityExamination.value[i].To); j++) {
                if (i >= 0) {
                    this.weightQuantityExamination.push(this.formBuilder.group({
                        ABagWeight: ['', Validators.required],

                    }));
                }

                this.weightQuantityExamination.controls[j - 1].patchValue({
                    ABagWeight: this.bQuantityExamination.value[i].BagWeight,

                });
            }
        }


        let bagwet = 0;
        for (let i = 0; i < this.weightQuantityExamination.length; i++) {

            bagwet += Number(this.weightQuantityExamination.value[i].ABagWeight);
        }


        let avgbagwe = (bagwet / this.weightQuantityExamination.length).toFixed(3);



        //CHANGED CODE END


        const rowsleted = this.rowseledtedQuantityExamination as any;
        // let bagwet = 0;
        // for (let i = 0; i < this.b.length; i++) {

        //   bagwet += Number(this.b.value[i].BagWeight);
        // }
        // let avgbagwe = (bagwet / this.b.length).toFixed(3);
        this.depQuantityExamination.AvgBagWeight.setValue(avgbagwe);

        this.avgqtyweightQuantityExamination = avgbagwe;

        this.avgtweightQuantityExamination = Number(rowsleted.eacH_EMPTY_GUNNY_WEIGHT);
        this.avgnweightQuantityExamination = (Number(this.avgqtyweightQuantityExamination) - Number(rowsleted.eacH_EMPTY_GUNNY_WEIGHT)).toFixed(3);


        if (this.depQuantityExamination.Ispart.value == "1") {
            if (!this.depQuantityExamination.PBagWeight.value) {
                Swal.fire('warning', "Please Enter Partially Filled Bag Weight(KGs)", 'warning'); return;
            }
            else {
                this.totgweightQuantityExamination = ((Number(this.avgqtyweightQuantityExamination) * (Number(this.depQuantityExamination.NoOfBags.value) - 1)) + (Number(this.depQuantityExamination.PBagWeight.value) + Number(rowsleted.eacH_EMPTY_GUNNY_WEIGHT))).toFixed(3);
                this.tottweightQuantityExamination = (Number(this.avgtweightQuantityExamination) * Number(this.depQuantityExamination.NoOfBags.value)).toFixed(3);
                this.totnweightQuantityExamination = Math.round(Number(Number(this.totgweightQuantityExamination) - Number(this.tottweightQuantityExamination)));
            }
        }
        else {
            this.totgweightQuantityExamination = (Number(this.avgqtyweightQuantityExamination) * Number(this.depQuantityExamination.NoOfBags.value)).toFixed(3);
            this.tottweightQuantityExamination = (Number(this.avgtweightQuantityExamination) * Number(this.depQuantityExamination.NoOfBags.value)).toFixed(3);
            this.totnweightQuantityExamination = Math.round(Number(Number(this.avgnweightQuantityExamination) * Number(this.depQuantityExamination.NoOfBags.value)));
        }
    }

    RemoveBagQuantityExamination(index) {
        debugger;
        for (let i = this.bQuantityExamination.length; index <= i; i--) {
            this.bQuantityExamination.removeAt(i);
        }
    }

    ClearBookingDatailsQuantityExamination() {
        this.DepFormQuantityExamination.reset();
        this.QtyFormQuantityExamination.reset();
        this.QuantityCheckQuantityExamination.reset();
        this.bQuantityExamination.clear();
        this.bQuantityExamination.reset();
        this.weightQuantityExamination.reset();
        this.weightQuantityExamination.clear();
        this.AddBagQuantityExamination('0');
        //this.depQuantityExamination.flowtype.patchValue('20');
        this.depQuantityExamination.flowtype.patchValue('10');
    }

    SaveQuatityQuantityExamination() {
        this.isQtySubmitQuantityExamination = true;
        this.AddBagWeightQuantityExamination();
        // stop here if form is invalid
        if (this.QtyFormQuantityExamination.invalid) {
            return false;
        }



        if ((Number(this.bQuantityExamination.value[0].To) < Number(this.bQuantityExamination.value[0].From)) || (Number((this.bQuantityExamination.value[this.bQuantityExamination.length - 1].To) < Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 1].From)))) {
            Swal.fire('warning', "Please Enter Valid Range", 'warning'); return;
        }
        if ((Number(this.bQuantityExamination.value[0].To) > Number(this.depQuantityExamination.NoOfBags.value))) {
            Swal.fire('warning', "Range must be less than the Number of total bags", 'warning'); return;
        }
        if ((Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 1].To) > Number(this.depQuantityExamination.NoOfBags.value))) {
            Swal.fire('warning', "Range must be less than the Number of total bags", 'warning'); return;
        }
        if (Number(this.bQuantityExamination.value[this.bQuantityExamination.length - 1].To) < Number(this.per10QuantityExamination)) {
            Swal.fire('warning', 'Please Examine the minimum 10 percentage in total bags', 'warning');
            return;
        }
        this.showloader = true;
        this.depQuantityExamination.DiffBagWeight.setValue(((Number(this.depQuantityExamination.AvgBagWeight.value) - Number(this.depQuantityExamination.ABagWeight.value)) * 1000).toFixed(3));
        this.showloader = false;

        Swal.fire({
            title: 'Do you want to  save the Average Gross Weight Per Bag to ' + this.avgqtyweightQuantityExamination + ' (Kg)?',
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: 'Yes',
            denyButtonText: 'No',
            customClass: {
                actions: 'my-actions',
                cancelButton: 'order-1 right-gap',
                confirmButton: 'order-2',
                denyButton: 'order-3',
            }
        }).then((result) => {
            if (result.isConfirmed) {
                this.previewModalQuantityExamination.hide();

            } else if (result.isDenied) {
                return;
            }
        })





    }
    // commodityweightQuantityExamination:any;
    // commoditydiffQuantityExamination:any;
    // diffcommodityweightQuantityExamination:any;
    getCommodityWeightQuantityExamination()
    {
        const req = new InputRequest(); 
        if (this.uniquelistQuantityExamination.length > 1) {
            Swal.fire('warning', "Please select single consignment number trips only", 'warning');
            return false;
        }
        req.DIRECTION_ID = '59';
        req.TYPEID = 'COMMODITY_WEIGHT'; 
        req.INPUT_01 = this.tokenQuantityExamination;
        this.showloader = true;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
          this.showloader = false;
          if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
            debugger
            this.depQuantityExamination.cw.patchValue(Number(data.Details[0].commoditY_WEIGHT) * 1000);
            this.depQuantityExamination.dcw.patchValue("20");
            this.depQuantityExamination.ncw.patchValue(Number(this.depQuantityExamination.cw.value) - Number(this.depQuantityExamination.dcw.value));
          }
          else {
            Swal.fire("info", data.StatusMessage, "info");
          }
        },
          error => console.log(error));
    }

    SaveQuantitytyCheckingQuantityExamination(stype) {
        debugger
        this.isSubmitQuantityExamination = true;
        const savetype: string = stype;
        // stop here if form is invalid
        if(this.depQuantityExamination.flowtype.value == '20')
        {
            this.depQuantityExamination.ABagWeight.patchValue('0');
            this.depQuantityExamination.AvgBagWeight.patchValue('0');
            this.depQuantityExamination.DiffBagWeight.patchValue('0');
            this.depQuantityExamination.Ispart.patchValue('0');
            this.depQuantityExamination.PBagWeight.patchValue('0');
        }
        
        if (this.DepFormQuantityExamination.invalid) {
            return false;
        }
        if (this.depQuantityExamination.Ispart.value == "1") {
            if (!this.depQuantityExamination.PBagWeight.value) {
                Swal.fire('warning', "Please Enter Partially Filled Bag Weight(KGs)", 'warning'); return;
            }
        }

        if (this.QETagQuantityExamination == true) {
            if (!this.depQuantityExamination.QEDate.value) {
                Swal.fire('warning', 'Please Enter Quantity Examination Date', 'warning');
                return;
            }
        }


        this.showloader = true;
        let bagslist: string[] = [];
        let fromlist: string[] = [];
        let tolist: string[] = [];
        for (let i = 0; i < this.bQuantityExamination.length; i++) {
            bagslist.push(this.bQuantityExamination.value[i].BagWeight);
            fromlist.push(this.bQuantityExamination.value[i].From);
            tolist.push(this.bQuantityExamination.value[i].To);
        }

        const req = new InputRequest();
        const rowsleted = this.rowseledtedQuantityExamination as any;
        //const bcount: string = rowsleted.bookinG_COUNT;

        req.INPUT_01 = this.tokeN_IDlistQuantityExamination;
        req.INPUT_02 = this.selwarehseQuantityExamination.split(',')[0];
        req.INPUT_03 = this.bookinG_IDlistQuantityExamination.split(',')[0];
        req.INPUT_04 = this.reservatioN_IDlistQuantityExamination.split(',')[0];
        req.INPUT_05 = this.commoditY_CODElistQuantityExamination.split(',')[0];
        req.INPUT_06 = this.commoditY_GROUPlistQuantityExamination.split(',')[0];
        req.INPUT_07 = this.commodity_idlistQuantityExamination.split(',')[0];
        req.INPUT_08 = this.commoditylistQuantityExamination.split(',')[0];
        req.INPUT_09 = "1";//Receipt In
        req.INPUT_10 = savetype;//0 Reject 1 Accept
        req.INPUT_11 = this.registratioN_TYPElistQuantityExamination.split(',')[0];
        req.INPUT_12 = this.bagsQuantityExamination;//this.dep.NoOfBags.value;
        req.INPUT_13 = this.abwQuantityExamination;
        req.INPUT_14 = this.depQuantityExamination.AvgBagWeight.value;
        req.INPUT_15 = this.depQuantityExamination.DiffBagWeight.value;
        if(this.depQuantityExamination.flowtype.value == '20')
        {
            req.INPUT_16 = "0";
            req.INPUT_23 = "0";
            req.INPUT_24 = "0";    
            req.INPUT_30 = this.depQuantityExamination.ncw.value;
            req.INPUT_31 = '20kg difference';
        }
        else
        {
            req.INPUT_16 = bagslist.join(",");
            req.INPUT_23 = fromlist.join(",");
            req.INPUT_24 = tolist.join(",");
            req.INPUT_30 = this.totnweightQuantityExamination;
            req.INPUT_31 = '10 percent average';
        }
        req.INPUT_25 = this.depQuantityExamination.ABagWeight.value;
        req.INPUT_18 = this.depQuantityExamination.SourceOfReceipt.value;
        req.INPUT_19 = this.depQuantityExamination.CropYear.value;
        req.INPUT_20 = this.depQuantityExamination.NameConsignor.value;
        req.INPUT_21 = this.depQuantityExamination.ConOfBags.value;
        req.INPUT_22 = rowsleted.wM_TOKEN_ID;//wagon request id
        if (this.QETagQuantityExamination == true) {
            req.INPUT_26 = this.depQuantityExamination.QEDate.value;
        }
        req.INPUT_27 = this.depQuantityExamination.ackno.value;
        req.INPUT_28 = this.depQuantityExamination.Ispart.value;
        req.INPUT_29 = this.depQuantityExamination.PBagWeight.value;
        
        req.CALL_SOURCE = "WEB";
        req.USER_NAME = this.logUsercode;
        console.log(req,'receipt in gov-psu quantity');
        this.service.postData(req, "SaveQuantityChecking").subscribe(data => {
            this.showloader = false;
            debugger
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                let result = data.Details[0];

                if (savetype == '1')
                    Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Quantity Examination Accept Details Saved Successfully !!!", 'success');
                else
                    Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Quantity Examination Reject Details Saved Successfully !!!", 'success');


                if (savetype == '1')
                //this.router.navigate(['/Stacking']);
                {
                    this.tokenQuantityExamination = '';
                    this.isSubmitQuantityExamination = false;
                    this.isTableQuantityExamination = false;
                    this.DepFormQuantityExamination.reset();
                    this.previewModalQuantityExamination.hide();
                    this.LoadTokensQuantityExamination();
                    this.LoadTokensStackIn();
                    this.toggleCollapse('collapse8');
                }
                //window.location.href = this.service.sidemenuurl + '/Stacking';
                else
                {
                    this.tokenQuantityExamination = '';
                    this.isSubmitQuantityExamination = false;
                    this.isTableQuantityExamination = false;
                    this.DepFormQuantityExamination.reset();
                    this.previewModalQuantityExamination.hide();
                    this.LoadTokensQuantityExamination();
                    this.LoadTokensStackIn();
                }
                    //window.location.href = this.service.sidemenuurl + '/GateInnew';
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');

        },
            error => console.log(error));

    }
    loaduserlistQuantityExamination(): void {
        this.showloader = true;
        const req = new InputRequest();
        this.service.postData(req, "GetExistingUser_Details").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.UserslistQuantityExamination = data.Details;
            }
        },
            error => console.log(error));
    }

    UserSelectQuantityExamination(event): void {
        this.depQuantityExamination.SourceOfReceipt.setValue("");
    }


    millerlistQuantityExamination: any[];
    LoadMillerListQuantityExamination() {
        this.showloader = true;

        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "TYPEID": "SOURCE_OFF_RECEIPT_DP", "INPUT_01": this.workLocationCode }

        this.service.postData(obj, "MillerData").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.millerlistQuantityExamination = data.Details;


            }


        },
            error => console.log(error));
    }





    PreviousDateQuantityExamination() {


        const req = new InputRequest();
        req.DIRECTION_ID = "40";
        req.TYPEID = "PREVIOUS_DATES";

        this.service.postData(req, "CashReceipt40").subscribe(data => {
            if (data.statusCode == "401") {
                Swal.fire('warning', 'UnAuthorized User', 'warning');
                this.router.navigate(['/Login']); return;
            } if (data.StatusCode == "100") {


                this.NgbDateStructQuantityExamination = { year: Number(data.Details[0].previouS_FIFTEEN.split('-')[2]), month: Number(data.Details[0].previouS_FIFTEEN.split('-')[1]), day: Number(data.Details[0].previouS_FIFTEEN.split('-')[0]) }

                console.log(data);
            }

        },
            error => console.log(error));
    }


    RejectTruckQuantityExamination() {
        Swal.fire({
            title: 'Are you sure?',
            text: "You want to reject the truck!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, Sure!'
        }).then((result) => {
            if (result.isConfirmed) {
                this.SaveQuantitytyCheckingQuantityExamination('0');
            }
            else {
                return false;
            }
        })
    }

    //Ouantity Examination end

    //--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


    //Stack Inn Start

    @ViewChild('agGridStackIn') agGridStackIn: AgGridAngular;
    isSubmitStackIn: boolean = false;
    DepFormStackIn: FormGroup;
    tokensStackIn: any = [];
    commoditiesStackIn: any = [];
    godownsStackIn: any = [];
    comartmentsStackIn: any = [];
    stacktypesStackIn: any = [];
    stacksStackIn: any = [];

    @ViewChild('WLmodalStackIn') public WLmodalStackIn: ModalDirective;
    @ViewChild('sdetailsStackIn') public sdetailsStackIn: ModalDirective;

    @ViewChild('ConformModalDStackIn') public ConformModalDStackIn: ModalDirective;

    isTableStackIn: boolean = false;
    SETagStackIn: boolean = false;
    SVTagStackIn: boolean = false;
    gridColumnApiStackIn: any = [];
    gridApiStackIn: any = [];
    public rowseledtedStackIn: object;
    frameworkComponentsStackIn: any;
    public componentsStackIn;
    public defaultColDefStackIn;
    htcomlistStackIn: string[] = [];
    htserlistStackIn: string[] = [];
    htpriclistStackIn: string[] = [];

    columnDefsStackIn = [
        { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
        // {
        //   headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
        //   cellRenderer: function (params) {
        //     return '<u style="color:blue">' + params.value + '</u>';
        //   },
        //   tooltipField: "TokenId", headerTooltip: "Token Id",
        // },


        { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), checkboxSelection: true, },

        { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
        { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME', },
        { headerName: 'Acknowledgement Number', width: 100, field: 'acK_NUMBER', },
        { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', },
        { headerName: 'Consignment Number', width: 150, field: 'consigneR_NO', },
        { headerName: 'Miller Name', width: 150, field: 'milleR_NAME', },
        { headerName: 'Bags', width: 100, field: 'nO_OF_BAGS', },
        { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
        { headerName: 'Commodity Name', width: 200, field: 'commodity', },
        { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
        // { headerName: 'Quantity Type',  width: 250, field: 'quantitY_TYPE_NAME',   },
        // { headerName: 'No Of Bags/Weight',  width: 250, field: 'nO_OF_BAGS',   },   
        { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },

        { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true },
        //{ headerName: 'Flow Type', width: 100, field: 'floW_TYPE' },
        
        { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"), width: 100, floatingFilter: false, cellRenderer: 'buttonRendererStackIn' }




    ];


    BindDataStackIn(params) {
        this.gridApiStackIn = params.api;
        this.gridColumnApiStackIn = params.columnApi;

        this.LoadTokensStackIn();
    }

    get depStackIn() { return this.DepFormStackIn.controls; }
    get sStackIn() { return this.depStackIn.stackings as FormArray; }

    AddStackStackIn() {
        this.sStackIn.push(this.formBuilder.group({
            GodownName: [null, Validators.required],
            
                    GodownNameD: [null],
                    CompartmentNameD: [null],
            CompartmentName: [null, Validators.required],
            StackType: [null, Validators.required],
            StackName: [null, Validators.required],
            BagsCnt: ['', Validators.required],
            EWeight: ['', Validators.required],
            VWeight: [''],
        }));
    }


    dataclickedStackIn(params) {
        if (params.colDef.cellRenderer == "buttonRendererStackIn") {
            this.DeleteTokenStackIn(params);
        }
    }

    tokeNStackIn: any;
    DeleteTokenStackIn(row): void {
        const data = row.data;
        this.tokeNStackIn = data.tokeN_ID;
        Swal.fire({
            title: 'If Token was deleted ,It will moved to Gate In Stage',
            showDenyButton: true,
            showCancelButton: true,
            confirmButtonText: 'Delete',
            denyButtonText: `Don't delete`,
        }).then((result) => {
            /* Read more about isConfirmed, isDenied below */
            if (result.isConfirmed) {
                this.FinalDeleteStackIn();
            } else if (result.isDenied) {
                return false
            }
        })
    }
    FinalDeleteStackIn() {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = this.workLocationCode;
        req.INPUT_02 = this.tokeNStackIn;
        req.DIRECTION_ID = "30";

        this.service.postData(req, "TokenDelete").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    Swal.fire(data.Details[0].statuS_TEXT);
            
                //Swal.fire('success', "Token : " + this.tokeNStackIn + " , Dumping Deatils Deleted Successfully !!!", 'success');
                //this.router.navigate(['/GateIn']);
                window.location.href = this.service.sidemenuurl + '/GateInnew';
                return;
            }
            else
                Swal.fire('warning', data.StatusMessage, 'warning');
        },
            error => console.log(error));
    }


    RemoveStackStackIn(index) {
        this.sStackIn.removeAt(index);
    }

    LoadTokensStackIn() {
        this.showloader = true;
        this.SaveNextBtnStackIn = true;
        this.tokensStackIn = [];
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }

        this.service.postData(obj, "GetStackTokens").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.tokensStackIn = data.Details;
                this.gridApiStackIn.setRowData(this.tokensStackIn);
            }
            else {

                console.log(data.StatusMessage);
                this.gridApiStackIn.setRowData(this.tokensStackIn);

            }
        },
            error => console.log(error));
    }

    LoadHTCompanyServicesStackIn() {
        this.showloader = true;
        this.htcomlistStackIn = [];
        this.depStackIn.ServiceName.setValue(null);
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }

        this.service.postData(obj, "GetWHHTContractors").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.htcomlistStackIn = data.Details;
                if (this.htcomlistStackIn.length == 1) {
                    this.depStackIn.HTCompanyName.setValue(data.Details[0].hT_REGISTRATION_ID);
                    this.LoadHTServicesStackIn(data.Details[0].hT_REGISTRATION_ID);
                }
            }
        },
            error => console.log(error));
    }

    LoadHTServicesStackIn(event) {
        this.showloader = true;
        this.htserlistStackIn = [];
        this.depStackIn.ServiceName.setValue(null);
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": "1", "INPUT_03": "Inward", "INPUT_04": event }

        this.service.postData(obj, "GetHTServicesList").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.htserlistStackIn = data.Details;
            }
        },
            error => console.log(error));
    }

    LoadGodownsStackIn() {
        this.showloader = true;
        let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }

        this.service.postData(obj, "GetGodowns").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.godownsStackIn = data.Details;
            }
        },
            error => console.log(error));
    }

    LoadStackTypesStackIn() {
        this.showloader = true;

        this.service.getData("GetStackTypes").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.stacktypesStackIn = data.Details;
            }
        },
            error => console.log(error));
    }
    totnweightStackIn: any;
    PtagStackIn: boolean = true;
    flowTypeStackIn:any;
    makeCellClickedStackIn(event) {

debugger
        if (this.IsPerAdd == "1") {
            if (event.node.selected == true) {
                this.totnweightStackIn = "";
                this.SVTagStackIn = false;
                this.SETagStackIn = false;
                this.rowseledtedStackIn = {};
                this.isTableStackIn = true;

                this.rowseledtedStackIn = event.node.data;
                this.ClearBookingDatailsStackIn();
                this.depStackIn.BagWeight.setValue(Number(event.node.data.bagS_WEIGHT) - Number(event.node.data.eacH_EMPTY_GUNNY_WEIGHT));
                this.totnweightStackIn = (Number(event.node.data.wC_NET_WEIGHT) / 1000).toFixed(3);
                this.flowTypeStackIn = event.node.data.floW_TYPE;
                this.sStackIn.controls[0].patchValue({ GodownName: event.node.data.godowN_ID + ':' + event.node.data.godowN_NAME });
                this.sStackIn.controls[0].patchValue({ GodownNameD: event.node.data.godowN_NAME });
                this.GetCompartmentInfoStackIn(this.sStackIn.value[0].GodownName.split(':')[0], 0);
                this.sStackIn.controls[0].patchValue({ CompartmentName: event.node.data.compartmenT_ID + ':' + event.node.data.compartmenT_NAME });
                this.sStackIn.controls[0].patchValue({ CompartmentNameD: event.node.data.compartmenT_NAME });
                this.GetStacksInfoStackIn(this.sStackIn.value[0].CompartmentName.split(':')[0], 0);
                if (event.node.data.iS_PREVIOUS_TODAY == "1") {
                    this.SETagStackIn = true;
                }
                else
                    this.SETagStackIn = true;

                if (event.node.data.iS_SUPER_VISION_APPLICABLE == "0") {
                    this.SVTagStackIn = false;
                }
                else
                    this.SVTagStackIn = false;

                if (event.node.data.iS_STANDARD_BAG == "1") {
                    this.PtagStackIn = false;
                }
                else
                    this.PtagStackIn = true;



                if (event.node.data.tokeN_ID.includes('BK')) {
                    this.LoadBookTranferDataStackIn();
                }


            }
            else {
                window.location.href = this.service.sidemenuurl + '/GateInnew';
            }
            this.getSelectedRowsStackIn();

        }
    }
    tokenStackIn: any;
    warehousE_IDlistStackIn: any; tokeN_IDlistStackIn: any; bookinG_IDlistStackIn: any
    commodity_idlistStackIn: any; consigneR_NOlistStackIn: any; milleR_NAMElistStackIn: any;
    nO_OF_BAGSlistStackIn: any; acK_NUMBERlistStackIn: any;
    multipleStackIn: boolean = false; uniqueClistStackIn: any[];
    uniqueAlistStackIn: any[]; totalbagsStackIn: any[]; totalStackIn: any;
    getSelectedRowsStackIn(): void {
        debugger;
        this.multipleStackIn = false; this.uniqueClistStackIn = []; this.uniqueAlistStackIn = [];
        this.totalbagsStackIn = []; this.totalStackIn = "";
        const selectedNodes = this.agGridStackIn.api.getSelectedNodes();
        const selectedData = selectedNodes.map(node => node.data);
        this.warehousE_IDlistStackIn = selectedData.map(node => `${node.warehousE_ID}`).join(',');
        this.tokeN_IDlistStackIn = selectedData.map(node => `${node.tokeN_ID}`).join(',');
        this.bookinG_IDlistStackIn = selectedData.map(node => `${node.bookinG_ID}`).join(',');
        this.commodity_idlistStackIn = selectedData.map(node => `${node.commodity_id}`).join(',');
        this.consigneR_NOlistStackIn = selectedData.map(node => `${node.consigneR_NO}`).join(',');
        this.milleR_NAMElistStackIn = selectedData.map(node => `${node.milleR_NAME}`).join(',');
        this.nO_OF_BAGSlistStackIn = selectedData.map(node => `${node.nO_OF_BAGS}`).join(',');
        this.acK_NUMBERlistStackIn = selectedData.map(node => `${node.acK_NUMBER}`).join(',');
        //this.totalbags= selectedData.map(node => `${node.nO_OF_BAGS}`);

        //      for(let i=0; i < this.totalbags.length;i++)
        //      {
        // this.total += Number(this.totalbags[i]);
        //      }

        this.tokenStackIn = "";
        this.tokenStackIn = this.tokeN_IDlistStackIn;

        this.totalStackIn = this.nO_OF_BAGSlistStackIn.split(',').reduce((acc, cur) => acc + Number(cur), 0);

        if (selectedNodes.length > 1) {
            this.multipleStackIn = false;
        }
        else {
            this.multipleStackIn = true;
        }

        let uniqueC = this.consigneR_NOlistStackIn.split(',').filter((item, i, ar) => ar.indexOf(item) === i);
        let uniqueA = this.acK_NUMBERlistStackIn.split(',').filter((item, i, ar) => ar.indexOf(item) === i);
        this.uniqueClistStackIn = uniqueC;
        this.uniqueAlistStackIn = uniqueA;


    }

    GetPriceStackIn(event) {
        if (this.depStackIn.ServiceName.value && this.depStackIn.BagWeight.value) {
            this.htpriclistStackIn = [];

            this.depStackIn.ServicePrice.setValue(null);
            this.showloader = true;
            let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": "1", "INPUT_03": "Inward", "INPUT_04": this.depStackIn.ServiceName.value, "INPUT_05": this.depStackIn.BagWeight.value, "INPUT_06": this.depStackIn.HTCompanyName.value }

            this.service.postData(obj, "GetHTServicesPrice").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.htpriclistStackIn = data.Details;
                }
            },
                error => console.log(error));
        }
        else {
            this.htpriclistStackIn = [];
        }
    }

    CalStackWeightStackIn(event, index) {
        debugger
        this.sStackIn.controls[index].patchValue({ EWeight: '0', BagsCnt: this.sStackIn.value[index].BagsCnt.replace('.', '') })
        if(this.flowTypeStackIn == '20kg difference')
        {
            
            if (this.depStackIn.BagWeight.value && this.sStackIn.value[index].BagsCnt) {
                const rowsleted = this.rowseledtedStackIn as any;
                //if(((Number(rowsleted.commoditY_WEIGHT)/Number(rowsleted.nO_OF_BAGS))*rowsleted.nO_OF_BAGS)-20 != Number(this.totnweightStackIn))
                //this.sStackIn.controls[index].patchValue({ VWeight: ((Number(rowsleted.commoditY_WEIGHT)*1000)-20)/1000 });
                this.sStackIn.controls[index].patchValue({ VWeight: this.totnweightStackIn });
                //this.sStackIn.controls[index].patchValue({ VWeight: (((Number(this.depStackIn.BagWeight.value) * Number(this.sStackIn.value[index].BagsCnt))-20) / 1000).toFixed(3) });
            }
            else
                this.sStackIn.controls[index].patchValue({ VWeight: '' })
            //this.sStackIn.controls[index].patchValue({ VWeight: this.totnweightStackIn });
        }
        else
        {
            if (this.depStackIn.BagWeight.value && this.sStackIn.value[index].BagsCnt) {
                this.sStackIn.controls[index].patchValue({ VWeight: ((Number(this.depStackIn.BagWeight.value) * Number(this.sStackIn.value[index].BagsCnt)) / 1000).toFixed(3) })
            }
            else
                this.sStackIn.controls[index].patchValue({ VWeight: '' })
        }
    }

    GetTokenInfoStackIn(event) {
        this.ClearBookingDatailsStackIn();
        this.depStackIn.CommodityName.setValue(null);
        this.commoditiesStackIn = [];
        if (event) {
            this.showloader = true;
            let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": event }

            this.service.postData(obj, "GetStackTokenInfo").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.commoditiesStackIn = data.Details;
                }
            },
                error => console.log(error));
        }
    }

    GetCommodityInfoStackIn(event) {
        this.ClearBookingDatailsStackIn();
        const data = this.commoditiesStackIn.filter(x => x.bookinG_ID == event);
        if (data[0]) {
            this.FillBookingDatailsStackIn(data[0]);
        }
    }

    FillBookingDatailsStackIn(data) {
        this.depStackIn.CommodityCode.setValue(data.commoditY_ID);
        this.depStackIn.DepositorName.setValue(data.registratioN_NAME);
        this.depStackIn.ContractType.setValue(data.contracT_TYPE_NAME);
        this.depStackIn.MOT.setValue(data.modE_OF_TRANSPORT_NAME);
        this.depStackIn.VehicleNO.setValue(data.vehiclE_NUMBER);
    }

    ClearBookingDatailsStackIn() {
        this.DepFormStackIn.reset();
        this.htserlistStackIn = [];
        this.htpriclistStackIn = [];
        this.comartmentsStackIn = [];
        this.stacksStackIn = [];
        this.sStackIn.reset();
        this.sStackIn.clear();

        this.sStackIn.push(this.formBuilder.group({
            GodownName: [null, Validators.required],
            
                    GodownNameD: [null],
                    CompartmentNameD: [null],
            CompartmentName: [null, Validators.required],
            StackType: [null, Validators.required],
            StackName: [null, Validators.required],
            BagsCnt: ['', Validators.required],
            EWeight: ['', Validators.required],
            VWeight: [''],
        }));

    }

    GetCompartmentInfoStackIn(event, ind) {
        this.comartmentsStackIn = [];
        this.stacksStackIn = [];

        this.sStackIn.controls[ind].patchValue({
            CompartmentName: null,
            StackType: null,
            StackName: null,
            BagsCnt: '',
            EWeight: '',
            VWeight: '',
        });

        if (event) {
            this.showloader = true;
            let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": event.split(':')[0] }

            this.service.postData(obj, "GetCompartments").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.comartmentsStackIn = data.Details;
                }
            },
                error => console.log(error));
        }
    }

    GetStacksInfoStackIn(event, ind) {
        this.stacksStackIn = [];
        this.sStackIn.controls[ind].patchValue({
            StackType: null,
            StackName: null,
            BagsCnt: '',
            VWeight: '',
            EWeight: '',
        });

        if (event) {
            this.showloader = true;
            let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": this.sStackIn.value[ind].GodownName.split(':')[0], "INPUT_03": event.split(':')[0] }

            this.service.postData(obj, "GetStacks").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    this.stacksStackIn = data.Details;
                }
            },
                error => console.log(error));
        }
    }
    CountStackIn = 0;
    SaveNextBtnStackIn: boolean = true;
    SaveStackingStackIn(type) {
        this.SaveNextBtnStackIn = false;
        debugger; this.validateStackIn = false;
        // if (this.CountStackIn == 0) {
            this.CountStackIn += 1;
            this.isSubmitStackIn = true; this.showloader = true;
            if (this.SETagStackIn == true) {
                if (!this.depStackIn.SEDate.value) {
                    Swal.fire('warning', 'Please Select Stacking  Date', 'warning'); this.CountStackIn = 0; this.showloader = false; this.validateStackIn = true;
                    return;
                }
            }
            if (this.uniqueClistStackIn.length > 1) {
                Swal.fire('warning', 'Please Select single consignment number trucks only', 'warning'); this.CountStackIn = 0; this.showloader = false; this.validateStackIn = true; return;

            }
            if (this.uniqueAlistStackIn.length > 1) {
                Swal.fire('warning', 'Please Select single Acknowledgment trucks only', 'warning'); this.CountStackIn = 0; this.showloader = false; this.validateStackIn = true; return;

            }


            if (this.SVTagStackIn == true) {
                if (!this.depStackIn.HTCompanyName.value) {
                    Swal.fire('warning', 'Please Select H&T Company NAme', 'warning'); this.CountStackIn = 0; this.validateStackIn = true;
                    this.showloader = false;
                    return;
                }
                if (!this.depStackIn.ServiceName.value) {
                    Swal.fire('warning', 'Please Select Service Name', 'warning'); this.CountStackIn = 0; this.validateStackIn = true;
                    this.showloader = false;
                    return;
                }
                if (!this.depStackIn.ServicePrice.value) {
                    Swal.fire('warning', 'Please Select Service Price', 'warning'); this.CountStackIn = 0; this.validateStackIn = true;
                    this.showloader = false;
                    return;
                }
            }

            // stop here if form is invalid
            if (this.DepFormStackIn.invalid) {
                this.validateStackIn = true; this.CountStackIn = 0;
                return false;
            }

            let godlist: string[] = [];
            let comlist: string[] = [];
            let stypelist: string[] = [];
            let staclist: string[] = [];
            let bagslist: string[] = [];
            let weilist: string[] = [];
            let bagsCnt: number = 0;
            let weiCnt: number = 0;
            let gunnylist: string[] = [];
            let eweilist: string[] = [];
            let sweilist: string[] = [];


            const rowsleted = this.rowseledtedStackIn as any;
            const gunnybagweight = (((rowsleted.emptY_BAGS_WEIGHT == null || rowsleted.emptY_BAGS_WEIGHT == undefined ? 0 : rowsleted.emptY_BAGS_WEIGHT) / (rowsleted.nO_OF_BAGS == null || rowsleted.nO_OF_BAGS == undefined ? 1 : rowsleted.nO_OF_BAGS)) * 1000).toFixed(3);
            //const gunnybagweight = (((rowsleted.emptY_BAGS_WEIGHT ?? 0) / rowsleted.nO_OF_BAGS ?? 1) * 1000).toFixed(3);

            for (let i = 0; i < this.sStackIn.length; i++) {
                bagsCnt = bagsCnt + Number(this.sStackIn.value[i].BagsCnt);
                weiCnt = weiCnt + Number(this.sStackIn.value[i].EWeight);
                godlist.push(this.sStackIn.value[i].GodownName.split(':')[0]);
                comlist.push(this.sStackIn.value[i].CompartmentName.split(':')[0]);
                stypelist.push(this.sStackIn.value[i].StackType);
                staclist.push(this.sStackIn.value[i].StackName.split(':')[0]);
                bagslist.push(this.sStackIn.value[i].BagsCnt);
                weilist.push(this.sStackIn.value[i].VWeight);
                eweilist.push(this.sStackIn.value[i].EWeight);


                gunnylist.push(gunnybagweight);
            }
            if (this.multipleStackIn == false) {


                for (let i = 0; i < this.nO_OF_BAGSlistStackIn.split(',').length; i++) {
                    let k = '';
                    if (i == 0 && Number(rowsleted.oT_BAG_WEIGHT) != 0) {
                        k = ((Number(rowsleted.avG_NET_WEIGHT) * (Number(this.nO_OF_BAGSlistStackIn.split(',')[i]) - 1) + rowsleted.oT_BAG_WEIGHT) / 1000).toFixed(3);
                    }
                    else {
                        k = ((Number(rowsleted.avG_NET_WEIGHT) * Number(this.nO_OF_BAGSlistStackIn.split(',')[i])) / 1000).toFixed(3);
                    }
                    sweilist.push(k)
                }

                if (this.totalStackIn != bagsCnt) {
                    this.CountStackIn = 0; this.validateStackIn = true;
                    Swal.fire('warning', "Total Stack-in Number Of Bags Must be Equal To " + this.totalStackIn, 'warning');
                    this.showloader = false;
                    return false;
                }
                if ((Number(weiCnt)).toFixed(3) != (rowsleted.wC_NET_WEIGHT / 1000).toFixed(3)) {
                    this.validateStackIn = true;
                    Swal.fire('warning', "Total Stack-in Weight Must be Equal To " + rowsleted.wC_NET_WEIGHT, 'warning');
                    this.CountStackIn = 0; this.showloader = false;
                    return false;
                }
            }
            else {
                if (bagsCnt != rowsleted.nO_OF_BAGS) {
                    this.validateStackIn = true;
                    this.CountStackIn = 0; Swal.fire('warning', "Total Stack-in Number Of Bags Must be Equal To " + rowsleted.nO_OF_BAGS, 'warning');
                    this.showloader = false;
                    return false;
                }

                if ((Number(weiCnt)).toFixed(3) != (rowsleted.wC_NET_WEIGHT / 1000).toFixed(3)) {
                    this.validateStackIn = true;
                    this.CountStackIn = 0; Swal.fire('warning', "Total Stack-in Weight Must be Equal To " + rowsleted.wC_NET_WEIGHT, 'warning');
                    this.showloader = false;
                    return false;
                }

            }





            const req = new InputRequest();
            const bcount: string = rowsleted.booking_count;
            req.INPUT_01 = rowsleted.warehousE_ID;
            //req.INPUT_02 = rowsleted.tokeN_ID;
            req.INPUT_02 = this.tokeN_IDlistStackIn;
            req.INPUT_03 = rowsleted.bookinG_ID
            req.INPUT_04 = rowsleted.commodity_id;
            req.INPUT_05 = godlist.join(',');
            req.INPUT_06 = comlist.join(',');
            req.INPUT_07 = staclist.join(',');
            req.INPUT_08 = stypelist.join(',');
            if (this.multipleStackIn == false) {
                req.INPUT_09 = this.nO_OF_BAGSlistStackIn;


                req.INPUT_10 = sweilist.join(',');
            }
            else { req.INPUT_09 = bagslist.join(','); req.INPUT_10 = eweilist.join(','); }


            req.INPUT_11 = "1";//Receipt In
            req.INPUT_12 = rowsleted.reservatioN_ID;
            req.INPUT_13 = rowsleted.registratioN_TYPE;
            if (rowsleted.tokeN_ID.includes('BK')) {
                if (this.inslistStackIn.length > 0) {
                    req.INPUT_14 = this.inslistStackIn[0].registratioN_ID;
                    req.INPUT_15 = this.inslistStackIn[0].bookinG_ID;
                }
            }



            req.INPUT_16 = this.depStackIn.HTCompanyName.value;
            req.INPUT_17 = this.depStackIn.ServiceName.value;
            req.INPUT_18 = "1";
            req.INPUT_19 = this.depStackIn.BagWeight.value;
            req.INPUT_20 = this.depStackIn.ServicePrice.value;
            req.INPUT_21 = this.depStackIn.MarketValue.value;
            req.INPUT_22 = this.depStackIn.GunnyBags.value;
            req.INPUT_23 = "Inward";
            req.INPUT_24 = gunnylist.join(',');
            req.INPUT_25 = rowsleted.wM_TOKEN_ID;   //wagon request id
            req.INPUT_27 = this.depStackIn.ackno.value;
            req.INPUT_26 = rowsleted.existinG_STATUS;
            if (this.SETagStackIn == true) {
                req.INPUT_28 = this.depStackIn.SEDate.value;
            }
            req.INPUT_30 = this.depStackIn.rno.value;
            if (this.depStackIn.WRDate.value) {
                req.INPUT_35 = this.depStackIn.WRDate.value;
            }
            req.INPUT_31 = rowsleted.varietY_ID;
            req.INPUT_32 = rowsleted.gradE_ID;
            req.INPUT_33 = rowsleted.croP_YEAR;
            req.INPUT_34 = rowsleted.insurancE_VALUE;
            req.USER_NAME = this.logUsercode;
            req.CALL_SOURCE = "WEB";


            console.log(req,'receipt in gov-psu stack in');

            this.service.postData(req, "SaveStacking").subscribe(data => {
                this.validateStackIn = true;
                this.showloader = false;

                if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                    Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Stacking Deatils Saved Successfully !!!", 'success');
                    // if (bcount == '1')
                    // {

                    // this.DownloadPdf(rowsleted.tokeN_ID,rowsleted.warehousE_CODE,rowsleted.consigneR_NO,rowsleted.acK_NUMBER);
                    //this.router.navigate(['/WeightCheckMemo']);
                    if(type == 'save')
                    {
                        this.isSubmitStackIn = false;
                        this.isTableStackIn = false;
                        this.DepFormStackIn.reset();
                        this.ConformModalDStackIn.hide();
                        this.LoadTokensStackIn();
                    }
                    else
                    {
                        window.location.href = this.service.sidemenuurl + '/WeightCheckMemo';
                    }//   }
                    //  else
                    //     this.reloadCurrentRoute();
                }
                else
                    Swal.fire('warning', data.StatusMessage, 'warning');

            },
                error => console.log(error));

        // }
        // else {
        //     Swal.fire('warning', 'Please Wait', 'warning');
        // }

    }




    DownloadPdfStackIn(receptno, whname, cno, ack) {
        let reciptnumber = receptno;
        this.showloader = true;
        var data = { "DIRECTION_ID": "12", "TYPEID": "ACK_PDF_GENERATION", "INPUT_01": whname, "INPUT_02": receptno, "INPUT_03": cno, "INPUT_04": ack };
        this.service.postData(data, "APSWCMapsServiceConsume").subscribe(data => {
            this.showloader = false;
            if (data.Status == "Success") {
                var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
                var l = document.createElement('a');
                l.href = window.URL.createObjectURL(b);
                l.download = "Weght_Check_Memo" + reciptnumber + ".pdf";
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



    distgodownlistStackIn: any[];
    layoutdataStackIn: any[];
    LayoutStackIn() {
        this.LoadLayoutDataStackIn();
        this.WLmodalStackIn.show();
    }
    LoadLayoutDataStackIn() {
        this.showloader = true;

        const req = new InputRequest();

        req.INPUT_01 = this.workLocationCode;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        //console.log(req);

        this.service.postData(req, "GetLayoutConfiguration").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

                if (data.Details.length > 1) {
                    this.layoutdataStackIn = data.Details;
                    this.distgodownlistStackIn = this.layoutdataStackIn.filter(
                        (thing, i, arr) => arr.findIndex(t => t.godowN_ID === thing.godowN_ID) === i
                    );
                    this.distgodownlistStackIn.sort(this.sortByPropertyStackIn('godowN_ID'));

                }
                else if (data.Details.length == 1) {


                }

            }


        },
            error => console.log(error));
    }

    sortByPropertyStackIn(property) {
        return function (a, b) {
            if (a[property] > b[property])
                return 1;
            else if (a[property] < b[property])
                return -1;

            return 0;
        }
    }


    VarietyCheckStackIn(i) {


        const req = new InputRequest();
        const rowsleted = this.rowseledtedStackIn as any;

        req.INPUT_01 = this.sStackIn.value[i].GodownName.split(':')[0];
        req.INPUT_02 = this.sStackIn.value[i].CompartmentName.split(':')[0];

        req.INPUT_03 = this.sStackIn.value[i].StackName.split(':')[0];
        req.INPUT_04 = this.workLocationCode;



        this.showloader = true;


        this.service.postData(req, "VarietyCheck").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

                if (!data.Details[0].varietY_ID) {
                    if (data.Details[0].varietY_ID != rowsleted.varietY_ID) {
                        Swal.fire({
                            title: 'Are You  Sure To Continue?',
                            text: "This stack was already filled with another Variety. ",
                            showDenyButton: true,
                            showCancelButton: false,
                            confirmButtonText: 'Yes',
                            denyButtonText: `No`,
                        }).then((result) => {
                            /* Read more about isConfirmed, isDenied below */
                            if (result.isConfirmed) {

                            } else if (result.isDenied) {
                                this.sStackIn.controls[i].patchValue({

                                    StackName: null,

                                });
                            }
                        })
                    }
                }
                if (Number(data.Details[0].bagS_LEFTOVER) >= 3480) {
                    Swal.fire({
                        title: 'Are You  Sure To Continue?',
                        text: "This stack was already filled with more than or equal to 3480 bags. ",
                        showDenyButton: true,
                        showCancelButton: false,
                        confirmButtonText: 'Yes',
                        denyButtonText: `No`,
                    }).then((result) => {
                        /* Read more about isConfirmed, isDenied below */
                        if (result.isConfirmed) {

                        } else if (result.isDenied) {
                            this.sStackIn.controls[i].patchValue({

                                StackName: null,

                            });
                        }
                    })
                }
            }
        },
            error => console.log(error));

    }


    StockDetailsStackIn: any[];
    StackDetailsStackIn(i) {


        this.showloader = true;
        this.StockDetailsStackIn = [];
        const req = new InputRequest();
        req.INPUT_02 = this.workLocationCode;
        req.INPUT_03 = this.sStackIn.value[i].GodownName.split(':')[0];
        req.INPUT_04 = this.sStackIn.value[i].CompartmentName.split(':')[0];
        req.INPUT_05 = this.sStackIn.value[i].StackName.split(':')[0];


        this.service.postData(req, "GetStackRegisterDetails").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

                this.StockDetailsStackIn = data.Details;

                this.sdetailsStackIn.show();
            }
            else {
                Swal.fire('warning', data.StatusMessage, 'warning');

            }




        },
            error => console.log(error));


    }



    // PreviousDateStackIn() {


    //   const req = new InputRequest();
    //   req.DIRECTION_ID = "40";
    //   req.TYPEID = "PREVIOUS_DATES";

    //   this.service.postData(req, "CashReceipt40").subscribe(data => {
    //     if (data.statusCode == "401") {
    //       Swal.fire('warning', 'UnAuthorized User', 'warning');
    //       this.router.navigate(['/Login']); return;
    //     } if (data.StatusCode == "100") {


    //       this.NgbDateStructStackIn = { year: Number(data.Details[0].previouS_FIFTEEN.split('-')[2]), month: Number(data.Details[0].previouS_FIFTEEN.split('-')[1]), day: Number(data.Details[0].previouS_FIFTEEN.split('-')[0]) }

    //       console.log(data);
    //     }

    //   },
    //     error => console.log(error));
    // }


    validateStackIn: boolean = true;

    PreviewStackIn() {
        debugger;
        this.validateStackIn = false;
        this.isSubmitStackIn = true; this.showloader = true;
        if (this.SETagStackIn == true) {
            if (!this.depStackIn.SEDate.value) {
                Swal.fire('warning', 'Please Select Stacking  Date', 'warning'); this.CountStackIn = 0; this.showloader = false; this.validateStackIn = true;
                return;
            }
        }
        if (this.uniqueClistStackIn.length > 1) {
            Swal.fire('warning', 'Please Select single consignment number trucks only', 'warning'); this.CountStackIn = 0; this.showloader = false; this.validateStackIn = true; return;

        }
        if (this.uniqueAlistStackIn.length > 1) {
            Swal.fire('warning', 'Please Select single Acknowledgment trucks only', 'warning'); this.CountStackIn = 0; this.showloader = false; this.validateStackIn = true; return;

        }


        if (this.SVTagStackIn == true) {
            if (!this.depStackIn.HTCompanyName.value) {
                Swal.fire('warning', 'Please Select H&T Company NAme', 'warning'); this.CountStackIn = 0; this.validateStackIn = true;
                this.showloader = false;
                return;
            }
            if (!this.depStackIn.ServiceName.value) {
                Swal.fire('warning', 'Please Select Service Name', 'warning'); this.CountStackIn = 0;
                this.showloader = false; this.validateStackIn = true;
                return;
            }
            if (!this.depStackIn.ServicePrice.value) {
                Swal.fire('warning', 'Please Select Service Price', 'warning'); this.CountStackIn = 0;
                this.showloader = false; this.validateStackIn = true;
                return;
            }
        }

        // stop here if form is invalid
        if (this.DepFormStackIn.invalid) {
            this.validateStackIn = true; return false;
        }

        let godlist: string[] = [];
        let comlist: string[] = [];
        let stypelist: string[] = [];
        let staclist: string[] = [];
        let bagslist: string[] = [];
        let weilist: string[] = [];
        let bagsCnt: number = 0;
        let weiCnt: number = 0;
        let gunnylist: string[] = [];
        let eweilist: string[] = [];
        let sweilist: string[] = [];


        let gnamelist: string[] = [];
        let cnamelist: string[] = [];
        let snamelist: string[] = [];

        const rowsleted = this.rowseledtedStackIn as any;

        //const gunnybagweight = (((rowsleted.emptY_BAGS_WEIGHT == null || rowsleted.emptY_BAGS_WEIGHT == undefined ? 0 : rowsleted.emptY_BAGS_WEIGHT) / (this.depStackIn.nO_OF_BAGS.value == null || this.depStackIn.nO_OF_BAGS.value == undefined ? 1 : this.depStackIn.nO_OF_BAGS.value)) * 1000).toFixed(3);
        const gunnybagweight = (((rowsleted.emptY_BAGS_WEIGHT == null || rowsleted.emptY_BAGS_WEIGHT == undefined ? 0 : rowsleted.emptY_BAGS_WEIGHT) / (rowsleted.nO_OF_BAGS == null || rowsleted.nO_OF_BAGS == undefined ? 1 : rowsleted.nO_OF_BAGS) * 1000)).toFixed(3);
        //const gunnybagweight = (((rowsleted.emptY_BAGS_WEIGHT ?? 0) / rowsleted.nO_OF_BAGS ?? 1) * 1000).toFixed(3);

        for (let i = 0; i < this.sStackIn.length; i++) {
            bagsCnt = bagsCnt + Number(this.sStackIn.value[i].BagsCnt);
            weiCnt = weiCnt + Number(this.sStackIn.value[i].EWeight);
            godlist.push(this.sStackIn.value[i].GodownName.split(':')[0]);
            comlist.push(this.sStackIn.value[i].CompartmentName.split(':')[0]);
            stypelist.push(this.sStackIn.value[i].StackType);
            staclist.push(this.sStackIn.value[i].StackName.split(':')[0]);
            bagslist.push(this.sStackIn.value[i].BagsCnt);
            weilist.push(this.sStackIn.value[i].VWeight);
            eweilist.push(this.sStackIn.value[i].EWeight);

            gnamelist.push(this.sStackIn.value[i].CompartmentName.split(':')[1] + "/" + this.sStackIn.value[i].StackName.split(':')[1]);



            gunnylist.push(gunnybagweight);
        }
        if (this.multipleStackIn == false) {


            for (let i = 0; i < this.nO_OF_BAGSlistStackIn.split(',').length; i++) {
                let k = '';
                if (i == 0 && Number(rowsleted.oT_BAG_WEIGHT) != 0) {
                    k = ((Number(rowsleted.avG_NET_WEIGHT) * (Number(this.nO_OF_BAGSlistStackIn.split(',')[i]) - 1) + rowsleted.oT_BAG_WEIGHT) / 1000).toFixed(3);
                }
                else {
                    k = ((Number(rowsleted.avG_NET_WEIGHT) * Number(this.nO_OF_BAGSlistStackIn.split(',')[i])) / 1000).toFixed(3);
                }
                sweilist.push(k)
            }

            if (this.totalStackIn != bagsCnt) {
                this.CountStackIn = 0;
                Swal.fire('warning', "Total Stack-in Number Of Bags Must be Equal To " + this.totalStackIn, 'warning');
                this.showloader = false; this.validateStackIn = true;
                return false;
            }
            if ((Number(weiCnt)).toFixed(3) != (rowsleted.wC_NET_WEIGHT / 1000).toFixed(3)) {
                Swal.fire('warning', "Total Stack-in Weight Must be Equal To " + rowsleted.wC_NET_WEIGHT, 'warning');
                this.CountStackIn = 0; this.showloader = false; this.validateStackIn = true;
                return false;
            }
            // if(this.flowTypeStackIn == "20kg difference")
            // {
            //     if(((Number(rowsleted.commoditY_WEIGHT)/Number(rowsleted.nO_OF_BAGS))*rowsleted.nO_OF_BAGS)-20 != Number(this.totnweightStackIn))
            //     {
            //         this.CountStackIn = 0; 
            //        // Swal.fire('warning', "Total calculated Weight "+Number(((Number(rowsleted.commoditY_WEIGHT)/Number(rowsleted.nO_OF_BAGS))*rowsleted.nO_OF_BAGS)-20).toString()+" Must be Equal To net weight " + rowsleted.wC_NET_WEIGHT, 'warning');
            //        Swal.fire('warning', "Total calculated Weight "+(Number((((Number(rowsleted.commoditY_WEIGHT)/Number(rowsleted.nO_OF_BAGS))*rowsleted.nO_OF_BAGS)*1000)-20)/1000).toString()+" Must be Equal To net weight " + rowsleted.wC_NET_WEIGHT, 'warning');
            //        this.showloader = false; this.validateStackIn = true;
            //         return false;
            //     }
            // }
        }
        else {
            if (bagsCnt != rowsleted.nO_OF_BAGS) {
                this.CountStackIn = 0; Swal.fire('warning', "Total Stack-in Number Of Bags Must be Equal To " + rowsleted.nO_OF_BAGS, 'warning');
                this.showloader = false; this.validateStackIn = true;
                return false;
            }

            if ((Number(weiCnt)).toFixed(3) != Number(rowsleted.wC_NET_WEIGHT / 1000).toFixed(3)) {
                this.CountStackIn = 0; Swal.fire('warning', "Total Stack-in Weight Must be Equal To " + rowsleted.wC_NET_WEIGHT, 'warning');
                this.showloader = false; this.validateStackIn = true;
                return false;
            }

            if(this.flowTypeStackIn == "20kg difference")
            {
                debugger
                const commodity = Number(rowsleted.commoditY_WEIGHT*1000-rowsleted.emptY_BAGS_WEIGHT*1000-20)/1000;
                const totnweightStackIn = Number(this.totnweightStackIn);
                //if((Number(rowsleted.commoditY_WEIGHT-(rowsleted.nO_OF_BAGS*rowsleted.emptY_BAGS_WEIGHT)))-20 != Number(this.totnweightStackIn))
                if(commodity != totnweightStackIn){
                    this.CountStackIn = 0; 
                    Swal.fire('warning', "Total calculated Weight "+commodity+" Must be Equal To net weight " + rowsleted.wC_NET_WEIGHT, 'warning');
                    //Swal.fire('warning', "Total calculated Weight Must be Equal To net weight " + rowsleted.wC_NET_WEIGHT, 'warning');
                    this.showloader = false; this.validateStackIn = true;
                    return false;
                }    
            }
        }



        this.millernameStackIn = rowsleted.milleR_NAME;
        this.CommodityStackIn = rowsleted.commodity;
        this.VarietyStackIn = rowsleted.varietY_NAME + "/" + rowsleted.gradE_NAME;
        this.CropStackIn = rowsleted.croP_YEAR_NAME;
        this.nobStackIn = bagslist.join(',');
        this.WeightStackIn = eweilist.join(',');
        this.AckStackIn = rowsleted.acK_NUMBER;
        this.StackDateStackIn = this.depStackIn.SEDate.value;
        this.MoistureStackIn = rowsleted.qualitY_EXAMINED_PERCENTAGE;
        this.StackNoStackIn = gnamelist.join(',');
        this.ConformModalDStackIn.show();
        this.showloader = false;


    }

    millernameStackIn: any; CommodityStackIn: any; VarietyStackIn: any; CropStackIn: any; nobStackIn: any;
    WeightStackIn: any; AckStackIn: any; StackDateStackIn: any; MoistureStackIn: any; StackNoStackIn: any;



    inslistStackIn: any[];
    CropChangeStackIn() {
        debugger;
        this.inslistStackIn = [];
        const rowsleted = this.rowseledtedStackIn as any;
        if (rowsleted.tokeN_ID.includes('BK')) {
            this.inslistStackIn = this.gradelistStackIn.filter(x => x.grade_id == rowsleted.gradE_ID && x.varietY_ID == rowsleted.varietY_ID && x.croP_YEAR == rowsleted.croP_YEAR);

        }



    }
    gradelistStackIn: any[];

    LoadBookTranferDataStackIn() {
        this.showloader = true;
        const req = new InputRequest();
        req.TYPEID = "GET_BOOK_TRANSFER";
        const rowsleted = this.rowseledted as any;
        req.INPUT_01 = rowsleted.reservatioN_ID;
        req.INPUT_02 = rowsleted.bookinG_ID;

        req.DIRECTION_ID = "47";



        this.service.postData(req, "LWC47").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                //  this.Booktranslist = data.Details.filter(x => x.commoditY_CODE == rowsleted.bookinG_ID && x.commoditY_CODE == rowsleted.registereD_ID);
                if (data.Details.length > 0) {
                    this.gradelistStackIn = data.Details;

                }
                else {
                    Swal.fire('warning', 'This Booking ID does not have Book Transfer IDs', 'warning');
                    window.location.href = this.service.sidemenuurl + '/GateInnew';
                    return;
                }
            }
            else {
                Swal.fire('warning', 'This Booking ID does not have Book Transfer IDs', 'warning');
                window.location.href = this.service.sidemenuurl + '/GateInnew';
                return;
            }
        },
            error => console.log(error));


    }










    printTableStackIn() {
        debugger;
        const printableArea = document.getElementById("printableArea")!.innerHTML;
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
  <html>
    <head>
      <title>RECEIPT IN(GOVT-PSU) - STACK-IN</title>
      <style>
        /* CSS styles for better printing */
        @media print {
          /* Define print-specific styles */
          body {
            font-family: Arial, sans-serif;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
          }
          th {
            background-color: #f2f2f2;
          }
        }
      </style>
    </head>
    <body>
      ${printableArea}
    </body>
  </html>
`);
        printWindow.document.close();

        printWindow.print();

        setTimeout(() => {
            printWindow.close(); // Close the blank window
        }, 100);

    }


    //Stack In End


    activeCollapse: string;

    
    getCollapseIconClass(collapseId: string): string {
        return this.activeCollapse === collapseId ? 'fa fa-minus' : 'fa fa-plus';
      }

      RPT: any;
      RPTChange()
      {
        window.location.href = this.service.sidemenuurl + this.RPT;
      }

      //DATE START
      minDate: string;
      maxDate: string;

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
      
    //getCurrentDate(): Date {
        //return new Date();
        // this.showloader = true;
        // const req = new InputRequest();
        // req.DIRECTION_ID = "57";
        // req.TYPEID = "GET_DATE";
        // this.service.postData(req, "DepartmentReports").subscribe(data => {
        //     this.showloader = false;
        //     if (data.statusCode == "401") {
        //         Swal.fire('warning', 'UnAuthorized User', 'warning');
        //         this.router.navigate(['/Login']);
        //         return;
        //     }
        //     if (data.StatusCode == "100") {
        //         return new Date(data.Details[0].currdate.split('-').reverse().join('-'));
        //     } else {
        //         Swal.fire('warning', data.StatusMessage, 'warning');
        //     }
        // }, error => console.log(error));
      //  return new Date();
    //}
      //DATE END
}
