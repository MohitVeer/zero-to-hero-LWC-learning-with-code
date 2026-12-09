import { LightningElement, api } from 'lwc';

export default class P2cCarouselComponent extends LightningElement {
    @api src;
    @api header;
    @api description;
    @api carouselDetails;
}