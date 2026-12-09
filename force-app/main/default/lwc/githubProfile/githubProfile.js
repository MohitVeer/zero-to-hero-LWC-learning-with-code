import { LightningElement } from 'lwc';
import getGithubUser  from '@salesforce/apex/GithubController.getGithubUser';
import { NavigationMixin } from 'lightning/navigation';

// const USER_KEY = 'https://api.github.com/users/';

export default class GithubProfile extends NavigationMixin(LightningElement) {

    userName = ''
    user
    timer

    connectedCallback() {
        this.fetchGithubUserDetails();
    }

    inputHandler(event){
        this.userName = event.target.value
        window.clearTimeout(this.timer)
        this.timer = setTimeout(() => {
            this.fetchGithubUserDetails();
        }, 1000); // Debounce the input to avoid too many API calls
    }

       fetchGithubUserDetails() {
        if(!this.userName) return;

        getGithubUser({ userName: this.userName })
            .then(data => {
                this.user = JSON.parse(data);
                console.log(' Lets fetch User Data :', this.user);
            })
            .catch(error => {
                console.error(error);
            });
    }

    // fetchGithubUserDetails() {
    //     fetch(USER_KEY + this.userName)
    //         .then(response => {
    //             if (!response.ok) {
    //                 throw new Error('User not found');
    //             }
    //             return response.json();
    //         })
    //         .then(data => {
    //             this.user = data;
    //             console.log('Github User Data = ', this.user);
    //         })
    //         .catch(error => {
    //             console.error('Error fetching GitHub user:', error);
    //         });
    // }
}