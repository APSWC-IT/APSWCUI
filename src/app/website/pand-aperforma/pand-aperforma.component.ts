import { Component, OnInit } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';

import { CommonServices } from 'src/app/Services/common.services';

@Component({
  selector: 'app-pand-aperforma',
  templateUrl: './pand-aperforma.component.html',
  styleUrls: ['./pand-aperforma.component.css']
})
export class PandAPerformaComponent implements OnInit {

  constructor(private service: CommonServices) { }

  ngOnInit(): void {
    this.GetSECTIONType();
  }
  getpandalist: any[];
  GetSECTIONType() {
    const req = new InputRequest();










    // req.TYPEID = "WH_EMP_DESIGNATION";
    // this.service.postDataHome(req, "GETWHDETAILS").subscribe(data => {
    //   if(data.statusCode == "401")
    //   { 
    //     Swal.fire('warning', 'UnAuthorized User', 'warning');
    //   //this.router.navigate(['/Login']);
    //     return;
    //   }   
    //   if(data.StatusCode == "100") 
    //   {
    //     this.getpandalist=data.Details;
    //   }
    // },
    //   error => console.log(error));









    

    
    req.TYPEID = "P_A_SECTION";
    this.service.postDataHome(req, "GETWHDETAILS").subscribe(data => {
      if (data.statusCode == "401") {
        Swal.fire('warning', 'UnAuthorized User', 'warning');
        //this.router.navigate(['/Login']);
        return;
      }
      if (data.StatusCode == "100") {
        this.getpandalist = data.Details;

      }
      else {
        //  Swal.fire('error', data.StatusMessage,'error');   
      }
    });
  }
  hrefdata: any;
  CircularView(filepath) {
    if (this.service.baseUrl.includes('uat')) {
      this.hrefdata = filepath.replace('wwwroot', 'https://uatapswc.ap.gov.in/apswcapp')
      window.open(this.hrefdata, '_blank');
    }
    else {
      this.hrefdata = filepath.replace('wwwroot', 'https://apswc.ap.gov.in/apswcapp')
      window.open(this.hrefdata, '_blank');
    }
  }
}
