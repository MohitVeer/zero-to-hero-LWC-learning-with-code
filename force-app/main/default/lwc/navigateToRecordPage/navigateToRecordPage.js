import { LightningElement } from 'lwc';
import { NavigationMixin} from 'lightning/navigation'
export default class NavigateToRecordPage extends NavigationMixin(LightningElement) {
    recordViewMode(){
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes:{
                recordId: '003g5000002xYPZAA2',
                objectApiName: 'Contact',
                actionName: 'view'
            }
        })
    }

      recordEditMode(){
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes:{
                recordId: '003g5000002xYPZAA2',
                objectApiName: 'Contact',
                actionName: 'edit'
            }
        })
    }
}