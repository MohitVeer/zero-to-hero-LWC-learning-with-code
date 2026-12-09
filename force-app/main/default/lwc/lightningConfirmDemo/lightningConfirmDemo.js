import { LightningElement } from 'lwc';
import LightningConfirm from 'lightning/confirm';

export default class LightningConfirmDemo extends LightningElement {
    async handleClick(){
        const result = await LightningConfirm.open({
                message: 'Would you like to refresh the page?',
                label: 'Are you sure?',
                theme: 'success',
                // variant: 'headerless',
                // confirmLabel: 'Yes',
                // cancelLabel: 'No',
            })
            // on click of ok button, result will be true else it will be false
            console.log(result);
            if(result){
                // window.location.reload()
                location.reload()
            }
        }
}