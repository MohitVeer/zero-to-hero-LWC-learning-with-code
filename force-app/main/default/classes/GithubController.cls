public with sharing class GithubController {

    @AuraEnabled(cacheable=true)
    public static String getGithubUser(String userName) {

        HttpRequest req = new HttpRequest();
        req.setEndpoint('callout:GitHub_API/users/' + userName);
        req.setMethod('GET');
        req.setHeader('User-Agent', 'Salesforce');

        Http http = new Http();
        HttpResponse res = http.send(req);

        System.debug('Status Code: ' + res.getStatusCode());
        System.debug('Response Body: ' + res.getBody());

        return res.getBody(); // remove exception temporarily
    }
}