import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { InspectionpageComponent } from './adminmodule/inspectionpage/inspectionpage.component';
import { GalleryPageComponent } from './adminmodule/gallery-page/gallery-page.component';
import { HomePageComponent } from './adminmodule/home-page/home-page.component';
import { TendersPageComponent } from './adminmodule/tenders-page/tenders-page.component';
import { AdminGuard } from 'src/app/Guard/admin.guard';
import { AdminLayoutComponent } from 'src/app/layout/admin-layout/admin-layout.component';
import { WebsiteLayoutComponent } from './website/website-layout/website-layout.component';
import { ServiceCharterComponent } from './adminmodule/service-charter/service-charter.component';
import { HomeComponent } from './website/home/home.component';
import { HeaderComponent } from './website/header/header.component';
import { BoardofdirectorsComponent } from './website/boardofdirectors/boardofdirectors.component';
import { AccessibilityComponent } from './website/accessibility/accessibility.component';
import { ContactusComponent } from './website/contactus/contactus.component';
import { OrganisationalstructureComponent } from './website/organisationalstructure/organisationalstructure.component';
import { PrivacypolicyComponent } from './website/privacypolicy/privacypolicy.component';
import { StoragechargesComponent } from './website/storagecharges/storagecharges.component';
import { RegulationsComponent } from './website/regulations/regulations.component';
import {  RulesComponent } from './website/rules/rules.component';
import { ServicecharterComponent } from './website/servicecharter/servicecharter.component';
import { PhotogalleryComponent } from './website/photogallery/photogallery.component';
import { InspectiongalleryComponent } from './website/inspectiongallery/inspectiongallery.component';
import { HyperlinkpolicyComponent } from './website/hyperlinkpolicy/hyperlinkpolicy.component';
import { DisclaimerComponent } from './website/disclaimer/disclaimer.component';
import { CopyrightspolicyComponent } from './website/copyrightspolicy/copyrightspolicy.component';
import { BlankpageComponent } from './adminmodule/blankpage/blankpage.component';
import { AStorageChargesComponent } from './adminmodule/Astorage-charges/Astorage-charges.component';
import { TendersComponent } from './website/tenders/tenders.component';
import { WarehouseactComponent } from './website/warehouseact/warehouseact.component';
import { GodownlocatorComponent } from './website/godownlocator/godownlocator.component';
import { ContactPageComponent } from './adminmodule/contact-page/contact-page.component';
import { EmployeeRegistrationComponent } from './sectionmodule/employee-registration/employee-registration.component';
import { WarehouseRegistrationComponent } from './sectionmodule/warehouse-registration/warehouse-registration.component';
import { SitemapComponent } from './website/sitemap/sitemap.component';
import { ScreenreaderComponent } from './website/screenreader/screenreader.component';
import { GodownMapsComponent } from './website/godown-maps/godown-maps.component';
import { StgothchrgRegistrationComponent } from './adminmodule/stgothchrg-registration/stgothchrg-registration.component';
import { EmployeedetailsComponent } from './adminmodule/employeedetails/employeedetails.component';
import { TestComponent } from './adminmodule/test/test.component';
import { BoardofdirectorsRegComponent } from './adminmodule/boardofdirectors-reg/boardofdirectors-reg.component';
import { WarehousemasterComponent } from './adminmodule/warehousemaster/warehousemaster.component';
import { TermsandConditionsComponent } from './website/termsand-conditions/termsand-conditions.component';
import { EmployeemasterComponent } from './adminmodule/employeemaster/employeemaster.component';
import { RegistrationmasterComponent } from './adminmodule/registrationmaster/registrationmaster.component';
import { WarehouseregistrationmasterComponent } from './adminmodule/warehouseregistrationmaster/warehouseregistrationmaster.component';
import { UserProfileComponent } from './User/user-profile/user-profile.component';
import { LeavemasterComponent } from './adminmodule/leavemaster/leavemaster.component';
import { EmployeeLeaveComponent } from './adminmodule/employee-leave/employee-leave.component';
import { HolidaymasterComponent } from './adminmodule/holidaymaster/holidaymaster.component';
import { ChangePasswordComponent } from './User/change-password/change-password.component';
import { ScrollingMessageComponent } from './adminmodule/scrolling-message/scrolling-message.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { ApswcWhyEditorComponent } from './adminmodule/apswc-why-editor/apswc-why-editor.component';
import { ApswcOurobjectiveComponent } from './adminmodule/apswc-ourobjective/apswc-ourobjective.component';
import { ApswcOurvisionComponent } from './adminmodule/apswc-ourvision/apswc-ourvision.component';
import { ApswcHomepageImagesComponent } from './adminmodule/apswc-homepage-images/apswc-homepage-images.component';
import { UserpermissionComponent } from './adminmodule/userpermission/userpermission.component';
import { NewsUpdateComponent } from './adminmodule/news-update/news-update.component';
import { GeneralbookingComponent } from './adminmodule/warehouse/generalbooking/generalbooking.component';
import { DeadStockComponent } from './adminmodule/dead-stock/dead-stock.component';
import { EnggmaintenanceComponent } from './adminmodule/dead-stock/enggmaintenance/enggmaintenance.component';
import { DeadstockrgnapprovalComponent } from './adminmodule/dead-stock/deadstockrgnapproval/deadstockrgnapproval.component';
import { DeadstocksecapprovalComponent } from './adminmodule/dead-stock/deadstocksecapproval/deadstocksecapproval.component';
import { LeaveApproveApplicationComponent } from './User/leave-approve-application/leave-approve-application.component';
import { EmployeescheduleComponent } from './User/employeeschedule/employeeschedule.component';
import { WarehouselayoutComponent } from './adminmodule/warehouselayout/warehouselayout.component';
import { RegistrationComponent } from './website/registration/registration.component';
import { RegistrationuserComponent } from './website/registrationuser/registrationuser.component';
import { WarehouselayoutconfigComponent } from './adminmodule/warehouselayoutconfig/warehouselayoutconfig.component';
import { OutsourcingAgenciesComponent } from './adminmodule/outsourcing-agencies/outsourcing-agencies.component';
import { EmployeeleavebalaceComponent } from './User/employeeleavebalace/employeeleavebalace.component';
import { GovtRegistrationComponent } from './website/govt-registration/govt-registration.component';
import { FarmerRegistrationComponent } from './website/farmer-registration/farmer-registration.component';
import { IndRegistrationComponent } from './website/ind-registration/ind-registration.component';
import { LayoutStructureComponent } from './adminmodule/layout-structure/layout-structure.component';
import { InsuranceCompanyComponent } from './Warehouse/Insurance/insurance-company/insurance-company.component';
import { ReceiptOutRequestComponent } from './Warehouse/Depositor-Receipt-Out/receipt-out-request/receipt-out-request.component';
import { PropertyWaterTaxPaymentComponent } from './Warehouse/Tax-Payment/property-water-tax-payment/property-water-tax-payment.component';
import { from } from 'rxjs';
import { ReceiptInRequestComponent } from './Warehouse/Depositor-Receipt-In/receipt-in-request/receipt-in-request.component';
import { QualityCheckingtOutComponent } from './Warehouse/Depositor-Receipt-Out/quality-checkingt-out/quality-checkingt-out.component'
import { OutGateOutComponent } from './Warehouse/Depositor-Receipt-Out/out-gate-out/out-gate-out.component';
import { PeriodicQualityCheckingComponent } from './Warehouse/periodic-quality-checking/periodic-quality-checking.component';
import { AdminhelpComponent } from './adminmodule/help/adminhelp/adminhelp.component';
import { ServiceRegisterComponent } from './User/service-register/service-register.component';
import { AssetmanagementComponent } from './adminmodule/assetmanagement/assetmanagement.component';
import { EmployeePayRoleComponent } from './adminmodule/employee-pay-role/employee-pay-role.component';
import { PastAttendanceComponent } from './User/past-attendance/past-attendance.component';
import { PastAttendanceApproveComponent } from './User/past-attendance-approve/past-attendance-approve.component';
import { WhReceiptComponent } from './Warehouse/wh-receipt/wh-receipt.component';
import { MobileUserPermissionComponent } from './adminmodule/mobile-user-access/mobile-user-access.component';
import { EmployeePayroleHistoryComponent } from './adminmodule/employee-payrole-history/employee-payrole-history.component';
import { DummycalendarComponent } from './dummycalendar/dummycalendar.component';
import { SrleaveledgerComponent } from './User/srleaveledger/srleaveledger.component';
import { SrpayrolldetailsComponent } from './User/srpayrolldetails/srpayrolldetails.component';
import { ServiceDetailsComponent } from './User/service-details/service-details.component';
import { MailSettingsComponent } from './adminmodule/Mail/mail-settings/mail-settings.component';
import { StockRegisterComponent } from './Warehouse_Reports/stock-register/stock-register.component';
import { DailyprogressreportComponent  } from './Warehouse_Reports/dailyprogressreport/dailyprogressreport.component';
import { LorryWeighbridgeReportComponent } from './Warehouse_Reports/lorry-weighbridge-report/lorry-weighbridge-report.component';
import { EmployeeloanRequestComponent } from './adminmodule/employeeloan-request/employeeloan-request.component';
import { EmployeeloanApprovalComponent } from './adminmodule/employeeloan-approval/employeeloan-approval.component';
import { MDlevelApprovalComponent } from './adminmodule/mdlevel-approval/mdlevel-approval.component';
import { DailyValuationStockComponent } from './Warehouse_Reports/daily-valuation-stock/daily-valuation-stock.component';
import { OpeningBalanceComponent } from './Warehouse_Reports/opening-balance/opening-balance.component';
import { ImprestRegisterComponent } from './Warehouse_Reports/imprest-register/imprest-register.component';
import { DailyTransactionRegComponent } from './Warehouse_Reports/daily-transaction-reg/daily-transaction-reg.component';
import { BankloanregisterComponent } from './Warehouse_Reports/bankloanregister/bankloanregister.component';
import { DepositorLedgerComponent } from './Warehouse_Reports/depositor-ledger/depositor-ledger.component';
import { WarehouseSpillageComponent } from './Warehouse_Reports/warehouse-spillage/warehouse-spillage.component';
import { WHChemicalConsumptionComponent } from './Warehouse_Reports/wh-chemical-consumption/wh-chemical-consumption.component';
import { WarehouseInvoiceMatserComponent } from './adminmodule/warehouse-invoice-matser/warehouse-invoice-matser.component';
import { WarehousequalityMatserComponent } from './adminmodule/warehousequality-matser/warehousequality-matser.component';
import { WarehouseReservationMatserComponent } from './adminmodule/warehouse-reservation-matser/warehouse-reservation-matser.component';
import { MedicalreimbursementMatserComponent } from './adminmodule/medicalreimbursement-matser/medicalreimbursement-matser.component';
import { MedicalReimbursementRequestComponent } from './adminmodule/medical-reimbursement-request/medical-reimbursement-request.component';
import { MedicalReimbursementApprovalComponent } from './adminmodule/medical-reimbursement-approval/medical-reimbursement-approval.component';
import { StackRegisterComponent } from './Warehouse_Reports/stack-register/stack-register.component';
import { WarehousemanagerComponent } from './adminmodule/warehouse/warehousemanager/warehousemanager.component';
import { SpaceReservationComponent } from './adminmodule/warehouse/space-reservation/space-reservation.component';
import { DepositerInvoiceComponent } from './Warehouse_Invoices/depositer-invoice/depositer-invoice.component';
import { CreditDebitInvoiceComponent } from './Warehouse_Invoices/credit-debit-invoice/credit-debit-invoice.component';
import { HandtdetailsComponent } from './adminmodule/handtdetails/handtdetails.component';
import { WhhtMappingComponent } from './Warehouse/whht-mapping/whht-mapping.component';
import { WhackComponent } from './Warehouse/Depositor-Receipt-In/whack/whack.component';
import { HrdashboardComponent } from './adminmodule/hrdashboard/hrdashboard.component';
import { FinanceDashboardComponent } from './adminmodule/finance-dashboard/finance-dashboard.component';
import { CashBookComponent } from './Warehouse_Reports/cash-book/cash-book.component';
import { ExistingStockEntryComponent } from './WarehouseManagement/existing-stock-entry/existing-stock-entry.component';
import { HandtreportComponent } from './Warehouse_Reports/handtreport/handtreport.component';
import { SprayingRegisterComponent } from './Warehouse_Reports/spraying-register/spraying-register.component';
import { StorageChargesRegisterComponent } from './Warehouse_Reports/storage-charges-register/storage-charges-register.component';
import { FumigationRegisterComponent } from './Warehouse_Reports/fumigation-register/fumigation-register.component';
import { StorageLossEntryComponent } from './WarehouseManagement/storage-loss-entry/storage-loss-entry.component';
import { PriorityRegisterComponent } from './Warehouse_Reports/priority-register/priority-register.component';
import { RFPApproveComponent } from './adminmodule/rfpapprove/rfpapprove.component';
import { HTTenderComponent } from './adminmodule/httender/httender.component';
import { RECEIPTSComponent } from './adminmodule/receipts/receipts.component';
import { WHLAPREJDetailsComponent } from './Financemodule/WHLoan-Section/whlaprej-details/whlaprej-details.component';
import { ImprestApprovalComponent } from './Warehouse/imprest-approval/imprest-approval.component';
import { GateRegisterComponent } from './Warehouse_Reports/gate-register/gate-register.component';
import { ReceiptCancellationComponent } from './Warehouse_Reports/receipt-cancellation/receipt-cancellation.component';
import { WhfdloanDetailsComponent } from './Financemodule/WHLoan-Section/whfdloan-details/whfdloan-details.component';
import { WHCLoanDetailsComponent } from './Financemodule/WHLoan-Section/whcloan-details/whcloan-details.component';
import { GunnyRegisterComponent } from './Warehouse_Reports/gunny-register/gunny-register.component';
import { DeadStockRegisterComponent } from './Warehouse_Reports/dead-stock-register/dead-stock-register.component';
import { AnalysisRegisterComponent } from './Warehouse_Reports/analysis-register/analysis-register.component';
import { StorageLossComponent } from './Warehouse_Reports/storage-loss/storage-loss.component';
import { JointSampleRegisterComponent } from './Warehouse_Reports/joint-sample-register/joint-sample-register.component';
import { WHCContractorComponent } from './Financemodule/Engg-Section/whccontractor/whccontractor.component';
import { WarehouseconstructionreqComponent } from './Financemodule/Engg-Section/warehouseconstructionreq/warehouseconstructionreq.component';
import {WHLoanBankComponent} from './Financemodule/Bank-Master/whloan-bank/whloan-bank.component';
import {DashboardMoreinfoComponent} from './adminmodule/warehouse/dashboard-moreinfo/dashboard-moreinfo.component';
import {HRDashboardMoreinfoComponent} from './adminmodule/hrdashboard/hrdashboard-moreinfo/hrdashboard-moreinfo.component'
import {DepositorDashboardComponent} from './adminmodule/depositor-dashboard/depositor-dashboard.component';
import {DepositorMoreinfoComponent} from './adminmodule/depositor-dashboard/depositor-moreinfo/depositor-moreinfo.component';
import { WagonMovementRequestComponent } from './Warehouse/wagon-movement-request/wagon-movement-request.component';
import {DepositorProfileComponent} from './User/depositor-profile/depositor-profile.component';
import { TechnicalDeadStockRegisterComponent } from './Warehouse_Reports/technical-dead-stock-register/technical-dead-stock-register.component';
import { AckRegisterComponent } from './Warehouse_Reports/ack-register/ack-register.component';
import { WHConstructionRequestRFPComponent} from './adminmodule/whconstruction-request-rfp/whconstruction-request-rfp.component';
import {WarehouseConstructionPaymentComponent } from './adminmodule/warehouse-construction-payment/warehouse-construction-payment.component';
import { VirtualInspectionComponent } from './Warehouse_Reports/virtual-inspection/virtual-inspection.component';
import {LiticationModuleComponent} from './adminmodule/litication-module/litication-module.component';
import {LitigationmasterComponent} from './adminmodule/litigationmaster/litigationmaster.component';
import {PaymentRequestComponent} from './payment/payment-request/payment-request.component';
import {PaymentResponseComponent} from './payment/payment-response/payment-response.component';
import{InsuranceRegisterComponent} from './Warehouse_Reports/insurance-register/insurance-register.component';
import { LoginHistoryComponent } from './Warehouse_Reports/login-history/login-history.component';
import { SRDashboardComponent } from './adminmodule/srdashboard/srdashboard.component';
import{AttendanceApproveSheetComponent} from './adminmodule/attendance-approve-sheet/attendance-approve-sheet.component';
import {SRDashboardMoreinfoComponent} from './adminmodule/srdashboard/srdashboard-moreinfo/srdashboard-moreinfo.component';
import {WarehouseLandDetailsComponent} from './adminmodule/warehouse/warehouse-land-details/warehouse-land-details.component';
import {ExistingStockEntryStatementComponent} from './Warehouse_Reports/existing-stock-entry-statement/existing-stock-entry-statement.component';
import {WarehouseComplexComponent} from './Warehouse/warehouse-complex/warehouse-complex.component';
import {YearlyInspectionScheduleComponent} from './Warehouse/yearly-inspection-schedule/yearly-inspection-schedule.component';
import{VarietyWiseDailyTransactionReportComponent} from './Warehouse_Reports/variety-wise-daily-transaction-report/variety-wise-daily-transaction-report.component'
import{MonthlyBusinessReportComponent} from './Warehouse_Reports/monthly-business-report/monthly-business-report.component';
import{InternalMomentComponent} from './Warehouse/internal-moment/internal-moment.component';
import {IssueCircularsComponent} from './adminmodule/issue-circulars/issue-circulars.component';
import {PayrollMasterComponent} from './adminmodule/payroll-master/payroll-master.component';
import { RebatChargesComponent } from './website/rebat-charges/rebat-charges.component';
import{ChemicalManagementComponent} from './adminmodule/chemical-management/chemical-management.component';
import{BusinessReportComponent} from './Warehouse_Reports/business-report/business-report.component';
import {AssetRegistrationComponent} from './Warehouse_Reports/asset-registration/asset-registration.component';
import{ActualStockPositionComponent} from './Warehouse_Reports/actual-stock-position/actual-stock-position.component';
import {ChemicalReportComponent} from './Warehouse_Reports/chemical-report/chemical-report.component';
import {SPEDComponent} from './adminmodule/warehouse/sped/sped.component';

