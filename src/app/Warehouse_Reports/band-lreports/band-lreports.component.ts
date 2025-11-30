import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2'; 


@Component({
  selector: 'app-band-lreports',
  templateUrl: './band-lreports.component.html',
  styleUrls: ['./band-lreports.component.css']
})
 


export class BandLReportsComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  logUserSectionID: string = sessionStorage.getItem("logUserSectionID");
  

  gridApi: any;
  gridColumnApi: any; 
  frameworkComponents: any; 
  public components;
  public defaultColDef;
  public icons;
  MonthlyDetails: any[];

  MonthlyIGAPDetails: any[];
  MonthlyIGBPDetails: any[];

  MonthlyWCRDetails: any[];
  MonthlyWCBDetails: any[];

  MonthlyHGAPDetails: any[];
  MonthlyHGRBDetails: any[];
  MonthlyLOAPDetails: any[];
  MonthlySCADDetails: any[];
  yearlist: any[];

  showloader: boolean = true;
  farmerlist: any[];
  MonthlyConditionForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn: boolean = false;
  BL:any;

  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Warehouse', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Type Of Warehouse', width: 150, field: 'warehousE_TYPE' },
    { headerName: 'Name of The Depositor', width: 150, field: 'depositeR_NAME' },
    { headerName: 'Godown Number', width: 150, field: 'godown' },   
    { headerName: 'Type Of Reservation', width: 150, field: 'contracT_TYPE_NAME' },    

    { headerName: "Reservation", width: 300,

    children:[
      { headerName: 'Total Reservation (MTs)', width: 100, field: 'reserveD_QUANTITY' },
      { headerName: 'Capacity Utilizing(MTs)', width: 100, field: 'utiliseD_CAPACITY' },
      { headerName: 'From', width: 100, field: 'froM_DATE' },
      { headerName: 'To', width: 100, field: 'tO_DATE' }, 
    ]
   
    },

    { headerName: 'Date Of Vacation', width: 150, field: 'reS_END_DATE' },
    { headerName: 'No Of Month Utilized', width: 150, field: 'difF_MONTH' },
    
     
  ];

  columnDefsIGAP = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Region', width: 200, field: 'region' },
    { headerName: 'Name of The District', width: 200, field: 'districT_NAME' },
    { headerName: 'Name of The Warehouse', width: 200, field: 'warehousE_NAME' },   
    { headerName: 'Name of The Depositor', width: 150, field: 'depositer' },
    { headerName: 'Rate of Storage Charges Per Bag(Rs.)', width: 150, field: 'storagE_CHARGES_RATE' }, 
    { headerName: 'Revenue Sharing of Storage Charges(%)', width: 150, field: 'reV_SHARING_STORAGE_CHARGES' },

    { headerName: "Details of the Investor", width: 500,
    children:[
      { headerName: 'Name', width: 100, field: 'inV_NAME' },
      { headerName: 'Address of the Investor', width: 100, field: 'inV_ADDRESS' },
      { headerName: 'Contact No.', width: 100, field: 'inV_CONTACT_NUM' },
      { headerName: 'Bank Account No', width: 100, field: 'inV_BANK_ACC_NUM' },
      { headerName: 'IFSC Code', width: 100, field: 'inV_IFSC_CODE' }, 
      { headerName: 'PAN No.', width: 100, field: 'inV_PAN_NUM' }, 
    ]   
    },

    { headerName: 'Name of the Authorized Representative(if applicable)', width: 150, field: 'autH_NAME_REPRESENTATIVE' },
    { headerName: 'G.No', width: 150, field: 'godowN_ID' },    
    { headerName: 'Capacity(In Mts)', width: 150, field: 'capacity' },
    { headerName: 'Date of Agreement', width: 150, field: 'agreemenT_DATE' },
    { headerName: 'Date of Occupatiion', width: 150, field: 'occupancE_DATE' },

    { headerName: "Insurance", width: 400,
    children:[
      { headerName: 'Sum Insured', width: 100, field: 'insureD_SUM' },//inV_NAME
      { headerName: 'Premium Amount Paid', width: 100, field: 'premiuM_ACC_PAID' },
      { headerName: 'Policy Number', width: 100, field: 'policY_NUM' },
      { headerName: 'Police upto', width: 100, field: 'policY_UPTO' },        
    ]   
    },
    {
      headerName: 'Download', width: 100, field: 'download', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Download ", headerTooltip: "Download"
    },
   
  ];

  columnDefsIGBP = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Godown Location', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Name of the Investor', width: 150, field: 'inV_NAME' },
    { headerName: 'Godown Capacity', width: 150, field: 'capacity' },
    { headerName: 'Bank Guarantee Number', width: 150, field: 'banK_GUARENTEE_NUM' }, 
    { headerName: 'Bank Guarantee(Rs)', width: 150, field: 'banK_GUARANTEE_AMOUNT' },
    { headerName: 'Bank Guarantee Valid Upto', width: 150, field: 'banK_GUARANTEE_VALID_UPTO' }, 
    
    { headerName: 'Security Deposit', width: 150, field: 'seC_DEP_AMOUNT' },
    { headerName: 'DD.NO', width: 150, field: 'seC_DEP_VIDE_REMIT_TYPE_NUMBER' },
    { headerName: 'Online Date', width: 150, field: 'onlinE_DATE' },
    { headerName: 'Remarks', width: 150, field: 'remarks' },
    {
      headerName: 'Download', width: 100, field: 'download', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Download ", headerTooltip: "Download"
    },
   
  ];  
  
  columnDefsHGAP = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Region', width: 200, field: 'region' },
    { headerName: 'Name of The District', width: 200, field: 'districT_NAME' },
    { headerName: 'Name of The Warehouse', width: 200, field: 'warehousE_NAME' },   
    { headerName: 'Name of The Depositor', width: 200, field: 'depositer' },
    
    { headerName: "Details of the Godown Owner", width: 700,
    children:[
      { headerName: 'Name of the Godown Owner', width: 200, field: 'namE_OF_THE_OWNER' },
      { headerName: 'Address of the Owner', width: 200, field: 'addresS_OF_OWNER' },
      { headerName: 'Contact No.', width: 150, field: 'contacT_NUMBER' },
      { headerName: 'Name of the Authorised Person', width: 200, field: 'autH_PERSON_NAME' },      
    ]   
    },

    { headerName: 'G.No', width: 100, field: 'godowN_ID' }, 

    { headerName: "Capacity", width: 300,
      children:[
      { headerName: '(In Mts)', width: 150, field: 'capacitY_IN_MTS' },
      { headerName: '(In Sft)', width: 150, field: 'capacitY_IN_SFT' },             
        ]   
    }, 

    { headerName: 'Rate per Sft', width: 200, field: 'ratE_PER_SFT' },
    { headerName: 'Date of Agreement', width: 200, field: 'agreemenT_DATE' },
    { headerName: 'Date of Occupation', width: 200, field: 'occupatioN_DATE' },

    { headerName: "Bank Account Details for Payment", width: 650,
    children:[
      { headerName: 'Account No', width: 150, field: 'accounT_NUM' },
      { headerName: 'IFSC Code', width: 150, field: 'ifsC_CODE' },
      { headerName: 'PAN Number', width: 150, field: 'paN_NUMBER' },
      { headerName: 'GST No(if applicable)', width: 200, field: 'gsT_NUMBER' },        
    ]   
    },  
    {
      headerName: 'Download', width: 100, field: 'download', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Download ", headerTooltip: "Download"
    }, 
  ];

  columnDefsHGRB = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'G.No', width: 100, field: 'godowN_ID' }, 

    { headerName: "Particulars of Godown Owner", width: 1000,
    children:[
      { headerName: 'Name of The Hired Warehouse', width: 200, field: 'warehousE_NAME' },
      { headerName: 'Bank Account No', width: 200, field: 'banK_ACC_NUM' },
      { headerName: 'IFSC Code', width: 200, field: 'ifsC_CODE' },
      { headerName: 'PAN Number', width: 200, field: 'paN_NUMBER' },
      { headerName: 'GST(if applicable)', width: 200, field: 'gsT_NUMBER' },        
    ]   
    }, 

    { headerName: "Utilized Capacity", width: 300,
    children:[
    { headerName: '(In Mts)', width: 150, field: 'utiL_CAPACITY_MTS' },
    { headerName: '(In Sft)', width: 150, field: 'utiL_CAPACITY_SFT' },             
      ]   
    },  

    { headerName: 'Rate per Sft', width: 200, field: 'ratE_PER_SFT' },    
    { headerName: 'Date of Occupation', width: 200, field: 'occupatioN_DATE' },
    { headerName: 'Date of Vacation', width: 200, field: 'vacatioN_DATE' },
    { headerName: 'Period', width: 100, field: 'bilL_PERIOD' },
    { headerName: 'Month', width: 100, field: 'bilL_MONTH' },
    { headerName: 'Stock Position(in Mts)', width: 200, field: 'stocK_POSITION_MTS' },
    { headerName: 'Godown Rent(in Rs.)', width: 200, field: 'godowN_RENT' },
    { headerName: 'CGST', width: 100, field: 'cgst' },
    { headerName: 'SGST', width: 100, field: 'sgst' },
    { headerName: 'Total Rent(in Rs.)', width: 200, field: 'totaL_RENT' },
    { headerName: 'Remarks', width: 150, field: 'remarks' },   
    {
      headerName: 'Download', width: 100, field: 'download', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Download ", headerTooltip: "Download"
    },  
  ];

  columnDefsLOAP= [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of the Warehouse', width: 200, field: 'warehousE_NAME' }, 

    { headerName: "Particulars of the Depositors(LESSEE)", width: 550,
    children:[
      { headerName: 'Depositor Name', width: 200, field: 'depositoR_NAME' },
      { headerName: 'Address of the Depositor', width: 200, field: 'depositoR_ADDRESS' },
      { headerName: 'GST No', width: 150, field: 'gsT_NO' },     
              
    ]   
    }, 
    { headerName: 'G.No', width: 100, field: 'godowN_ID' }, 

    { headerName: "Capacity", width: 300,
    children:[
    { headerName: '(In Mts)', width: 150, field: 'capacitY_IN_MTS' },
    { headerName: '(In Sft)', width: 150, field: 'capacitY_IN_SFT' },             
      ]   
    },   

    { headerName: 'Rate per Sft', width: 200, field: 'ratE_PER_SFT' }, 
    { headerName: 'Rebate', width: 200, field: 'rebate' },   
    { headerName: 'Date of Agreement', width: 200, field: 'agreemenT_DATE' },

    { headerName: "Utilization Period", width: 300,
    children:[
    { headerName: 'From', width: 150, field: 'starT_DATE' },
    { headerName: 'To', width: 150, field: 'enD_DATE' },             
      ]   
    }, 
    
    { headerName: 'Monthly Rent(In Rs.)', width: 250, field: 'monthlY_RENT' },
    { headerName: 'GST Amount', width: 250, field: 'gst' },

    { headerName: "Advonced Paid by Depositor", width: 350,
    children:[
    { headerName: 'Amount(In Rs.)', width: 200, field: 'depositeR_AMT' },
    { headerName: 'Transaction ID', width: 150, field: 'depositeR_TRANSID' },             
      ]   
    },

    { headerName: "Rent Enhancement", width: 300,
    children:[
    { headerName: 'Rate per Sft', width: 150, field: 'renT_ENCHANCE_RATE' },
    { headerName: 'Period From', width: 150, field: 'renT_ENCHANCE_PERIOD' },             
      ]   
    },   
    {
      headerName: 'Download', width: 100, field: 'download', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Download ", headerTooltip: "Download"
    },  
  ];

  columnDefsSCAD = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer'},
    { headerName: 'Warehouse  Name', width: 250, field: 'warehousE_NAME' },   
    { headerName: 'Shopping Complex Name',  width: 300, field: 'compleX_NAME' }, 
    { headerName: 'Shop  Number',  width: 200, field: 'shoP_NO' },
    { headerName: 'Space in Sqft',  width: 200, field: 'spacE_IN_SQFT'},
    { headerName: 'Shop Floor',  width: 200, field: 'shoP_FLOOR' },
    { headerName: 'Lesse Name',  width: 180, field: 'namE_OF_THE_LESSE' },
    { headerName: 'Address',  width: 180, field: 'address' },
    { headerName: 'Caste',  width: 180, field: 'castE_NAME' },

    /*{ headerName: 'State',  width: 180, field: 'iteM_NAME' },
    { headerName: 'District',  width: 180, field: 'districT_NAME' },      
    { headerName: 'Mandal',  width: 180, field: 'mmC_NAME' },
    { headerName: 'Village',  width: 180, field: 'warD_VILLAGE_NAME' },
    { headerName: 'Street Name',  width: 180, field: 'streeT_NAME' },
    { headerName: 'House No',  width: 180, field: 'housE_NO' },   
    { headerName: 'Aadhar No',  width: 180, field: 'aadhaR_NUMBER' },    
    { headerName: 'Phone No',  width: 180, field: 'phonE_NUMBER' }, 
    { headerName: 'Pan No',  width: 180, field: 'paN_NUMBER' },
    { headerName: 'Religion',  width: 180, field: 'religioN_NAME' },             
    { headerName: 'No of Months Advance',  width: 100, field: 'nO_OF_MONTHS_ADVANCE' },*/
    
   

    { headerName: "Goodwill  Amount Transaction", width: 450,
      children:[
        { headerName: 'Goodwill Amount',  width: 200, field: 'godowN_AUXATION_AMT' },
        { headerName: 'Type',  width: 100, field: 'auX_TYPE' },
        { headerName: 'Number',  width: 150, field: 'auX_NUMBER' },      
        { headerName: 'Date',  width: 100, field: 'auX_DATE' },
         ]   
    }, 
    { headerName: "Security Deposit Transaction", width: 450,
    children:[
    { headerName: 'Security Deposit',  width: 150, field: 'securitY_DEPOSIT' },
    { headerName: 'Type',  width: 100, field: 'deposiT_TYPE' },
    { headerName: 'Number',  width: 150, field: 'deposiT_NUMBER' },       
    { headerName: 'Date',  width: 100, field: 'depositE_DATE' },
      ]   
    },

    { headerName: "Rent in Advance Transaction", width: 450,
    children:[
      { headerName: 'Award Rent',  width: 100, field: 'awarD_RENT' },
      { headerName: 'no Of Months Advance',  width: 100, field: 'nO_OF_MONTHS_ADVANCE' },
      { headerName: 'Total Advance Amount Paid',  width: 100, field: 'advancE_PAID' },
      { headerName: 'Type',  width: 100, field: 'montH_TYPE' },
      { headerName: 'Number',  width: 150, field: 'montH_NUMBER' },       
      { headerName: 'Date',  width: 100, field: 'montH_DATE' },
      ]   
    },

    // { headerName: 'Award Rent',  width: 200, field: 'nO_OF_MONTHS_ADVANCE' }, 

   /* { headerName: 'Agreement Start Date',  width: 300, field: 'aggremenT_START_DATE' },

    { headerName: 'Agreement End Date',  width: 300, field: 'aggremenT_END_DATE'  },

    { headerName: 'Enhancement Percentage',  width: 300, field: 'enhancemenT_PERCENTAGE'},*/

    { headerName: "1st Agreement 5Yrs- 10%", width: 300,
    children:[
    { headerName: ' From Date',  width: 150, field: 'fiR_AGG_TEN_PAID_FROM_DATE' },
    { headerName: 'To Date',  width: 150, field: 'fiR_AGG_TEN_PAID_TO_DATE' },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_1_10'},
    ]
  },

  { headerName: "1st Agreement 5Yrs- 33% ,1/3% ", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'fiR_AGG_TTHREE_PAID_FROM_DATE'  },
    { headerName: 'To Date',  width: 150, field: 'fiR_AGG_TTHREE_PAID_TO_DATE'  },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_1_33'},
  ]},

  { headerName: "2nd Agreement 3Yrs- 10% ", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'seC_AGG_TEN_PAID_FROM_DATE' },

    { headerName: 'To Date',  width: 150, field: 'seC_AGG_TEN_PAID_TO_DATE' },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_2_10'},
  ]},

  { headerName: "2nd Agreement 3Yrs- 33% ,1/3%  ", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'seC_AGG_TTHREE_PAID_FROM_DATE'  },
    { headerName: 'To Date',  width: 150, field: 'seC_AGG_TTHREE_PAID_TO_DATE'  },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_2_33'},
   ]},

   { headerName: "3rd Agreement 3Yrs- 10%", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'thirD_AGG_TEN_PAID_FROM_DATE'  },

    { headerName: 'To Date',  width: 150, field: 'thirD_AGG_TEN_PAID_TO_DATE'  },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_3_10'},
  ]},

  { headerName: "3rd Agreement 3Yrs- 33% ,1/3%", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'thirD_AGG_TTHREE_PAID_FROM_DATE'  },

    { headerName: 'To Date',  width: 150, field: 'thirD_AGG_TTHREE_PAID_TO_DATE'  },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_3_33'},
    ]},

    { headerName: 'Present Rent Rs.',  width: 200, field: 'presenT_RENT' },
    { headerName: 'Remarks',  width: 200, field: 'remarks' },   
    {
      headerName: 'Download', width: 100, field: 'download', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Download ", headerTooltip: "Download"
    },

  ] 

  columnDefsWCR = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Warehouse', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Name of The Lorry Weighbridge', width: 300, field: 'lorrY_WB_NAME' },
    { headerName: 'Bill No.', width: 150, field: 'bilL_NUMBER' },       
    { headerName: 'Bill Date', width: 150, field: 'bilL_DATE' },

    { headerName: 'Month/Year', width: 250, field: 'montH_YEAR' },  

    { headerName: 'No.of Trucks', width: 400,
      children:[
      {headerName: 'Up to 10 Mts.',width: 200, field: 'nO_OF_TRUCKS_UPT0_10MTS'},
      {headerName: 'Above 10 Mts.',width: 200, field: 'nO_OF_TRUCKS_ABOVE_10MTS'},
      ]
    },

    { headerName: 'Rate', width: 400,
    children:[
    {headerName: 'Up to 10 Mts.',width: 200, field: 'ratE_PER_TRUCKS_UPTO_10MTS'},
    {headerName: 'Above 10 Mts.',width: 200, field: 'ratE_PER_TRUCKS_ABOVE_10MTS'},
    ]
    },

    { headerName: 'LWB Charges', width: 200, field: 'lwB_CHARGES' },

    { headerName: 'GST(If any)', width: 150, field: 'gsT_IF_ANY' },
    { headerName: 'Total LWB Charges', width: 250, field: 'totaL_LWB_CHARGES' },
    { headerName: 'LWB Charges Settled', width: 250, field: 'lwB_CHARGES_SETTLED' },
    { headerName: 'GST Settled', width: 150, field: 'gsT_SETTLED' },
    { headerName: 'TDS Deducted', width: 150, field: 'tdS_DEDUCTED' },

    { headerName: 'Internet Chagrges(If any)', width: 250, field: 'interneT_CHARGERS' },
    { headerName: 'Net Amount Settled', width: 250, field: 'neT_AMT_SETTLED' },
    { headerName: 'Payment Type(Online/Cheque)', width: 250, field: 'paymenT_TYPE' },
    { headerName: 'Payment date', width: 150, field: 'paymenT_DATE' },
    { headerName: 'Remarks', width: 200, field: 'remarks' },
   
  ]

  columnDefsWCB = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    
    { headerName: 'Bill No./Date', width: 300, field: 'bilL_NUM_DATE' },       
 
    { headerName: 'Period/Month', width: 150, field: 'perioD_MONTH' },  

    { headerName: 'No.of Trucks', width: 300,
      children:[
      {headerName: 'Up to 10 Mts.',width: 150, field: 'nO_OF_TRUCKS_UPT0_10MTS'},
      {headerName: 'Above 10 Mts.',width: 150, field: 'nO_OF_TRUCKS_ABOVE_10MTS'},
      ]
    },

        
    { headerName: 'Rate per Trucks(Rs.)', width: 250, field: 'ratE_PER_TRUCKS' },
   
    { headerName: 'Total WB Charges Rs.', width: 250, field: 'totaL_WB_CHARGES' },
    { headerName: 'TDS@1%', width: 150, field: 'tdS_ONE_PERCENT' },
    
    { headerName: 'Total Payable WB Charges Rs.', width: 250, field: 'totaL_PAYBLE_WB_CHARGES' },
    { headerName: 'Remarks', width: 200, field: 'remarks' },
   
  ]
 
 
  mothlist: any[];
  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
  ) {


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

    this.MonthlyConditionForm = this.formBuilder.group({
      month: [null],
      year: [null],
      Whname:[null], 
      WHtype:[null],
      Godown: [null],
      Compart: [null],
      Stack: [null],
      cmdity: [null],
      Farmer: [null],
    });
   
    if (this.logUserAdmin == "1" ||   this.logUserrole == '33' ||  this.logUserSectionID=="1"  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');
    }
    else {
      this.isdiv = false;
      this.GetDetails();       
    }
    
  }

  get monthly() { return this.MonthlyConditionForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyDetails);
  }

  BindDataIGAP(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyIGAPDetails);
  }

  BindDataIGBP(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyIGBPDetails);
  }

  BindDataHGAP(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyHGAPDetails);
  }

  BindDataHGRB(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyHGRBDetails);
  }

  BindDataLOAP(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyLOAPDetails);
  }

  BindDataSCAD(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlySCADDetails);
  }

  BindDataWCR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyWCRDetails);
  }

  BindDataWCB(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyWCBDetails);
  }

  BindDataMFR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyFDetails);

  }
  BindDataMAR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyADetails);
  }

  LoadYears() {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;  
      }  
    },
      error => console.log(error)); 
  }

  MonthlyFDetails:any[];MonthlyADetails:any[];
  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.monthly.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "WHTYPE")
          this.WHTypelist = data.Details;
        else
          this.whlist = data.Details;
      }

    },
      error => console.log(error));


  }

  LoadWarehouses(val) {
    this.monthly.Whname.setValue(null);
   // this.monthly.WHtype.setValue(null);
    this.monthly.month.setValue(null);
    this.monthly.year.setValue(null);
    this.istable = false;
    this.LoadWhDetails(val);
  }

  LoadMonths() {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;  
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.mothlist = data.Details;  
      }  
    },
      error => console.log(error));  
  }    


  LoadDetails() {   
    this.showloader = true;
    const req = new InputRequest(); 
      if(this.BL == "SSRPP")
      {
          this.MonthlyDetails =[];
          req.DIRECTION_ID="33";
          req.TYPEID = "STORAGE_SPACE_PARTICULARS";
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.year.value;
          req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "IGAP")
      {
          this.MonthlyIGAPDetails =[];
          req.DIRECTION_ID="34";
          req.TYPEID = "IG_AGREEMENT_GET";
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.year.value;
          req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "IGBP")
      {
          this.MonthlyIGBPDetails =[];
          req.DIRECTION_ID="34";
          req.TYPEID = "IG_BANK_DETAILS";
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.year.value;
          req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "HGAP")
      {
          this.MonthlyHGAPDetails =[];
          req.DIRECTION_ID="34";
          req.TYPEID = "HG_AGREEMENT_DETAILS";
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.year.value;
          req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "HGRB")
      {
          this.MonthlyHGAPDetails =[];
          req.DIRECTION_ID="34";
          req.TYPEID = "HG_RENT_BILLS";
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.year.value;
          req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "LOAP")//TENALI SYG
      {
          this.MonthlyLOAPDetails =[];
          req.DIRECTION_ID="34";
          req.TYPEID = "LET_OUT_AGREEMENT";
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.year.value;
          req.INPUT_01 = ((this.logUserAdmin == "1"   || this.logUserrole == '33'|| this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "SCAD")//Piler
      {
        this.isdiv=false;
          this.MonthlySCADDetails =[];
          req.DIRECTION_ID="33";
          req.TYPEID = "SHOP_COMPLEX_AGG_DETAILS";
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.year.value;
         // req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "WCR")
      {
          this.MonthlyWCRDetails =[];
          req.DIRECTION_ID="33";
          req.TYPEID = "LORRY_WB_REGISTER";
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.year.value;
          req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "WCB")
      {
          this.MonthlyWCBDetails =[];
          req.DIRECTION_ID="33";
          req.TYPEID = "LORRY_WB_BILL";
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.year.value;
          req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "MAR")
      {
          this.MonthlyADetails =[];
          req.DIRECTION_ID="33";
          req.TYPEID = "AGE_WISE_FG_REPORT";
          req.INPUT_03 = this.monthly.month.value;
          req.INPUT_02 = this.monthly.cmdity.value;          
          req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
      }
      else if(this.BL == "MFR")
      {
          this.MonthlyFDetails =[];
          req.DIRECTION_ID="33";
          req.TYPEID = "MONTHLY_FUMIGATION_REPORT";
          
          req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
          req.INPUT_02 = this.monthly.month.value;
          req.INPUT_03 = this.monthly.Stack.value;
      }
      else {
        this.showloader = false;
        return false;
      }
          this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            this.istable = true;
            if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
              this.pdfbtn = true;
              if(this.BL == "SSRPP"){
              this.MonthlyDetails = data.Details;
              this.gridApi.setRowData(this.MonthlyDetails);
              }
            else if(this.BL == "IGAP"){
                this.MonthlyIGAPDetails = data.Details;
                this.gridApi.setRowData(this.MonthlyIGAPDetails);
                }
            else if(this.BL == "IGBP"){
                  this.MonthlyIGBPDetails = data.Details;
                  this.gridApi.setRowData(this.MonthlyIGBPDetails);
                  }
            else if(this.BL == "HGAP"){
                    this.MonthlyHGAPDetails = data.Details;
                    this.gridApi.setRowData(this.MonthlyHGAPDetails);
                    }
            else if(this.BL == "HGRB"){
                      this.MonthlyHGRBDetails = data.Details;
                      this.gridApi.setRowData(this.MonthlyHGRBDetails);
                      } 
              else if(this.BL == "LOAP"){
                        this.MonthlyLOAPDetails = data.Details;
                        this.gridApi.setRowData(this.MonthlyLOAPDetails);
                        } 
              else if(this.BL == "SCAD"){
                          this.MonthlySCADDetails = data.Details;
                          this.gridApi.setRowData(this.MonthlySCADDetails);
                          }
              else if(this.BL == "WCR"){
                            this.MonthlyWCRDetails = data.Details;
                            this.gridApi.setRowData(this.MonthlyWCRDetails);
                            } 
              else if(this.BL == "WCB"){
                              this.MonthlyWCBDetails = data.Details;
                              this.gridApi.setRowData(this.MonthlyWCBDetails);
                              }            
            else if(this.BL == "MFR"){
                this.MonthlyFDetails = data.Details;
                this.gridApi.setRowData(this.MonthlyFDetails);
                }
             else if(this.BL == "MAR"){
                  this.MonthlyADetails = data.Details;
                  this.gridApi.setRowData(this.MonthlyADetails);
                  } 
            }
            else {
              this.pdfbtn = false;              
              this.gridApi.setRowData(this.MonthlyDetails);            
            }
          },
            error => console.log(error));
  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  GetDetails() {

    this.isSubmit = true;

    // if (this.MonthlyConditionForm.invalid) {
    //   return false;
    // }

    this.MonthlyDetails = [];

    // if (this.logUserAdmin == "1" || this.logUserSectionID=="1" || this.logUserrole == '2') {
    //   if (!this.monthly.WHtype.value && this.BL!="SCAD") {
    //     Swal.fire("warning", "Select Warehouse Type", "warning");
    //     return false;
    //   }

    //   if (!this.monthly.Whname.value && this.BL!="SCAD") {
    //     Swal.fire("warning", "Select Warehouse Name", "warning");
    //     return false;
    //   }
    // }
    // if (this.monthly.month.value) {
    //   if (!this.monthly.month.value) {
    //     Swal.fire("warning", "Please Select To Month", "warning");
    //     return false;
    //   }        
    // }

    this.LoadDetails();

  }
  Compartlist:any[];Stacklist:any[]; Godownlist:any[];

  LoadGodowns(val) {

 this.monthly.month.setValue(null); 
    this.monthly.Godown.setValue(null); 
    this.monthly.Compart.setValue(null); 
    this.monthly.cmdity.setValue(null); 
    this.monthly.Stack.setValue(null); 
    this.monthly.Farmer.setValue(null); 
    this.Godownlist = [];
    this.Stacklist = []; 
    this.farmerlist =[];
    this.cmdtylist=[];
    this.MonthlyDetails =[];
    this.MonthlyADetails =[];
    this.MonthlyFDetails =[];
    this.Compartlist = [];
    this.MonthlyHGAPDetails=[];
    this.MonthlyHGRBDetails=[];

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1"   || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value : this.workLocationCode;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Godownlist = data.Details;
      }

    },
      error => console.log(error));


  }
  ChangeGodown(val) {

    this.monthly.Compart.setValue(null);
    this.monthly.Stack.setValue(null); 
    ;
    this.Compartlist = [];
    this.Stacklist = []; 
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.monthly.Godown.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Compartlist = data.Details;
      }

    },
      error => console.log(error));
  }  

  ChangeCompartment(val) {
    this.monthly.Stack.setValue(null); 
    this.Stacklist = []; 
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.monthly.Godown.value;
    req.INPUT_04 = this.monthly.Compart.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Stacklist = data.Details; 
      }
    },
      error => console.log(error));
  }
  cmdtylist:any[];

  LoadCommodites(val) {
    this.cmdtylist=[];
    this.istable = false;
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value : this.workLocationCode;
    req.INPUT_03 = this.monthly.Farmer.value;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.cmdtylist = data.Details;
      }
    },
      error => console.log(error));
  } 
  LoadFarmers(val) {
    this.farmerlist =[];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.monthly.Whname.value : this.workLocationCode;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.farmerlist = data.Details;
      }

    },
      error => console.log(error));


  }

  BLChange()
  {
    if(this.BL == "SCAD")
    {
      this.isdiv=false;
    }
    
    this.monthly.month.setValue(null); 
    this.monthly.year.setValue(null); 
    this.monthly.Godown.setValue(null); 
    this.monthly.Compart.setValue(null); 
    this.monthly.cmdity.setValue(null); 
    this.monthly.Stack.setValue(null); 
    this.monthly.Farmer.setValue(null); 
    this.Godownlist = [];
    this.Stacklist = []; 
    this.farmerlist =[];
    this.cmdtylist=[];
    this.MonthlyDetails =[];
    this.MonthlyADetails =[];
    this.MonthlyFDetails =[];
    this.Compartlist = [];
    this.MonthlyHGAPDetails=[];
    this.MonthlyHGRBDetails=[];


    this.LoadMonths();
    this.LoadYears();
    this.LoadGodowns('Godown');
    if(this.BL == "IGAP" || this.BL == "IGBP")
    {
      this.monthly.WHtype.setValue("4");
      this.LoadWarehouses('Warehouses');
    }
    if(this.BL == "HGAP")
    {
      this.monthly.WHtype.setValue("3");
      this.LoadWarehouses('Warehouses');
    }
  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    if(this.BL == "SSRPP")
    {
        this.MonthlyDetails =[];
        req.DIRECTION_ID="33";
        req.TYPEID = "STORAGE_SPACE_PARTICULARS";
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.year.value;
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "IGAP")
    {
        this.MonthlyIGAPDetails =[];
        req.DIRECTION_ID="34";
        req.TYPEID = "IG_AGREEMENT_GET";
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.year.value;
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "IGBP")
    {
        this.MonthlyIGBPDetails =[];
        req.DIRECTION_ID="34";
        req.TYPEID = "IG_BANK_DETAILS";
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.year.value;
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "HGAP")
    {
        this.MonthlyHGAPDetails =[];
        req.DIRECTION_ID="34";
        req.TYPEID = "HG_AGREEMENT_DETAILS";
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.year.value;
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "HGRB")
    {
        this.MonthlyHGAPDetails =[];
        req.DIRECTION_ID="34";
        req.TYPEID = "HG_RENT_BILLS";
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.year.value;
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "LOAP")//TENALI SYG
    {
        this.MonthlyLOAPDetails =[];
        req.DIRECTION_ID="34";
        req.TYPEID = "LET_OUT_AGREEMENT";
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.year.value;
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "SCAD")//Piler
    {
      this.isdiv=false;
        this.MonthlySCADDetails =[];
        req.DIRECTION_ID="33";
        req.TYPEID = "SHOP_COMPLEX_AGG_DETAILS";
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.year.value;
       // req.INPUT_01 = ((this.logUserAdmin == "1" || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "WCR")
    {
        this.MonthlyWCRDetails =[];
        req.DIRECTION_ID="33";
        req.TYPEID = "LORRY_WB_REGISTER";
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.year.value;
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "WCB")
    {
        this.MonthlyWCBDetails =[];
        req.DIRECTION_ID="33";
        req.TYPEID = "LORRY_WB_BILL";
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.year.value;
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "MAR")
    {
        this.MonthlyADetails =[];
        req.DIRECTION_ID="33";
        req.TYPEID = "AGE_WISE_FG_REPORT";
        req.INPUT_03 = this.monthly.month.value;
        req.INPUT_02 = this.monthly.cmdity.value;          
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
    }
    else if(this.BL == "MFR")
    {
        this.MonthlyFDetails =[];
        req.DIRECTION_ID="33";
        req.TYPEID = "MONTHLY_FUMIGATION_REPORT";
        
        req.INPUT_01 = ((this.logUserAdmin == "1"  || this.logUserrole == '33' || this.logUserSectionID=="1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')  ? this.monthly.Whname.value : this.workLocationCode);
        req.INPUT_02 = this.monthly.month.value;
        req.INPUT_03 = this.monthly.Stack.value;
    }


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "BANDLReg" + ".pdf";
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
  
  token:any;
  makeCellClicked(event) {
    
      if (event.node.data.document != null || event.node.data.document != '') { 
        this.decryptFile2(event.node.data.document,"")

      }
      else{
        Swal.fire('warning', "Document Not Available", 'warning');
      }
    


  }

  
  decryptFile2(filepath, Doctype) {
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {
 
          
            let blob: any;
            console.log(data.docBase64);
   
            this.downloadPdf(data.docBase64, "AGREEMENT_doC");
    
            this.showloader = false;
          

        },
          error => {
            console.log(error);
          
            

          });
    }
    else
       {}
  }
  downloadPdf(base64String, fileName) {
  
    const source = base64String; 
    const link = document.createElement("a");
    link.href = source;
    link.download = `${fileName}.pdf`
    link.click();
  }

}

