import { LightningElement, wire } from 'lwc';
import getAccountList from '@salesforce/apex/AccountController.getAccountList'

const COLUMNS = [
    { label: 'Id', fieldName: 'Id' },
    { label: 'Name', fieldName: 'Name' },
    { label: 'Type', fieldName: 'Type' },
    { label: 'Industry', fieldName: 'Industry' },
    { label: 'Annual Revenue', fieldName: 'AnnualRevenue', type: 'currency'}
];

export default class ApexWireDemo extends LightningElement {
    accountList
    columns = COLUMNS;
    
    @wire(getAccountList)
    accounts

    @wire(getAccountList)
    accountsHandler({data, error}){
        if(data){
            console.log('Accounts: ', data);
            this.accountList = data.map(item=>{
                let newType = item.Type === 'Customer - Channel' ? 'Channel' : item.Type === 'Customer - Direct' ? 'Direct' : 'NA';
                return {...item, newType};
            })
        }
        if(error){
            console.error('Error: ', error);
        }
    }

}