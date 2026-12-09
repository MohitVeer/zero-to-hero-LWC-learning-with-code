import { LightningElement, wire, api } from 'lwc';
import { getRelatedListInfo } from 'lightning/uiRelatedListApi';

export default class GetRelatedListInfoDemo extends LightningElement {
    @api recordId
    relatedListInfo
    @wire(getRelatedListInfo,{
        parentObjectApiName:'Account', // this is an API name of a parent object that you want to get related list for
        relatedListId:'Contacts', // API name of a related list object such as Contacts, Opportunities, or Cases
        //recordTypeId: ''//Optional
    })listInfoHandler({data,error}){
        if(data){
            // console.log('data',data);
            this.relatedListInfo = data.displayColumns ;
        }
        if(error){
            console.log('error',error);
        }
    }
}