import {PANDAPFORMSComponent} from './adminmodule/warehouse/pandapforms/pandapforms.component';
import{MonthlyConditionReportComponent} from './Warehouse_Reports/monthly-condition-report/monthly-condition-report.component';
import{HiredAndDehiredReportComponent} from './Warehouse_Reports/hired-and-dehired-report/hired-and-dehired-report.component';
import{PorformaForHiredGodownComponent} from './Warehouse_Reports/porforma-for-hired-godown/porforma-for-hired-godown.component';
import{ProformaForLetOutsAgreementComponent} from './Warehouse_Reports/proforma-for-let-outs-agreement/proforma-for-let-outs-agreement.component';
import{ EmployeeAttendanceReportComponent } from './adminmodule/employee-attendance-report/employee-attendance-report.component';
import{PerformanceAppraisalReportComponent} from './adminmodule/performance-appraisal-report/performance-appraisal-report.component';
import{SelfAppraisalReportComponent} from './adminmodule/self-appraisal-report/self-appraisal-report.component';
import{MANDQCReportsComponent} from './Warehouse_Reports/mandqcreports/mandqcreports.component';
import{BandLReportsComponent} from './Warehouse_Reports/band-lreports/band-lreports.component';
import{ChemicalReceiveIssueComponent} from './adminmodule/chemical-receive-issue/chemical-receive-issue.component';
import{IGAgreementComponent} from './adminmodule/igagreement/igagreement.component';
import{LWChargesComponent} from './adminmodule/lwcharges/lwcharges.component';
import{HGAgreementComponent } from './adminmodule/hgagreement/hgagreement.component';
import {GainAndLossRegisterComponent} from './Warehouse_Reports/gain-and-loss-register/gain-and-loss-register.component';

