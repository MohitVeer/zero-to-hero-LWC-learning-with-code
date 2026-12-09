import { LightningElement } from 'lwc';

export default class C2pParentComponent extends LightningElement {
    showModal = false;
    message;
    handleClick(){
        this.showModal = true;
    }

    closeHandler(event){
        this.message = event.detail.msg;
        this.showModal = false;
    }
}