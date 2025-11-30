import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder,FormGroup} from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { TrurthifyPipe } from 'ngx-pipes';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-chemical-report',
  templateUrl: './chemical-report.component.html',
  styleUrls: ['./chemical-report.component.css']
})
export class ChemicalReportComponent implements OnInit {

  @ViewChild('agGrid') agGrid: AgGridAngular;
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  wh:any=0;
status:any=1;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'WORK LOCATION TYPE',  width: 200,field: 'worK_LOCATION_TYPE', hide: (this.status != "1"),onCellClicked: this.makeCellClicked.bind(this),
    cellRenderer: function (params) {
      return params.value != "TOTAL" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
    },
    tooltipField: "WORK LOCATION TYPE", headerTooltip: "WORK LOCATION TYPE", },
    // { headerName: 'Name Of The Chemical', width: 100, field: '' },
    // { headerName: 'Supplied From', width: 100, field: '' },
    { headerName: 'Opening Balance', width: 200, field: 'opeN_BALANCE' },

    {
      headerName: 'Receipt', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'receiveD_QTY', 
          width: 100 ,
          

        },
        {
          headerName: 'Value',
          field: 'receiveD_VALUE',    
          width: 100,
                
          
        },
        
        
      ]
    },  
    {
      headerName: 'Issues', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Consumption',           
          width: 100 ,
          children: [
            {
              headerName: 'Qty.',          
              field: 'issueD_C_QTY', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Value',
              field: 'issueD_C_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]

        },
        {
          headerName: 'Inter Transfer', width: 100, headerClass: "ag-center-header",
          cellClass: "ag-center-cell",
          children: [
            {
              headerName: 'Qty.',          
              field: 'issuE_INT_QTY', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Value',
              field: 'issuE_INT_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]
                
          
        },
        
        
      ]
     
    }, 
    {
      headerName: 'Closing Balance', width: 150,   headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'closinG_BAL_SERVICE', 
          width: 150 ,
          

        },
       
      ]
    },  
   
  ];

  columnDefs2 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Region NAME', width: 200, field: 'region'},
    { headerName: 'Warehouse NAME', width: 200,hide:(this.wh==1), field: 'warehousE_NAME' },
   
    { headerName: 'Name Of The Chemical', width: 200, field: 'chemicaL_NAME' },
    // { headerName: 'Supplied From', width: 100, field: 'registereD_ID' },
    { headerName: 'Opening Balance', width: 200, field: 'openinG_BALANCE' },

    {
      headerName: 'Receipt', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'receiveD_QTY', 
          width: 100 ,
          

        },
        {
          headerName: 'Value',
          field: 'receiveD_VALUE',    
          width: 100,
                
          
        },
        
        
      ]
    },  
    {
      headerName: 'Issues', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Consumption',           
          width: 100 ,
          children: [
            // {
            //   headerName: 'Qty.',          
            //   field: 'issueD_C_QTY', 
            //   width: 100 ,
              
    
            // },
            {
              headerName: 'Qty', width: 100, field: 'issueD_C_QTY', onCellClicked: this.makeCellClicked2.bind(this),
              cellRenderer: function (params) {
                return '<u style="color:blue">' + params.value + '</u>';
              },
              tooltipField: "Qty", headerTooltip: "Qty",
            },

            {
              headerName: 'Value',
              field: 'issueD_C_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]

        },
        {
          headerName: 'Inter Transfer', width: 100, headerClass: "ag-center-header",
          cellClass: "ag-center-cell",
          children: [
            {
              headerName: 'Qty.',          
              field: 'issuE_INT_QTY', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Value',
              field: 'issuE_INT_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]
                
          
        },
        
        
      ]
     
    }, 
    {
      headerName: 'Closing Balance', width: 150,   headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'closinG_BAL_SERVICE', 
          width: 150 ,
          

        },
       
      ]
    },  
   
   
     
  ];


  
  columnDefs3 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    
    // { headerName: 'Head Office',   width: 200, field:'', onCellClicked: this.makeCellClicked.bind(this),
    // cellRenderer: function (params) {
    //   return '<u style="color:blue">' + params.value + '</u>';
    // },
    // tooltipField: "Head Office", headerTooltip: "Head Office", },
   
   { headerName: 'Name Of The Chemical', width: 200, field: 'chemicaL_NAME' },
 
   { headerName: 'Opening Balance', width: 200, field: 'openinG_BALANCE' },

   {
     headerName: 'Receipt', width: 200,  headerClass: "ag-center-header",
     cellClass: "ag-center-cell",
     children: [
       {
         headerName: 'Qty.',          
         field: 'receiveD_QTY', 
         width: 100 ,
         

       },
       {
         headerName: 'Value',
         field: 'receiveD_VALUE',    
         width: 100,
               
         
       },
       
       
     ]
   },  
   {
     headerName: 'Issues', width: 200,  headerClass: "ag-center-header",
     cellClass: "ag-center-cell",
     children: [
       {
         headerName: 'Consumption',           
         width: 100 ,
         children: [
           {
             headerName: 'Qty.',          
             field: 'issueD_C_QTY', 
             width: 100 ,
             
   
           },
           {
             headerName: 'Value',
             field: 'issueD_C_VALUE',    
             width: 100,
                   
             
           },
           
           
         ]

       },
       {
         headerName: 'Inter Transfer', width: 100, headerClass: "ag-center-header",
         cellClass: "ag-center-cell",
         children: [
           {
             headerName: 'Qty.',          
             field: 'issuE_INT_QTY', 
             width: 100 ,
             
   
           },
           {
             headerName: 'Value',
             field: 'issuE_INT_VALUE',    
             width: 100,
                   
             
           },
           
           
         ]
               
         
       },
       
       
     ]
    
   }, 
   {
     headerName: 'Closing Balance', width: 150,   headerClass: "ag-center-header",
     cellClass: "ag-center-cell",
     children: [
       {
         headerName: 'Qty.',          
         field: 'closinG_BAL_SERVICE', 
         width: 150 ,
         

       },
      
     ]
   },  
    
   
     
  ];

  columnDefs4= [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    // { headerName: 'Region NAME',   width: 200, field:'region',hide: (this.status != "4"), onCellClicked: this.makeCellClicked.bind(this),
    // cellRenderer: function (params) {
    //   return '<u style="color:blue">' + params.value + '</u>';
    // },
    //  tooltipField: "Region NAME", headerTooltip: "Region NAME", },
    { headerName: 'Warehouse Name', width: 200, field: '' },
    // { headerName: 'Name Of The Chemical', width: 100, field: 'registereD_ID' },
    // { headerName: 'Supplied From', width: 100, field: 'registereD_ID' },
    { headerName: 'Name Of The Chemical', width: 200, field: 'chemicaL_NAME' },
    { headerName: 'Opening Balance', width: 200, field: 'registereD_ID' },
    {
      headerName: 'Receipt', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'own', 
          width: 100 ,
          

        },
        {
          headerName: 'Value',
          field: 'hired',    
          width: 100,
                
          
        },
        
        
      ]
    },  
    {
      headerName: 'Issues', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Consumption',           
          width: 100 ,
          children: [
            {
              headerName: 'Qty.',          
              field: 'own', 
              width: 100 , 
            },
            {
              headerName: 'Value',
              field: 'hired',    
              width: 100,   },        ]

        },
        {
          headerName: 'Inter Transfer', width: 100, headerClass: "ag-center-header",
          cellClass: "ag-center-cell",
          children: [
            {
              headerName: 'Qty.',          
              field: 'own', 
              width: 100 ,    },
            {
              headerName: 'Value',
              field: 'hired',    
              width: 100,
                          },   ]   },   ]
     
    }, 
    {
      headerName: 'Closing Balance', width: 200,   headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'own', 
          width: 100 ,   },   ]
    },     ]; 

 

  columnDefs5= [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Work Location', width: 200, field: 'worK_LOCATION_TYPE'},
    // { headerName: 'Issue Work Location', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Issue Work Location', width: 200, field: 'issuE_LOCATION' },
    { headerName: 'Name Of The Chemical', width: 200, field: 'chemicaL_NAME' },
    // { headerName: 'Supplied From', width: 100, field: 'registereD_ID' },
    { headerName: 'Opening Balance', width: 200, field: 'openinG_BALANCE' },

    {
      headerName: 'Receipt', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'receiveD_QTY', 
          width: 100 ,
          

        },
        {
          headerName: 'Value',
          field: 'receiveD_VALUE',    
          width: 100,
                
          
        },
        
        
      ]
    },  
    {
      headerName: 'Issues', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Consumption',           
          width: 100 ,
          children: [
            {
              headerName: 'Qty.',          
              field: 'issueD_C_QTY', 
              width: 100 ,
              
    
            },
          

            {
              headerName: 'Value',
              field: 'issueD_C_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]

        },
        {
          headerName: 'Inter Transfer', width: 100, headerClass: "ag-center-header",
          cellClass: "ag-center-cell",
          children: [
            {
              headerName: 'Qty.',          
              field: 'issuE_INT_QTY', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Value',
              field: 'issuE_INT_VALUE',    
              width: 100,
                    
              
            },
            
            
          ]
                
          
        },
        
        
      ]
     
    }, 
    {
      headerName: 'Closing Balance', width: 150,   headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Qty.',          
          field: 'closinG_BAL_SERVICE', 
          width: 150 ,
          

        },
       
      ]
    },  
  ];
  NgbDateStruct: { year: number; month: number; day: number; }; 
  defaultColDef: {
    unSortIcon: boolean; editable: boolean; sortable: boolean;
    //flex: 1,
    minWidth: number; filter: boolean; wrapText: boolean; autoHeight: boolean; floatingFilter: boolean; resizable: boolean; suppressMenu: boolean; floatingFilterComponentParams: { suppressFilterButton: boolean; color: string; };
  };
  icons: { filter: string; };
  components: { rowIdRenderer: (params: any) => string; };
  gridApi: any;
  gridColumnApi: any;
  showloader: boolean=false;
  isSubmit: boolean=true;
  ChemicalDetails: any;
  ChemicalDetails1:any;
  ChemicalDetails2:any;
  ChemicalDetails3:any;
  lvlRegioncode: any;
  lvlDistcode: any;
  lvlWHcode: any;
  typeval: any;
  officetype: any;
  iconname: any;
  pdfbtn: boolean = false;
  DepositorForm: FormGroup;
  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
    

  ) 
  { 

    this.showloader = false;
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

  ngOnInit(): void {

    
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
   
    this.DepositorForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],
      FromDate: [null],
      ToDate: [null]

    });
    this.warehousetag='';
    if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
    {
      this.status=2;
      this.tag=false;
      this.warehousetag="WAREHOUSE";
      this.LoadDetailslevel11("WAREHOUSE");
    }
    else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
    {
      this.status=1;
      this.tag=true;
      this.LoadDetails("CHEMICALS_REPORT");
    } 
    

    else{
      this.LoadDetails("CHEMICALS_REPORT");
    }
  
  
   
  }
  radname = 'MS0099';
