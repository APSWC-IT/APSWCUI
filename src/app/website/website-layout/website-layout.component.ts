import { Component, OnInit } from '@angular/core';
import { Meta, MetaDefinition, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-website-layout',
  templateUrl: './website-layout.component.html',
  styleUrls: ['./website-layout.component.css']
})
export class WebsiteLayoutComponent implements OnInit {


  constructor(private metaService:Meta, private titleService: Title) {
    this.addTag();
  }

  ngOnInit(): void {
  }

  addTag() {
    this.titleService.setTitle('AndhraPradesh State Warehousing Corporation(APSWC)')

    this.metaService.addTag({ name: 'description', content: 'The Andhra Pradesh State Warehousing Corporation (APSWC) is Statutory Corporation established by the Government of Andhra Pradesh on 5 th August, 1958.' });
    this.metaService.addTag({ name: 'googlebot', content: 'index,follow' });
    this.metaService.addTag({ name: 'robots', content: 'index,follow' });
    this.metaService.addTag({ name: 'keywords', content: 'Vijayawada Andhra Pradesh Andhra Pradesh State Warehousing Corporation (APSWC), Amaravathi APSWC Warehousing Corporation, KARIMULLA SHAIK AMEEN CHAIRMAN of Andhra Pradesh State Warehousing Corporation (APSWC), Kurasala Kannababu Minister of Agriculture & Cooperation Marketing Food Processing, Warehouse AP Andhra Pradesh, Warehouse Corporation, Chairman of apswc, apswc chairman, KARIMULLA SHAIK AMEEN, Chairman of Andhra Pradesh State Warehousing Corporation' });
    this.metaService.addTag({ name: 'language', content: 'en-us' });
    this.metaService.addTag({ name: 'author', content: 'APSWC' });
  }

}