import {DeliveryOrderComponent} from './adminmodule/delivery-order/delivery-order.component';

import{CashReceiptParticularsComponent } from './adminmodule/cash-receipt-particulars/cash-receipt-particulars.component';
import{ TokenUpdateComponent } from './Warehouse/token-update/token-update.component';
import {EngineeringgalleryComponent} from './website/engineeringgallery/engineeringgallery.component';
 import{HeadOfficeDashboardComponent} from './adminmodule/warehouse/head-office-dashboard/head-office-dashboard.component';
 import{FAFundsFlowDtatementComponent} from './Financemodule/fafunds-flow-dtatement/fafunds-flow-dtatement.component';
 import {WarehouseInsuranceDetailsComponent} from './adminmodule/warehouse/warehouse-insurance-details/warehouse-insurance-details.component';

 import{AttendanceReportComponent} from './Warehouse_Reports/attendance-report/attendance-report.component';
 import{EnhancementDailyStockInsuranceComponent} from './Warehouse_Reports/enhancement-daily-stock-insurance/enhancement-daily-stock-insurance.component';
 import{HeadOfficeLeaveApprovalComponent} from './adminmodule/head-office-leave-approval/head-office-leave-approval.component';
 import{RegionWiseReviewComponent} from './Warehouse_Reports/region-wise-review/region-wise-review.component';
 import{ConferenceReportsComponent} from './Warehouse_Reports/conference-reports/conference-reports.component';
