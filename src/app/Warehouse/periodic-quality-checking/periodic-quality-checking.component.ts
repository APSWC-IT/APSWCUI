import { Component, OnInit, ViewChild, EventEmitter, Output, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { AgGridAngular } from 'ag-grid-angular';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { HistorybuttonRendererComponent } from 'src/app/custome-directives/Historybutton-renderer.component';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { MatTableDataSource } from '@angular/material/table';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { DomSanitizer } from '@angular/platform-browser';
import { isNullOrUndefined } from 'util';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { textChangeRangeIsUnchanged } from 'typescript';

@Component({
  selector: 'app-periodic-quality-checking',
  templateUrl: './periodic-quality-checking.component.html',
  styleUrls: ['./periodic-quality-checking.component.css']
})
export class PeriodicQualityCheckingComponent implements OnInit {
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('PQCModal') public PQCModal: ModalDirective;
  @ViewChild('DisinfestationModal') public DisinfestationModal: ModalDirective;
  @ViewChild('DisiHistoryModal') public DisiHistoryModal: ModalDirective;
  @ViewChild('DepoHistoryModal') public DepoHistoryModal: ModalDirective;
  @ViewChild('spillageDepoHistoryModal') public spillageDepoHistoryModal: ModalDirective;
  @ViewChild('qualityDepoHistoryModal') public qualityDepoHistoryModal: ModalDirective;
  @ViewChild('SpillageModal') public SpillageModal: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('GCGR') public GCGR: ModalDirective;
  @ViewChild('Fumigation') public Fumigation: ModalDirective;
  @ViewChild('AModal') public AModal: ModalDirective;
  @ViewChild('GunnyRegModal') public GunnyRegModal: ModalDirective;
   @ViewChild('RatModal') public RatModal: ModalDirective;

  

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");
  @Output() public onUploadFinished = new EventEmitter();

  showloader: boolean = false;
  isSubmit: boolean = false;
  istable: boolean = false;
  degtag: boolean = false;
  QualtyForm: FormGroup;
  DisintForm: FormGroup;
  ADisintForm: FormGroup;
  SpillageForm: FormGroup;
  Qparms: FormArray;
  GCGRForm: FormGroup;
  Degassing: FormGroup;
  GunnyRegForm:FormGroup;
  RatBarrowingForm:FormGroup;
  comd_vartylist: any[];
  gradelist: any[];
  qualtypramlist: any[];
  comdtylist: any[];
  stackslist: any[];
  public rowseledted: object;
  DepositorrowData = [];

  dipositors: any = [];
  transports: any = [];
  chemicallist: any = [];
  dishistory: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  public progress: number;
  public message: string;

  response: { dbPath: "" };

  doc_change: boolean = false;

  tableDataSrc: any;
  tableCols: string[] = [];
  tableData: {}[] = []

  vdepositname: string = "";
  vcommoname: string = "";
  vgodownname: string = "";
  vcompartname: string = "";
  vstackname: string = "";
  vbags: string = "";
  vweight: string = "";

  isfumigation: boolean = false;
  issparaying: boolean = false;
  isSubmitgc: boolean = false;

  SectionID: any;
  code: any;
  Accesstoken: any;
  FilesDD: any;
  Docpath: any;
  Authstatus: any;
  UploadFilesDD: any;
  IssuedDocView: boolean = true;
  viewbtnname: any;
  uri: any;
  DigiDetails: any[];
  showDocpath: any;
  hrefdata: any;
  Details: any;
  name: any;
  dob: any;
  gender: any;

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 50, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Depositor Name', width: 300, field: 'registratioN_NAME', cellRenderer: 'actionrender' },
    { headerName: 'Godown Name', width: 100, field: 'godowN_NAME' },
    { headerName: 'Compartment Name', width: 150, field: 'compartmenT_NAME' },
    { headerName: 'Stack Name', width: 80, field: 'stacK_NAME' },

    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME', hide: (this.logusertype == "WAREHOUSE") },

    
    { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    { headerName: 'Variety', width: 180, field: 'varietY_NAME' },
    { headerName: 'Grade', width: 180, field: 'gradE_NAME' },
    { headerName: 'Crop Year', width: 180, field: 'croP_YEAR_NAME' },
   
    { headerName: 'Aircharge', width: 100, field: 'aircharge' },
    { headerName: 'Fumigation', width: 150, field: 'fumigation' },
    { headerName: 'Spraying', width: 80, field: 'spraying' },
    { headerName: 'No Of Bags', width: 80, field: 'bags' },
    { headerName: 'Weight(MT)', width: 80, field: 'weight' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
  ];


  constructor(private router: Router, private service: CommonServices, private datef: CustomDateParserFormatter, private formBuilder: FormBuilder,
    private sanitizer: DomSanitizer,
    private digiservice: DigiServices) {
    debugger;
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }
    this.frameworkComponents = {
      buttonRenderer: HistorybuttonRendererComponent,
    }

    let edithtml = "";
    let viewhtml = "";
    if (this.IsPerUpdate == "1" && this.logusertype == "WAREHOUSE") {
      edithtml = '<span class="dropdown-item text-center QCClick"><i class="fa fa-list-alt">Quality Checking</i></span>' +
         '<span class="dropdown-item text-center DesinClick"><i class="fa fa-spray-can">Spraying</i></span>' +
         '<span class="dropdown-item text-center DesinFumClick"><i class="fa fa-tint">Fumigation</i></span>' +
        //  '<span class="dropdown-item text-center SpillClick"><i class="fa fa-broom">Spillage</i></span>' +
        '<span class="dropdown-item text-center DegassingClick"><i class="fa fa-glide-g">Degassing</i></span>' +
        '<span class="dropdown-item text-center GunnyC"><i class="fa fa-sack">Gunny Consumption(GC)</i></span>' +
        '<span class="dropdown-item text-center GunnyR"><i class="fa fa-shopping-bag">Gunny Release(GR)</i></span>';
      viewhtml = '<span class="dropdown-item text-center DesinHisClick"><i class="fa fa-clock-o">Disinfestation History</i></span>';
    }
    if (this.IsPerUpdate == "1" && this.logusertype == "DEPOSITER") {
      viewhtml = '<span class="dropdown-item text-center HisClick"><i class="fa fa-history"> History</i></span>';
    }
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        eSpan3.innerHTML = '<u style="color:blue" class="ow-anywhere" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + viewhtml +
          '</div>';
        return eSpan3;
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
  @HostListener('document:keydown.tab', ['$event'])

  onKeydownHandler(event: KeyboardEvent) {
    
      event.preventDefault();
  }
  

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center QCClick" || params.event.target.classList.value == "fa fa-list-alt") {
        this.addPQC(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center DesinClick" || params.event.target.classList.value == "fa fa-spray-can") {
        this.adddisinfestation(params,"Spraying");
      }
      if (params.event.target.classList.value == "dropdown-item text-center DesinFumClick" || params.event.target.classList.value == "fa fa-tint") {
        this.adddisinfestation(params,"Fumigation");
      }
      if (params.event.target.classList.value == "dropdown-item text-center DesinHisClick" || params.event.target.classList.value == "fa fa-clock-o") {
        this.disinfestationHistory(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center SpillClick" || params.event.target.classList.value == "fa fa-broom") {
        this.AddSpillage(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center DegassingClick" || params.event.target.classList.value == "fa fa-glide-g") {
        this.LoadFumigationData(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center HisClick" || params.event.target.classList.value == "fa fa-history") {
        this.Historyclick(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center GunnyC" || params.event.target.classList.value == "fa fa-sack") {
        this.GuunyC(params, 'GC');
      }
      if (params.event.target.classList.value == "dropdown-item text-center GunnyR" || params.event.target.classList.value == "fa fa-shopping-bag") {
        this.GuunyC(params, 'GR');
      }

    }
  }
  NgbDateStruct: any;
  ngOnInit(): void {
    let now: Date = new Date();
    let currdate = now.getFullYear() + "-" + (now.getMonth() + 1) + "-" + now.getDate();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.QualtyForm = this.formBuilder.group({
      //Tknid: [null, Validators.required],
      //DepositorName: [null, Validators.required],
      commoditygroup: ['', Validators.required],
      //commodity: [null, Validators.required],
      grade: [null, Validators.required],
      Variety: [null, Validators.required],
      CropYear: [null],
      Comisurancevalue: [''],
      QltCheckdate: [null, Validators.required],
      Category: ['', Validators.required],
      infectionlevel: [null, Validators.required],
      DocPath: [''],
      RegDoc: [''],
      Qparms: new FormArray([
        this.formBuilder.group({
          PramID: ['', Validators.required],
          PramName: ['', Validators.required],
          pramvalue: ['', Validators.required],
          pramentervalue: [''],
        })
      ])

    });
    this.DisintForm = this.formBuilder.group({
      Disitype: [null, Validators.required],
      ChemicalName: [null],
      ChemicalQuantity: [''],
      DocPath: [''],
      RegDoc: [''],
      ExtentofInfestation: [''],
      Classification: [''],
      ActChemicalQuantity: [''],
      ActDose: [''],
      Remarks: [''],
      SparyArea: [''],
      infectionlevel: [''],
      Disdate: [null],
    });

    this.ADisintForm = this.formBuilder.group({
      Godown: [null, Validators.required],
      Compart: [null, Validators.required],
      ARemarks: ['', Validators.required],
      AChemicalQuantity: ['', Validators.required],
      AChemicalName: [null, Validators.required],
      Ainfectionlevel: ['', Validators.required],
      adate: [null, Validators.required],
    });
    this.GCGRForm = this.formBuilder.group({
      GunnyBags: ['', Validators.required],
      gcgrdate: [null, Validators.required],
      hours: [''],
      minutes: [''],
      ampm: [''],
      
      gtype: [''],
      GCDetail: new FormArray([
        this.formBuilder.group({
          trX_ID: [''],
          tokeN_ID: [''],
          nO_OF_BAGS_LEFTOVER: [''],
          GR: [''],
          totaL_GC: [''],

        })
      ]),

    });

    this.SpillageForm = this.formBuilder.group({
      SourceOfReceipt: ['', Validators.required],
      QuantityReceived: ['', Validators.required],
      ModeOfCleaning: ['', Validators.required],
      QuaRecAfterClean: ['', Validators.required],
      QtyDist: [''],
      GunnyBags: [''],
      Remarks: [''],
      StackName: [''],
    });



    
    this.Degassing = this.formBuilder.group({
      DOD: [null, Validators.required],
      POK: ['', Validators.required],

    });

    
    
    this.RatBarrowingForm = this.formBuilder.group({
      AChemicalName: [null, Validators.required],
      AChemicalQuantity: ['', Validators.required],
      adate: [null, Validators.required],
      ARemarks: ['', Validators.required],

    });

    this.GunnyRegForm = this.formBuilder.group({
      GunnyBags:['', Validators.required],
      RecDt: ['', Validators.required],
      HTContract: [''],   
      depositor: ['', Validators.required],
      rectype:['', Validators.required],
      gtype:['' , Validators.required],
      supplier: ['', Validators.required],
      recissparticulars:[''],
      })


    this.getAirchange("AIR_CHARGE_DOSAGE"); this.getAirchange("MALATHION_DOSAGE");

    this.LoadChemicals();
    this.LoadGodowns('Godown');
    this.Loadhoursminutes();
  }


  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //params.api.setRowData(this.DepositorrowData);
    //this.gridApi.sizeColumnsToFit();
    this.LoadDepositorList()
  }

  LoadChemicals() {
    this.showloader = true;
    this.service.getData("GetChemicalTypes").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.chemicallist = data.Details;
      }
    },
      error => console.log(error));
  }
  none: boolean = true;
  LoadStacks(rowsletedlist) {
    this.stackslist = [];
    this.rowseledted = rowsletedlist.data;
    const data = rowsletedlist.data;
    const req = new InputRequest();
    this.showloader = true;
    req.INPUT_02 = data.warehousE_ID;
    req.INPUT_03 = data.godowN_ID;
    req.INPUT_04 = data.compartmenT_ID;
    req.INPUT_05 = data.bookinG_ID;
    req.INPUT_06 = data.commoditY_ID;
    req.INPUT_07 = data.registratioN_ID;

    this.service.postData(req, "GetSpillageStack").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.stackslist = data.Details;
      }
      else {
        Swal.fire('info', data.StatusMessage, 'info');
      }

    },
      error => console.log(error));
  }

  CalDustQty(val) {
    const recqty = Number(this.spi.QuantityReceived.value);
    const cleanqty = Number(this.spi.QuaRecAfterClean.value);
    if (cleanqty >= recqty) {
      Swal.fire('info', "Quantity Received After Cleaning is Not Greater than Quantity Received !!!", 'info');
      this.spi.QuantityReceived.setValue("");
      this.spi.QuaRecAfterClean.setValue("");
      this.spi.QtyDist.setValue("");
      return false;

    }
    else {
      this.spi.QtyDist.setValue((recqty - cleanqty).toFixed(3))
    }
  }
  gcs:any;
 
  addPQC(rowsletedlist) {
    this.resetallforms();
    this.rowseledted = rowsletedlist.data;
    this.gcs="";
    this.gcs=rowsletedlist.data.godowN_NAME.replace("Godown -","") +"/"+ rowsletedlist.data.compartmenT_NAME.replace("Compartment -","") +"/"+ rowsletedlist.data.stacK_NAME.replace("",""); 
    this.qualty.CropYear.setValue(null);
    this.qualty.Category.setValue(null);
    this.qualty.Comisurancevalue.setValue('');
    this.loadvarieties(this.rowseledted, "VARIETY");
    this.Varieties(this.rowseledted);
    this.Authstatus = "";
   // this.adddisinfestation(rowsletedlist)
    this.PQCModal.show();
  }
  distag:boolean=true;
  disname:any;
  adddisinfestation(rowsletedlist,val) {
    this.rowseledted = rowsletedlist.data;
    const data = rowsletedlist.data;
    this.vdepositname = data.registratioN_NAME;
    this.vcommoname = data.commodity;
    this.vgodownname = data.godowN_NAME;
    this.vcompartname = data.compartmenT_NAME;
    this.vstackname = data.stacK_NAME;
    this.vbags = data.bags;
    this.vweight = data.weight;
    this.isfumigation = false;
    this.issparaying = false;

     this.resetallforms();
    this.Authstatus == "";
    if(val=="Fumigation")
    {
      this.disname="Fumigation";
      this.dis.Disitype.setValue("Fumigation");
      this.LoadDisprams("Fumigation",rowsletedlist);
       
    }
    else if(val=="Spraying")
    {
      this.disname="Spraying";
      this.dis.Disitype.setValue("Spraying");
      
      this.LoadDisprams("Spraying",rowsletedlist);
    }
    this.DisinfestationTypeChange()
     this.DisinfestationModal.show();

  }
  pqetag: boolean = true;
  Varieties(rowsletedlist) {
    this.showloader = true;
    const req = new InputRequest();
    // this.rowseledted = rowsletedlist.data;
    const data = rowsletedlist;


    // req.INPUT_01 = data.warehousE_ID;
    req.INPUT_01 = data.godowN_ID;
    req.INPUT_02 = data.compartmenT_ID;
    req.INPUT_03 = data.stacK_ID;
    req.TYPEID = "PED_QLTY_VARIETY_GET";
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        if (data.Details.length == 1) {
          this.pqetag = true;
          this.qualty.Variety.setValue(data.Details[0].variety + ":" + data.Details[0].varietY_NAME);

          this.loadgrades('GRADE');
          this.qualty.grade.setValue(data.Details[0].grade + ":" + data.Details[0].gradE_NAME);
          this.loadvarieties(this.rowseledted, "INSURANCE");
          this.qualty.CropYear.setValue(data.Details[0].croP_YEAR + ":" + data.Details[0].insurancE_VALUE);
          this.qualty.Comisurancevalue.setValue(data.Details[0].insurancE_VALUE);

          this.LoadQualtyprams("A");
        }
        else {
          this.pqetag = false;
          // for(var i = 0; i <= data.Details.length - 1; i++){
          //   this.imagesArray.push(data.Details[0].variety +":"+ data.Details[0].varietY_NAME);
          // }

          this.comd_vartylist = data.Details.map(f => ({
            variety: f.variety,
            varietY_NAME: f.varietY_NAME,
            varietY_ID: f.varietY_ID,

          }));
          console.log(this.comd_vartylist);
        }
      }
      else {

      }
    },
      error => console.log(error));
  }





  dishisto: any;
  disinfestationHistory(rowsletedlist) {
    this.rowseledted = rowsletedlist.data;
    const data = rowsletedlist.data;
    const req = new InputRequest();
    this.showloader = true;
    req.INPUT_01 = data.warehousE_ID;
    req.INPUT_02 = data.godowN_ID;
    req.INPUT_03 = data.compartmenT_ID;
    req.INPUT_04 = data.stacK_ID;
    req.INPUT_05 = data.bookinG_ID;
    req.INPUT_06 = data.commoditY_ID;
    req.INPUT_07 = data.registratioN_ID;

    this.service.postData(req, "GetDisiHistory").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.dishistory = data.Details;
        console.log(this.dishistory);
        this.DisiHistoryModal.show();
      }
      else {
        Swal.fire('info', data.StatusMessage, 'info');
      }

    },
      error => console.log(error));


  }
  GCGRTitle: any;
  gtag: any;
  tag:any;
  GuunyC(rowsletedlist, tag) {
    this.gtag = "";
    this.gtag = tag;
    this.rowseledted = rowsletedlist.data;
    this.GCGRTitle = "";
    if (tag == "GC") {
      this.Loadhoursminutes();
      this.GCGR.show();
      this.GCGRTitle = "Gunny Consumption";
      this.tag="Consumed";
      this.LoadOpenBalance();
      this.GunnySave = true;
    }
    else {
      this.GCGRData();
      this.GCGRTitle = "Gunny Release";
      this.tag="Released";
    }
    this.GCGRForm.reset();

   


  }
  GunnySave:Boolean=true;
  SaveGCGR() {
    this.GunnySave = false; 
    let grtotal = 0;
    this.isSubmitgc = true;

    // stop here if form is invalid
    if (this.GCGRForm.invalid) {
      return false;
    }
    const req = new InputRequest();
  
    const rowsleted = this.rowseledted as any;
    req.TYPEID = "101";

    req.INPUT_01 = rowsleted.warehousE_ID;
    req.INPUT_02 = rowsleted.godowN_ID;
    req.INPUT_03 = rowsleted.compartmenT_ID;
    req.INPUT_04 = rowsleted.stacK_ID;
    req.INPUT_05 = rowsleted.bookinG_ID;
    req.INPUT_06 = rowsleted.commoditY_ID;
    req.INPUT_07 = rowsleted.registratioN_ID;
    req.INPUT_08 = this.gcgr.GunnyBags.value;
    req.INPUT_18 = rowsleted.variety;
     req.INPUT_19 = rowsleted.grade;
     req.INPUT_20 = rowsleted.croP_YEAR;

 
    req.INPUT_13 = this.gtag;
    //req.INPUT_14 = this.datef.format(this.gcgr.gcgrdate.value);
    //.replace("T00:00:00", "")
    if(this.gcgr.hours.value == null || this.gcgr.hours.value == "")
    {
      Swal.fire('warning','select hours','warning');
    }
    if(this.gcgr.minutes.value == null || this.gcgr.minutes.value == "")
    {
      Swal.fire('warning','select minutes','warning');
    }
    if(this.gcgr.ampm.value == null || this.gcgr.ampm.value == "")
    {
      Swal.fire('warning','select am or pm','warning');
    }
    req.INPUT_14 = this.datef.format(this.gcgr.gcgrdate.value) + " " + this.gcgr.hours.value + ":" + this.gcgr.minutes.value + " " + this.gcgr.ampm.value;

    //rowsleted.inserteD_ON.replace("T00:00:00", "") + " " + this.dep.hours.value + ":" + this.dep.minutes.value + " " + this.dep.ampm.value;

    let txlist: string[] = [];
    let tklist: string[] = [];
    let grlist: string[] = [];
    if (this.GCGRTitle == "Gunny Release") {
      for (let i = 0; i < this.gc.length; i++) {
        if(this.gc.value[i].tokeN_ID == null || this.gc.value[i].tokeN_ID == "" )
        {
          Swal.fire('warning', 'Insertion Failed,Token Mismatched', 'warning'); return;
        }
        grtotal += Number(this.gc.value[i].GR);
        if (Number(this.gc.value[i].GR) > 0) {
          txlist.push(this.gc.value[i].trX_ID);
          tklist.push(this.gc.value[i].tokeN_ID);
          grlist.push(this.gc.value[i].GR);

        }

      }


      if (Number(this.gcgr.GunnyBags.value) != grtotal) {
        Swal.fire('warning', 'GC and GR not Matched', 'warning'); return;
      }

      
      if (!this.gcgr.gtype.value) {
        Swal.fire('warning', 'Please Select Gunny Type', 'warning'); return;
      }
      req.INPUT_15 = txlist.join(',');
      req.INPUT_16 = tklist.join(',');
      req.INPUT_17 = grlist.join(',');
     

      req.INPUT_21 = this.gcgr.gtype.value;



    }
    else
    {
      if(Number(this.OBBAGS) < Number(this.gcgr.GunnyBags.value))
      {
        Swal.fire('warning', 'Gunny Consumption Bags Must Be Less Than Gunny Opening Balance Bags', 'warning'); return;
      }
    }

    this.showloader = true;

    this.service.postData(req, "GETFerReceiptInStackIN").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (data.Details[0].rtN_ID == "1") {
          Swal.fire('info', data.Details[0].statuS_TEXT, 'info');
          this.GunnySave = true;
          this.reloadCurrentRoute();
        }
        else {
          Swal.fire('info', data.Details[0].statuS_TEXT, 'info');
          this.GunnySave = true;
        }

      }
      else {
        Swal.fire('info', data.StatusMessage, 'info');
        this.GunnySave = true;
      }

    },
      error => console.log(error));

  }

  Historyclick(rowsletedlist) {
    this.rowseledted = rowsletedlist.data;
    const data = rowsletedlist.data;
    const req = new InputRequest();
    this.showloader = true;
    req.INPUT_01 = data.warehousE_ID;
    req.INPUT_02 = data.godowN_ID;
    req.INPUT_03 = data.compartmenT_ID;
    req.INPUT_04 = data.stacK_ID;
    req.INPUT_05 = data.bookinG_ID;
    req.INPUT_06 = data.commoditY_ID;
    req.INPUT_07 = data.registratioN_ID;
    req.TYPEID = "DEPOSITOR_PD_SQ_HISTORY";
    req.DIRECTION_ID = "12";
    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.dishisto = data.Details;
        this.DepoHistoryModal.show();
      }
      else {
        Swal.fire('info', data.StatusMessage, 'info');
      }

    },
      error => console.log(error));


  }




  AddSpillage(rowsletedlist) {
    this.rowseledted = rowsletedlist.data;
    this.resetallforms();
    this.LoadStacks(rowsletedlist);
    this.SpillageModal.show();
  }

  resetallforms() {
    this.qualty.commoditygroup.setValue("");
    this.qualty.grade.setValue(null);
    this.qualty.Variety.setValue(null);
    this.comd_vartylist = [];
    this.gradelist = [];
    this.qualtypramlist = [];
    this.istable = false;
    this.isSubmit = false;

    this.QP.reset();
    this.QP.clear();


    this.QualtyForm.reset();
    this.DisintForm.reset();
    this.ADisintForm.reset();
    this.SpillageForm.reset();

    this.progress = 0;
    this.message = "";
    this.doc_change = false;
  }
  airc: boolean = false;
  mal: boolean = false;
  DisinfestationTypeChange() {
    this.mal = false; this.airc = false;


    this.isfumigation = false;
    this.issparaying = false;

    this.DisintForm.patchValue({
      ChemicalName: null,
      ChemicalQuantity: null,
      DocPath: null,
      RegDoc: null,
      ExtentofInfestation: null,
      Classification: null,
      ActChemicalQuantity: null,
      ActDose: null,
      Remarks: null,
      SparyArea: null,
      infectionlevel: null,
    })
    if (this.dis.Disitype.value == "Air Charge") {
      this.airc = true;
      this.none = true;
    }
    else if (this.dis.Disitype.value == "Spraying") {
      this.issparaying = true;
      this.none = true;
      this.mal = true;

    }
    else if (this.dis.Disitype.value == "Fumigation") {
      this.isfumigation = true;
      this.none = true;
      let value = ((Number(this.vweight) * (9)) / 1000).toFixed(3);
      this.DisintForm.patchValue({ ActChemicalQuantity: value, ActDose: '9 Grams Per Metric Ton' });
    }
    else {
      this.none = false;
    }
  }

  LoadDepositorList() {
    this.showloader = true;

    let obj = { "INPUT_01": (this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUserName), "INPUT_02": this.logusertype };

    this.service.postData(obj, "GetPeriodicQCDetails").subscribe(data => {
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
  insurancelist: any[];
  loadvarieties(slctddata: any, val) {


    const req = new InputRequest();
    if (val == "VARIETY") {

      req.INPUT_01 = slctddata.commoditY_CODE.trim();
      req.INPUT_02 = slctddata.commoditY_ID.trim();
      req.INPUT_04 = val;
    }
    else if (val == "INSURANCE") {

      req.INPUT_01 = slctddata.commoditY_CODE.trim();
      req.INPUT_02 = slctddata.commoditY_ID.trim();

      req.INPUT_06 = slctddata.starT_DATE.replace("T00:00:00", "");
      req.INPUT_04 = "GRADE";
      req.INPUT_07 = val;
      req.INPUT_08 = slctddata.registratioN_ID.trim();
      req.INPUT_09 = this.qualty.Variety.value.split(":")[0];
      req.INPUT_10 = this.qualty.grade.value.split(":")[0];
    }
    else {
      this.gradelist = [];
      req.INPUT_01 = slctddata.commoditY_CODE.trim();
      req.INPUT_02 = slctddata.commoditY_ID.trim();
      req.INPUT_03 = this.qualty.Variety.value.split(":")[0];
      req.INPUT_04 = val;
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;
        else if (val == "INSURANCE") {
          this.insurancelist = data.Details;
          // this.qualty.Comisurancevalue.setValue(data.Details[0].insurancE_VALUE);
        }
        else {
          this.gradelist = data.Details;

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
  cropchange() {
    if (this.qualty.CropYear.value) {
      this.qualty.Comisurancevalue.setValue(this.qualty.CropYear.value.split(":")[1]);
    }
  }

  loadgrades(val) {

    this.gradelist = [];
    this.istable = false;
    this.qualtypramlist = [];
    this.qualty.grade.setValue(null);
    if (this.qualty.Variety.value) {
      this.showloader = true;
      this.loadvarieties(this.rowseledted, val)
    }
  }
  QHistory:any[];
  LoadQualtyprams(val) {
    this.QHistory=[];
    if (val == "M") {
      this.qualty.CropYear.setValue("");
      this.qualty.Comisurancevalue.setValue(null);
    }

    this.qualty.commoditygroup.setValue("");


    this.loadvarieties(this.rowseledted, "INSURANCE");

    const rowsleted = this.rowseledted as any;
    this.qualtypramlist = [];
    this.QP.reset();
    this.QP.clear();
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = rowsleted.commoditY_CODE.trim();
    req.INPUT_02 = rowsleted.commoditY_ID.trim();
    req.INPUT_03 = this.qualty.Variety.value.split(":")[0];
    req.INPUT_04 = this.qualty.grade.value.split(":")[0];
    req.INPUT_05 = "PERIODIC";
    this.qualty.commoditygroup.setValue(rowsleted.commoditY_GROUP);
    this.service.postData(req, "GetQualityPrameters").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.qualtypramlist = data.Details;
        this.AddQp();
        this.FillQPDetails(this.qualtypramlist);
        this.showloader = false;

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.showloader = false;
      }

    },

      error => console.log(error));

    this.showloader = true;
    const req1 = new InputRequest();
    req1.INPUT_01 = rowsleted.warehousE_ID.trim();
    req1.INPUT_02 = rowsleted.bookinG_ID.trim();
    req1.INPUT_03 = rowsleted.registratioN_ID.trim();
    req1.INPUT_04 = rowsleted.commoditY_ID.trim();
    req1.INPUT_05 = this.qualty.Variety.value.split(":")[0];
    req1.INPUT_06 = this.qualty.grade.value.split(":")[0];
    req1.INPUT_07 = rowsleted.stacK_ID.trim();
    this.service.postData(req1, "GetQualityiHistory").subscribe(data => {
      this.tableCols = [];
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.QHistory = data.Details;
        // for (var type in data.Details[0]) {
        //   this.tableCols.push(type);
        // }
       // this.tableDataSrc = new MatTableDataSource(this.tableData);

        this.showloader = false;

      }
      else {
        // Swal.fire('warning', data.StatusMessage, 'warning');
        this.showloader = false;
      }

    },

      error => console.log(error));

    //this.showloader = false;
  }



    DHistory:any[];
    DisType:any;
    LoadDisprams(val,rowsletedlist) {
      debugger;
    this.DHistory=[];
    const rowsleted = rowsletedlist.data;
    this.showloader = true;
    const req1 = new InputRequest();
    req1.INPUT_01 = rowsleted.warehousE_ID.trim();
    req1.INPUT_02 = rowsleted.bookinG_ID.trim();
    req1.INPUT_03 = rowsleted.registratioN_ID.trim();
    req1.INPUT_04 = rowsleted.commoditY_ID.trim();
    req1.INPUT_05 = rowsleted.variety.trim();
    req1.INPUT_06 = rowsleted.grade.trim();
    req1.INPUT_07 = rowsleted.stacK_ID.trim();
    req1.DIRECTION_ID = "64";
    req1.TYPEID = val;
    this.service.postData(req1, "DepartmentReports").subscribe(data => {
      this.tableCols = [];
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DHistory = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
      }
    },
      error => console.log(error));
  }



  AddQp() {
    this.QP.push(this.formBuilder.group({
      PramID: ['', Validators.required],
      PramName: ['', Validators.required],
      pramvalue: ['', Validators.required],
      pramentervalue: [''],


    }));

  }


  FillQPDetails(QPdata: any) {
    for (let i = 0; i < QPdata.length; i++) {
      if (i != 0) {
        this.QP.push(this.formBuilder.group({
          PramID: ['', Validators.required],
          PramName: ['', Validators.required],
          pramvalue: ['', Validators.required],
          pramentervalue: [''],


        }));
      }

      this.QP.controls[i].patchValue({
        PramID: QPdata[i].qtY_ID,
        PramName: QPdata[i].qtY_NAME,
        pramvalue: QPdata[i].percentage,
      });

    }
    this.istable = true;
  }



  uploadFile(event) {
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

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "ReceiptInRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            doctype = '';
            this.progress = 0;
            this.doc_change = false;
            // this.Rdoc_change1=false;

            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            this.doc_change = true;
            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.message = 'Upload success.'
              this.doc_change = false;
              this.uploadFinished(event.body);
            }
          }
        });
    }
  }
  public uploadFinished = (event) => {
    this.qualty.DocPath.setValue(event.fullPath);
    this.dis.DocPath.setValue(event.fullPath);
  }


  get qualty() { return this.QualtyForm.controls; }
  get dis() { return this.DisintForm.controls; }
  get a() { return this.ADisintForm.controls; }
  get r() { return this.RatBarrowingForm.controls; }
  get spi() { return this.SpillageForm.controls; }
  get gcgr() { return this.GCGRForm.controls; }
  get d() { return this.Degassing.controls; }

  get gc() { return this.gcgr.GCDetail as FormArray; }

  get QP() { return this.qualty.Qparms as FormArray; }
  
  get gr() { return this.GunnyRegForm.controls }



  SaveQualityChecking() {
    this.isSubmit = true;

    // stop here if form is invalid
    if (this.QualtyForm.invalid) {
      return false;
    }
    // if (this.doc_change == true) {
    //   if (!this.qualty.DocPath.value) {

    //     Swal.fire('warning', "Please Upload Quality Checking File ", 'warning');
    //     return false;

    //   }
    // }


    for (let i = 0; i < this.QP.length; i++) {
      if (!this.QP.value[i].pramentervalue) {
        Swal.fire('warning', "Please Enter All Quality Parameters", 'warning');
        return false;
      }
    }

    let QP_idlist: string[] = [];
    let QP_namelist: string[] = [];
    let QP_ACTUALlist: string[] = [];
    let QP_ENTERlist: string[] = [];

    for (let i = 0; i < this.QP.length; i++) {
      if (!this.QP.value[i].pramentervalue) {
        Swal.fire('warning', "Please Enter All Quality Parameters", 'warning');
        return false;
      }
      QP_idlist.push(this.QP.value[i].PramID);
      QP_namelist.push(this.QP.value[i].PramName);
      QP_ACTUALlist.push(this.QP.value[i].pramvalue);
      QP_ENTERlist.push(this.QP.value[i].pramentervalue);
    }

    //this.isSubmit = true;

    // stop here if form is invalid
  

    const rowsleted = this.rowseledted as any;
    const req = new InputRequest();

    req.INPUT_01 = rowsleted.registratioN_ID;//regist id
    req.INPUT_02 = rowsleted.bookinG_ID;//booking id
    req.INPUT_03 = rowsleted.commoditY_ID;
    req.INPUT_04 = this.workLocationCode;//WHID
    req.INPUT_05 = rowsleted.commoditY_CODE;
    req.INPUT_06 = (this.Authstatus == 1 ? this.Docpath : this.qualty.DocPath.value);
    req.INPUT_07 = QP_ENTERlist.join(',');
    req.INPUT_08 = QP_ACTUALlist.join(',');//percentage
    req.INPUT_09 = this.logUserrole;
    req.INPUT_10 = QP_idlist.join(',');
    req.INPUT_11 = "1";//PQC_Status
    req.INPUT_12 = this.qualty.Variety.value.split(":")[0];
    req.INPUT_13 = this.qualty.grade.value.split(":")[0];
    req.INPUT_14 = rowsleted.godowN_ID;//godown id
    req.INPUT_15 = rowsleted.compartmenT_ID;//compartment id
    req.INPUT_16 = rowsleted.stacK_ID;//statck id


    req.INPUT_17 = this.datef.format(this.qualty.QltCheckdate.value);
     req.INPUT_18=  rowsleted.croP_YEAR;//this.qualty.CropYear.value.split(":")[0];
    // req.INPUT_19=  this.qualty.Comisurancevalue.value;
    req.INPUT_20 = this.qualty.Category.value;
    req.INPUT_21 = this.qualty.infectionlevel.value;

    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "SavePeriodicQualityChecking").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
         // this.Savedisinfestation();
          Swal.fire('success', "Quality Checking Details Saved Successfully !!!", 'success');
          this.PQCModal.hide();
          this.resetallforms();

          this.LoadDepositorList();

        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }
  chemicalmes: any;
  chchange() {
    if (this.dis.ChemicalName.value) {
      if (this.dis.ChemicalName.value.split(":")[1] == "Liters") {
        this.chemicalmes = "Liters";
      }
      else {
        this.chemicalmes = "KGs";
      }
    }
  }

  Savedisinfestation() {


    // if (this.doc_change == true) {
    //   if (!this.dis.DocPath.value) {
    //     Swal.fire('warning', "Please Upload Disinfestation File ", 'warning');
    //     return false;

    //   }
    // }

    if (this.DisintForm.invalid) {
      return false;
    }

    if (this.dis.Disitype.value == "Spraying") {
      if (!this.dis.SparyArea.value) {
        Swal.fire('warning', "Please Enter Area(Square Meters) ", 'warning');
        return false;
      }
      if (!this.dis.infectionlevel.value) {
        Swal.fire('warning', "Please Select Classification", 'warning');
        return false;
      }
      if (!this.dis.ChemicalName.value) {
        Swal.fire('warning', "Please Select Chemical Name", 'warning');
        return false;
      }
      if (!this.dis.ChemicalQuantity.value) {
        Swal.fire('warning', "Please Enter Chemical Quantity", 'warning');
        return false;
      }
    }


    if (this.dis.Disitype.value == "Fumigation") {
      if (!this.dis.ExtentofInfestation.value) {
        Swal.fire('warning', "Please Enter Extent of Infestation ", 'warning');
        return false;
      }
      if (!this.dis.infectionlevel.value) {
        Swal.fire('warning', "Please Select Classification", 'warning');
        return false;
      }
      if (!this.dis.ChemicalName.value) {
        Swal.fire('warning', "Please Select Chemical Name", 'warning');
        return false;
      }
      if (!this.dis.ChemicalQuantity.value) {
        Swal.fire('warning', "Please Enter Chemical Quantity", 'warning');
        return false;
      }
      // if (!this.dis.Classification.value) {
      //   Swal.fire('warning', "Please Enter Classification ", 'warning');
      //   return false;
      // }

      if (Number(this.dis.ChemicalQuantity.value) > Number(this.dis.ActChemicalQuantity.value)) {
        Swal.fire('warning', "Used Chemical Quantity should not Greater than Actual Chemical Quantity ", 'warning');
        return false;
      }
    }

    if (!this.dis.Disdate.value) {
      Swal.fire('warning', "Please Select Disinfestation Date", 'warning');
      return false;
    }

    const rowsleted = this.rowseledted as any;
    const req = new InputRequest();

    req.INPUT_01 = rowsleted.warehousE_ID;
    req.INPUT_02 = rowsleted.godowN_ID;
    req.INPUT_03 = rowsleted.compartmenT_ID;
    req.INPUT_04 = rowsleted.stacK_ID;
    req.INPUT_05 = rowsleted.bookinG_ID;
    req.INPUT_06 = rowsleted.commoditY_ID;
    req.INPUT_07 = rowsleted.registratioN_ID;
    req.INPUT_08 = rowsleted.bags;
    req.INPUT_09 = rowsleted.weight;
    if (this.dis.Disitype.value != "None") {
      req.INPUT_10 = this.dis.ChemicalName.value.split(":")[0];//this.dis.ChemicalName.value; 
    }

    req.INPUT_11 = this.dis.ChemicalQuantity.value;
    req.INPUT_12 = this.dis.Disitype.value;
    req.INPUT_13 = (this.Authstatus == 1 ? this.Docpath : this.dis.DocPath.value);
    req.INPUT_14 = this.dis.SparyArea.value;
    req.INPUT_15 = this.dis.ExtentofInfestation.value;
    req.INPUT_16 = this.dis.Classification.value;
    req.INPUT_17 = this.dis.ActDose.value;
    req.INPUT_18 = this.dis.ActChemicalQuantity.value;
    req.INPUT_20 = this.dis.Remarks.value;
    req.INPUT_19 = this.dis.infectionlevel.value;

    req.INPUT_21 = this.datef.format(this.dis.Disdate.value);

    req.INPUT_22 = rowsleted.variety;
    req.INPUT_23 = rowsleted.grade;
    req.INPUT_24 = rowsleted.croP_YEAR;

    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "SaveDisinfestationDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Disinfestation Details Saved Successfully !!!", 'success');
          this.DisinfestationModal.hide();
          this.PQCModal.hide();
          this.resetallforms();
          this.LoadDepositorList();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }

  SaveSpillage() {
    this.isSubmit = true;

    // stop here if form is invalid
    if (this.SpillageForm.invalid) {
      return false;
    }

    const rowsleted = this.rowseledted as any;
    const req = new InputRequest();

    req.INPUT_01 = rowsleted.warehousE_ID;
    req.INPUT_02 = rowsleted.godowN_ID;
    req.INPUT_03 = rowsleted.compartmenT_ID;
    req.INPUT_04 = this.spi.StackName.value;
    req.INPUT_05 = rowsleted.bookinG_ID;
    req.INPUT_06 = rowsleted.commoditY_ID;
    req.INPUT_07 = rowsleted.registratioN_ID;
    req.INPUT_08 = rowsleted.bags;
    req.INPUT_09 = rowsleted.weight;
    req.INPUT_10 = this.spi.QuantityReceived.value;
    req.INPUT_11 = this.spi.QuaRecAfterClean.value;
    req.INPUT_12 = this.spi.QtyDist.value;
    req.INPUT_13 = this.spi.SourceOfReceipt.value;
    req.INPUT_14 = this.spi.ModeOfCleaning.value;
    req.INPUT_15 = this.spi.GunnyBags.value;
    req.INPUT_16 = this.spi.Remarks.value;

    

    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "SaveSpillingDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Spillage Details Saved Successfully !!!", 'success');
          this.SpillageModal.hide();
          this.resetallforms();
          this.LoadDepositorList();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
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

  //// DigiLocker code
  CallDigilock() {
    if (!this.FilesDD && !this.UploadFilesDD) {
      this.showloader = true;
      var pagename = "Periodic_Quality_Check";
      //this.digiservice.Digilock(pagename,(function(a) {
      this.digiservice.Digilock(pagename, (a, b) => {
        this.Accesstoken = b;
        this.FilesDD = a.UserFiles.items;
        if (a.UserUploadFiles)
          this.UploadFilesDD = a.UserUploadFiles.items;
        this.FilesList.show();
        this.showloader = false;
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

  MalathionDtl: any[];
  AirchangeDtl: any[];
  getAirchange(val) {
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = val;

    this.service.postData(req, "ChemicalDosage").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "AIR_CHARGE_DOSAGE")
          this.AirchangeDtl = data.Details;
        else
          this.MalathionDtl = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
        //this.locationdiv = false;
        //Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }

  GCGRDataList: any[];
  GCGRData() {
    this.showloader = true;
    this.gc.reset();
    this.gc.clear();
    const req = new InputRequest();
    const rowsleted = this.rowseledted as any;


    req.INPUT_01 = rowsleted.warehousE_ID;
    req.INPUT_02 = rowsleted.godowN_ID;
    req.INPUT_03 = rowsleted.compartmenT_ID;
    req.INPUT_04 = rowsleted.stacK_ID;
    req.INPUT_05 = rowsleted.bookinG_ID;
    req.INPUT_06 = rowsleted.commoditY_ID;
    req.INPUT_07 = rowsleted.registratioN_ID;

    this.service.postData(req, "GCGRUpdate").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.GCGRDataList = data.Details;
        this.FillStackinDetails(data.Details);
        console.log(this.GCGRDataList);
        this.GCGR.show();
      }
      else {
        this.showloader = false;
        Swal.fire('warning', 'Please Add Gunny Consumptions(GC) First', 'warning'); return;
      }
    },
      error => console.log(error));
  }
  FillStackinDetails(data) {

    for (let i = 0; i < data.length; i++) {
      this.gc.push(this.formBuilder.group({
        trX_ID: [''],
        tokeN_ID: [''],
        nO_OF_BAGS_LEFTOVER: [''],
        GR: [''],
        totaL_GC: [''],



      }));

      this.gc.controls[i].patchValue({
        trX_ID: data[i].trX_ID,
        tokeN_ID: data[i].tokeN_ID,
        nO_OF_BAGS_LEFTOVER: data[i].nO_OF_BAGS_LEFTOVER,
        GR: '0',
        totaL_GC: data[i].totaL_GC,


      });



    }
  }


  GCGRCLub() {
    const rowsleted = this.rowseledted as any;
    let remaingqty1 = 0; let remaingqty2 = 0; let remaingqty3 = 0; let remaingqty4 = 0; let remaingqty5 = 0; let remaingqty6 = 0;
    let remaingqty7 = 0; let remaingqty8 = 0; let remaingqty9 = 0; let remaingqty10 = 0;
    if ((Number(this.gcgr.GunnyBags.value) > Number(this.gc.value[0].totaL_GC)) && this.GCGRTitle == "Gunny Release") {
      Swal.fire('warning', "Gunny Releases(GRs) Must Be Less than Or Equal to Total Gunny Consumptions(GCs)", 'warning');
      this.gcgr.GunnyBags.setValue('');
      return false;
    }
    for (let i = 0; i < this.gc.length; i++) {
      this.gc.controls[i].patchValue({
        GR: '0'

      });
    }

    for (let i = 0; i < this.gc.length; i++) {


      if (!this.gc.value[i].nO_OF_BAGS_LEFTOVER || this.gc.value[i].nO_OF_BAGS_LEFTOVER != "0") {
        if (remaingqty1 == 0) {
          if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= Number(this.gcgr.GunnyBags.value)) {
            this.gc.controls[i].patchValue({
              GR: Number(this.gcgr.GunnyBags.value)

            });
            return false;
          }
          else {
            let k = 0;
            k = Number(this.gcgr.GunnyBags.value) - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER)
            this.gc.controls[i].patchValue({
              GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

            });

            remaingqty1 = k;

          }
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= remaingqty1 && remaingqty2 == 0) {
          this.gc.controls[i].patchValue({
            GR: remaingqty1,

          });
          return false;
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) < remaingqty1 && remaingqty2 == 0) {
          this.gc.controls[i].patchValue({
            GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

          });
          remaingqty2 = remaingqty1 - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER);
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= remaingqty2 && remaingqty3 == 0) {
          this.gc.controls[i].patchValue({
            GR: remaingqty2,

          });
          return false;
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) < remaingqty2 && remaingqty3 == 0) {
          this.gc.controls[i].patchValue({
            GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

          });
          remaingqty3 = remaingqty2 - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER);
        }

        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= remaingqty3 && remaingqty4 == 0) {
          this.gc.controls[i].patchValue({
            GR: remaingqty3,

          });
          return false;
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) < remaingqty3 && remaingqty4 == 0) {
          this.gc.controls[i].patchValue({
            GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

          });
          remaingqty4 = remaingqty3 - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER);
        }


        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= remaingqty4 && remaingqty5 == 0) {
          this.gc.controls[i].patchValue({
            GR: remaingqty4,

          });
          return false;
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) < remaingqty4 && remaingqty5 == 0) {
          this.gc.controls[i].patchValue({
            GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

          });
          remaingqty5 = remaingqty4 - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER);
        }


        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= remaingqty5 && remaingqty6 == 0) {
          this.gc.controls[i].patchValue({
            GR: remaingqty5,

          });
          return false;
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) < remaingqty5 && remaingqty6 == 0) {
          this.gc.controls[i].patchValue({
            GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

          });
          remaingqty6 = remaingqty4 - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER);
        }


        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= remaingqty6 && remaingqty7 == 0) {
          this.gc.controls[i].patchValue({
            GR: remaingqty6,

          });
          return false;
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) < remaingqty6 && remaingqty7 == 0) {
          this.gc.controls[i].patchValue({
            GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

          });
          remaingqty7 = remaingqty6 - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER);
        }

        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= remaingqty7 && remaingqty8 == 0) {
          this.gc.controls[i].patchValue({
            GR: remaingqty7,

          });
          return false;
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) < remaingqty7 && remaingqty8 == 0) {
          this.gc.controls[i].patchValue({
            GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

          });
          remaingqty8 = remaingqty7 - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER);
        }

        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= remaingqty8 && remaingqty9 == 0) {
          this.gc.controls[i].patchValue({
            GR: remaingqty8,

          });
          return false;
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) < remaingqty8 && remaingqty9 == 0) {
          this.gc.controls[i].patchValue({
            GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

          });
          remaingqty9 = remaingqty8 - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER);
        }

        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) >= remaingqty9 && remaingqty10 == 0) {
          this.gc.controls[i].patchValue({
            GR: remaingqty9,

          });
          return false;
        }
        else if (Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER) < remaingqty9 && remaingqty10 == 0) {
          this.gc.controls[i].patchValue({
            GR: Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER),

          });
          remaingqty10 = remaingqty9 - Number(this.gc.value[i].nO_OF_BAGS_LEFTOVER);
        }
        else {
          this.gc.controls[i].patchValue({
            GR: remaingqty10,

          });
          return false;
        }
      }
    }



  }
  FumigationData: any[];
  LoadFumigationData(rowsletedlist) {
    this.trxid = "";

    this.degtag = false;
    this.showloader = true;
    this.rowseledted = rowsletedlist.data;
    const data = rowsletedlist.data;
    const req = new InputRequest();

    this.FumigationData = [];

    req.INPUT_01 = data.stacK_ID;

    req.TYPEID = "FUMIGATION_UPD_GET";
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        this.FumigationData = data.Details;
        this.Fumigation.show();
      }
      else {
        this.Fumigation.hide();
        Swal.fire('warning', "No Data Found", 'warning'); return;
      }
    },
      error => console.log(error));
  }
  trxid: any;
  FumigationDegassing(trxid) {
    this.trxid = "";
    this.trxid = trxid;
    this.degtag = true;
    this.d.DOD.setValue(null);
    this.d.POK.setValue('');


  }

  DegassingSubmit() {
    this.showloader = true;
    const req = new InputRequest();
    if (!this.d.DOD.value) {
      Swal.fire('warning', "select Degassing Date", 'warning'); return;
    }
    if (!this.d.POK.value) {
      Swal.fire('warning', "enter percentage of killing", 'warning'); return;
    }
    req.INPUT_01 = this.trxid;
    req.INPUT_02 = this.datef.format(this.d.DOD.value);
    req.INPUT_03 = this.d.POK.value;
    req.TYPEID = "115";
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Record Submitted Successfully", 'success');
          this.reloadCurrentRoute();

        }
        else {
          Swal.fire('warning', "Data Updated failed", 'warning'); return;
        }
      }
    },
      error => console.log(error));
  }



  SaveAirCharging() {

    // if (this.doc_change == true) {
    //   if (!this.dis.DocPath.value) {
    //     Swal.fire('warning', "Please Upload Disinfestation File ", 'warning');
    //     return false;

    //   }
    // }

    if (this.ADisintForm.invalid) {
      return false;
    }

    const rowsleted = this.rowseledted as any;
    const req = new InputRequest();

    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.a.Godown.value;
    req.INPUT_03 = this.a.Compart.value;


    req.INPUT_10 = this.a.AChemicalName.value.split(":")[0];//this.dis.ChemicalName.value; 


    req.INPUT_11 = this.a.AChemicalQuantity.value;
    req.INPUT_12 = "Air Charge";

    req.INPUT_20 = this.a.ARemarks.value;
    req.INPUT_19 = this.a.Ainfectionlevel.value;
    req.INPUT_21 = this.datef.format(this.a.adate.value);


    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "SaveDisinfestationDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Air Charging Details Saved Successfully !!!", 'success');

          this.AModal.hide();
          this.resetallforms();

        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  Compartlist: any[];

  ChangeGodown(val) {

    this.a.Compart.setValue(null);


    this.Compartlist = [];

    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_03 = this.a.Godown.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Compartlist = data.Details;
      }

    },
      error => console.log(error));


  }

  Godownlist: any[];

  LoadGodowns(val) {


    this.a.Compart.setValue(null);

    this.Godownlist = [];
    this.Compartlist = [];

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Godownlist = data.Details;
      }

    },
      error => console.log(error));


  }
  Aircharging() {

    this.LoadAirChargeChemicals();
    this.AModal.show();

  }
  RatBarrowing(){
    this.LoadRatBarGet();
    this.RatBarrowingForm.reset(); 
    this.RatModal.show();
  
  }
  Chlist: any[];
  LoadAirChargeChemicals() {


    this.Chlist = [];

    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "34";
    req.TYPEID = "GET_AIRCHANGING_CHEMICALS";

    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Chlist = data.Details;
      }

    },
      error => console.log(error));


  }


  GunnyRegSave()
  {
    this.isSubmit = true;
    if (this.GunnyRegForm.invalid) {
      return false;
    }
    
    const req = new InputRequest();
    req.DIRECTION_ID="34";
    req.TYPEID="133";   
    
    if( this.gr.rectype.value == "" || this.gr.rectype.value==null)
    {
      Swal.fire('info', 'Please select Gunny Type', 'info');
          return false;
    }

     
    if( this.gr.supplier.value==="" || this.gr.supplier.value==null)
    {
      Swal.fire('info', 'Please select Supplier', 'info');
          return false;
    }

    if( this.gr.supplier.value==1) //Opening balance
    {

      if (this.gr.HTContract.value=="" || this.gr.HTContract.value==null) {
        Swal.fire('info', 'Please select H&T Contractor', 'info');
        return false;
      }
      if (this.gr.depositor.value=="" || this.gr.depositor.value==null) {
        Swal.fire('info', 'Please select Depositor', 'info');
        return false;
      }
      

     
    }
    else  if( this.gr.supplier.value==0)
    {
     
        if (this.gr.depositor.value=="" || this.gr.depositor.value==null) {
          Swal.fire('info', 'Please select Depositor', 'info');
          return false;
        }
      
      
    }
    else{
      Swal.fire('info', 'Please select Supplier', 'info');
      return false;
    }

    if (this.gr.gtype.value=="" || this.gr.gtype.value==null) {
      Swal.fire('info', 'Please select Gunny Type', 'info');
      return false;
    }



  
    req.INPUT_01 =this.gr.HTContract.value;
    req.INPUT_02 = this.gr.depositor.value;
    req.INPUT_03 = this.gr.GunnyBags.value;
    req.INPUT_04 = this.datef.format(this.gr.RecDt.value);
    req.INPUT_05 =  this.workLocationCode;
    req.INPUT_06 =  this.gr.recissparticulars.value;
    req.INPUT_07 =  this.gr.rectype.value; 
    req.INPUT_08 =  this.gr.gtype.value; 
    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];       
          Swal.fire('success', "Gunny Registration Saved Successfully !!!", 'success');
          this.GunnyRegModal.hide();
          this.clearGunnyFields();
      }
      else
        Swal.fire('warning', "Already Opening Balance Inserted for this Depositor", 'warning');
    },
      error => console.log(error));
  }

  GunnyRegView()
  {
    this.LoadFarmers();
    this.LoadHTContractor();
    this.GunnyRegModal.show();
  }

  clearGunnyFields()
  {
    this.GunnyRegForm.reset();
  }

  htcomlist:any[]; farmerlist:any[];
  LoadHTContractor() {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetWHHTContractors").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.htcomlist = data.Details;
        if (this.htcomlist.length == 1) {
         // this.dep.HTCompanyName.setValue(data.Details[0].hT_REGISTRATION_ID);
          //this.LoadHTServices(data.Details[0].hT_REGISTRATION_ID);
        }
      }
    },
      error => console.log(error));
  }

  LoadFarmers() {
    this.farmerlist =[];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "Farmers";
   // req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9') ? this.monthly.Whname.value : this.workLocationCode;
   req.INPUT_02 = this.workLocationCode;
   this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.farmerlist = data.Details;
      }

    },
      error => console.log(error));
  }
  
  OBBAGS:any;
  CHob:any[];
  LoadOpenBalance() {
this.OBBAGS="";

    this.CHob = [];

    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "34";
    req.TYPEID = "GUNNY_OB_BALANCE";
    const rowsleted = this.rowseledted as any;
    req.INPUT_01 = rowsleted.warehousE_ID;
    req.INPUT_02 =rowsleted.registratioN_ID;

    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.CHob = data.Details;
        this.OBBAGS=this.CHob[0].nO_OF_BAGS;
        if(Number(this.OBBAGS) <= 0)
        {
          this.GCGR.hide();
          Swal.fire('warning',"Please add the Gunny Bags to this Depositor", 'warning');return;

        }
       
      }
      else
      {
        this.GCGR.hide();
        Swal.fire('warning',"Please add the Gunny Bags to this Depositor", 'warning');return;

      }

    },
      error => console.log(error));


  }
  DCHob:any[];DOBBAGS:any;
  DepChange() {
    this.DOBBAGS="";
    
        this.DCHob = [];
    
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "34";
        req.TYPEID = "GUNNY_OB_BALANCE";
        const rowsleted = this.rowseledted as any;
        req.INPUT_01 =this.workLocationCode;
        req.INPUT_02 =this.gr.depositor.value;
    
        this.service.postData(req, "ChemicalReports34").subscribe(data => {
          this.showloader = false;
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            this.DCHob = data.Details;
            this.DOBBAGS=this.DCHob[0].nO_OF_BAGS;
             
           
          }
          
    
        },
          error => console.log(error));
    
    
      }

  

      Tablehs:boolean=false;


      SaveRatBarrowing()
      {
         

    if (this.RatBarrowingForm.invalid) {
      return false;
    } 
    this.showloader=true;
    const rowsleted = this.rowseledted as any;
    const req = new InputRequest();

    req.INPUT_01 = this.workLocationCode; 
   
      req.INPUT_10 = this.r.AChemicalName.value.split(":")[0] 
    

    req.INPUT_11 = this.r.AChemicalQuantity.value;
    req.INPUT_12 =  'RAT BARROWING';
     
    req.INPUT_20 = this.r.ARemarks.value;
    req.INPUT_21 = this.datef.format(this.r.adate.value);
 

    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "SaveDisinfestationDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Rat Barrowing Details Saved Successfully !!!", 'success');
          this.RatModal.hide();  
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

      }


      RatBarList: any[];
      LoadRatBarGet() {
    
    
        this.RatBarList = [];
    
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "46";
        req.TYPEID = "GET_RAT";
    
        req.INPUT_01=this.workLocationCode;
        this.service.postData(req, "AssetReg46").subscribe(data => {
          this.showloader = false;
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            this.RatBarList = data.Details;
          }
    
        },
          error => console.log(error));
    
    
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
      

}


