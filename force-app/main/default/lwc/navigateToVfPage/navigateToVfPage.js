import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class NavigateToVfPage extends NavigationMixin(LightningElement) {
    navigateToVisualforcePage() {
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes:{
                url: '/apex/navigateVf'
            }
        }).then(generatedUrl => {
            console.log(generatedUrl);
            window.open(generatedUrl, '_blank');
        }).catch(error => {
            console.log(error);
        });
    }
}