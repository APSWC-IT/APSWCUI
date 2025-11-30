import { BrowserModule, Meta } from '@angular/platform-browser';
import { DatePipe } from '@angular/common';
import { NgModule } from '@angular/core';
import { ModalModule, BsModalService } from 'ngx-bootstrap/modal';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { RecaptchaModule, RecaptchaFormsModule } from 'ng-recaptcha';
import { AppComponent } from './app.component'
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './website/home/home.component';
import { WelcomePageComponent } from './PageManu/welcome-page/welcome-page.component';
import { BoardofdirectorsComponent } from './website/boardofdirectors/boardofdirectors.component';
import { TendersComponent } from './website/tenders/tenders.component';
import { RegulationsComponent } from './website/regulations/regulations.component';
import {  RulesComponent } from './website/rules/rules.component';
import { GodownlocatorComponent } from './website/godownlocator/godownlocator.component';
import { InspectionpageComponent } from './adminmodule/inspectionpage/inspectionpage.component';
import { FooterComponent } from './website/footer/footer.component';
import { HeaderComponent } from './website/header/header.component';
import { InsepctionUploadComponent } from './upload/insepction-upload/insepction-upload.component';
import { GalleryUploadComponent } from './upload/gallery-upload/gallery-upload.component';
import { GalleryPageComponent } from './adminmodule/gallery-page/gallery-page.component';
import { HomePageComponent } from './adminmodule/home-page/home-page.component';
import { TendersPageComponent } from './adminmodule/tenders-page/tenders-page.component'
import { HttpInterceptorService } from 'src/app/Services/http-interceptor.service';
import { ErrorInterceptorService } from 'src/app/Services/error-interceptor.service';
import { LayoutHeaderComponent } from './layout/layout-header/layout-header.component';
import { LayoutFooterComponent } from './layout/layout-footer/layout-footer.component';
import { LayoutSidemenuComponent } from './layout/layout-sidemenu/layout-sidemenu.component';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { WebsiteLayoutComponent } from './website/website-layout/website-layout.component';
import { ServiceCharterComponent } from './adminmodule/service-charter/service-charter.component';
import { AStorageChargesComponent } from './adminmodule/Astorage-charges/Astorage-charges.component';
import { PhotogalleryComponent } from './website/photogallery/photogallery.component'; 
import { InspectiongalleryComponent } from './website/inspectiongallery/inspectiongallery.component';
import{EngineeringgalleryComponent} from './website/engineeringgallery/engineeringgallery.component';
import { OrganisationalstructureComponent } from './website/organisationalstructure/organisationalstructure.component';
import { ServicecharterComponent } from './website/servicecharter/servicecharter.component';
import { PrivacypolicyComponent } from './website/privacypolicy/privacypolicy.component';
import { HyperlinkpolicyComponent } from './website/hyperlinkpolicy/hyperlinkpolicy.component';
import { CopyrightspolicyComponent } from './website/copyrightspolicy/copyrightspolicy.component';
import { AccessibilityComponent } from './website/accessibility/accessibility.component';
import { DisclaimerComponent } from './website/disclaimer/disclaimer.component';
import { ContactusComponent } from './website/contactus/contactus.component';
import { BlankpageComponent } from './adminmodule/blankpage/blankpage.component';
import { StoragechargesComponent } from './website/storagecharges/storagecharges.component';
import { WarehouseactComponent } from './website/warehouseact/warehouseact.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbDateAdapter, NgbDateNativeAdapter, NgbDateParserFormatter, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ContactPageComponent } from './adminmodule/contact-page/contact-page.component';
import { EmployeeRegistrationComponent } from './sectionmodule/employee-registration/employee-registration.component';
import { WarehouseRegistrationComponent } from './sectionmodule/warehouse-registration/warehouse-registration.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { NgCircleProgressModule } from 'ng-circle-progress';
import { SitemapComponent } from './website/sitemap/sitemap.component';
import { ChartsModule } from 'ng2-charts';
import { ScreenreaderComponent } from './website/screenreader/screenreader.component';
import { GodownMapsComponent } from './website/godown-maps/godown-maps.component';
import { StgothchrgRegistrationComponent } from './adminmodule/stgothchrg-registration/stgothchrg-registration.component'
import { EmployeedetailsComponent } from './adminmodule/employeedetails/employeedetails.component'
import { NumberDirective } from './custome-directives/numbers-only.directive';
import { DigitsDirective } from './custome-directives/digits-only.directive';
import { AlphaNumbersDirective } from './custome-directives/alpha-numbers.directive';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { LetterDirective } from './custome-directives/letters-only.directive';
import { NgxMaskModule, IConfig } from 'ngx-mask';
import { WarehousemasterComponent } from './adminmodule/warehousemaster/warehousemaster.component';
import { TermsandConditionsComponent } from './website/termsand-conditions/termsand-conditions.component';
import { EmployeemasterComponent } from './adminmodule/employeemaster/employeemaster.component';
import { RegistrationmasterComponent } from './adminmodule/registrationmaster/registrationmaster.component';
import { WarehouseregistrationmasterComponent } from './adminmodule/warehouseregistrationmaster/warehouseregistrationmaster.component';
import { ButtonRendererComponent } from './custome-directives/button-renderer.component';
import { ConditionalRenderer } from './custome-directives/conditional-renderer.component';
import { GBbuttonRendererComponent } from './custome-directives/GBbutton-renderer.component';
import { InvoicebuttonRendererComponent } from './custome-directives/Invoicebutton-renderer.component';
import { PQCbuttonRendererComponent } from './custome-directives/PQCbutton-renderer.component';
import { AgGridModule } from 'ag-grid-angular';
import { UserProfileComponent } from './User/user-profile/user-profile.component';
import { LeavemasterComponent } from './adminmodule/leavemaster/leavemaster.component';
import { EmployeeLeaveComponent } from './adminmodule/employee-leave/employee-leave.component';
import { HolidaymasterComponent } from './adminmodule/holidaymaster/holidaymaster.component';
import { ChangePasswordComponent } from './User/change-password/change-password.component';
import { ScrollingMessageComponent } from './adminmodule/scrolling-message/scrolling-message.component';
import { BoardofdirectorsRegComponent } from './adminmodule/boardofdirectors-reg/boardofdirectors-reg.component';
import { HomeUploadComponent } from './upload/home-upload/home-upload.component';
import { NgxEditorModule } from 'ngx-editor'
import { ApswcWhyEditorComponent } from './adminmodule/apswc-why-editor/apswc-why-editor.component';
import { ApswcOurvisionComponent } from './adminmodule/apswc-ourvision/apswc-ourvision.component';
import { ApswcOurobjectiveComponent } from './adminmodule/apswc-ourobjective/apswc-ourobjective.component';
import { NewsUpdateComponent } from './adminmodule/news-update/news-update.component';
import { HomeHeaderlayoutComponent } from './layout/home-headerlayout/home-headerlayout.component';
import { ApswcHomepageImagesComponent } from './adminmodule/apswc-homepage-images/apswc-homepage-images.component';
import { UserpermissionComponent } from './adminmodule/userpermission/userpermission.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { NgSelectModule } from '@ng-select/ng-select';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';
import { NgPipesModule } from 'ngx-pipes';
import { QRCodeModule } from 'angularx-qrcode';
import { GeneralbookingComponent } from './adminmodule/warehouse/generalbooking/generalbooking.component';
import { LeaveApproveApplicationComponent } from './User/leave-approve-application/leave-approve-application.component';
import { EmployeescheduleComponent } from './User/employeeschedule/employeeschedule.component';
import { WarehouselayoutComponent } from './adminmodule/warehouselayout/warehouselayout.component';
import { RegistrationComponent } from './website/registration/registration.component';
import { RegistrationuserComponent } from './website/registrationuser/registrationuser.component';
import { OutsourcingAgenciesComponent } from './adminmodule/outsourcing-agencies/outsourcing-agencies.component';
import { WarehouselayoutconfigComponent } from './adminmodule/warehouselayoutconfig/warehouselayoutconfig.component';
import { DeadStockComponent } from './adminmodule/dead-stock/dead-stock.component';
import { EnggmaintenanceComponent } from './adminmodule/dead-stock/enggmaintenance/enggmaintenance.component';
import { DSButtonRendererComponent } from './custome-directives/DSbutton-renderer.component';
import { DeadstockrgnapprovalComponent } from './adminmodule/dead-stock/deadstockrgnapproval/deadstockrgnapproval.component';
import { DSAPPButtonRendererComponent } from './custome-directives/DSAPPbutton-renderer.component';
import { DeadstocksecapprovalComponent } from './adminmodule/dead-stock/deadstocksecapproval/deadstocksecapproval.component'
import { FullCalendarModule } from '@fullcalendar/angular'; // the main connector. must go first
import dayGridPlugin from '@fullcalendar/daygrid'; // a plugin
import interactionPlugin from '@fullcalendar/interaction';
import { EmployeeleavebalaceComponent } from './User/employeeleavebalace/employeeleavebalace.component'; // a plugin
import { FarmerRegistrationComponent } from './website/farmer-registration/farmer-registration.component';
import { GovtRegistrationComponent } from './website/govt-registration/govt-registration.component';
import { IndRegistrationComponent } from './website/ind-registration/ind-registration.component';
import { LayoutStructureComponent } from './adminmodule/layout-structure/layout-structure.component'; // a plugin
// import { TooltipModule } from 'ng2-tooltip-directive';
// import { NgTippyModule } from 'angular-tippy';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { InsuranceCompanyComponent } from './Warehouse/Insurance/insurance-company/insurance-company.component';
import { ReceiptOutRequestComponent } from './Warehouse/Depositor-Receipt-Out/receipt-out-request/receipt-out-request.component';
 import { ReceiptInRequestComponent } from './Warehouse/Depositor-Receipt-In/receipt-in-request/receipt-in-request.component';
