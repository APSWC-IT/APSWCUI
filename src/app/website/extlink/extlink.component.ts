import { Component, OnInit, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-extlink',
  templateUrl: './extlink.component.html',
  styleUrls: ['./extlink.component.css']
})
export class extlinkComponent implements OnInit {
  @ViewChild('ViewModel') public ViewModel: ModalDirective;
  constructor(private router:Router, private service: CommonServices){}
  ngOnInit(): void {
    this.GetRegionWiseMngr();
    

    

    this.RegionalOfffices = [

      {
        regionalname: 'VIZIANAGARAM',
        Address: ' 8-30-9A, Plot No.24, Sai Nagar, Near Gayathri College, Thotapalem, Vizianagaram Dist 535001',
        imagepath: './assets/web-styles/images/contact/Ellipse 33.png',
        rcode: 'R0001'
      },
      // {
      //   regionalname: 'RAJAMUNDRY',
      //   Address: 'H.No.86-8-10/4, Grandhi Plaza, Flat No. F4, First Floor, Tilak Road, E.G. Dist.533103',
      //   imagepath: './assets/web-styles/images/contact/Ellipse 37.png',
      //   rcode: 'R0002'
      // },
      // {
      //   regionalname: 'VIJAYAWADA',
      //   Address: 'D.No.23-2-191, 3rd Floor, Opp Andhra Bank, Bhagath Singh Road, Satyaanarayana Puram, Vijayawada -520011',
      //   imagepath: './assets/web-styles/images/contact/Ellipse 34.png',
      //   rcode: 'R0004'
      // },
      // {
      //   regionalname: 'SPSR NELLORE',
      //   Address: 'H.No.24-9-560, Postal Colony, 4th Cross Road, Sri Rajarajeswari Temple Back Side, A.K Nagar, SPSR Nellore 524004',
      //   imagepath: './assets/web-styles/images/contact/Ellipse 36.png',
      //   rcode: 'R0003'

      // },
     
      // {
      //   regionalname: 'KADAPA',
      //   Address: '1/292 (Upstairs ) Haritha Hotel, Near TV 9 Office ,YSR KADAPA , DIST 516021.',
      //   imagepath: './assets/web-styles/images/contact/Ellipse 35.png',
      //   rcode: 'R0005'
      // }
    ];
    


  }
  ngAfterViewInit(): void {

    setTimeout(() => {
        this.ViewModel.show();
    }, 0);
  }
  
  RegionalOfffices: any[];
  close()
  {
    this.router.navigate(['/OrganisationalStructure']);
  }

  RegEmplist: any[];
  GetRegionWiseMngr() {
    const req = new InputRequest();
    req.DIRECTION_ID = "46";
    req.TYPEID = "GET_REGION";
    this.service.postDataHome(req, "GetScrollNewMessage").subscribe(data => {
      if (data.statusCode == "401") { return; } if (data.StatusCode == "100") {
        this.RegEmplist = data.Details.filter((m) => m.regioN_CODE == 'R0001');
        //this.RegEmplist = data.Details;
      }
    });
  }

}


