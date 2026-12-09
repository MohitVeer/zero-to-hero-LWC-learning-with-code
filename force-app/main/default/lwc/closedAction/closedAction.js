import { LightningElement, api, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { updateRecord, getRecord } from 'lightning/uiRecordApi';

import STAGE_NAME_FIELD from '@salesforce/schema/Opportunity.StageName';
import ID_FIELD from '@salesforce/schema/Opportunity.Id';

export default class ClosedAction extends LightningElement {
    @api recordId;

    stageName;

    @wire(getRecord, { recordId: '$recordId', fields: [STAGE_NAME_FIELD] })
    opportunity;

    @api
    invoke() {
        const currentStage = this.opportunity?.data?.fields?.StageName?.value;

        if (!currentStage) {
            this.showToast('Error', 'Unable to fetch Opportunity stage.', 'error');
            return;
        }

        if (currentStage === 'Closed Won' || currentStage === 'Closed Lost') {
            this.showToast('Info', 'Opportunity is already closed.', 'warning');
            return;
        }

        const fields = {};
        fields[ID_FIELD.fieldApiName] = this.recordId;
        fields[STAGE_NAME_FIELD.fieldApiName] = 'Closed Won';

        updateRecord({ fields })
            .then(() => {
                this.showToast('Success', 'Opportunity closed successfully.', 'success');
            })
            .catch(error => {
                this.showToast('Error', error.body?.message, 'error');
            });
    }

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({
                title,
                message,
                variant
            })
        );
    }

    /** Short version but minimal without scope 
    @api recordId
    @api invoke(){
        const fields = {}
        fields[ID_FIELD.fieldApiName] = this.recordId
        fields[STAGE_NAME_FIELD.fieldApiName] = 'Closed'
        const recordInput = {fields}
        updateRecord(recordInput).then(()=>{
            this.showToast("Success!!", "Opportunity closed successfully", "success")
        }).catch(error=>{
            this.showToast("Error!!", error.message, "error")
        })
    }

    showToast(title, message, variant){
        this.dispatchEvent(new ShowToastEvent({
            title,
            message,
            variant
        }))
    }
    */

}