import { PropertyWaterTaxPaymentComponent } from './Warehouse/Tax-Payment/property-water-tax-payment/property-water-tax-payment.component';
import { QualityCheckingtOutComponent } from './Warehouse/Depositor-Receipt-Out/quality-checkingt-out/quality-checkingt-out.component';
import { OutGateOutComponent } from './Warehouse/Depositor-Receipt-Out/out-gate-out/out-gate-out.component';
import { PeriodicQualityCheckingComponent } from './Warehouse/periodic-quality-checking/periodic-quality-checking.component';
import { AdminhelpComponent } from './adminmodule/help/adminhelp/adminhelp.component';
import { AssetmanagementComponent } from './adminmodule/assetmanagement/assetmanagement.component';
import { EmployeePayRoleComponent } from './adminmodule/employee-pay-role/employee-pay-role.component';
import { PastAttendanceComponent } from './User/past-attendance/past-attendance.component';
import { PastAttendanceApproveComponent } from './User/past-attendance-approve/past-attendance-approve.component';
import { WhReceiptComponent } from './Warehouse/wh-receipt/wh-receipt.component';
import { DynamicbuttonRendererComponent } from './custome-directives/dynamic-button-render.components';
import { MobileUserPermissionComponent } from './adminmodule/mobile-user-access/mobile-user-access.component';
import { EmployeePayroleHistoryComponent } from './adminmodule/employee-payrole-history/employee-payrole-history.component';
import { ServiceRegisterComponent } from './User/service-register/service-register.component';
import { DummycalendarComponent } from './dummycalendar/dummycalendar.component'; 
import { EmployeeloanRequestComponent } from './adminmodule/employeeloan-request/employeeloan-request.component';
import { EmployeeloanApprovalComponent } from './adminmodule/employeeloan-approval/employeeloan-approval.component';
import { MDlevelApprovalComponent } from './adminmodule/mdlevel-approval/mdlevel-approval.component';
import { SrleaveledgerComponent } from './User/srleaveledger/srleaveledger.component';
import { SrpayrolldetailsComponent } from './User/srpayrolldetails/srpayrolldetails.component';
import { ServiceDetailsComponent } from './User/service-details/service-details.component';
import { MailSettingsComponent } from './adminmodule/Mail/mail-settings/mail-settings.component';
import { StockRegisterComponent } from './Warehouse_Reports/stock-register/stock-register.component';
import { LorryWeighbridgeReportComponent } from './Warehouse_Reports/lorry-weighbridge-report/lorry-weighbridge-report.component';
import { DailyValuationStockComponent } from './Warehouse_Reports/daily-valuation-stock/daily-valuation-stock.component';
import { OpeningBalanceComponent } from './Warehouse_Reports/opening-balance/opening-balance.component';
import { ImprestRegisterComponent } from './Warehouse_Reports/imprest-register/imprest-register.component';
import { BankloanregisterComponent } from './Warehouse_Reports/bankloanregister/bankloanregister.component';
import { DailyTransactionRegComponent } from './Warehouse_Reports/daily-transaction-reg/daily-transaction-reg.component';
import { DepositorLedgerComponent } from './Warehouse_Reports/depositor-ledger/depositor-ledger.component';
import { MatTableModule } from '@angular/material/table';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { WarehouseSpillageComponent } from './Warehouse_Reports/warehouse-spillage/warehouse-spillage.component';
import { WHChemicalConsumptionComponent } from './Warehouse_Reports/wh-chemical-consumption/wh-chemical-consumption.component';
import { WarehouseInvoiceMatserComponent } from './adminmodule/warehouse-invoice-matser/warehouse-invoice-matser.component';
import { WarehousequalityMatserComponent } from './adminmodule/warehousequality-matser/warehousequality-matser.component';
import { WarehouseReservationMatserComponent } from './adminmodule/warehouse-reservation-matser/warehouse-reservation-matser.component';
import { MedicalreimbursementMatserComponent } from './adminmodule/medicalreimbursement-matser/medicalreimbursement-matser.component';
import { MedicalReimbursementRequestComponent } from './adminmodule/medical-reimbursement-request/medical-reimbursement-request.component';
import { MedicalReimbursementApprovalComponent } from './adminmodule/medical-reimbursement-approval/medical-reimbursement-approval.component';
import { StackRegisterComponent } from './Warehouse_Reports/stack-register/stack-register.component';
import { DepositerInvoiceComponent } from './Warehouse_Invoices/depositer-invoice/depositer-invoice.component';
import { WarehousemanagerComponent } from './adminmodule/warehouse/warehousemanager/warehousemanager.component';
import { NgApexchartsModule } from "ng-apexcharts";
import { SpaceReservationComponent } from './adminmodule/warehouse/space-reservation/space-reservation.component';
import { MedicalAPPREJBUTTONRendererComponent } from './custome-directives/MedicalApproveRejectbutton-renderer.component';
import { HandtdetailsComponent } from './adminmodule/handtdetails/handtdetails.component';
import { WhhtMappingComponent } from './Warehouse/whht-mapping/whht-mapping.component';
import { EMPButtonRendererComponent } from './custome-directives/Empbutton-renderer.component';
import { WHButtonRendererComponent } from './custome-directives/whbutton-renderer.component';
import { gridbuttonrenderer } from './custome-directives/gridbutton-renderer.component';
import { leaveApprovegridbuttoncomponent } from './custome-directives/LeaveApprovegridbutton-renderer.component';
import { EMPSALBUTTONRendererComponent } from './custome-directives/Empsalbutton-renderer.component';
import { EMPVIEWSALBUTTONRendererComponent } from './custome-directives/Empviewsalbutton-renderer.component';
import { srempdetailsRendererComponent } from './custome-directives/srempdetails-renderer.component';
import { OFFICERAPPREJBUTTONRendererComponent } from './custome-directives/OfficerApproveRejectbutton-renderer.component';
import { sreventsRendererComponent } from './custome-directives/srevents-renderer.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { CreditDebitInvoiceComponent } from './Warehouse_Invoices/credit-debit-invoice/credit-debit-invoice.component';
import { HistorybuttonRendererComponent } from './custome-directives/Historybutton-renderer.component';
import { WhackComponent } from './Warehouse/Depositor-Receipt-In/whack/whack.component';
import { HrdashboardComponent } from './adminmodule/hrdashboard/hrdashboard.component';
import { FinanceDashboardComponent } from './adminmodule/finance-dashboard/finance-dashboard.component'
import { CashBookComponent } from './Warehouse_Reports/cash-book/cash-book.component';
import { ExistingStockEntryComponent } from './WarehouseManagement/existing-stock-entry/existing-stock-entry.component'; 
import { WHBEditBtnCRendererComponent } from './custome-directives/whbankeditbtn-render.component';
import { HandtreportComponent } from './Warehouse_Reports/handtreport/handtreport.component';
import { StorageLossEntryComponent } from './WarehouseManagement/storage-loss-entry/storage-loss-entry.component';
import { BackButtonDisableModule } from 'angular-disable-browser-back-button';
import { FumigationRegisterComponent } from './Warehouse_Reports/fumigation-register/fumigation-register.component';
import { SprayingRegisterComponent } from './Warehouse_Reports/spraying-register/spraying-register.component';
import { StorageChargesRegisterComponent } from './Warehouse_Reports/storage-charges-register/storage-charges-register.component';
import { PriorityRegisterComponent } from './Warehouse_Reports/priority-register/priority-register.component';  
import { HTTenderComponent} from './adminmodule/httender/httender.component';
import { RFPApproveComponent} from './adminmodule/rfpapprove/rfpapprove.component';
import { RECEIPTSComponent } from './adminmodule/receipts/receipts.component';
import { WHLAPREJDetailsComponent } from './Financemodule/WHLoan-Section/whlaprej-details/whlaprej-details.component'; 
import{ImprestApprovalComponent} from './Warehouse/imprest-approval/imprest-approval.component';
import { WHLoanBtnCRendererComponent } from './custome-directives/Loanbtn-render.component';
import { GateRegisterComponent } from './Warehouse_Reports/gate-register/gate-register.component';
import { ReceiptCancellationComponent } from './Warehouse_Reports/receipt-cancellation/receipt-cancellation.component';
import { WhfdloanDetailsComponent } from './Financemodule/WHLoan-Section/whfdloan-details/whfdloan-details.component';
import { TestComponent } from './adminmodule/test/test.component';
import { GunnyRegisterComponent } from './Warehouse_Reports/gunny-register/gunny-register.component';
import { DeadStockRegisterComponent } from './Warehouse_Reports/dead-stock-register/dead-stock-register.component';
import { AnalysisRegisterComponent } from './Warehouse_Reports/analysis-register/analysis-register.component';
import { StorageLossComponent } from './Warehouse_Reports/storage-loss/storage-loss.component';
import { JointSampleRegisterComponent } from './Warehouse_Reports/joint-sample-register/joint-sample-register.component';
import { WHCContractorComponent } from './Financemodule/Engg-Section/whccontractor/whccontractor.component';
import { WarehouseconstructionreqComponent } from './Financemodule/Engg-Section/warehouseconstructionreq/warehouseconstructionreq.component';
import {WHLoanBankComponent} from './Financemodule/Bank-Master/whloan-bank/whloan-bank.component';
import { DnoSpecialDirective } from './custome-directives/dno-special.directive';
import { DashboardMoreinfoComponent } from './adminmodule/warehouse/dashboard-moreinfo/dashboard-moreinfo.component';
import { WagonMovementRequestComponent } from './Warehouse/wagon-movement-request/wagon-movement-request.component';
import { DepositorProfileComponent } from './User/depositor-profile/depositor-profile.component';

