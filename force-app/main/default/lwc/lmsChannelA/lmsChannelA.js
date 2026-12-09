import { LightningElement, wire } from 'lwc';
import SAMPLEMC  from '@salesforce/messageChannel/SampleMessageChannel__c';
import { publish, MessageContext, APPLICATION_SCOPE, subscribe } from 'lightning/messageService';

export default class LmsChannelA extends LightningElement {
    // receivedBMessage
    // subscriptionB
    inputAValue;

    @wire(MessageContext)
    context;

    /** Publising Message Start Here */

    // Input handler
    inputHandler(event){
        this.inputAValue = event.target.value;
    }

    publishMessage(){
        const messageAValue = {
            lmsData: {
                value: this.inputAValue
            }
        }
        // Publish message to the message channel
        // context is the message context
        // SAMPLEMC is the message channel
        // message is the message to be published
        // publish(messageContext, SAMPLEMC, message)
        publish(this.context, SAMPLEMC, messageAValue);
    }

    /** Publising Message End Here */

    /** Subcribing Message Start Here */
    // connectedCallback(){
    //     this.subscribeMessageB();
    // }

    // subscribeMessageB(){
    //    this.subscriptionB = subscribe(this.context, SAMPLEMC, (messageBValue) =>{this.handleMessage(messageBValue)}, {scope: APPLICATION_SCOPE})
    // }

    // handleMessage(messageBValue){
    //     this.receivedBMessage = messageBValue.lmsData.value ? messageBValue.lmsData.value : 'No message received';
    // }
    /** Subcribing Message End Here */

}