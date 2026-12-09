import { LightningElement } from 'lwc';

export default class HelloConditionalRendering extends LightningElement {
    isMessageVisible = false;
    shownMessage = false;
    message;
    // toggle message visibility
    showMessage() {
        this.isMessageVisible = !this.isMessageVisible;
    }

    // button label based on message visibility
    get buttonLabel() {
        return this.isMessageVisible ? 'Hide Message' : 'Show Message';
    }
    // --------------------------------------------------------
    // message based on input value hello
    handleInputChange(event) {
        this.message = event.target.value;
    }

    get displayMessage() {
        return this.message ===  "hello";
    }

    // --------------------------------------------------------

    toggleMessage() {this.shownMessage = !this.shownMessage; }

    get toggleButtonLabel() {
        return this.shownMessage ? 'Hide Greeting' : 'Show Greeting';
    }

    // ---------------------Getter Demo-----------------------------------

    country = 'USA';
    newCountry = 'India';

    get isUSA() {
        return this.newCountry === 'USA';
    }

    get isIndia() {
        return this.newCountry === 'India';
    }

    changeHandle(event) {
        this.newCountry = event.target.value;
    }
}