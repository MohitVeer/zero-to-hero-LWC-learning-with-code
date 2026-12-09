import { LightningElement } from 'lwc';
import LABEL_ONE from '@salesforce/label/c.labelOne'
import LABEL_TWO from '@salesforce/label/c.labelTwo'

export default class CustomLabelDemo extends LightningElement {
    labels = {
        welcomeMessage: LABEL_ONE,
        welcomeMessageTwo: LABEL_TWO
    }
}