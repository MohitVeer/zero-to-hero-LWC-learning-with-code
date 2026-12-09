import { LightningElement, wire } from 'lwc';
import { getNavItems } from 'lightning/uiAppsApi';
export default class GetNavItemsDemo extends LightningElement {
    result
    @wire(getNavItems,{ navItemsName: ['standard-Account'] ,pageSize: 10})

    navItemsHandler({data}){
        if(data){
            console.log('Navigation Items:', data);
            this.result = data.navItems[0] 
        }
    }
}