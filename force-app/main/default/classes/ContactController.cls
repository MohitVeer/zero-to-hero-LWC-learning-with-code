public with sharing class ContactController {
    @AuraEnabled(cacheable=true)
    public static List<Contact> getContactsList(){
        return [SELECT Id, Name, Title, Email, Phone FROM Contact];
    }
}