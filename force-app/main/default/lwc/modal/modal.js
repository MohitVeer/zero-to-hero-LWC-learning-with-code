import { LightningElement } from 'lwc';

export default class Modal extends LightningElement {
    closeModal(){
        this.dispatchEvent(new CustomEvent('close'));
    }

    handleSlotFooterChange(){
        const footerElem = this.template.querySelector('.slds-modal__footer')
        if(footerElem){
            footerElem.classList.remove('slds-hide');
        }
    }

    handleSlotHeaderChange(){
        const headerElem = this.template.querySelector('.slds-modal__header')
        if(headerElem){
            headerElem.classList.remove('remove__header');
        }
    }
}