import { AckRegisterComponent } from './Warehouse_Reports/ack-register/ack-register.component';
import { TechnicalDeadStockRegisterComponent } from './Warehouse_Reports/technical-dead-stock-register/technical-dead-stock-register.component';

import { HRDashboardMoreinfoComponent } from './adminmodule/hrdashboard/hrdashboard-moreinfo/hrdashboard-moreinfo.component';
import { WHConstructionRequestRFPComponent } from './adminmodule/whconstruction-request-rfp/whconstruction-request-rfp.component';
import { WHCLoanDetailsComponent } from './Financemodule/WHLoan-Section/whcloan-details/whcloan-details.component';
import { WarehouseConstructionPaymentComponent } from './adminmodule/warehouse-construction-payment/warehouse-construction-payment.component';
import { VirtualInspectionComponent } from './Warehouse_Reports/virtual-inspection/virtual-inspection.component';
import { DepositorDashboardComponent } from './adminmodule/depositor-dashboard/depositor-dashboard.component';
import { DepositorMoreinfoComponent } from './adminmodule/depositor-dashboard/depositor-moreinfo/depositor-moreinfo.component';
import { LiticationModuleComponent } from './adminmodule/litication-module/litication-module.component';
import { PaymentRequestComponent } from './payment/payment-request/payment-request.component';
import { PaymentResponseComponent } from './payment/payment-response/payment-response.component';
import { DailyprogressreportComponent } from './Warehouse_Reports/dailyprogressreport/dailyprogressreport.component';
import { LitigationmasterComponent } from './adminmodule/litigationmaster/litigationmaster.component';
import { InsuranceRegisterComponent } from './Warehouse_Reports/insurance-register/insurance-register.component';
import { LoginHistoryComponent } from './Warehouse_Reports/login-history/login-history.component';
import { SRDashboardComponent } from './adminmodule/srdashboard/srdashboard.component';
import { SRDashboardMoreinfoComponent } from './adminmodule/srdashboard/srdashboard-moreinfo/srdashboard-moreinfo.component';
import { AttendanceApproveSheetComponent } from './adminmodule/attendance-approve-sheet/attendance-approve-sheet.component';
import { WarehouseLandDetailsComponent } from './adminmodule/warehouse/warehouse-land-details/warehouse-land-details.component';
import { ExistingStockEntryStatementComponent } from './Warehouse_Reports/existing-stock-entry-statement/existing-stock-entry-statement.component';
import { YearlyInspectionScheduleComponent } from './Warehouse/yearly-inspection-schedule/yearly-inspection-schedule.component';
import { WarehouseComplexComponent } from './Warehouse/warehouse-complex/warehouse-complex.component';
import { VarietyWiseDailyTransactionReportComponent } from './Warehouse_Reports/variety-wise-daily-transaction-report/variety-wise-daily-transaction-report.component';
import { MonthlyBusinessReportComponent } from './Warehouse_Reports/monthly-business-report/monthly-business-report.component';
import { InternalMomentComponent } from './Warehouse/internal-moment/internal-moment.component';
import { IssueCircularsComponent } from './adminmodule/issue-circulars/issue-circulars.component';
import { PayrollMasterComponent } from './adminmodule/payroll-master/payroll-master.component'; 
import { DeleteButtnrenderComponent } from './custome-directives/delete-buttnrender/delete-buttnrender.component';
import { RebatChargesComponent } from './website/rebat-charges/rebat-charges.component';
import { ChemicalManagementComponent } from './adminmodule/chemical-management/chemical-management.component';
import { BusinessReportComponent } from './Warehouse_Reports/business-report/business-report.component';
import { AssetRegistrationComponent } from './Warehouse_Reports/asset-registration/asset-registration.component';
import { ActualStockPositionComponent } from './Warehouse_Reports/actual-stock-position/actual-stock-position.component';
import { ChemicalReportComponent } from './Warehouse_Reports/chemical-report/chemical-report.component';
import { SPEDComponent } from './adminmodule/warehouse/sped/sped.component';
import { PANDAPFORMSComponent } from './adminmodule/warehouse/pandapforms/pandapforms.component';
import { PorformaForHiredGodownComponent } from './Warehouse_Reports/porforma-for-hired-godown/porforma-for-hired-godown.component';
import { HiredAndDehiredReportComponent } from './Warehouse_Reports/hired-and-dehired-report/hired-and-dehired-report.component';
import { MonthlyConditionReportComponent } from './Warehouse_Reports/monthly-condition-report/monthly-condition-report.component';
import { EmployeeAttendanceReportComponent } from './adminmodule/employee-attendance-report/employee-attendance-report.component';
import { ProformaForLetOutsAgreementComponent } from './Warehouse_Reports/proforma-for-let-outs-agreement/proforma-for-let-outs-agreement.component';
import { PerformanceAppraisalReportComponent } from './adminmodule/performance-appraisal-report/performance-appraisal-report.component';
import { SelfAppraisalReportComponent } from './adminmodule/self-appraisal-report/self-appraisal-report.component';
import { MANDQCReportsComponent } from './Warehouse_Reports/mandqcreports/mandqcreports.component';
import { BandLReportsComponent } from './Warehouse_Reports/band-lreports/band-lreports.component';
import { ChemicalReceiveIssueComponent } from './adminmodule/chemical-receive-issue/chemical-receive-issue.component';
import { IGAgreementComponent } from './adminmodule/igagreement/igagreement.component';
import { LWChargesComponent } from './adminmodule/lwcharges/lwcharges.component';
import { HGAgreementComponent } from './adminmodule/hgagreement/hgagreement.component';
import { GainAndLossRegisterComponent } from './Warehouse_Reports/gain-and-loss-register/gain-and-loss-register.component';
import { DeliveryOrderComponent } from './adminmodule/delivery-order/delivery-order.component';
import { CashReceiptParticularsComponent } from './adminmodule/cash-receipt-particulars/cash-receipt-particulars.component';
import { TokenUpdateComponent } from './Warehouse/token-update/token-update.component';
// import { HODashboardComponent } from './warehouse/hodashboard/hodashboard.component';
import { HeadOfficeDashboardComponent } from './adminmodule/warehouse/head-office-dashboard/head-office-dashboard.component';
import { FAFundsFlowDtatementComponent } from './Financemodule/fafunds-flow-dtatement/fafunds-flow-dtatement.component';
import { WarehouseInsuranceDetailsComponent } from './adminmodule/warehouse/warehouse-insurance-details/warehouse-insurance-details.component';
import { AttendanceReportComponent } from './Warehouse_Reports/attendance-report/attendance-report.component';
import { EnhancementDailyStockInsuranceComponent } from './Warehouse_Reports/enhancement-daily-stock-insurance/enhancement-daily-stock-insurance.component';
import { HeadOfficeLeaveApprovalComponent } from './adminmodule/head-office-leave-approval/head-office-leave-approval.component';

