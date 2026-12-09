import { LightningElement, track } from 'lwc';

export default class HelloWorld extends LightningElement {
    fullName = 'Mohit Veer Rajput';
    title = 'Salesforce Developer';

    changeHandler(event) {
        this.title = event.target.value;
        console.log(event);
        console.log(event.target);
    }

    // @track

    address = {
        city: 'Pune',
        state: 'Maharashtra',
        country: 'India'
    };

    trackHandler(event) {
        //this.address.city = event.target.value; // This will not work without @track
        this.address = { ...this.address, "city": event.target.value }; // Reassigning the object to trigger reactivity
        console.log(this.address);
    }

    // Getter

    users = ['Mohit', 'Veer', 'Rajput', 'Salesforce', 'Developer'];

    get firstUser(){
        return this.users[0].toUpperCase();
    }

    num1 = 10;
    num2 = 20;

    get multiplication(){
        return this.num1 * this.num2;
    }
}