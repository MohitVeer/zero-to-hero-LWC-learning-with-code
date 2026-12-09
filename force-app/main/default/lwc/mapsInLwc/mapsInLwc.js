import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/MapControllerLwc.getAccounts';

export default class MapsInLwc extends LightningElement {
    mapMarkers = []
    markersTitle = 'Accounts Location'

    @wire(getAccounts)
    wireHandler({data, error}){
        if(data){
            console.log(data)
            this.formatResponse(data)
        }
        if(error){
            console.error(error)
        }
    }

    formatResponse(data){
        this.mapMarkers = data.map(item=>{
            return{
                location: {
                    Street: item.BillingStreet || '',
                    City: item.BillingCity || '',
                    State: item.BillingState || '',
                    Country: item.BillingCountry || '',
                    PostalCode: item.BillingPostalCode || ''
                },
                icon: 'utility:salesforce1',
                title: item.Name,
                description: item.description,
                value: item.Name
            }
        })
        this.selectedMarker = this.mapMarkers.length && this.mapMarkers[0].value
    }

    handleMarkerSelect(event){
        this.selectedMarker = event.detail.selectedMarkerValue
    }

}