import { LightningElement, wire } from 'lwc';
import {getRelatedListCount} from 'lightning/uiRelatedListApi'

export default class GetRelatedListCountDemo extends LightningElement {
    relatedData
    @wire(getRelatedListCount,{
        parentRecordId:'001g5000006wxPJAAY', // The Id of the parent record that you want to get ralated list count for
        relatedListId: 'Contacts' // The API name of a related list object such as Contacts, Opportunities, or Cases
    })
    listCountHandler({data,error}){
        if(data){
            // console.log('data',data);
            this.relatedData = data;
        }
        if(error){
            console.log('error',error);
        }
    }
}