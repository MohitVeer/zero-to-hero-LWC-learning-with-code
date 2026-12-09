import { LightningElement, wire } from 'lwc';
import { getListUi } from 'lightning/uiListApi';
import CONTACT_OBJECT from '@salesforce/schema/Contact';
import TITLE_FIELD from '@salesforce/schema/Contact.Title';

export default class GetListUiDemo extends LightningElement {
    contacts = []
    pageToken = null
    nextPageToken = null
    previousPageToken = null
    
    /** Using getListUi adapter to fetch list view details */
    @wire(getListUi, { objectApiName: CONTACT_OBJECT, listViewApiName: 'AllContacts', pageSize: 10, sortBy : TITLE_FIELD, pageToken: '$pageToken' })

    listViewHandler({ data, error }) {
        if(data){
            console.log('List View Details:', data);
            this.contacts = data.records.records
            this.nextPageToken = data.records.nextPageToken
            this.previousPageToken = data.records.previousPageToken
        }
        if(error){
            console.error('Error fetching list view details:', error);
        }
    }

    get isPreviousDisabled() {
        return !this.previousPageToken;
    }

    get isNextDisabled() {
        return !this.nextPageToken;
    }

    handlePrevious() {
        if (this.previousPageToken) {
            this.pageToken = this.previousPageToken;
            this.currentPage--;
        }
    }

    handleNext() {
        if (this.nextPageToken) {
            this.pageToken = this.nextPageToken;
            this.currentPage++;
        }
    }
}