import { IGRentPaymentComponent } from './adminmodule/warehouse/igrent-payment/igrent-payment.component';
import{PandAReportsComponent} from './Warehouse_Reports/pand-a-reports/pand-a-reports.component';
import{RejectionRegisterComponent} from './Warehouse_Reports/rejection-register/rejection-register.component';
import{AirChargingRegisterComponent} from './Warehouse_Reports/air-charging-register/air-charging-register.component';
import {InvoicesComponent} from './adminmodule/invoices/invoices.component';
import {PendingTokenListComponent} from './Warehouse_Reports/pending-token-list/pending-token-list.component';
import {AssetDeadstockComponent} from './Warehouse_Reports/asset-deadstock/asset-deadstock.component';
import {AEAttendanceComponent} from './Warehouse_Reports/ae-attendance/ae-attendance.component';
import {FCICheckMemoComponent} from './adminmodule/fci-check-memo/fci-check-memo.component';
import { BankLienRegComponent } from './Warehouse_Reports/bank-lien-reg/bank-lien-reg.component';
import {MISReportComponent} from './Warehouse_Reports/mis-report/mis-report.component';
import {FandAInvoiceComponent} from './Warehouse_Reports/fand-a-invoice/fand-a-invoice.component';
import {DeadStockAnnualReportComponent} from './Warehouse_Reports/dead-stock-annual-report/dead-stock-annual-report.component';
import {PandAPerformaComponent} from './website/pand-aperforma/pand-aperforma.component';
import { EmployeeImageApprovalComponent } from './adminmodule/employee-image-approval/employee-image-approval.component';
import { FinanceMasterComponent } from './adminmodule/finance-master/finance-master.component';
import { EmpLeaveStatReportComponent } from './Warehouse_Reports/emp-leave-stat-report/emp-leave-stat-report.component';
import { SeniorityEmpListComponent } from './Warehouse_Reports/seniority-emp-list/seniority-emp-list.component';
import { LegalCasesComponent } from './adminmodule/legal-cases/legal-cases.component';
import { EmpImgReportComponent } from './Warehouse_Reports/emp-img-report/emp-img-report.component';
import { MeetingsComponent } from './adminmodule/meetings/meetings.component';
import { CclbalanceComponent } from './adminmodule/cclbalance/cclbalance.component';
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

//import { GateInComponent } from './Warehouse/Depositor-Receipt-In/gate-in/gate-in.component';
//import { WeighmentInComponent } from './Warehouse/Depositor-Receipt-In/weighment-in/weighment-in.component';
//import { QualityCheckingComponent } from './Warehouse/Depositor-Receipt-In/quality-checking/quality-checking.component';
//import { StackingComponent } from './Warehouse/Depositor-Receipt-In/stacking/stacking.component';
//import { WeighmentOutComponent } from './Warehouse/Depositor-Receipt-In/weighment-out/weighment-out.component';
//import { GateOutComponent } from './Warehouse/Depositor-Receipt-In/gate-out/gate-out.component';
//import { DumpingComponent } from './Warehouse/Depositor-Receipt-In/dumping/dumping.component';
//import { QuantityExaminationComponent } from './Warehouse/Depositor-Receipt-In/quantity-examination/quantity-examination.component';

