import { LightningElement } from 'lwc';

export default class C2pModalComponent extends LightningElement {
    closeHandler(){
        const closeModal = new CustomEvent('close',{
            // detail: 'Modal Closed'
            detail: {
                msg : 'Modal Closed'
            }
        });
        this.dispatchEvent(closeModal);
    }
}