import { RegionWiseReviewComponent } from './Warehouse_Reports/region-wise-review/region-wise-review.component';
import {ConferenceReportsComponent} from './Warehouse_Reports/conference-reports/conference-reports.component';
import{IGRentPaymentComponent} from './adminmodule/warehouse/igrent-payment/igrent-payment.component';
import {PandAReportsComponent} from './Warehouse_Reports/pand-a-reports/pand-a-reports.component' ;
import {RejectionRegisterComponent} from './Warehouse_Reports/rejection-register/rejection-register.component';
import {AirChargingRegisterComponent} from './Warehouse_Reports/air-charging-register/air-charging-register.component';
import {InvoicesComponent} from './adminmodule/invoices/invoices.component';
import {PendingTokenListComponent} from './Warehouse_Reports/pending-token-list/pending-token-list.component';
import { AssetDeadstockComponent } from './Warehouse_Reports/asset-deadstock/asset-deadstock.component';
import {AEAttendanceComponent} from './Warehouse_Reports/ae-attendance/ae-attendance.component';
import {FCICheckMemoComponent} from './adminmodule/fci-check-memo/fci-check-memo.component';
import { BankLienRegComponent } from './Warehouse_Reports/bank-lien-reg/bank-lien-reg.component';
import {MISReportComponent} from './Warehouse_Reports/mis-report/mis-report.component';
import {FandAInvoiceComponent} from './Warehouse_Reports/fand-a-invoice/fand-a-invoice.component';
import { DeadStockAnnualReportComponent } from './Warehouse_Reports/dead-stock-annual-report/dead-stock-annual-report.component';
import {PandAPerformaComponent} from './website/pand-aperforma/pand-aperforma.component';
import { EmployeeImageApprovalComponent } from './adminmodule/employee-image-approval/employee-image-approval.component';
import { FinanceMasterComponent } from './adminmodule/finance-master/finance-master.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { EmpLeaveStatReportComponent } from './Warehouse_Reports/emp-leave-stat-report/emp-leave-stat-report.component';
import { SeniorityEmpListComponent } from './Warehouse_Reports/seniority-emp-list/seniority-emp-list.component';
import { LegalCasesComponent } from './adminmodule/legal-cases/legal-cases.component';
import { EmpImgReportComponent } from './Warehouse_Reports/emp-img-report/emp-img-report.component';
import { MeetingsComponent } from './adminmodule/meetings/meetings.component';
import { CclbalanceComponent } from './adminmodule/cclbalance/cclbalance.component';
import { DashboardsComponent } from './adminmodule/dashboards/dashboards.component';
import { INCandExpComponent } from './Warehouse_Reports/incand-exp/incand-exp.component';
import { GosComponent } from './website/gos/gos.component';
import { aboutusComponent } from './website/aboutus/aboutus.component';
import { contactsComponent } from './website/contacts/contacts.component';
import { statisticsComponent } from './website/statistics/statistics.component';
import { totalcapacityComponent } from './website/totalcapacity/totalcapacity.component';
import { storagestatusComponent } from './website/storagestatus/storagestatus.component';
import { LegalCaseManagementComponent } from './adminmodule/LegalCaseManagement/LegalCaseManagement.component';
import { contactsroComponent } from './website/contactsro/contactsro.component';
import { contactswhComponent } from './website/contactswh/contactswh.component';
import { websitepoliciesComponent } from './website/websitepolicies/websitepolicies.component';
import { contactnewComponent } from './website/contactnew/contactnew.component';
import { extlinkComponent } from './website/extlink/extlink.component';
import { extlinkkComponent } from './website/extlinkk/extlinkk.component';
import { extlinknComponent } from './website/extlinkn/extlinkn.component';
import { extlinkrComponent } from './website/extlinkr/extlinkr.component';
import { extlinkvComponent } from './website/extlinkv/extlinkv.component';
import { aboutusourobjectiveComponent } from './website/aboutusourobjective/aboutusourobjective.component';
import { aboutusourvisionComponent } from './website/aboutusourvision/aboutusourvision.component';
import { aboutuswhyComponent } from './website/aboutuswhy/aboutuswhy.component';
import { TransferRequestComponent } from './adminmodule/TransferRequest/TransferRequest.component';
import { ItInformationComponent } from './adminmodule/ItInformation/ItInformation.component';
import { AssetmanagementnewComponent } from './adminmodule/assetmanagementnew/assetmanagementnew.component';
import { InvoicesSummaryComponent } from './Warehouse_Reports/Invoicec-SummaryStatement/invoices-summary.component';
import { InvoicesApprovalComponent } from './adminmodule/invoicesApproval/invoicesApproval.component';
import { invoicesStatementComponent } from './adminmodule/invoicesStatement/invoicesStatement.component';
import { DepositorReceiptInComponent } from './Warehouse/Depositor-Receipt-In/DepositorReceiptIn/DepositorReceiptIn.component';
import { receiptInFertilizerComponent } from './Warehouse/Receipt-In-Fertilizer/receiptInFertilizer/receiptInFertilizer.component';
import { AGAuditinformationComponent } from './adminmodule/AGAuditinformation/AGAuditinformation.component';
import { receiptOutFertilizerComponent } from './Warehouse/Receipt-Out-Fertilizer/receiptOutFertilizer/receiptOutFertilizer.component';
import { DepositorReceiptOutComponent } from './Warehouse/Depositor-Receipt-Out/DepositorReceiptOut/DepositorReceiptOut.component';
import { ReceiptInWagonMovementNComponent } from './WagonReceiptIn/ReceiptInWagonMovementN/ReceiptInWagonMovementN.component';
import { ReceiptInFarmerPrivateComponent } from './Warehouse/Receipt-In-Other/ReceiptInFarmerPrivate/ReceiptInFarmerPrivate.component';
import { enquiryComponent } from './website/enquiry/enquiry.component';
import { enquiryreportComponent } from './Warehouse_Reports/enquiryreport/enquiryreport.component';
import { empworklocationComponent } from './adminmodule/empworklocation/empworklocation.component';
import { DailyworksheetComponent } from './adminmodule/DailyWorksheet/Dailyworksheet.component';
import { todolistComponent } from './adminmodule/todolist/todolist.component';
import { iandereportComponent } from './Warehouse_Reports/iandereport/iandereport.component';
import { vacantspaceComponent } from './website/vacantspace/vacantspace.component';
import { forgotpasswordComponent } from './website/forgotpassword/forgotpassword.component';
import { depositorutilizationComponent } from './Warehouse_Reports/depositorutilization/depositorutilization.component';
import { warehousewisestorageComponent } from './Warehouse_Reports/warehousewisestorage/warehousewisestorage.component';
import { tokendeletionreportComponent } from './Warehouse_Reports/tokendeletionreport/tokendeletionreport.component';
import { TokenIssueUpdateComponent } from './Warehouse/Token-Issue-Update/Token-Issue-Update.component';
import { whpendingtokensComponent } from './Warehouse_Reports/whpendingtokens/whpendingtokens.component';
import { whtokensummaryComponent } from './Warehouse_Reports/whtokensummary/whtokensummary.component';
import { depwiseinsdetComponent } from './Warehouse_Reports/depwiseinsdet/depwiseinsdet.component';
import { depwiseinsexpComponent } from './Warehouse_Reports/depwiseinsexp/depwiseinsexp.component';
import { permissionsopenComponent } from './adminmodule/permissionsopen/permissionsopen.component';
import { StoraggeChargesPaymentComponent } from './adminmodule/storagge-charges-payment/storagge-charges-payment.component';
import { invgstComponent } from './adminmodule/invgst/invgst.component';
import { ApwosTransactionDetailsComponent } from './Warehouse_Reports/apwos-transaction-details/apwos-transaction-details.component';
import { ProfileReportComponent } from './Warehouse_Reports/profile-report/profile-report.component';

