import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-business-report',
  templateUrl: './business-report.component.html',
  styleUrls: ['./business-report.component.css']
})
export class BusinessReportComponent implements OnInit {

  @ViewChild('agGrid') agGrid: AgGridAngular;
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");  
status:any=1;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 40, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'REGION NAME',  width: 200,field: 'region', hide: (this.status != "1"),onCellClicked: this.makeCellClicked.bind(this),
    cellRenderer: function (params) {
    //  return '<u style="color:blue">' + params.value + '</u>';
      return params.value != "TOTAL" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
    },
    tooltipField: "REGION NAME", headerTooltip: "REGION NAME", },
    



    {
      headerName: 'Capacity (MTs)', width: 200,  cellClass: "grid-cell-centered",
      children: [
        {
          headerName: 'Own',          
          field: 'own', 
          width: 100 ,
          

        },
        {
          headerName: 'Hired',
          field: 'hired',    
          width: 100,
                
          
        },
        {
          headerName: 'Investor',
          field: 'ig',    
          width: 110,
                
          
        },
        {
          headerName: 'PEG',
          field: 'peG_GODOWNS',    
          width: 100,
                
          
        },
        // {
        //   headerName: 'Total Capcity',
        //   field: '',    
        //   width: 100,
                
          
        // },


        
      ]
    },  
    {
      headerName: 'Occupancy', width: 200, cellClass: "grid-cell-centered",
      children: [
        {
          headerName: 'FCI',          
          field: 'fci', 
          width: 100 ,
          

        },
        {
          headerName: 'CSC',
          field: 'csc',    
          width: 100,
                
          
        },
        {
          headerName: 'Markfed', width: 200,  cellClass: "grid-cell-centered",
          children: [
            {
              headerName: 'Food Grains',          
              field: 'markfeD_FOOD_GRAINS', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Fertilizers',
              field: 'markfeD_FERT',    
              width: 100,
                    
              
            },
           
            
          ]
        },  
        {
          headerName: 'Govt.',
          field: 'govt',    
          width: 100,
                
          
        },
        // {
        //   headerName: 'RELIANCE',
        //   field: 'issue',    
        //   width: 100,
                
          
        // },
        // {
        //   headerName: 'Oilfed ',
        //   field: 'issue',    
        //   width: 100,
                
          
        // },
        // {
        //   headerName: 'APSSDCL ',
        //   field: 'issue',    
        //   width: 100,
                
          
        // },
        {
          headerName: 'NAFED ',
          field: 'nafed',    
          width: 110,
                
          
        },
        {
          headerName: 'FERT ',
          field: 'fertilisers',    
          width: 100,
                
          
        },
        {
          // field: 'pvT_OTHERS',
          headerName: 'Pvt. & Others', width: 500,  cellClass: "grid-cell-centered",
          children: [
            {
              headerName: 'Food Grains',          
              field: 'pvT_FOOD_GRAINS', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Fertilizers',
              field: 'pvT_FERTILIZERS',    
              width: 100,
                    
              
            },
            {
              headerName: 'Farmers',
              field: 'pvT_FARMERS',    
              width: 100,
                    
              
            },
            {
              headerName: 'Traders',
              field: 'pvT_TRADERS',    
              width: 100,
                    
              
            },
            {
              headerName: 'Others',
              field: 'pvT_OTHERS',    
              width: 100,
                    
              
            },
           
           
            
          ]
        },  


        
      ]
    }, 
    {
      headerName: 'Total Occupancy',
      field: '',    
      width: 150,
            
      
    }, 
    // {
    //   headerName: '% of Occu.',
    //   field: '',    
    //   width: 100,
            
      
    // }, 
    // {
    //   headerName: 'Apr-21 to Mar-22', width: 150,  cellClass: "grid-cell-centered",
    //   children: [
    //     {
    //       headerName: 'Avg. Occup. (MTs)',          
    //       field: '', 
    //       width: 100 ,
          

    //     },
    //     {
    //       headerName: '% of Avg. Occ.',
    //       field: '',    
    //       width: 100,
                
          
    //     },
         
    //   ]
    // },  
  ];

  columnDefs2 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
   
    { headerName: 'District NAME',   width: 200, field:'districT_NAME', onCellClicked: this.makeCellClicked.bind(this),
    cellRenderer: function (params) {
      return '<u style="color:blue">' + params.value + '</u>';
    },
    tooltipField: "District NAME", headerTooltip: "District NAME", },
 
  

    {
      headerName: 'Capacity (MTs)', width: 200,  cellClass: "grid-cell-centered",
      children: [
        {
          headerName: 'Own',          
          field: 'own', 
          width: 100 ,
          

        },
        {
          headerName: 'Hired',
          field: 'hired',    
          width: 100,
                
          
        },
        {
          headerName: 'Investor',
          field: 'ig',    
          width: 100,
                
          
        },
        {
          headerName: 'PEG',
          field: 'peG_GODOWNS',    
          width: 100,
                
          
        }, 
      ]
    },  
    {
      headerName: 'Occupancy', width: 200, cellClass: "grid-cell-centered",
      children: [
        {
          headerName: 'FCI',          
          field: 'fci', 
          width: 100 ,
          

        },
        {
          headerName: 'CSC',
          field: 'csc',    
          width: 100,
                
          
        },
        {
          headerName: 'Markfed', width: 200,  cellClass: "grid-cell-centered",
          children: [
            {
              headerName: 'Food Grains',          
              field: 'markfeD_FOOD_GRAINS', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Fertilizers',
              field: 'markfeD_FERT',    
              width: 100,
                    
              
            },
           
            
          ]
        },  
        {
          headerName: 'Govt.',
          field: 'govt',    
          width: 100,
                
          
        }, 
        {
          headerName: 'NAFED ',
          field: 'nafed',    
          width: 100,
                
          
        },
        {
          headerName: 'FERT ',
          field: 'fertilisers',    
          width: 100,
                
          
        },
        {
          // field: 'pvT_OTHERS',
          headerName: 'Pvt. & Others', width: 500,  cellClass: "grid-cell-centered",
          children: [
            {
              headerName: 'Food Grains',          
              field: 'pvT_FOOD_GRAINS', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Fertilizers',
              field: 'pvT_FERTILIZERS',    
              width: 100,
                    
              
            },
            {
              headerName: 'Farmers',
              field: 'pvT_FARMERS',    
              width: 100,
                    
              
            },
            {
              headerName: 'Traders',
              field: 'pvT_TRADERS',    
              width: 100,
                    
              
            },
            {
              headerName: 'Others',
              field: 'pvT_OTHERS',    
              width: 100,
                    
              
            },
           
           
            
          ]
        },  
         
      ]
    }, 
    {
      headerName: 'Total Occupa.',
      field: '',    
      width: 100,
            
      
    }, 
     
  ];


  
  columnDefs3 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
   
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },

    {
      headerName: 'Capacity (MTs)', width: 200,  cellClass: "grid-cell-centered",
      children: [
        {
          headerName: 'Own',          
          field: 'own', 
          width: 100 ,
          

        },
        {
          headerName: 'Hired',
          field: 'hired',    
          width: 100,
                
          
        },
        {
          headerName: 'Investor',
          field: 'ig',    
          width: 100,
                
          
        },
        {
          headerName: 'PEG',
          field: 'peG_GODOWNS',    
          width: 100,
                
          
        }, 
      ]
    },  
    {
      headerName: 'Occupancy', width: 200, cellClass: "grid-cell-centered",
      children: [
        {
          headerName: 'FCI',          
          field: 'fci', 
          width: 100 ,
          

        },
        {
          headerName: 'CSC',
          field: 'csc',    
          width: 100,
                
          
        },
        {
          headerName: 'Markfed', width: 200,  cellClass: "grid-cell-centered",
          children: [
            {
              headerName: 'Food Grains',          
              field: 'markfeD_FOOD_GRAINS', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Fertilizers',
              field: 'markfeD_FERT',    
              width: 100,
                    
              
            },
           
            
          ]
        },  
        {
          headerName: 'Govt.',
          field: 'govt',    
          width: 100,
                
          
        }, 
        {
          headerName: 'NAFED ',
          field: 'nafed',    
          width: 100,
                
          
        },
        {
          headerName: 'FERT ',
          field: 'fertilisers',    
          width: 100,
                
          
        },
        {
          // field: 'pvT_OTHERS',
          headerName: 'Pvt. & Others', width: 500,  cellClass: "grid-cell-centered",
          children: [
            {
              headerName: 'Food Grains',          
              field: 'pvT_FOOD_GRAINS', 
              width: 100 ,
              
    
            },
            {
              headerName: 'Fertilizers',
              field: 'pvT_FERTILIZERS',    
              width: 100,
                    
              
            },
            {
              headerName: 'Farmers',
              field: 'pvT_FARMERS',    
              width: 100,
                    
              
            },
            {
              headerName: 'Traders',
              field: 'pvT_TRADERS',    
              width: 100,
                    
              
            },
            {
              headerName: 'Others',
              field: 'pvT_OTHERS',    
              width: 100,
                    
              
            },
           
           
            
          ]
        },  
         
      ]
    }, 
    {
      headerName: 'Total Occupa.',
      field: '',    
      width: 100,
            
      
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
  StockDetails: any;
  dynamicheader = [];
  DynamicData: any[];
  Childerndata1 = [];
  Childerndata2 = [];
  Childerndata3=[];
  Childerndata4=[];
  GridFill: any[];
  GridFillRowData: any[] = [];
  level: any = 1;
  lvlRegioncode: any;
  lvlDistcode: any;
  lvlWHcode: any;
  typeval: any;
  officetype: any;
  iconname: any;
  pdfbtn: boolean = false;
  isSubmit:boolean=false;


  BusinessReportForm: any;
 
  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
    

  ) 
  { 

    //this.showloader = true;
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


    this.BusinessReportForm = this.formBuilder.group({
      
      month:[null, Validators.required],
      year:[null, Validators.required],

    });

this.LoadYears();
this.LoadMonths();
  //this.LoadDetails("REGION_WISE_CAPACITY_OCCUPANCY_ABSTRACT");
  
   
  }
  get qualty() { return this.BusinessReportForm.controls; }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.StockDetails);
    
  }
  BindData2(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.StockDetails);
    
  }
  BindData3(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.StockDetails);
    
  }
  GetDetails()
  {
    this.status=1;
    this.LoadDetails("REGION_WISE_CAPACITY_OCCUPANCY_ABSTRACT");
  }
  makeCellClicked(event) {
    debugger;
       
        this.lvlRegioncode = event.node.data.regioN_CODE
         this.lvlDistcode = event.node.data.districT_CODE
      if(this.status == 1 || this.status == 2)
      {
          this.status += 1;
      }
      else
          this.status=3;



       if(this.status==2){
       this.LoadDetailslevel2("DISTRICT_WISE_OCCUPANCY_ABSTRACT");
        }
        if(this.status==3){
          this.LoadDetailslevel3();
           }

    

  }
  Back(){
    if(this.status == 2 || this.status == 3)
      {
          this.status -= 1;
      }
      else
          this.status=1;

    
       if(this.status==2){
       this.LoadDetailslevel2("DISTRICT_WISE_OCCUPANCY_ABSTRACT");
       return false;
        }
        if(this.status==1){
          this.LoadDetails("REGION_WISE_CAPACITY_OCCUPANCY_ABSTRACT");
           }

  }
 
  LoadDetails(val) {
    this.StockDetails = [];
    this.showloader = false;
    this.isSubmit=true;

    if (this.BusinessReportForm.invalid) {
      return false;
    }

    const req = new InputRequest(); 
    req.TYPEID=val;
    // req.INPUT_05 = this.datef.format(this.qualty.FromDate.value);
   // req.INPUT_06 = this.datef.format(this.qualty.ToDate.value);
    req.INPUT_03 = this.qualty.month.value;
    req.INPUT_04 = this.qualty.year.value;
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.StockDetails = data.Details;        
        this.gridApi.setRowData(this.StockDetails);
        
       
      }
     

    },
      error => console.log(error));
      

  }

  LoadDetailslevel2(val) {
    this.StockDetails = [];
    this.showloader = false;
    const req = new InputRequest();
    req.TYPEID=val; 
    //req.INPUT_05 = this.datef.format(this.qualty.FromDate.value);
    //req.INPUT_06 = this.datef.format(this.qualty.ToDate.value);
    req.INPUT_03 = this.qualty.month.value;
    req.INPUT_04 = this.qualty.year.value;
    req.INPUT_01=this.lvlRegioncode;
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.StockDetails = data.Details;        
        this.gridApi.setRowData(this.StockDetails);
        
       
      }
     

    },
      error => console.log(error));
      

  }

  LoadDetailslevel3() {
    this.StockDetails = [];
    this.showloader = false;
    const req = new InputRequest();
    req.TYPEID="WAREHOUSE_WISE_OCCUPANCY_DETAIL"; 
    req.INPUT_05=this.lvlDistcode;
    //req.INPUT_01 = this.datef.format(this.qualty.FromDate.value);
   // req.INPUT_02 = this.datef.format(this.qualty.ToDate.value);
    req.INPUT_03 = this.qualty.month.value;
    req.INPUT_04 = this.qualty.year.value;
    this.service.postData(req, "OccupancyReport").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.StockDetails = data.Details;        
        this.gridApi.setRowData(this.StockDetails);
        
       
      }
     

    },
      error => console.log(error));
      

  }


  mothlist:any[];
  LoadMonths() {
   
    const req = new InputRequest();  
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.mothlist = data.Details;
        // let month = ('0' + (this.NgbDateStruct.month)).slice(-2)
        // this.mothlist = this.mothlist.filter(m => m.column2 <= month);

      }

    },
      error => console.log(error));


  }
  yearlist:any[];
  LoadYears() {
 
    const req = new InputRequest();  
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
   
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }

    },
      error => console.log(error));


  }
  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }
  
  

}
