import { LightningElement } from 'lwc';
import MOMENT from '@salesforce/resourceUrl/moment'
import ANIMATE from '@salesforce/resourceUrl/animate'
import {loadScript, loadStyle} from 'lightning/platformResourceLoader'

export default class ThirdPartyFiles extends LightningElement {
    currentDate = ''
    isLibLoaded = false

    // if you are using mulitple third part library so w should use promise.a''
    renderedCallback(){
        if(this.isLibLoaded){
            return
        }else{
             Promise.all([
                loadScript(this, MOMENT + '/moment/moment.min.js'),
                loadStyle(this, ANIMATE + '/animate/animate.min.css')
            ]).then(()=>{
                this.isLibLoaded = true;
                this.setDataOnScreen();

            }).catch(error=>{
                console.error('Error loading Moment.js:', error);
            })
            
        }
    }


    // if you are using single third part library'
    // renderedCallback(){
    //     if(this.isLibLoaded){
    //         return
    //     }else{
    //         loadScript(this, MOMENT + '/moment/moment.min.js').then(()=>{
    //         // Success
    //             this.isLibLoaded = true;
    //             this.setDataOnScreen();

    //         }).catch(error=>{
    //             console.error('Error loading Moment.js:', error);
    //         })
    //     }
    // }
    setDataOnScreen(){
        this.currentDate = window.moment().format('LLLL');
    }
}