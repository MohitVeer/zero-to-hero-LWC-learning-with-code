import { LightningElement } from 'lwc';
import LightningAlert from 'lightning/alert';

export default class LightningAlertDemo extends LightningElement {
    // async handleClick(event){
    //     // window.alert('Hello World from window.alert');
    //     // alert('Hello World from alert ');
    //     const {name} = event.target
    //     await LightningAlert.open({
    //         message: 'Hello World from LightningAlert',
    //         label: `${name} header`,
    //         theme: name,
    //     })

    //     let x= 10;
    //     let y = 20;

    //     this.add(x,y)
    // }
    //  add(a, b){
    //     console.log(a+b);
        
    //  }

    async handleClick(event){
        const {name} = event.target
        LightningAlert.open({
        message:"This is the alert message",
        variant:"headerless",
        label:`I am ${name} Alert Header`,
        theme:name // success ->green, warning -> orange, error --> red, info -->grey
        }).then(result=>{ 
      let x = 2
      let y = 3
      this.add(x,y)
    }) 
  }

  add(a,b){
    console.log(a+b)
  }
}