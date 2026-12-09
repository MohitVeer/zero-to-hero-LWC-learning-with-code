import { LightningElement } from 'lwc';
import LOCALE from '@salesforce/i18n/locale';
import TIMEZONE from '@salesforce/i18n/timeZone';
import CURRENCY from '@salesforce/i18n/currency';
import DIR from '@salesforce/i18n/dir';


export default class Internationalization extends LightningElement {
    dir = DIR;
    timezone = TIMEZONE
    number = 12345681263.7;
    formatterNumber = new Intl.NumberFormat(LOCALE,{
        style: 'currency',
        currency: CURRENCY,
        currencyDisplay: 'symbol',
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
    }).format(this.number);
}