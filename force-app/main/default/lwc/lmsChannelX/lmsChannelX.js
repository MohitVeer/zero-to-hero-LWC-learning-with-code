import { LightningElement, wire } from 'lwc';
import SAMPLEMC  from '@salesforce/messageChannel/SampleMessageChannel__c';
import {publish, unsubscribe,  subscribe , MessageContext, APPLICATION_SCOPE } from 'lightning/messageService';

export default class LmsChannelX extends LightningElement {

    receivedMessage; //Subcribe Message stored here
    inputBValue // Publish Message stored here
    subscription // Subcribe Message stored here
    @wire(MessageContext) // MessageContext is a wire adapter that provides the message context for the component
    context;

    /** Publishing Message Start Here */
    // inputValueHandler(event){
    //     this.inputBValue = event.target.value
    // }

    // publishHandler(){
    //     const messageBValue = {
    //         lmsData: {
    //             value: this.inputBValue
    //         }
    //     }
    // publish(this.context, SAMPLEMC, messageBValue);
    // }
    /** Publishing Message End Here */


    /** Subscribing Message Start Here */

    // subscribe to the message channel
    // context is the message context
    // SAMPLEMC is the message channel
    // subscribe(messageContext, SAMPLEMC, callback)
    // subscribe(messageContext, messageChannel, listner, subsriberOptions)
    connectedCallback(){
        this.subscribeMessage();
    }

    subscribeMessage(){
       this.subscription = subscribe(this.context, SAMPLEMC, (messageAValue) =>{this.handleMessage(messageAValue)}, {scope: APPLICATION_SCOPE})
    }

    handleMessage(messageAValue){
        // console.log('Message received: ' + message.lmsData.value);
        this.receivedMessage = messageAValue.lmsData.value ? messageAValue.lmsData.value : 'No message received';
    }

    /** Subscribing Message End Here */

    /** Toggling of Subscription Start Here */

    unsubcribeMessage(){
        unsubscribe(this.subscription);
        this.subscription = null;
    }

    subscribeMessageAgain(){
        this.subscribeMessage();
    }
    
    /** Toggling of Subscription End Here */

} 