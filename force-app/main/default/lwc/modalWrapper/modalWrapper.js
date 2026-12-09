import { LightningElement } from 'lwc';

export default class ModalWrapper extends LightningElement {
    isOpen = false
    isOpenSecond = false
    
    openModal(){
        console.log("Button Clicke");
        this.isOpen = true
    }
    
    closeHandler() {
        this.isOpen = false
    }
    
    openSecondModal(){
        this.isOpenSecond = true
    }
    
    secondCloseHandler() {
        this.isOpenSecond = false
    }
}