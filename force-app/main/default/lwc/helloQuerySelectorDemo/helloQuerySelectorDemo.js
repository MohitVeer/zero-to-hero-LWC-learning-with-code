import { LightningElement } from 'lwc';

export default class HelloQuerySelectorDemo extends LightningElement {
    users = ["John", "Doe", "Smith"];
    fetchDetailsHandler(){
        const data = this.template.querySelector('h3');
        console.log('Data fetched using querySelector: ' + data.textContent);
        // data.style.color = "blue";
        // data.style.border = "1px solid black";

        // data.style.cssText += 'color: red; border: 1px solid black;';

        Object.assign(data.style, {
        color: 'purple',
        border: '2px solid red'
        });

        const userdivs = this.template.querySelectorAll('.name');
        Array.from(userdivs).forEach(item => {
            console.log('User Name: ' + item.textContent);
            item.setAttribute("title", item.innerText);
        });

        const childdiv = this.template.querySelector('.child');
        childdiv.innerHTML = '<h3>Hello from Child Component!</h3>';
    }
}