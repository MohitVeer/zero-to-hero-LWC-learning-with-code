import { LightningElement, wire, api } from 'lwc';
import { getRelatedListRecords } from 'lightning/uiRelatedListApi';

export default class GetRelatedListRecordsDemo extends LightningElement {
    @api recordId
    relatedList
    @wire(getRelatedListRecords,{
        parentRecordId: '001g5000006wxPJAAY',
        relatedListId: 'Contacts',
        fields: ['Contact.Id','Contact.Name','Contact.Title','Contact.Phone','Contact.Email'],
        // optionalFields: ['Contact.Account.Name','Contact.Account.Phone','Contact.Account.Industry'],
        // sortBy: 'Contact.Name',
        // sortByDirection: 'ASC',
        // pageSize: 10,
    })listRecordHandler({data,error}){
        if(data){
            // console.log('data',data);
            this.relatedList = data.records;
        }
        if(error){
            console.log('error',error);
        }
    }
}