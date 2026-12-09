import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

import CONTACT_OBJECT from '@salesforce/schema/Contact'
import TITLE_FIELD from '@salesforce/schema/Contact.Title'
import NAME_FIELD from '@salesforce/schema/Contact.Name'
import ACCOUNTID_FIELD from '@salesforce/schema/Contact.AccountId'
import EMAIL_FIELD from '@salesforce/schema/Contact.Email'
import PHONE_FIELD from '@salesforce/schema/Contact.Phone'

export default class RecordEditFormDemo extends LightningElement {
    objectName = CONTACT_OBJECT
    fieldList = {
        titleField: TITLE_FIELD,
        nameField: NAME_FIELD,
        accountIdField: ACCOUNTID_FIELD,
        emailField: EMAIL_FIELD,
        phoneField: PHONE_FIELD
    }

    showToast(title, message, variant){
        const event = new ShowToastEvent({
            title, message, variant
        })
        this.dispatchEvent(event);
    }

    successHandler(event){ 
        console.log(event.detail.id)
        this.showToast("Success!!", "Contact Created Successfully. Record ID: "+event.detail.id, "success")
    }

    errorHandler(event){
        console.log(event.detail)
        this.showToast("Error!!", "Contact Creation Failed. Error: "+event.detail.message, "error")
    }

    handleReset(){
        this.showToast("Reset!!", "Contact Reset Successfully.", "info")
        const inputFields = this.template.querySelectorAll('lightning-input-field');
        if(inputFields){
            inputFields.forEach(field => field.reset());
            // Array.from(inputFields).forEach(field => {
            //     field.reset()
            // });
        }
    }
}