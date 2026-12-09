import { LightningElement } from 'lwc';
import signinTemplate from './signinTemplate.html'
import signupTemplate from './signupTemplate.html'
import renderTemplate from './renderMethod.html'

export default class RenderMethod extends LightningElement {
    selectedButton = '';
    render(){
        return this.selectedButton === 'Sign In' ? signinTemplate :
        this.selectedButton === 'Sign Up' ? signupTemplate :
        renderTemplate;
    }

    handleClick(event){
        this.selectedButton = event.target.title
    }

    submitHandler(event){
        event.preventDefault();

        console.log(`${event.target.title} successfully!!`);
        
    }
}