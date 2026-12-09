import { LightningElement, wire, api } from 'lwc';
import { getRecord, getFieldValue, getFieldDisplayValue } from 'lightning/uiRecordApi';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import OWNER_FIELD from '@salesforce/schema/Account.Owner.Name';
import ANNUALREVENUE_FIELD from '@salesforce/schema/Account.AnnualRevenue';

const fields = [NAME_FIELD, OWNER_FIELD, ANNUALREVENUE_FIELD]

export default class GetRecordDemo extends LightningElement {
    name
    owner
    annualRevenue
    @api recordId; // This will be set when the component is used in a record context

    /** Using getRecord adapter without Layout */
    @wire(getRecord, { recordId: '$recordId', fields: fields })

    /** Using getRecord adapter with Layout */
    // @wire(getRecord, { recordId: '$recordId', layoutTypes: ['Full'], modes: ['View'] })

    accountHandler({ data, error }) {
        if (data) {
            console.log("Account Record Data:", data);

            /** Using getFieldValue to extract field values */
            this.name = getFieldValue(data, NAME_FIELD);
            this.owner = getFieldValue(data, OWNER_FIELD);
            this.annualRevenue = getFieldDisplayValue(data, ANNUALREVENUE_FIELD);

            /** Alternatively, you can directly access the field values as shown below */ 
            // this.name = data.fields.Name.displayValue ? data.fields.Name.displayValue : data.fields.Name.value
            // this.owner = data.fields.Owner.displayValue ? data.fields.Owner.displayValue : data.fields.Owner.value
            // this.annualRevenue = data.fields.AnnualRevenue.displayValue ? data.fields.AnnualRevenue.displayValue : data.fields.AnnualRevenue.value
        }
        if (error) {
            console.error("Error fetching account record:", error);
        }
    }
}