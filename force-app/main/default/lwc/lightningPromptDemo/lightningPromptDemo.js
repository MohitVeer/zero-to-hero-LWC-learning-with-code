import { LightningElement } from 'lwc';
import LightningPrompt from 'lightning/prompt';
import LightningAlert from 'lightning/alert';

export default class LightningPromptDemo extends LightningElement {
    // async handleClick(){
    //     const result = await LightningPrompt.open({
    //     message: 'What is your name?',
    //     label: ` header`,
    //     theme: 'info',
    //     })
    // }

    handleClick(){
        const result = LightningPrompt.open({
        message: 'Please enter you age?',
        label: 'Voting Age',
        theme: 'info',
        defaultValue: '18',
        }).then(result=>{
            console.log('result',result);
            if(result && Number(result)> 18){
                this.alertHandler( 
                    'Congratulations you are eligible',
                    'Voting Age',
                    'success'
                )
            }else{
                this.alertHandler(
                    'Sorry you are not eligible',
                    'Voting Age',
                    'error'
                )
            }
        })
    }

    alertHandler(message, label, theme){
        LightningAlert.open({
            message: message,
            label: label,
            theme: theme,
        })
    }
}