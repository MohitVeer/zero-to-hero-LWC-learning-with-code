import { LightningElement } from 'lwc';

export default class RefsDemo extends LightningElement {
    handleClick(){
        const name = this.refs.nameRef.value
        const age = this.refs.ageRef.value
        console.log("Name", name);
        console.log("Age", age);
        /** If the templates contains duplicate lwc:ref directives, this.refs references the last directive */
        this.refs.responseRef.innerHTML = `<p>Submitted Name is ${name} & Age ${age} </p>`
    }
}