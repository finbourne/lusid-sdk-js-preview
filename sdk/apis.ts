import {AborApi} from './api/aborApi';
import {AborConfigurationApi} from './api/aborConfigurationApi';
import {AddressKeyAliasApi} from './api/addressKeyAliasApi';
import {AddressKeyDefinitionApi} from './api/addressKeyDefinitionApi';
import {AggregatedReturnsApi} from './api/aggregatedReturnsApi';
import {AggregationApi} from './api/aggregationApi';
import {AllocationEventsApi} from './api/allocationEventsApi';
import {AllocationMapsApi} from './api/allocationMapsApi';
import {AllocationsApi} from './api/allocationsApi';
import {AmortisationRuleSetsApi} from './api/amortisationRuleSetsApi';
import {ApplicationMetadataApi} from './api/applicationMetadataApi';
import {BlocksApi} from './api/blocksApi';
import {CalendarsApi} from './api/calendarsApi';
import {ChartOfAccountsApi} from './api/chartOfAccountsApi';
import {CheckDefinitionsApi} from './api/checkDefinitionsApi';
import {CollateralAgreementsApi} from './api/collateralAgreementsApi';
import {CollateralApi} from './api/collateralApi';
import {ComplexMarketDataApi} from './api/complexMarketDataApi';
import {ComplianceApi} from './api/complianceApi';
import {CompositePortfoliosApi} from './api/compositePortfoliosApi';
import {ConfigurationRecipeApi} from './api/configurationRecipeApi';
import {ConventionsApi} from './api/conventionsApi';
import {CorporateActionSourcesApi} from './api/corporateActionSourcesApi';
import {CounterpartiesApi} from './api/counterpartiesApi';
import {CurrencyGroupsApi} from './api/currencyGroupsApi';
import {CustomDataModelsApi} from './api/customDataModelsApi';
import {CustomEntitiesApi} from './api/customEntitiesApi';
import {CustomEntityDefinitionsApi} from './api/customEntityDefinitionsApi';
import {CustomEntityTypesApi} from './api/customEntityTypesApi';
import {CutLabelDefinitionsApi} from './api/cutLabelDefinitionsApi';
import {DataTypesApi} from './api/dataTypesApi';
import {DeemedDisposalDefinitionsApi} from './api/deemedDisposalDefinitionsApi';
import {DerivedTransactionPortfoliosApi} from './api/derivedTransactionPortfoliosApi';
import {EligibleCollateralSchedulesApi} from './api/eligibleCollateralSchedulesApi';
import {EntitiesApi} from './api/entitiesApi';
import {EntityResolversApi} from './api/entityResolversApi';
import {ExecutionsApi} from './api/executionsApi';
import {ExpressionsApi} from './api/expressionsApi';
import {FeeTypesApi} from './api/feeTypesApi';
import {FundConfigurationApi} from './api/fundConfigurationApi';
import {FundsApi} from './api/fundsApi';
import {FundStructuresApi} from './api/fundStructuresApi';
import {FundValuationTemplatesApi} from './api/fundValuationTemplatesApi';
import {GroupReconciliationsApi} from './api/groupReconciliationsApi';
import {IdentifierDefinitionsApi} from './api/identifierDefinitionsApi';
import {InstrumentEventsApi} from './api/instrumentEventsApi';
import {InstrumentEventTypesApi} from './api/instrumentEventTypesApi';
import {InstrumentsApi} from './api/instrumentsApi';
import {InvestmentAccountsApi} from './api/investmentAccountsApi';
import {InvestorRecordsApi} from './api/investorRecordsApi';
import {LegacyComplianceApi} from './api/legacyComplianceApi';
import {LegalEntitiesApi} from './api/legalEntitiesApi';
import {MarketDataFieldConfigurationApi} from './api/marketDataFieldConfigurationApi';
import {OrderGraphApi} from './api/orderGraphApi';
import {OrderInstructionsApi} from './api/orderInstructionsApi';
import {OrderManagementApi} from './api/orderManagementApi';
import {OrdersApi} from './api/ordersApi';
import {PackagesApi} from './api/packagesApi';
import {ParticipationsApi} from './api/participationsApi';
import {PaymentInstructionsApi} from './api/paymentInstructionsApi';
import {PersonsApi} from './api/personsApi';
import {PlacementsApi} from './api/placementsApi';
import {PortfolioGroupsApi} from './api/portfolioGroupsApi';
import {PortfoliosApi} from './api/portfoliosApi';
import {ProcessingGroupApi} from './api/processingGroupApi';
import {PropertyDefinitionsApi} from './api/propertyDefinitionsApi';
import {QueryableKeysApi} from './api/queryableKeysApi';
import {QuotesApi} from './api/quotesApi';
import {ReconciliationsApi} from './api/reconciliationsApi';
import {RecsApi} from './api/recsApi';
import {ReferenceListsApi} from './api/referenceListsApi';
import {ReferencePortfolioApi} from './api/referencePortfolioApi';
import {RelationalDatasetDefinitionApi} from './api/relationalDatasetDefinitionApi';
import {RelationalDatasetsApi} from './api/relationalDatasetsApi';
import {RelationDefinitionsApi} from './api/relationDefinitionsApi';
import {RelationsApi} from './api/relationsApi';
import {RelationshipDefinitionsApi} from './api/relationshipDefinitionsApi';
import {RelationshipsApi} from './api/relationshipsApi';
import {ResourceRecordApi} from './api/resourceRecordApi';
import {ScenariosApi} from './api/scenariosApi';
import {SchemasApi} from './api/schemasApi';
import {ScopesApi} from './api/scopesApi';
import {ScriptedTranslationApi} from './api/scriptedTranslationApi';
import {SearchApi} from './api/searchApi';
import {SequencesApi} from './api/sequencesApi';
import {SettlementActivityApi} from './api/settlementActivityApi';
import {SimplePositionPortfoliosApi} from './api/simplePositionPortfoliosApi';
import {StagedModificationsApi} from './api/stagedModificationsApi';
import {StagingRuleSetApi} from './api/stagingRuleSetApi';
import {StructuredResultDataApi} from './api/structuredResultDataApi';
import {SubscriptionsApi} from './api/subscriptionsApi';
import {SystemConfigurationApi} from './api/systemConfigurationApi';
import {TaxClassificationsApi} from './api/taxClassificationsApi';
import {TaxpayerScopesApi} from './api/taxpayerScopesApi';
import {TaxRuleSetsApi} from './api/taxRuleSetsApi';
import {TimelinesApi} from './api/timelinesApi';
import {TransactionConfigurationApi} from './api/transactionConfigurationApi';
import {TransactionFeesApi} from './api/transactionFeesApi';
import {TransactionFeeTypesApi} from './api/transactionFeeTypesApi';
import {TransactionPortfoliosApi} from './api/transactionPortfoliosApi';
import {TransferAgencyApi} from './api/transferAgencyApi';
import {TransfersApi} from './api/transfersApi';
import {TranslationApi} from './api/translationApi';
import {WithholdingTaxApi} from './api/withholdingTaxApi';
import {WorkspaceApi} from './api/workspaceApi';

