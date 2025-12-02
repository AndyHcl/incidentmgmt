using sap.capire.incidents as my from '../db/schema';

/**
 * Service used by the support personell
node_modules */
 service ProcessorService {
    entity Entity as projection on my.Incidents;
    @readonly
    entity Customers as projection on my.Customers;
 }
 annotate ProcessorService.Entity with @odata.draft.enabled;
 

 /**
  * Service used by Administrators to manage customers and incidents
  */
  Service AdminService{
   entity Customers as projection on my.Customers;
   entity Incidents as projection on my.Incidents;
  }