import { LightningElement, wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';
import ID from '@salesforce/user/Id';

import NAME_FIELD from "@salesforce/schema/User.Name";
import EMAIL_FIELD from "@salesforce/schema/User.Email";

/** In Javascript if you key & value is same you dont need to define in again & again */

const fields = [NAME_FIELD, EMAIL_FIELD]
export default class WireDemoUserDetails extends LightningElement {
    userId = ID;
    userDetails
    // 005g5000002kdHUAAY

    /** Wire Syntax */
    // @wire(adapterInfo, {adapterConfig})
    // propertyOrFunction;

    /** Wire using function */
    @wire(getRecord, {recordId: '005g5000002kdHUAAY', fields:[NAME_FIELD, EMAIL_FIELD]})

    userDetailsHandler({data, error}){
        console.log(data);
        if(data){
            this.userDetails = data.fields
        }
        if(error){
            console.error(`This is the ${error}`);
        }
    }

    /** Wire using property */
    // @wire(getRecord, {recordId: '005g5000002kdHUAAY', fields:['User.Name', 'User.Email']})
    // @wire(getRecord, {recordId: '005g5000002kdHUAAY', fields:fields})
    // @wire(getRecord, {recordId: '005g5000002kdHUAAY', fields})
    @wire(getRecord, {recordId: '$userId', fields})
    userDetailProperty;

    
}