// import { OutWeighmentInComponent } from './Warehouse/Depositor-Receipt-Out/out-weighment-in/out-weighment-in.component';
// import { OutWeighmentOutComponent } from './Warehouse/Depositor-Receipt-Out/out-weighment-out/out-weighment-out.component';
// import { OgateInComponent } from './Warehouse/Receipt-In-Other/ogate-in/ogate-in.component';
// import { OqualityCheckComponent } from './Warehouse/Receipt-In-Other/oquality-check/oquality-check.component';
// import { OweighmentInComponent } from './Warehouse/Receipt-In-Other/oweighment-in/oweighment-in.component';
// import { OstackInComponent } from './Warehouse/Receipt-In-Other/ostack-in/ostack-in.component';
// import { OweighmentOutComponent } from './Warehouse/Receipt-In-Other/oweighment-out/oweighment-out.component';
// import { OgateOutComponent } from './Warehouse/Receipt-In-Other/ogate-out/ogate-out.component';

// import {FerGateInComponent} from './Warehouse/Receipt-In-Fertilizer/fer-gate-in/fer-gate-in.component';
// import {FerGateOutComponent} from './Warehouse/Receipt-In-Fertilizer/fer-gate-out/fer-gate-out.component';
// import {FerStackInComponent} from './Warehouse/Receipt-In-Fertilizer/fer-stack-in/fer-stack-in.component';
// import {FerOutGateInComponent} from './Warehouse/Receipt-Out-Fertilizer/fer-out-gate-in/fer-out-gate-in.component';
// import {FerOutGateOutComponent} from './Warehouse/Receipt-Out-Fertilizer/fer-out-gate-out/fer-out-gate-out.component';
// import {FerStackOutComponent} from './Warehouse/Receipt-Out-Fertilizer/fer-stack-out/fer-stack-out.component';

