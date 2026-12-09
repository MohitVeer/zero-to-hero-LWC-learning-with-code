import { LightningElement, wire , api} from 'lwc';
import { getRecordUi, getRecord } from 'lightning/uiRecordApi';

export default class GetRecordUiDemo extends LightningElement {
    formFields = [
        {fieldName : 'AccountNumber', "label" : 'Account Number'},
        {fieldName : 'AnnualRevenue', "label" : 'Annual Revenue'},
        {fieldName : 'Name', "label" : 'Name'},
        {fieldName : 'Phone', "label" : 'Phone'},
        {fieldName : 'Industry', "label" : 'Industry    '},
    ]
    @api recordId
    @wire(getRecordUi, { recordIds: '$recordId', layoutTypes: ['Full'], modes: ['Edit'] })
    recordUiHandler({ data, error }) {
        if (data) {
            console.log('Record UI Data:', data);
            this.formFields = this.formFields.map(item=>{
                return {...item, value : data.records[this.recordId].fields[item.fieldName].value}
            })
        }
        if (error) {
            console.error('Error fetching Record UI:', error);
        }
    }
}