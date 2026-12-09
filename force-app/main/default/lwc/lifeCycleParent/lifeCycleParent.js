import { LightningElement } from 'lwc';

export default class LifeCycleParent extends LightningElement {
    isChildVisible = false;
   buttonLabel  = 'Show Child';
    handleClick(){
        this.isChildVisible = !this.isChildVisible;
        this.buttonLabel = this.isChildVisible ? 'Hide Child' : 'Show Child';
    }
    
    constructor(){
        super();
        console.log('Parent Constructor Called');
    }
    connectedCallback(){
        console.log('Parent connectedCallback called');
    }
    renderedCallback(){
        console.log('Parent renderedCallback called');
    }
    errorCallback(error, stack){
        console.log('Parent errorCallback called');
        console.log(error.message);
        console.log(stack);
    }
   
}