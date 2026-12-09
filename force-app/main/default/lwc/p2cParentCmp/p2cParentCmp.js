import { LightningElement } from 'lwc';

export default class P2cParentCmp extends LightningElement {
    carouselData = [
        {
            src : "https://v1.lightningdesignsystem.com/assets/images/carousel/carousel-01.jpg",
            header : "First Card Details",
            description : "First card description.",
        },
        {
            src:"https://v1.lightningdesignsystem.com/assets/images/carousel/carousel-02.jpg",
            header:"Second Card Details",
            description:"Second card description."
        },
        {
            src:"https://v1.lightningdesignsystem.com/assets/images/carousel/carousel-03.jpg",
            header:"Third Card Details",
            description:"Third card description.",
        }
    ]

    percentage = 10;
    handleChange(event){
        this.percentage = event.target.value;
    }

    handleClick(){
        this.template.querySelector('c-p2c-slider-component').resetSlider();
    }


}