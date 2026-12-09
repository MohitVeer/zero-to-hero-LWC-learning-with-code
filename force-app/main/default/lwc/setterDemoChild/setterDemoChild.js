import { LightningElement, api } from 'lwc';

export default class SetterDemoChild extends LightningElement {
    userDetail

    @api     
    get detail(){
        return this.userDetail
    }

    set detail(data){
        let newAge = data.age*2 //Data Mutate using spread operator for creating shallow copy
        this.userDetail = {...data, age: newAge, "location":"Melbourne"}
    }
}