import { LightningElement } from 'lwc';
import API_KEY from '@salesforce/label/c.BookApiKey';
import BOOKS_KEY from '@salesforce/label/c.BookApi';
import { NavigationMixin } from 'lightning/navigation';

export default class BookApp extends NavigationMixin(LightningElement) {
    query = ''
    books 
    timer
    isBuyDisabled = true
    isPreviewDisabled = true

    connectedCallback() {
        this.fetchBookData();
    }

     formatData(data){
        console.log(data)
        let books =  data.items.map(item=>{
            let id = item.id
            let thumbnail = item.volumeInfo.imageLinks && (item.volumeInfo.imageLinks.smallThumbnail || item.volumeInfo.imageLinks.thumbnail)
            let title = item.volumeInfo.title
            let publishedDate = item.volumeInfo.publishedDate || 'NA'
            let averageRating = item.volumeInfo.averageRating ||'NA'
            let authors = item.volumeInfo.authors ? item.volumeInfo.authors.join(', ') : 'NA'
            let previewLink = item.volumeInfo.previewLink
            let publisher = item.volumeInfo.publisher || 'NA'
            let buyLink = item.saleInfo && item.saleInfo.buyLink ? item.saleInfo.buyLink : null
            

            return {id, thumbnail, title, publishedDate, averageRating, authors, previewLink, publisher, buyLink, isBuyDisabled: !buyLink, isPreviewDisabled: !previewLink}
    
        })
        return books
    }


    handleInputChange(event) {
    this.query = event.target.value;

    window.clearTimeout(this.timer);

    if (!this.query || this.query.trim().length < 3) {
        this.books = [];
        return;
    }

    this.timer = setTimeout(() => {
        this.fetchBookData();
    }, 700);
}

    fetchBookData() {
    fetch(`${BOOKS_KEY}${this.query}&maxResults=10&key=${API_KEY}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            this.books = this.formatData(data);
        })
        .catch(error => {
            console.error('Error fetching books:', error);
        });
}

    handlePreview(event) {
    const url = event.currentTarget.dataset.url;

    if (url) {
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: url
            }
        });
    }
}

    handleBuyNow(event) {
        const url = event.currentTarget.dataset.url;
        if (url) {
            this[NavigationMixin.Navigate]({
                type: 'standard__webPage',
                    attributes: {
                        url: url
                    }
                });
            }
        }
}