import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation'
export default class NavigateToLwc extends NavigationMixin(LightningElement) {
    navigateToWebPage() {
        var definition = {
            componentDef: "c:navigateToLwcTarget",
            attributes: {
                recordId: '8787877234834'
            }
        }
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: 'one/one.app#' + btoa(JSON.stringify(definition))
            }
        });
    }
}