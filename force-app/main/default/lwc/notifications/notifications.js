import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class Notifications extends LightningElement {

    showToast(title, message, variant){
        const event = new ShowToastEvent({
            title, message, variant,
            messageData: [
                "salesforce", {
                    url: 'https://www.salesforce.com',
                    label: 'check it out'
                }
            ], mode: 'pester'
        })
        this.dispatchEvent(event);
    }

    showSuccessToast(){
        this.showToast("Success!!", "{0} Account Created Successfully. Please {1}", "success")
    }

    showErrorToast(){
        this.showToast("Error!!", "Account Creation failed.", "error", )
    }

    showWarningToast(){
        this.showToast("Warning!!", "Account Directory is down.", "warning")
    }

    showInfoToast(){
        this.showToast("Information!!", "Account creation need data.", "info")
    }

    // showSuccessToast() {
    //     const event = new ShowToastEvent({
    //         title: 'Success!!',
    //         message: 'Account created successfully.',
    //         variant: 'success',
    //         mode: 'dismissable', // Automatically dismisses after a few seconds
    //     });
    //     this.dispatchEvent(event);
    // }
    // showErrorToast() {
    //     const event = new ShowToastEvent({
    //         title: 'Error!!',
    //         message: 'An error occurred while creating the account.',
    //         variant: 'error',
    //         mode: 'sticky', // Keeps the toast visible until the user dismisses it
    //     });
    //     this.dispatchEvent(event);
    // }
    // showWarningToast() {
    //     const event = new ShowToastEvent({
    //         title: 'Warning!!',
    //         message: 'This is a warning message.',
    //         variant: 'warning',
    //             mode: 'pester', // Stays on the screen until dismissed, but allows multiple to stack
    //     });
    //     this.dispatchEvent(event);
    // }
    // showInfoToast() {
    //     const event = new ShowToastEvent({
    //         title: 'Info!!',
    //         message: 'This is an informational message.',
    //         variant: 'info',
    //     });
    //     this.dispatchEvent(event);
    // }
}