warehousetag:any;
GetData()
{
  if(this.radname == null)
  {
    this.radname="ALL";
  }
  this.reqapp(this.radname);
}
  reqapp(val) {
    this.status=1;
    if (val == 'ALL') {
      this.radname = null;
      if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
      {
        this.status=2;
        this.tag=false;
        this.warehousetag="WAREHOUSE";
        this.LoadDetailslevel11("WAREHOUSE");
      }
      else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
      {
        this.status=1;
        this.tag=true;
        this.LoadDetails("CHEMICALS_REPORT");
      } 
  
      else{
        this.LoadDetails("CHEMICALS_REPORT");
      }
    }
    if (val == 'MS0099') {
      this.radname = "MS0099";
      if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
      {
        this.status=2;
        this.tag=false;
        this.warehousetag="WAREHOUSE";
        this.LoadDetailslevel11("WAREHOUSE");
      }
      else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
      {
        this.status=1;
        this.tag=true;
        this.LoadDetails("CHEMICALS_REPORT");
      } 
  
      else{
        this.LoadDetails("CHEMICALS_REPORT");
      }
    }
    if (val == 'MS0100') {
      this.radname = "MS0100";
      if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
      {
        this.status=2;
        this.tag=false;
        this.warehousetag="WAREHOUSE";
        this.LoadDetailslevel11("WAREHOUSE");
      }
      else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
      {
        this.status=1;
        this.tag=true;
        this.LoadDetails("CHEMICALS_REPORT");
      } 
  
      else{
        this.LoadDetails("CHEMICALS_REPORT");
      }
    }
    if (val == 'MS0101') {
      this.radname = "MS0101";
      if(sessionStorage.getItem("logUserworkLocationtype") == "Warehouse")
      {
        this.status=2;
        this.tag=false;
        this.warehousetag="WAREHOUSE";
        this.LoadDetailslevel11("WAREHOUSE");
      }
      else  if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
      {
        this.status=1;
        this.tag=true;
        this.LoadDetails("CHEMICALS_REPORT");
      } 
  
      else{
        this.LoadDetails("CHEMICALS_REPORT");
      }
    }
  }

  get qualty() { return this.DepositorForm.controls; }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.ChemicalDetails);
    
  }
  BindData2(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.ChemicalDetails1);
    
  }
  BindData3(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.ChemicalDetails2);
    
  }
  BindData4(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.ChemicalDetails3);
    
  }

  BindData5(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.ChemicalDetailsMoreInfo);
    
  }
  ChemicalDetailsMoreInfo:any[];
  lvlworklocationtype:any;
  Region_moreinfoCode:any;
  makeCellClicked2(event) {
    this.status=5;
    this.Region_moreinfoCode="";
    if(!event.node.data.warehousE_CODE)
    {
      this.Region_moreinfoCode=event.node.data.regioN_CODE;
    }
    else{
      this.Region_moreinfoCode=event.node.data.warehousE_CODE;
    }

    this.LoadDetailslevel_Moreinfo();
    
    
  }
  makeCellClicked(event) {
    debugger;
   
    this.lvlworklocationtype = event.node.data.worK_LOCATION_TYPE
    if(this.lvlRegioncode =="REGIONAL")
    {
      this.wh=1;
    }
     this.lvlRegioncode = event.node.data["REGIONAL"]
    //  this.lvlDistcode = event.node.data["WAREHOUSE"]
      if(this.status == 1 || this.status == 2 || this.status == 3 )
      {
          this.status += 1;
      }
      else
          this.status=4;



       if(this.status==2){
       this.LoadDetailslevel11('');
        }
       else if(this.status==3){
          this.LoadDetailslevel2();
           }
           else if(this.status==4){
            this.LoadDetailslevel3();
             }

    

  }
  Back(){
    if(this.status == 2 || this.status == 3 || this.status == 4)
      {
          this.status -= 1;
      }
      else
          this.status=1;

          if(this.status==4){
            this.LoadDetailslevel3();
            return false;
             }
        else if(this.status==3){
            this.LoadDetailslevel2();
            return false;
             }
    
       else if(this.status==2){
       this.LoadDetailslevel11('');
       return false;
        }
        else if(this.status==1){
          this.LoadDetails("CHEMICALS_REPORT");
           }

  }
 
  LoadDetails(val) {
    this.ChemicalDetails = [];
    if(!this.qualty.FromDate.value)
    {
      Swal.fire('warning', 'Select Date', 'warning');return false;
    }
    this.showloader = true;
    const req = new InputRequest(); 
    
    req.TYPEID= val;
    req.INPUT_01= this.radname;
    req.INPUT_03=this.datef.format(this.qualty.FromDate.value);
    req.INPUT_04=this.datef.format(this.qualty.FromDate.value);
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ChemicalDetails = data.Details;   
        if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
        {
          var filtered =  data.Details.filter(x => x.worK_LOCATION_TYPE == "REGIONAL");
    
        this.ChemicalDetails = filtered;
        }
        
        this.pdfbtn=true;
       
        this.gridApi.setRowData(this.ChemicalDetails);
        
       
      } 
      else{
        this.pdfbtn=false;
        this.gridApi.setRowData(this.ChemicalDetails);
      }
     

    },
      error => console.log(error));
      

  }
  tag:boolean=true;
  LoadDetailslevel11(val) {
    this.ChemicalDetails1 = [];
    if(!this.qualty.FromDate.value)
    {
      Swal.fire('warning', 'Select Date', 'warning');return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID="CHEMICALS_REPORT_MORE_INFO"; 
    if(val == '')
    {
      req.INPUT_01= this.lvlworklocationtype;
    }
    else{ req.INPUT_01= val}
   
   
    req.INPUT_02=this.radname;
    req.INPUT_03=this.datef.format(this.qualty.FromDate.value);
    req.INPUT_04=this.datef.format(this.qualty.FromDate.value);
    req.INPUT_05=this.workLocationCode;
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ChemicalDetails1 = data.Details;    
        // var filtered = data.Details.filter(function (item) {
        //   return item.worK_LOCATION_TYPE = val;
    
        // });
        if(val != '' ) {
        var filtered =  data.Details.filter(x => x.warehousE_CODE == sessionStorage.getItem("logUserworkLocationCode"));
    
        this.ChemicalDetails1 = filtered;
        }
        if(sessionStorage.getItem("logUserworkLocationtype") == "Regional")
        {
          var filtered =  data.Details.filter(x => x.regioN_CODE == sessionStorage.getItem("logUserworkLocationCode"));
    
          this.ChemicalDetails1 = filtered;
        }
        this.gridApi.setRowData(this.ChemicalDetails1);
        this.pdfbtn=true;
       
      }
      else{
        this.pdfbtn=false;
        this.gridApi.setRowData(this.ChemicalDetails1);
      }
     

    },
      error => console.log(error));
      

  }


  LoadDetailslevel2() {
    this.ChemicalDetails2 = [];
    if(!this.qualty.FromDate.value)
    {
      Swal.fire('warning', 'Select Date', 'warning');return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID="CHEMICALS_REPORT_MORE_INFO"; 
    req.INPUT_01= this.lvlRegioncode;
    req.INPUT_02=this.radname;
    req.INPUT_03=this.datef.format(this.qualty.FromDate.value);
    req.INPUT_04=this.datef.format(this.qualty.FromDate.value);
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ChemicalDetails2 = data.Details;        
        this.gridApi.setRowData(this.ChemicalDetails2);
        
        this.pdfbtn=true;
      }
      else{
        this.pdfbtn=false;
        this.gridApi.setRowData(this.ChemicalDetails2);
      }
     

    },
      error => console.log(error));
      

  }

  LoadDetailslevel3() {
    this.ChemicalDetails3 = [];
    if(!this.qualty.FromDate.value)
    {
      Swal.fire('warning', 'Select Date', 'warning');return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID="CHEMICALS_REPORT_MORE_INFO"; 
    req.INPUT_01=this.lvlDistcode;
    req.INPUT_02=this.radname;
    req.INPUT_03=this.datef.format(this.qualty.FromDate.value);
    req.INPUT_04=this.datef.format(this.qualty.FromDate.value);
    
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ChemicalDetails3 = data.Details;        
        this.gridApi.setRowData(this.ChemicalDetails3);
        
        this.pdfbtn=true;
      }
      else{
        this.pdfbtn=false;
        this.gridApi.setRowData(this.ChemicalDetails3);
      }
     

    },
      error => console.log(error));
      

  }


  
  LoadDetailslevel_Moreinfo() {
    this.ChemicalDetailsMoreInfo = [];
    if(!this.qualty.FromDate.value)
    {
      Swal.fire('warning', 'Select Date', 'warning');return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID="39";
    req.TYPEID="CHEMICAL_ISSUE_MORE_INFO"; 
    req.INPUT_01=this.Region_moreinfoCode;
    req.INPUT_02=this.radname;
    req.INPUT_03=this.datef.format(this.qualty.FromDate.value);
    req.INPUT_04=this.datef.format(this.qualty.FromDate.value);
    this.service.postData(req, "Chemical39").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ChemicalDetailsMoreInfo = data.Details;        
        this.gridApi.setRowData(this.ChemicalDetailsMoreInfo);
        
        this.pdfbtn=true;
      }
      else{
        this.pdfbtn=false;
        this.gridApi.setRowData(this.ChemicalDetailsMoreInfo);
      }
     

    },
      error => console.log(error));
      

  }


  
  Downloadpdf() {
debugger;
if(!this.qualty.FromDate.value)
{
  Swal.fire('warning', 'Select Date', 'warning');return false;
}
    this.showloader = true;
    const req = new InputRequest();  
    if(this.status == 1)
    {
      req.DIRECTION_ID="30";
      req.TYPEID= "CHEMICALS_REPORT";
      req.INPUT_01= this.radname;
      }
    else  if(this.status == 2)
    {
      req.DIRECTION_ID="30";
      // req.TYPEID= "CHEMICALS_REPORT";
      req.TYPEID="CHEMICALS_REPORT_MORE_INFO"; 


    if(this.warehousetag=='')
    {
      req.INPUT_01= this.lvlworklocationtype;
    }
    else{ req.INPUT_01= this.warehousetag}
    req.INPUT_02=this.radname;


      }
      else if(this.status == 5)
      {
        req.DIRECTION_ID="39";
        req.TYPEID="CHEMICAL_ISSUE_MORE_INFO"; 
        req.INPUT_01=this.Region_moreinfoCode;
        req.INPUT_02=this.radname;
     
      }
  

      req.INPUT_03=this.datef.format(this.qualty.FromDate.value);
      req.INPUT_04=this.datef.format(this.qualty.FromDate.value);
    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "BANDLChemical_Reg" + ".pdf";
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
  
  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

}