export class Api {
    public abor:  AborApi
    public aborConfiguration:  AborConfigurationApi
    public addressKeyAlias:  AddressKeyAliasApi
    public addressKeyDefinition:  AddressKeyDefinitionApi
    public aggregatedReturns:  AggregatedReturnsApi
    public aggregation:  AggregationApi
    public allocationEvents:  AllocationEventsApi
    public allocationMaps:  AllocationMapsApi
    public allocations:  AllocationsApi
    public amortisationRuleSets:  AmortisationRuleSetsApi
    public applicationMetadata:  ApplicationMetadataApi
    public blocks:  BlocksApi
    public calendars:  CalendarsApi
    public chartOfAccounts:  ChartOfAccountsApi
    public checkDefinitions:  CheckDefinitionsApi
    public collateralAgreements:  CollateralAgreementsApi
    public collateral:  CollateralApi
    public complexMarketData:  ComplexMarketDataApi
    public compliance:  ComplianceApi
    public compositePortfolios:  CompositePortfoliosApi
    public configurationRecipe:  ConfigurationRecipeApi
    public conventions:  ConventionsApi
    public corporateActionSources:  CorporateActionSourcesApi
    public counterparties:  CounterpartiesApi
    public currencyGroups:  CurrencyGroupsApi
    public customDataModels:  CustomDataModelsApi
    public customEntities:  CustomEntitiesApi
    public customEntityDefinitions:  CustomEntityDefinitionsApi
    public customEntityTypes:  CustomEntityTypesApi
    public cutLabelDefinitions:  CutLabelDefinitionsApi
    public dataTypes:  DataTypesApi
    public deemedDisposalDefinitions:  DeemedDisposalDefinitionsApi
    public derivedTransactionPortfolios:  DerivedTransactionPortfoliosApi
    public eligibleCollateralSchedules:  EligibleCollateralSchedulesApi
    public entities:  EntitiesApi
    public entityResolvers:  EntityResolversApi
    public executions:  ExecutionsApi
    public expressions:  ExpressionsApi
    public feeTypes:  FeeTypesApi
    public fundConfiguration:  FundConfigurationApi
    public funds:  FundsApi
    public fundStructures:  FundStructuresApi
    public fundValuationTemplates:  FundValuationTemplatesApi
    public groupReconciliations:  GroupReconciliationsApi
    public identifierDefinitions:  IdentifierDefinitionsApi
    public instrumentEvents:  InstrumentEventsApi
    public instrumentEventTypes:  InstrumentEventTypesApi
    public instruments:  InstrumentsApi
    public investmentAccounts:  InvestmentAccountsApi
    public investorRecords:  InvestorRecordsApi
    public legacyCompliance:  LegacyComplianceApi
    public legalEntities:  LegalEntitiesApi
    public marketDataFieldConfiguration:  MarketDataFieldConfigurationApi
    public orderGraph:  OrderGraphApi
    public orderInstructions:  OrderInstructionsApi
    public orderManagement:  OrderManagementApi
    public orders:  OrdersApi
    public packages:  PackagesApi
    public participations:  ParticipationsApi
    public paymentInstructions:  PaymentInstructionsApi
    public persons:  PersonsApi
    public placements:  PlacementsApi
    public portfolioGroups:  PortfolioGroupsApi
    public portfolios:  PortfoliosApi
    public processingGroup:  ProcessingGroupApi
    public propertyDefinitions:  PropertyDefinitionsApi
    public queryableKeys:  QueryableKeysApi
    public quotes:  QuotesApi
    public reconciliations:  ReconciliationsApi
    public recs:  RecsApi
    public referenceLists:  ReferenceListsApi
    public referencePortfolio:  ReferencePortfolioApi
    public relationalDatasetDefinition:  RelationalDatasetDefinitionApi
    public relationalDatasets:  RelationalDatasetsApi
    public relationDefinitions:  RelationDefinitionsApi
    public relations:  RelationsApi
    public relationshipDefinitions:  RelationshipDefinitionsApi
    public relationships:  RelationshipsApi
    public resourceRecord:  ResourceRecordApi
    public scenarios:  ScenariosApi
    public schemas:  SchemasApi
    public scopes:  ScopesApi
    public scriptedTranslation:  ScriptedTranslationApi
    public search:  SearchApi
    public sequences:  SequencesApi
    public settlementActivity:  SettlementActivityApi
    public simplePositionPortfolios:  SimplePositionPortfoliosApi
    public stagedModifications:  StagedModificationsApi
    public stagingRuleSet:  StagingRuleSetApi
    public structuredResultData:  StructuredResultDataApi
    public subscriptions:  SubscriptionsApi
    public systemConfiguration:  SystemConfigurationApi
    public taxClassifications:  TaxClassificationsApi
    public taxpayerScopes:  TaxpayerScopesApi
    public taxRuleSets:  TaxRuleSetsApi
    public timelines:  TimelinesApi
    public transactionConfiguration:  TransactionConfigurationApi
    public transactionFees:  TransactionFeesApi
    public transactionFeeTypes:  TransactionFeeTypesApi
    public transactionPortfolios:  TransactionPortfoliosApi
    public transferAgency:  TransferAgencyApi
    public transfers:  TransfersApi
    public translation:  TranslationApi
    public withholdingTax:  WithholdingTaxApi
    public workspace:  WorkspaceApi
}
