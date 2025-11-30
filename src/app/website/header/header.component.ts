import { Component } from '@angular/core';
import * as $ from "jquery";
import { InputRequest } from 'src/app/Interfaces/employee';
import { AuthService } from 'src/app/Services/auth.service';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  constructor(private service: CommonServices, private authService: AuthService,) { }

  ngOnInit(): void {
    this.GetGOS();

    //Title Blink Script







    
    function call_back() {


      setTimeout(function () {
        $('.eng-text').addClass('show').removeClass('hide')
      }, 500);

      setTimeout(function () {
        $('.eng-text').removeClass('show').addClass('hide')
      }, 7500);

      setTimeout(function () {
        $('.tel-text').removeClass('hide').addClass('show')
      }, 8000);

      setTimeout(function () {
        $('.tel-text').removeClass('show').addClass('hide')
      }, 11500);

    }

    setInterval(call_back, 11600);

    //Title Blink Script
    function cap_back() {

      setTimeout(function () {
        $('.cap-eng-text').addClass('show').removeClass('hide')
      }, 500);

      setTimeout(function () {
        $('.cap-eng-text').removeClass('show').addClass('hide')
      }, 7500);

      setTimeout(function () {
        $('.cap-tel-text').removeClass('hide').addClass('show')
      }, 8000);

      setTimeout(function () {
        $('.cap-tel-text').removeClass('show').addClass('hide')
      }, 11500);
    }
    setInterval(cap_back, 11600);

















    // setTimeout(function(){
    //      $('.cap-eng-text').addClass('show').removeClass('hide')
    // },500);

    // setTimeout(function(){
    //      $('.cap-eng-text').removeClass('show').addClass('hide')
    // },2500);

    // setTimeout(function(){
    //      $('.cap-tel-text').removeClass('hide').addClass('show')
    // },3000);

    // setTimeout(function(){
    //      $('.cap-tel-text').removeClass('show').addClass('hide')
    // },5500);

    // }
    // setInterval(cap_back, 5550);


    let $affectedElements = $("p, h1,h2, h3, h4,h5, a, li, img");
    $affectedElements.each(function () {
      var $this = $(this);
      $this.data("orig-size", $this.css("font-size"));
    });
    $("#btn-increase").click(function () {
      changeFontSize(1);
    })
    $("#btn-decrease").click(function () {
      changeFontSize(-1);
    })
    $("#btn-orig").click(function () {
      $affectedElements.each(function () {
        var $this = $(this);
        $this.css("font-size", $this.data("orig-size"));
      });
    })

    function changeFontSize(direction) {
      $affectedElements.each(function () {
        var $this = $(this);
        $this.css("font-size", parseInt($this.css("font-size")) + direction);
      });
    }


  }
  // fontSize = 14;

  // changeFont(operator) {
  // }
  //   changeFont(operator) {
  //     if(operator=='1')
  //     {
  //       this.fontSize = 14;
  //     (this.para.nativeElement as HTMLDivElement).style.fontSize = `${this.fontSize}px`;
  //     }
  // else
  // {
  //     operator === '+' ? this.fontSize++ : this.fontSize--;
  //     (this.para.nativeElement as HTMLParagraphElement).style.fontSize = `${this.fontSize}px`;
  // }

  //   }

  hrefdata: any;
  CircularView(filepath) {
    // this.decryptFile1(filepath);
    if (this.service.baseUrl.includes('uat')) {
      this.hrefdata = filepath.replace('wwwroot', 'https://uatapswc.ap.gov.in/apswcapp')
      window.open(this.hrefdata, '_blank');
    }
    else {
      this.hrefdata = filepath.replace('wwwroot', 'https://apswc.ap.gov.in/apswcapp')
      window.open(this.hrefdata, '_blank');
    }
  }

  Goslist: any[];
  GetGOS() {

    const req = new InputRequest();
    req.INPUT_01 = "1";
    this.service.postDataHome(req, "GOGet").subscribe(data => {
      if (data.statusCode == "401") { return; } if (data.StatusCode == "100") {
        this.Goslist = data.Details;



      }
      else {

      }
    });
  }


}
