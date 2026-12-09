public with sharing class AccountController {
    @AuraEnabled(cacheable = true)
    public static List<Account> getAccountList(){
        return [SELECT Id, Name, Type, Industry, AnnualRevenue from Account limit 5];
    }

    @AuraEnabled(cacheable = true)
    public static List<Account> filterAccountType(String type){
        return [SELECT Id, Name, Type from Account where Type = :type limit 5];
    }

    @AuraEnabled(cacheable = true)
    public static List<Account> findAccounts(String searchKey){
        String key = '%' + searchKey + '%';
        return [SELECT Id, Name, Type, Industry from Account WHERE Name LIKE :key limit 5];
    }
}