// import { ReceiptInWagonMovementComponent } from './Warehouse/receipt-in-wagon-movement/receipt-in-wagon-movement.component';
// import { WagonWeighmentInComponent } from './WagonReceiptIn/wagon-weighment-in/wagon-weighment-in.component';
// import { WagonStackinComponent } from './WagonReceiptIn/wagon-stackin/wagon-stackin.component';
// import { WagonWeighmentOutComponent } from './WagonReceiptIn/wagon-weighment-out/wagon-weighment-out.component';
// import { WagonGateOutComponent } from './WagonReceiptIn/wagon-gate-out/wagon-gate-out.component';

// import { GateInComponent } from './Warehouse/Depositor-Receipt-In/gate-in/gate-in.component';
// import { WeighmentInComponent } from './Warehouse/Depositor-Receipt-In/weighment-in/weighment-in.component';
// import { QualityCheckingComponent } from './Warehouse/Depositor-Receipt-In/quality-checking/quality-checking.component'; // a plugin
// import { StackingComponent } from './Warehouse/Depositor-Receipt-In/stacking/stacking.component';
// import { GateOutComponent } from './Warehouse/Depositor-Receipt-In/gate-out/gate-out.component';
// import { WeighmentOutComponent } from './Warehouse/Depositor-Receipt-In/weighment-out/weighment-out.component';
// import { DumpingComponent } from './Warehouse/Depositor-Receipt-In/dumping/dumping.component';
// import { QuantityExaminationComponent } from 'src/app/Warehouse/Depositor-Receipt-In/quantity-examination/quantity-examination.component';


FullCalendarModule.registerPlugins([ // register FullCalendar plugins
  dayGridPlugin,
  interactionPlugin
]);

const maskConfigFunction: () => Partial<IConfig> = () => {
  return {
    validation: false,
  };
};

