import { Component, OnInit } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { contactus } from 'src/app/Interfaces/user';
import { CommonServices } from 'src/app/Services/common.services';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
 

@Component({
  selector: 'app-contactus',
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css']
})
export class ContactusComponent implements OnInit {
  sectionslist: any[];
  RegionalOfffices: any[];
  InvestorGodowsList: contactus[] = [];
  cnt: contactus;
  methodname: string;

  constructor(private router:Router,private service: CommonServices) { }

  ngOnInit(): void {

    // const req=new InputRequest();
    // req.DIRECTION_ID="1";
    // req.TYPEID="";
    //  req.INPUT_01="Regional";
    // this.service.postData(req,"GetLocations").subscribe(data => {
    //    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {     

    //     this.RegionalOfffices=data.Details;

    //      console.log(data.Details);
    //    }

    //  },
    //    error => console.log(error));
    this.service.getDataHome("GetHeadOfficesList").subscribe(data => {

      this.sectionslist = data.Details; 


    },
    error => console.log(error));

    this.service.getDataHome("GetHeadOfficesList").subscribe(data => {



    },
    error => console.log(error));



    this.RegionalOfffices = [

      {
        regionalname: 'VIZIANAGARAM',
        Address: ' 8-30-9A, Plot No.24, Sai Nagar, Near Gayathri College, Thotapalem, Vizianagaram Dist 535001',
        imagepath: './assets/web-styles/images/contact/Ellipse 33.png',
        rcode: 'R0001'
      },
      {
        regionalname: 'RAJAMUNDRY',
        Address: 'H.No.86-8-10/4, Grandhi Plaza, Flat No. F4, First Floor, Tilak Road, E.G. Dist.533103',
        imagepath: './assets/web-styles/images/contact/Ellipse 37.png',
        rcode: 'R0002'
      },
      {
        regionalname: 'VIJAYAWADA',
        Address: 'D.No.23-2-191, 3rd Floor, Opp Andhra Bank, Bhagath Singh Road, Satyaanarayana Puram, Vijayawada -520011',
        imagepath: './assets/web-styles/images/contact/Ellipse 34.png',
        rcode: 'R0004'
      },
      {
        regionalname: 'SPSR NELLORE',
        Address: 'H.No.24-9-560, Postal Colony, 4th Cross Road, Sri Rajarajeswari Temple Back Side, A.K Nagar, SPSR Nellore 524004',
        imagepath: './assets/web-styles/images/contact/Ellipse 36.png',
        rcode: 'R0003'

      },
     
      {
        regionalname: 'KADAPA',
        Address: '1/292 (Upstairs ) Haritha Hotel, Near TV 9 Office ,YSR KADAPA , DIST 516021.',
        imagepath: './assets/web-styles/images/contact/Ellipse 35.png',
        rcode: 'R0005'
      }
    ];
    

  }

  // getcontactDetails(val: string) {
  //   this.InvestorGodowsList = [];
  //   const req = new InputRequest();  
  //   req.DIRECTION_ID = "1";
  //   req.TYPEID = "";
  //   req.INPUT_01 = val;
  //   this.methodname="GetContactList";
  //   this.service.postDataHome(req, this.methodname).subscribe(data => {
  //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

  //       data.Details.forEach(item => {

  //         this.cnt = {
  //           nameofWareHouse: item.officE_LOCATION,
  //           nameofWareHouseManager: item.officeR_NAME,
  //           telePhoneNo: item.telephonE_NO,
  //           capacity: item.capacity,
  //           mobileNum: item.mobilE_NO,
  //           deptName: item.wH_TYPE == null ? "HeadOffice" : item.wH_TYPE,
  //           distName: item.region
  //         }
  //         this.InvestorGodowsList.push(this.cnt);

  //       }); 
  //     }

  //   },
  //     error => console.log(error));

  // }
  showloader:boolean =false;
  getcontactDetails(val){
    this.getcontactDetails1(val);
    this.getcontactDetails2(val);
    this.GetIGDetails(val);
    this.InvestorGodowsList = [];
    this.showloader = false;
    const req = new InputRequest();  
    req.TYPEID = "WH_EMP_DESIGNATION";
    req.INPUT_01 =val;
    this.service.postDataHome(req, "GETWHDETAILS").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.InvestorGodowsList=data.Details;
      
      }

    },
      error => console.log(error));

  }
  HiredGodowsList:any;
  getcontactDetails1(val){
    this.HiredGodowsList = [];
    this.showloader = false;
    const req = new InputRequest();  
    req.TYPEID = "GET_HIRED";
    req.INPUT_01 = val;
    this.service.postDataHome(req, "GETWHDETAILS").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.HiredGodowsList=data.Details;
      }

    },
      error => console.log(error));

  }


  IGGodowsList:any;
  GetIGDetails(val){
    this.IGGodowsList = [];
    this.showloader = false;
    const req = new InputRequest();  
    req.TYPEID = "GET_IG";
    req.INPUT_01 = val;
    this.service.postDataHome(req, "GETWHDETAILS").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.IGGodowsList=data.Details;
      }

    },
      error => console.log(error));

  }
  OwnGodowsList:any;
  getcontactDetails2(val){
    this.OwnGodowsList = [];
    this.showloader = false;
    const req = new InputRequest();  
    req.TYPEID = "GET_OWN";
    req.INPUT_01 = val;
    this.service.postDataHome(req, "GETWHDETAILS").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.OwnGodowsList=data.Details;
      }

    },
      error => console.log(error));

  }



}
