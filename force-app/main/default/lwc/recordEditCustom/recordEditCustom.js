import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import ACCOUNT_OBJECT from '@salesforce/schema/Account'

export default class RecordEditCustom extends LightningElement {
    objectName = ACCOUNT_OBJECT

    inputValue = '';
    handleChange(event){
        this.inputValue = event.target.value;
    }

    successHandler(event){
        const toastEvent = new ShowToastEvent({
            title:"Account created",
            message:"Record ID: "+ event.detail.id,
            variant:"success"
        })
        this.dispatchEvent(toastEvent)
    }

    errorHandler(event){
        const toastEvent = new ShowToastEvent({
            title:"Error creating account",
            message:"An error occurred while creating the account. Please try again.",
            variant:"error"
        })
        this.dispatchEvent(toastEvent)
    }


    handleSubmit(event){
        event.preventDefault();
        const inputCmp = this.template.querySelector('lightning-input');
        const value = inputCmp.value
        if(!value.includes('test')){
            inputCmp.setCustomValidity('Name Should contain "test"');
        } else {
            inputCmp.setCustomValidity('');
            const fields = event.detail.fields
            fields.Name = value
            // inputCmp.reportValidity();
            this.template.querySelector('lightning-record-edit-form').submit(fields);
        }
        inputCmp.reportValidity();
    }
}