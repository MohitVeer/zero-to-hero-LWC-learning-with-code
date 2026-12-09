import { LightningElement, wire } from 'lwc';
import {getRelatedListsInfo} from 'lightning/uiRelatedListApi';

export default class GetRelatedListInfo extends LightningElement {
    relatedData
    @wire(getRelatedListsInfo, {parentObjectApiName:'Account'})
    listInfoHandler({data, error}){
        if(data){
            // console.log("heienfi", JSON.stringify(data))
            this.relatedData = data.relatedLists
        }
        if(error){
        console.error(error)
        }
    }
}