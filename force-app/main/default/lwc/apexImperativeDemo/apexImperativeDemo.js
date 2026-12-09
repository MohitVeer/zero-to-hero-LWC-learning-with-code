import { LightningElement, wire } from 'lwc';
import getAccountList from '@salesforce/apex/AccountController.getAccountList'

export default class ApexImperativeDemo extends LightningElement {
    acounts
    handleClick(){
        getAccountList().then((result)=>{
            console.log('Accounts Apex Imperative: ', result);
            this.acounts = result;
        })
        .catch((error)=>{
            console.error('Error: ', error);
        })
    }
}