// import { OutGateInComponent } from './Warehouse/Depositor-Receipt-Out/out-gate-in/out-gate-in.component';
// import { StackOutComponent } from './Warehouse/Depositor-Receipt-Out/stack-out/stack-out.component';

// import { OutWeighmentInComponent } from './Warehouse/Depositor-Receipt-Out/out-weighment-in/out-weighment-in.component';
// import { OutWeighmentOutComponent } from './Warehouse/Depositor-Receipt-Out/out-weighment-out/out-weighment-out.component';
// import { OgateInComponent } from './Warehouse/Receipt-In-Other/ogate-in/ogate-in.component';
// import { OqualityCheckComponent } from './Warehouse/Receipt-In-Other/oquality-check/oquality-check.component';
// import { OstackInComponent } from './Warehouse/Receipt-In-Other/ostack-in/ostack-in.component';
// import { OweighmentInComponent } from './Warehouse/Receipt-In-Other/oweighment-in/oweighment-in.component';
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




const routes: Routes = [
  {
    path: '',
    component: WebsiteLayoutComponent,

    children: [

      // { path: 'GateIn', component: GateInComponent },
      // { path: 'WeighmentIn', component: WeighmentInComponent },
      // { path: 'QualityExamination', component: QualityCheckingComponent },
      //{ path: 'Stacking', component: StackingComponent },
      //{ path: 'Weighmentout', component: WeighmentOutComponent },
      //{ path: 'GateOut', component: GateOutComponent },
      //{ path: 'Dumping', component: DumpingComponent },
      //{ path: 'QuantityExamination', component: QuantityExaminationComponent },
      
      // { path: 'OutGateIn', component: OutGateInComponent },
      // { path: 'StackOut', component: StackOutComponent },

      // { path: 'OutWeighmentIn', component: OutWeighmentInComponent },
      // { path: 'OutWeignmentOut', component: OutWeighmentOutComponent },
      // { path: 'OGateIn', component: OgateInComponent },
      // { path: 'OQuality', component: OqualityCheckComponent },
      // { path: 'OWeighmentIn', component: OweighmentInComponent },
      // { path: 'OStackIn', component: OstackInComponent },
      // { path: 'OWeighmentOut', component: OweighmentOutComponent },
      // { path: 'OGateOut', component: OgateOutComponent },

      // {path:'FerStackIn',component:FerStackInComponent},
      // {path:'FerStackOut',component:FerStackOutComponent},
      // {path:'FerOutGateIn',component:FerOutGateInComponent},
      // {path:'FerOutGateOut',component:FerOutGateOutComponent},
      // {path:'FerGateIn',component:FerGateInComponent},
      // {path:'FerGateOut',component:FerGateOutComponent},

      // {path:'WagonGateIn',component:ReceiptInWagonMovementComponent},
      // {path:'WagonWeighmentIn',component:WagonWeighmentInComponent},
      // {path:'WagonWeighmentOut',component:WagonWeighmentOutComponent},
      // {path:'WagonStacking',component:WagonStackinComponent},
      // {path:'WagonGateOut',component:WagonGateOutComponent},


      { path: '', component: HomeComponent },
      { path: 'Home', component: HomeComponent },
      { path: 'AboutUs', component: aboutusComponent },
      { path: 'AboutUsO', component: aboutusourobjectiveComponent },
      { path: 'AboutUsV', component: aboutusourvisionComponent },
      { path: 'AboutUsW', component: aboutuswhyComponent },
      { path: 'Header', component: HeaderComponent },
      { path: 'Boardofdirector', component: BoardofdirectorsComponent },
      {
        path: 'OrganisationalStructure',
        component: OrganisationalstructureComponent,
      },
      { path: 'Tender', component: TendersComponent },
      { path: 'GOs', component: GosComponent },
      { path: 'policies', component: websitepoliciesComponent },
      { path: 'Contacts', component: contactsComponent },
      { path: 'Contactus', component: ContactusComponent },
      { path: 'StorageCharges', component: StoragechargesComponent },
      { path: 'ServicesCharter', component: ServicecharterComponent },
      { path: 'Regulation', component: RegulationsComponent },
      { path: 'Rules', component: RulesComponent },
      { path: 'statistics', component: statisticsComponent },
      { path: 'TotalCapacity', component: totalcapacityComponent },
      { path: 'StorageStatus', component: storagestatusComponent },
      { path: 'contactRo', component: contactsroComponent },
      { path: 'contactWh', component: contactswhComponent },
      { path: 'contactNew', component: contactnewComponent },
      { path: 'popup', component: extlinkComponent },
      { path: 'popupk', component: extlinkkComponent },
      { path: 'popupn', component: extlinknComponent },
      { path: 'popupr', component: extlinkrComponent },
      { path: 'popupv', component: extlinkvComponent },
      { path: 'enquiry', component:enquiryComponent },
      { path: 'ForgotPassword', component:forgotpasswordComponent},
      
      
      
      { path: 'PhotoGallery', component: PhotogalleryComponent },
      { path: 'InpectionGallery', component: InspectiongalleryComponent },
      { path: 'Hyperlinkpolicy', component: HyperlinkpolicyComponent },
      { path: 'Disclaimer', component: DisclaimerComponent },
      { path: 'CopyrightsPolicy', component: CopyrightspolicyComponent },
      { path: 'Accessibility', component: AccessibilityComponent },
      { path: 'PrivacyPolicy', component: PrivacypolicyComponent },
      { path: 'WarehouseAct', component: WarehouseactComponent },
      { path: 'GodownLocator', component: GodownlocatorComponent },
      { path: 'Sitemap', component: SitemapComponent },
      { path: 'ScreenReaderAccess', component: ScreenreaderComponent },
      { path: 'maps', component: GodownMapsComponent },
      { path: 'Test', component: TestComponent },
      { path: 'TermsConditions', component: TermsandConditionsComponent },
      { path: 'Registration', component: RegistrationComponent },
      { path: 'RegistrationUser', component: RegistrationuserComponent },
      { path: 'RegistrationGovt', component: GovtRegistrationComponent },
      { path: 'RegistrationFarmer', component: FarmerRegistrationComponent },
      { path: 'RegistrationInd', component: IndRegistrationComponent },
      { path: 'RebateCharges', component: RebatChargesComponent },
      { path:'EngineeringGallery',component:EngineeringgalleryComponent },
      { path:'PAProforma',component:PandAPerformaComponent },
      { path:'vacantSpace',component:vacantspaceComponent },

     

    ],
  },

  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      // { path: 'AdminWelcome', component: SamplepageComponent,canActivate:[AdminGuard] },
      { path: 'Boardofdirector', component: BoardofdirectorsComponent, canActivate: [AdminGuard], },
      { path: 'InspectionPage', component: InspectionpageComponent },
      { path: 'Tenderpage', component: TendersPageComponent },
      { path: 'ServiceCharterPage', component: ServiceCharterComponent },
      { path: 'AStorageacharge', component: AStorageChargesComponent },
      { path: 'AdminWelcome', component: InspectionpageComponent },
      { path: 'Gallerypage', component: GalleryPageComponent },
      { path: 'BlankPage', component: BlankpageComponent },
      { path: 'ContactPage', component: ContactPageComponent },
      { path: 'EmployeeRegistration', component: EmployeeRegistrationComponent, },
      { path: 'WarehouseRegistration', component: WarehouseRegistrationComponent, },
      { path: 'EmployeeDetails', component: EmployeedetailsComponent },
      { path: 'DirectorsRegistration', component: BoardofdirectorsRegComponent, },
      { path: 'Warehousemaster', component: WarehousemasterComponent },
      { path: 'InspectionPage', component: InspectionpageComponent },
      { path: 'Homepage', component: HomePageComponent },
      { path: 'Tenderpage', component: TendersPageComponent },
      { path: 'AdminWelcome', component: InspectionpageComponent },
      { path: 'Gallerypage', component: GalleryPageComponent },
      { path: 'BlankPage', component: BlankpageComponent },
      { path: 'ContactPage', component: ContactPageComponent },
      { path: 'EmployeeRegistration', component: EmployeeRegistrationComponent, },
      { path: 'WarehouseRegistration', component: WarehouseRegistrationComponent, },
     // { path: 'EmployeeDetails', component: EmployeedetailsComponent },
      { path: 'DirectorsRegistration', component: BoardofdirectorsRegComponent },
      { path: 'UserProfile', component: UserProfileComponent },
      { path: 'LeaveMaster', component: LeavemasterComponent },
      { path: 'EmployeeLeave', component: EmployeeLeaveComponent },
      { path: 'HolidayMaster', component: HolidaymasterComponent },
      { path: 'LeaveApprove', component: LeaveApproveApplicationComponent },
      { path: 'EmployeeSchedule', component: EmployeescheduleComponent },
      { path: 'LeaveBalance', component: EmployeeleavebalaceComponent },
      { path: 'PastAttendance', component: PastAttendanceComponent },
      { path: 'PastAttendanceApprove', component: PastAttendanceApproveComponent },
      { path: 'dummycalendar', component: DummycalendarComponent },
      { path: 'sremplyoeedetails', component: ServiceRegisterComponent },
      { path: 'srleaveledger', component: SrleaveledgerComponent },
      { path: 'ServiceDetails', component: ServiceDetailsComponent },
      { path: 'srpayrolldetails', component: SrpayrolldetailsComponent },
      { path: 'ChangePassword', component: ChangePasswordComponent },
      { path: 'ScrollingMessage', component: ScrollingMessageComponent },
      { path: 'Newsupdate', component: NewsUpdateComponent },
      { path: 'Employeemaster', component: EmployeemasterComponent },
      { path: 'Registrationmaster', component: RegistrationmasterComponent },
      { path: 'Userpermission', component: UserpermissionComponent },
      { path: 'MobileUserpermission', component: MobileUserPermissionComponent },
      { path: 'WarehouseRegistrationMaster', component: WarehouseregistrationmasterComponent },
      { path: 'whyaspcwc', component: ApswcWhyEditorComponent },
      { path: 'ourvision', component: ApswcOurvisionComponent },
      { path: 'ourobjective', component: ApswcOurobjectiveComponent },
      { path: 'WarehouseLayout', component: WarehouselayoutComponent },
      { path: 'cmmimisterphotos', component: ApswcHomepageImagesComponent },
      { path: 'GeneralBooking', component: GeneralbookingComponent },
      { path: 'WarehouseConfiguration', component: WarehouselayoutconfigComponent },
      { path: 'OutsourcingAgencies', component: OutsourcingAgenciesComponent },
      { path: 'DeadStock', component: DeadStockComponent },
      { path: 'Enggmaintenance', component: EnggmaintenanceComponent },
      { path: 'Deadstockrgnapproval', component: DeadstockrgnapprovalComponent },
      { path: 'Deadstocksecapproval', component: DeadstocksecapprovalComponent },
      { path: 'layoutStructure', component: LayoutStructureComponent },
      { path: 'Insurance', component: InsuranceCompanyComponent },
      
      { path: 'ReceiptOutRequest', component: ReceiptOutRequestComponent },
      { path: 'PropertyWaterTaxPayment', component: PropertyWaterTaxPaymentComponent },
      { path: 'ReceiptINRequest', component: ReceiptInRequestComponent },
      // {path:'QC_Out',component:QualityCheckingtOutComponent},
      { path: 'Out_GateOut', component: OutGateOutComponent },
      { path: 'Periodic_QC', component: PeriodicQualityCheckingComponent },
      { path: 'Adminhelp', component: AdminhelpComponent },
      { path: 'Assetmanagement', component: AssetmanagementComponent },
      { path: 'EmployeePayRole', component: EmployeePayRoleComponent },
      { path: 'WHReceipt', component: WhReceiptComponent },
      { path: 'EmployeePayroleHistory', component: EmployeePayroleHistoryComponent },
      { path: 'MailSettings', component: MailSettingsComponent },
      { path: 'StockRegister', component: StockRegisterComponent },
      { path: 'DailyProgressReport', component: DailyprogressreportComponent },
      { path: 'LorryWBRegister', component: LorryWeighbridgeReportComponent },
      { path: 'EmployeeloanRequest', component: EmployeeloanRequestComponent },
      { path: 'EmployeeloanApproval', component: EmployeeloanApprovalComponent },
      { path: 'MDlevelApproval', component: MDlevelApprovalComponent },
      { path: 'DailyValuation', component: DailyValuationStockComponent },
      { path: 'OpeningBalance', component: OpeningBalanceComponent },
      { path: 'ImprestRegister', component: ImprestRegisterComponent },
      { path: 'DailyTransReg', component: DailyTransactionRegComponent },
      { path: 'BLRegister', component: BankloanregisterComponent },
      { path: 'DepositorLedger', component: DepositorLedgerComponent },
      { path: 'WHSpillage', component: WarehouseSpillageComponent },
      { path: 'WHChemical', component: WHChemicalConsumptionComponent },
      { path: 'WarehouseInvoiceMaster', component: WarehouseInvoiceMatserComponent },
      { path: 'WarehousequalityMaster', component: WarehousequalityMatserComponent },
      { path: 'WarehouseReservationMaster', component: WarehouseReservationMatserComponent },
      { path: 'MedicalReimbursementMaster', component: MedicalreimbursementMatserComponent },
      { path: 'MedicalReimbursementRequest', component: MedicalReimbursementRequestComponent },
      { path: 'MedicalReimbursementApproval', component: MedicalReimbursementApprovalComponent },
      { path: 'StackRegister', component: StackRegisterComponent },      
      { path: 'WarehouseManagerDashboard', component: WarehousemanagerComponent },
      { path: 'SpaceReservation', component: SpaceReservationComponent },
      { path: 'DepositerInvoice', component: DepositerInvoiceComponent },
      { path: 'CreditDebitNoteInvoice', component: CreditDebitInvoiceComponent },
      { path: 'HTContractDetails', component: HandtdetailsComponent },
      { path: 'WHHTMapping', component: WhhtMappingComponent },
      { path: 'WeightCheckMemo', component: WhackComponent },
      { path: 'HRdashboard', component: HrdashboardComponent },      
      { path: 'FinanceDashboard', component: FinanceDashboardComponent },
      {path:  'DepositorDashboard',component:DepositorDashboardComponent},
      {path:  'DepositorMoreinfo',component:DepositorMoreinfoComponent},
      { path: 'CashBookReport', component: CashBookComponent },
      { path: 'ExistingStockEntry', component: ExistingStockEntryComponent },
      { path: 'AssignL1', component: HTTenderComponent },
      { path: 'RFPApproveReject', component: RFPApproveComponent },
      { path: 'RECEIPTS', component: RECEIPTSComponent },
      { path: 'WHLCTAPRREGDetails', component: WHLAPREJDetailsComponent },
      { path: 'WHCContractorEntry', component: WHCContractorComponent },
      { path: 'WHLFDDetails', component: WhfdloanDetailsComponent },
      { path: 'HandTRegisterReport', component: HandtreportComponent },
      { path: 'SprayingRegister', component: SprayingRegisterComponent },
      { path: 'FumigationRegister', component: FumigationRegisterComponent },
      { path: 'StoragechargesRegister', component: StorageChargesRegisterComponent },
      { path: 'StorageLossEntry', component: StorageLossEntryComponent },
      { path: 'PriorityRegister', component: PriorityRegisterComponent },
      { path: 'ImprestApproval', component: ImprestApprovalComponent },
      { path: 'GateRegister', component: GateRegisterComponent },
      { path: 'ReceiptIssueCancellation', component: ReceiptCancellationComponent },
      { path: 'GunnyRegister', component: GunnyRegisterComponent },
      { path: 'DeadStockRegister', component: DeadStockRegisterComponent },
      { path: 'AnalysisRegister', component: AnalysisRegisterComponent },
      { path: 'StorageLoss', component: StorageLossComponent },
      { path: 'JointSample', component: JointSampleRegisterComponent },
      { path: 'WHConstructionRequest', component: WarehouseconstructionreqComponent },
      { path: 'WHLBANKDetails', component: WHLoanBankComponent },
      { path: 'WHDMoreinfo', component: DashboardMoreinfoComponent },
      { path: 'WagonMovementRequest', component: WagonMovementRequestComponent },
      {path:'Depositorprofile',component:DepositorProfileComponent},
      { path: 'WHCReqLoanDetails', component: WHCLoanDetailsComponent },      
      //{ path: 'WHConstructionRequestRFP',component:WHConstructionRequestRFPComponent},
      { path: 'TechDeadStockReg', component: TechnicalDeadStockRegisterComponent },
      { path: 'AckRegister', component: AckRegisterComponent },
      {path:'HRDMoreinfo',component:HRDashboardMoreinfoComponent},
      //{ path: 'WHCReqLoanDetails', component: WHCLoanDetailsComponent },      
      { path: 'WHConstructionRequestRFP',component:WHConstructionRequestRFPComponent},
      { path: 'WarehouseConstructionPayment',component:WarehouseConstructionPaymentComponent},
      { path: 'VirtualInspection', component: VirtualInspectionComponent },
      {path:'LiticationModule',component:LiticationModuleComponent},
      {path:'LitigationMaster',component:LitigationmasterComponent},
      {path:'PaymentRequest',component:PaymentRequestComponent},
      {path:'PaymentResponse',component:PaymentResponseComponent},
      { path: 'InsuranceRegister', component: InsuranceRegisterComponent },
      {path:'LoginHistory',component:LoginHistoryComponent},
      { path: 'SRdashboard', component: SRDashboardComponent },
      { path: 'SRDMoreinfo', component: SRDashboardMoreinfoComponent },
      {path:'AttendanceRequestApprove',component:AttendanceApproveSheetComponent},
      {path:'WarehouseLandDetails',component:WarehouseLandDetailsComponent},
      {path:'ExistingStockEntryReg',component:ExistingStockEntryStatementComponent},
      {path:'YearlyInspectionSchedule',component:YearlyInspectionScheduleComponent},
      {path:'WarehouseComplex',component:WarehouseComplexComponent},
      {path:'VarietyWiseDailyTransactionReport',component:VarietyWiseDailyTransactionReportComponent},
      {path:'MonthlyBusinessReport',component:MonthlyBusinessReportComponent},
      {path:'InternalMovement',component:InternalMomentComponent},
      {path:'IssueCirculars',component:IssueCircularsComponent},
      {path:'PayrollMaster',component:PayrollMasterComponent},
      {path:'ChemicalManagement',component:ChemicalManagementComponent},
      {path:'BussinessReport',component:BusinessReportComponent},
      {path:'PANDMCheckList',component:AssetRegistrationComponent},
      {path:'ActualStockPosition',component:ActualStockPositionComponent},
      {path:'ChemicalReport',component:ChemicalReportComponent},
      {path:'SPED',component:SPEDComponent},
      {path:'PANDAPFORMS',component:PANDAPFORMSComponent},
      {path:'MonthlyConditionReport',component:MonthlyConditionReportComponent},
      {path:'HiredAndDehiredReport',component:HiredAndDehiredReportComponent},
      {path:'PorformaForHiredGodown',component:PorformaForHiredGodownComponent},
      {path:'ProformaForLetOutsAgreement',component:ProformaForLetOutsAgreementComponent},
      {path:'EmployeeAttendanceReport',component:EmployeeAttendanceReportComponent},
      {path:'PerformanceAppraisalReport',component:PerformanceAppraisalReportComponent},
      {path:'SelfAppraisalReport',component:SelfAppraisalReportComponent},
      {path:'MandQCReg',component:MANDQCReportsComponent},
      {path:'BandLReg',component:BandLReportsComponent},
      {path:'ChemicalReceiveIssue',component:ChemicalReceiveIssueComponent},

      {path:'IGAgreement',component:IGAgreementComponent},
      {path:'LWCCharges',component:LWChargesComponent},
      {path:'HGAgreement',component:HGAgreementComponent},
      {path:'GainAndLossReg',component:GainAndLossRegisterComponent},
      {path:'DeliveryOrder',component:DeliveryOrderComponent}, 
      {path:'CashReceipt',component:CashReceiptParticularsComponent}, 
      {path:'TokenUpdate',component:TokenUpdateComponent},
       {path:'MainDashboard',component:HeadOfficeDashboardComponent},
       {path:'FundsFlowStatement',component:FAFundsFlowDtatementComponent},
       {path:'WarehouseInsuranceDetails',component:WarehouseInsuranceDetailsComponent},
       {path:'AttendanceReport',component:AttendanceReportComponent},
       {path:'EnhDailyStockInsuranceReg',component:EnhancementDailyStockInsuranceComponent},
       {path:'HeadOfficeLeaveApproval',component:HeadOfficeLeaveApprovalComponent},
       {path:'RegionWiseReview',component:RegionWiseReviewComponent},
       {path:'ConferenceReports',component:ConferenceReportsComponent},
       {path:'IGRentPayment',component:IGRentPaymentComponent},
       {path:'PANDAReports',component:PandAReportsComponent},
       {path:'RejectionReg',component:RejectionRegisterComponent},
       {path:'AirChargingReg' , component:AirChargingRegisterComponent},
       {path:'Invoices' , component:InvoicesComponent},
       {path:'PendingTokenList',component:PendingTokenListComponent},
       {path:'AssetDeadstock',component:AssetDeadstockComponent},
       {path:'AEAttendanceReg',component:AEAttendanceComponent},
       {path:'FCICheck',component:FCICheckMemoComponent},
       {path:'BankLienReg',component:BankLienRegComponent},
       {path:'MISReport',component:MISReportComponent},
       {path:'FandAInvoice',component:FandAInvoiceComponent},
       {path:'DeadStockAnnualReport',component:DeadStockAnnualReportComponent},
       {path:'EmployeeImageApproval',component:EmployeeImageApprovalComponent},
       {path:'FinanceMaster',component:FinanceMasterComponent},
       {path:'EmpLeaveStat',component:EmpLeaveStatReportComponent},
       {path:'SeniorityEmpList',component:SeniorityEmpListComponent},
       {path:'LegCases',component:LegalCasesComponent},
       {path:'EmpImgReport',component:EmpImgReportComponent},
       {path:'Meetings',component:MeetingsComponent},
       {path:'ccl',component:CclbalanceComponent},
       {path:'IandE',component:INCandExpComponent},
       {path:'LegalCaseManagement',component:LegalCaseManagementComponent},
       {path:'TransferRequest',component:TransferRequestComponent},
       {path:'iTiNFORMATION',component:ItInformationComponent},
       {path:'Assetmanagement1',component:AssetmanagementnewComponent},
       {path: 'InvoicesSummary', component:InvoicesSummaryComponent},
       {path: 'InvoicesApproval', component:InvoicesApprovalComponent},
       {path: 'InvoicesStatement', component:invoicesStatementComponent},
       {path: 'GateInnew', component:DepositorReceiptInComponent},
       {path: 'ReceiptInFertilizer', component:receiptInFertilizerComponent},
       {path: 'AGAudit', component:AGAuditinformationComponent},
       {path: 'ReceiptOutFertilizer', component:receiptOutFertilizerComponent},
       {path: 'DepositorReceiptOut', component:DepositorReceiptOutComponent},
       {path: 'ReceiptInWagon', component:ReceiptInWagonMovementNComponent},
       {path: 'ReceiptInFarmerPrivate', component:ReceiptInFarmerPrivateComponent},
       {path: 'EnquiryReport', component:enquiryreportComponent},
       {path: 'empworklocation', component:empworklocationComponent},
       { path: 'Dailyworksheet', component: DailyworksheetComponent },
       { path: 'todolist', component: todolistComponent },
       { path: 'IandEReport', component: iandereportComponent },
       { path: 'DepositorUtilization', component:depositorutilizationComponent },
       { path: 'WarehouseWiseStorage', component:warehousewisestorageComponent },
       { path: 'tokendelrpt', component:tokendeletionreportComponent },
       { path: 'TokenIssueUpdate', component:TokenIssueUpdateComponent },
       { path: 'whpendingtokens', component:whpendingtokensComponent },
       { path: 'whtokensummary', component:whtokensummaryComponent },
       { path: 'depwiseinsdet', component:depwiseinsdetComponent },
       { path: 'depwiseinsexp', component:depwiseinsexpComponent },
       //{path: 'EnquiryReport', component:enquiryReportComponent},
       { path: 'permissionsopen', component:permissionsopenComponent },
       { path: 'storagechargespayment', component:StoraggeChargesPaymentComponent },
       { path: 'invgst', component:invgstComponent },
       { path: 'profilereport', component: ProfileReportComponent },
       { path: 'apwosdetails', component: ApwosTransactionDetailsComponent }
    ]
  },

  { path: 'Login', component: LoginComponent },

  { path: '*', redirectTo: '' },
  { path: '**', component: PagenotfoundComponent, pathMatch: 'full' },
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule { }