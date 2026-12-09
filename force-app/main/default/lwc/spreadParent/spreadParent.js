import { LightningElement } from 'lwc';

export default class SpreadParent extends LightningElement {
    childProps={
        userName: "Salesforce Master",
        age: 25,
        onclick: this.updateAge.bind(this),
        className: 'childClass'
    }

    updateAge(){
        this.childProps = {...this.childProps, age: this.childProps.age + 2}
    }
}