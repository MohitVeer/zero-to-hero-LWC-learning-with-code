public with sharing class AccountContact {
    @AuraEnabled(cacheable=true)
    public static List<Account> allAccountWithContact(){
        return [SELECT Id, Name, Phone, Website, 
                (SELECT Id, Name, Email, Phone FROM Contacts)
                FROM Account LIMIT 10];
    }
}