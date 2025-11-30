import { HttpClient } from '@angular/common/http';
import { ThrowStmt } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { from } from 'rxjs';
import { storagecharges } from 'src/app/Interfaces/user';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
 
import { Router } from '@angular/router';

@Component({
  selector: 'app-Astorage-charges',
  templateUrl: './Astorage-charges.component.html',
  styleUrls: ['./Astorage-charges.component.css']
})
export class AStorageChargesComponent implements OnInit {
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  public Items: any;
  public Commoditys: any;
  public Insurances: any;
  public PackageType: any;
  public selecteditemname: string;
  public selectedcommodityname: string;
  public selectedpackagetypename: string;
  public Weight: string;
  public stdrate: string;
  public highrate1: string;
  public highrate2: string;
  public selectedinsurance: string;
  public storagecharge: storagecharges;
  constructor(private router:Router,private http: HttpClient, private service: CommonServices,) { }

  ngOnInit(): void {
    this.Items = ["FOOD GRAINS"];
    this.Commoditys = ["RAW RICE", "NFCL Neem Urea", "Kribhco Urea", "IFFCO Urea", "BOILED RICE"];
    this.PackageType = ["GUNNIES", "Gunnies/HDPE"];
    this.Insurances = ["Including Insurance", "Without Insurance"];

  }

  public onSubmit = () => {
    let methodname = "SectionRegistration";

    this.storagecharge = {
      ItemName: this.selecteditemname,
      CommodityName: this.selectedcommodityname,
      PackageName: this.selectedpackagetypename,
      Weight: this.Weight,
      STDRate: this.stdrate,
      HighRate1: this.highrate1,
      HighRate2: this.highrate2,
      Insurance: this.selectedinsurance
    }

    this.service.postData(this.storagecharge, methodname).subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        Swal.fire('success', "Storage Charges Fetails Saved Successfully !!!", 'success');
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
    // this.http.post('http://localhost/APSWCAPP/api/APSWC/SectionRegistration', this.storagecharge)
    //   .subscribe(res => {
    //     console.log(res);
    //   });
  }
}