@NgModule({
  declarations: [

    // GateInComponent,
    // WeighmentInComponent,
    // QualityCheckingComponent,
    // StackingComponent,
    // GateOutComponent,
    // WeighmentOutComponent,
    // DumpingComponent,
    // QuantityExaminationComponent,

    

    // StackOutComponent,
    // OutGateInComponent,

    // OutWeighmentInComponent,
    // OutWeighmentOutComponent,
    // OgateInComponent,
    // OqualityCheckComponent,
    // OweighmentInComponent,
    // OstackInComponent,
    // OweighmentOutComponent,
    // OgateOutComponent,

    // FerGateInComponent,
    // FerGateOutComponent,
    // FerOutGateInComponent,
    // FerOutGateOutComponent,
    // FerStackInComponent,
    // FerStackOutComponent,

    // ReceiptInWagonMovementComponent,
    // WagonWeighmentInComponent,
    // WagonStackinComponent,
    // WagonWeighmentOutComponent,
    // WagonGateOutComponent,

    DnoSpecialDirective,
    AppComponent,
    HeaderComponent,
    FooterComponent,
    LoginComponent,
    HomeComponent,
    WelcomePageComponent,
    BoardofdirectorsComponent,
    BoardofdirectorsRegComponent,
    TendersComponent,
    RegulationsComponent,
    RulesComponent,
    GodownlocatorComponent,
    InspectionpageComponent,
    InsepctionUploadComponent,
    GalleryUploadComponent,
    GalleryPageComponent,
    HomePageComponent,
    TendersPageComponent,
    LayoutHeaderComponent,
    LayoutFooterComponent,
    LayoutSidemenuComponent,
    AdminLayoutComponent,
    WebsiteLayoutComponent,
    ServiceCharterComponent,
    AStorageChargesComponent,
    StoragechargesComponent,
    ContactusComponent,
    PhotogalleryComponent,
    InspectiongalleryComponent,
    EngineeringgalleryComponent,
    PandAPerformaComponent,
    OrganisationalstructureComponent,
    ServicecharterComponent,
    PrivacypolicyComponent,
    HyperlinkpolicyComponent,
    CopyrightspolicyComponent,
    AccessibilityComponent,
    DisclaimerComponent,
    BlankpageComponent,
    WarehouseactComponent,
    ContactPageComponent,
    EmployeeRegistrationComponent,
    WarehouseRegistrationComponent,
    SitemapComponent,
    ScreenreaderComponent,
    GodownMapsComponent,
    StgothchrgRegistrationComponent,
    EmployeedetailsComponent,
    NumberDirective,
    DigitsDirective,
    AlphaNumbersDirective,
    TestComponent,
    LetterDirective,
    WarehousemasterComponent,
    TermsandConditionsComponent,
    //ModalModule.forRoot()
    EmployeemasterComponent,
    RegistrationmasterComponent,
    WarehouseregistrationmasterComponent,
    // StgothchrgRegistrationComponent
    TermsandConditionsComponent,
    ButtonRendererComponent,
    ConditionalRenderer,
    GBbuttonRendererComponent,
    MedicalAPPREJBUTTONRendererComponent,
    InvoicebuttonRendererComponent,
    PQCbuttonRendererComponent,
    UserProfileComponent,
    LeavemasterComponent,
    EmployeeLeaveComponent,
    HolidaymasterComponent,
    ChangePasswordComponent,
    ScrollingMessageComponent,
    HomeUploadComponent,
    ApswcWhyEditorComponent,
    ApswcOurvisionComponent,
    ApswcOurobjectiveComponent,
    NewsUpdateComponent,
    HomeHeaderlayoutComponent,
    UserpermissionComponent,
    ApswcHomepageImagesComponent,
    EmployeescheduleComponent,
    LeaveApproveApplicationComponent,
    WarehouselayoutComponent,
    RegistrationComponent,
    RegistrationuserComponent,
    OutsourcingAgenciesComponent,
    WarehouselayoutconfigComponent,
    DeadStockComponent,
    GeneralbookingComponent,
    EnggmaintenanceComponent,
    DSButtonRendererComponent,
    DeadstockrgnapprovalComponent,
    DSAPPButtonRendererComponent,
    DeadstocksecapprovalComponent,
    EmployeeleavebalaceComponent,
    ConditionalRenderer,
    FarmerRegistrationComponent,
    GovtRegistrationComponent,
    IndRegistrationComponent,
    InsuranceCompanyComponent,
    LayoutStructureComponent,
    ReceiptOutRequestComponent,
    ReceiptInRequestComponent,
    PropertyWaterTaxPaymentComponent,
    QualityCheckingtOutComponent,
    OutGateOutComponent,
    PeriodicQualityCheckingComponent,
    AdminhelpComponent,
    AssetmanagementComponent,
    EmployeePayRoleComponent,
    DynamicbuttonRendererComponent,
    PastAttendanceComponent,
    PastAttendanceApproveComponent,
    WhReceiptComponent,
    MobileUserPermissionComponent,
    EmployeePayroleHistoryComponent,
    ServiceRegisterComponent,
    DummycalendarComponent, 
    EmployeeloanRequestComponent,
    EmployeeloanApprovalComponent,
    MDlevelApprovalComponent,
    SrleaveledgerComponent,
    SrpayrolldetailsComponent,
    ServiceDetailsComponent,
    MailSettingsComponent,
    StockRegisterComponent,
    LorryWeighbridgeReportComponent,
    DailyValuationStockComponent,
    OpeningBalanceComponent,
    ImprestRegisterComponent,
    BankloanregisterComponent,
    DailyTransactionRegComponent,
    DepositorLedgerComponent,
    WarehouseSpillageComponent,
    WHChemicalConsumptionComponent,
    WarehouseInvoiceMatserComponent,
    WarehousequalityMatserComponent,
    WarehouseReservationMatserComponent,
    MedicalreimbursementMatserComponent,
    MedicalReimbursementRequestComponent,
    MedicalReimbursementApprovalComponent,
    StackRegisterComponent,
    DepositerInvoiceComponent,
    WarehousemanagerComponent,
    SpaceReservationComponent,
    HandtdetailsComponent,
    WhhtMappingComponent,
    EMPButtonRendererComponent,
    WHButtonRendererComponent,
    gridbuttonrenderer,
    leaveApprovegridbuttoncomponent,
    EMPSALBUTTONRendererComponent,
    EMPVIEWSALBUTTONRendererComponent,
    srempdetailsRendererComponent,
    OFFICERAPPREJBUTTONRendererComponent,
    sreventsRendererComponent,
    PagenotfoundComponent,
    CreditDebitInvoiceComponent,
    HistorybuttonRendererComponent,
    WhackComponent,
    HrdashboardComponent,
    FinanceDashboardComponent,
    CashBookComponent,
    ExistingStockEntryComponent,   
    HandtreportComponent,
    StorageLossEntryComponent,
    FumigationRegisterComponent,
    SprayingRegisterComponent,
    StorageChargesRegisterComponent,
    PriorityRegisterComponent,   
    HTTenderComponent,
    RFPApproveComponent,
    RECEIPTSComponent,
    WHBEditBtnCRendererComponent,
    WHLoanBtnCRendererComponent,
    WHCContractorComponent,
    WHLAPREJDetailsComponent,    
    ImprestApprovalComponent,
    GateRegisterComponent,
    ReceiptCancellationComponent,
    WhfdloanDetailsComponent,
    GunnyRegisterComponent,
    DeadStockRegisterComponent,
    AnalysisRegisterComponent,
    StorageLossComponent,
    JointSampleRegisterComponent,
    WHLoanBankComponent,
    WarehouseconstructionreqComponent,
    DashboardMoreinfoComponent,
    WagonMovementRequestComponent,
    DepositorProfileComponent,
    AckRegisterComponent,
    TechnicalDeadStockRegisterComponent,
    HRDashboardMoreinfoComponent,
    WHCLoanDetailsComponent,
    WHConstructionRequestRFPComponent,
    WarehouseConstructionPaymentComponent,
    VirtualInspectionComponent,
    DepositorDashboardComponent,
    DepositorMoreinfoComponent,
    LiticationModuleComponent,
    PaymentRequestComponent,
    PaymentResponseComponent,
    DailyprogressreportComponent,
    LitigationmasterComponent,
    InsuranceRegisterComponent,
    LoginHistoryComponent,
    SRDashboardComponent,
    SRDashboardMoreinfoComponent,
    AttendanceApproveSheetComponent,
    WarehouseLandDetailsComponent,
    ExistingStockEntryStatementComponent,
    YearlyInspectionScheduleComponent,
    WarehouseComplexComponent,
    VarietyWiseDailyTransactionReportComponent,
    MonthlyBusinessReportComponent,
    InternalMomentComponent,
    IssueCircularsComponent,
    PayrollMasterComponent, 
    DeleteButtnrenderComponent, RebatChargesComponent, ChemicalManagementComponent, BusinessReportComponent, 
    AssetRegistrationComponent, ActualStockPositionComponent, ChemicalReportComponent, SPEDComponent, PANDAPFORMSComponent,
     PorformaForHiredGodownComponent, HiredAndDehiredReportComponent, MonthlyConditionReportComponent,
      EmployeeAttendanceReportComponent, ProformaForLetOutsAgreementComponent, PerformanceAppraisalReportComponent, 
      SelfAppraisalReportComponent, MANDQCReportsComponent, BandLReportsComponent, ChemicalReceiveIssueComponent, 
      IGAgreementComponent, LWChargesComponent, HGAgreementComponent, GainAndLossRegisterComponent, DeliveryOrderComponent,
       CashReceiptParticularsComponent, TokenUpdateComponent,  HeadOfficeDashboardComponent, FAFundsFlowDtatementComponent, WarehouseInsuranceDetailsComponent,
        AttendanceReportComponent, EnhancementDailyStockInsuranceComponent,HeadOfficeLeaveApprovalComponent,
        RegionWiseReviewComponent,ConferenceReportsComponent,IGRentPaymentComponent,PandAReportsComponent,
        RejectionRegisterComponent,AirChargingRegisterComponent,InvoicesComponent,PendingTokenListComponent,AssetDeadstockComponent,
        AEAttendanceComponent,FCICheckMemoComponent, BankLienRegComponent,MISReportComponent,FandAInvoiceComponent, DeadStockAnnualReportComponent, 
        EmployeeImageApprovalComponent, FinanceMasterComponent, EmpLeaveStatReportComponent, SeniorityEmpListComponent,LegalCasesComponent, EmpImgReportComponent, 
        MeetingsComponent, CclbalanceComponent, DashboardsComponent, INCandExpComponent, GosComponent, aboutusComponent, contactsComponent, statisticsComponent, 
        totalcapacityComponent, storagestatusComponent, LegalCaseManagementComponent, contactsroComponent, contactswhComponent, websitepoliciesComponent,
        contactnewComponent, extlinkComponent, extlinkkComponent, extlinknComponent, extlinkrComponent, extlinkvComponent, aboutusourobjectiveComponent, 
        aboutusourvisionComponent, aboutuswhyComponent, TransferRequestComponent, ItInformationComponent, AssetmanagementnewComponent, InvoicesSummaryComponent,
        InvoicesApprovalComponent, invoicesStatementComponent, DepositorReceiptInComponent, receiptInFertilizerComponent, AGAuditinformationComponent,
        receiptOutFertilizerComponent, DepositorReceiptOutComponent, ReceiptInWagonMovementNComponent, ReceiptInFarmerPrivateComponent, enquiryComponent,
        enquiryreportComponent, empworklocationComponent, DailyworksheetComponent, todolistComponent, iandereportComponent, vacantspaceComponent,
        forgotpasswordComponent, depositorutilizationComponent, warehousewisestorageComponent, tokendeletionreportComponent, 
        TokenIssueUpdateComponent, whpendingtokensComponent, whtokensummaryComponent, depwiseinsdetComponent, depwiseinsexpComponent,
        permissionsopenComponent, StoraggeChargesPaymentComponent, invgstComponent, ApwosTransactionDetailsComponent, ProfileReportComponent
        
    

  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    RecaptchaModule,  //this is the recaptcha main module
    RecaptchaFormsModule,
    BrowserAnimationsModule,
    CarouselModule, // this is the owl Carosel
    NgbModule,
    ChartsModule,
    BrowserAnimationsModule,
    CarouselModule,
    NgApexchartsModule,
    NgxSpinnerModule,
    DragDropModule,
    //NgxMaterialTimepickerModule ,
    NgxEditorModule.forRoot({
      locals: {
        bold: 'Bold',
        italic: 'Italic',
        code: 'Code',
        underline: 'Underline',
        // ...
      }
    }),
    ModalModule.forRoot(),
    // this is the owl Carosel
    NgxMaskModule.forRoot(),
    NgMultiSelectDropDownModule.forRoot(),
    NgCircleProgressModule.forRoot({
      // set defaults here
      radius: 60,
      outerStrokeWidth: 5,
      innerStrokeWidth: 1,
      outerStrokeColor: "#2ab8e2",
      innerStrokeColor: "#2ab8e2",
      animationDuration: 300,
      backgroundColor: "#2ab8e2",
      backgroundPadding: -10,
      unitsColor: "#ffffff",
      titleColor: "#ffffff",
      showSubtitle: false

    }),

    ModalModule.forRoot(),
    AgGridModule.withComponents([ButtonRendererComponent,
      ConditionalRenderer,
      GBbuttonRendererComponent,
      MedicalAPPREJBUTTONRendererComponent,
      InvoicebuttonRendererComponent,
      DSButtonRendererComponent,
      DSAPPButtonRendererComponent, PQCbuttonRendererComponent, DynamicbuttonRendererComponent, HistorybuttonRendererComponent,
      EMPButtonRendererComponent, WHButtonRendererComponent, gridbuttonrenderer, leaveApprovegridbuttoncomponent,
      EMPSALBUTTONRendererComponent,WHBEditBtnCRendererComponent,WHLoanBtnCRendererComponent,
      EMPVIEWSALBUTTONRendererComponent,DeleteButtnrenderComponent,
 
      srempdetailsRendererComponent,
      OFFICERAPPREJBUTTONRendererComponent,
      sreventsRendererComponent
    ]),
    NgSelectModule,
    AutocompleteLibModule,
    QRCodeModule,

    FormsModule,
    FullCalendarModule,
    NgPipesModule,
    PopoverModule.forRoot(),
    MatTableModule,
    NgApexchartsModule,
    BackButtonDisableModule.forRoot({
      preserveScrollPosition: true
    })
  ],
  // providers: [],
  providers: [
    { provide: DatePipe },
    { provide: HTTP_INTERCEPTORS, useClass: HttpInterceptorService, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptorService, multi: true },
    EncrDecrServiceService,
    Meta
  ],

  bootstrap: [AppComponent]
})
export class AppModule { }