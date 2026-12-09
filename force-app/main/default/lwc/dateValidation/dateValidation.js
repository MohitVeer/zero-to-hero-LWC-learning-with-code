import { LightningElement } from 'lwc';

export default class DateValidation extends LightningElement {
    startDate
    endDate
    error
    datehandler(event){
        const {name,value} = event.target
        this[name] = value
        // console.log('Date',this[name])
    }

    handleSubmit(){
        if(this.ValidateDate(this.startDate, this.endDate)){
            console.log("Date is valid");
        } else {
            this.error = "End date Can not be greater than start date";
            // console.log("Date is invalid");
        } 
    }

    ValidateDate(startDate, endDate){
        return new Date(startDate).getTime() < new Date(endDate).getTime()
    }
}