import { LightningElement } from 'lwc';

export default class QuizAppInLwc extends LightningElement {

   // Stores selected answers from users
   selected = {}; 

   // Stores the count of correct answers
   correctAnswers = 0; 

   // Controls whether the quiz results should be shown
   isSubmitted = false;

    questions = [
        {
            id: 1,
            question: "What does HTML stand for?",
            options: { 
                a: "HyperText Markup Language", 
                b: "HighText Machine Language", 
                c: "Hyperloop Machine Language" 
            },
            correctAnswer: "a",
            whyCorrect: "HTML stands for HyperText Markup Language, used to structure web pages."
        },
        {
            id: 2,
            question: "Which CSS property controls the text size?",
            options: { 
                a: "text-style", 
                b: "font-size", 
                c: "text-size" 
            },
            correctAnswer: "b",
            whyCorrect: "The `font-size` property is used to set the text size in CSS."
        },
        {
            id: 3,
            question: "Which company developed JavaScript?",
            options: { 
                a: "Microsoft", 
                b: "Netscape", 
                c: "Google" 
            },
            correctAnswer: "b",
            whyCorrect: "JavaScript was developed by Netscape in 1995 for web browsers."
        },
        {
            id: 4,
            question: "Which keyword is used to declare a constant variable in JavaScript?",
            options: { a: "var", b: "let", c: "const" },
            correctAnswer: "c",
            whyCorrect: "The `const` keyword is used to define a constant variable that cannot be reassigned."
        },
        {
            id: 5,
            question: "Which of the following is a valid JavaScript data type?",
            options: { a: "Number", b: "Boolean", c: "Both A and B" },
            correctAnswer: "c",
            whyCorrect: "JavaScript has several data types, including Number and Boolean."
        },
        {
            id: 6,
            question: "What is the main advantage of Lightning Web Components (LWC)?",
            options: { a: "Supports older Salesforce Visualforce pages", b: "Uses modern web standards", c: "Runs only in Classic UI" },
            correctAnswer: "b",
            whyCorrect: "LWC is built on modern web standards, making it more performant and lightweight."
        },
        {
            id: 7,
            question: "Which file contains the template structure in an LWC component?",
            options: { a: ".js", b: ".html", c: ".xml" },
            correctAnswer: "b",
            whyCorrect: "LWC uses an `.html` file to define the component’s template structure."
        },
        {
            id: 8,
            question: "Which directive is used for conditional rendering in LWC?",
            options: { a: "if:true", b: "show:if", c: "lwc:if" },
            correctAnswer: "a",
            whyCorrect: "LWC uses `if:true` and `if:false` for conditional rendering."
        },
        {
            id: 9,
            question: "What is the default mode of an LWC component?",
            options: { a: "Shadow DOM", b: "Global Scope", c: "Inline CSS" },
            correctAnswer: "a",
            whyCorrect: "LWC components use Shadow DOM for encapsulation."
        },
        {
            id: 10,
            question: "Which lifecycle hook is called when an LWC component is inserted into the DOM?",
            options: { a: "connectedCallback", b: "renderedCallback", c: "disconnectedCallback" },
            correctAnswer: "a",
            whyCorrect: "The `connectedCallback` lifecycle hook runs when the component is inserted into the DOM."
        },
        {
            id: 11,
            question: "Which decorator is used to make a variable reactive in LWC?",
            options: { a: "@reactive", b: "@track", c: "@wire" },
            correctAnswer: "b",
            whyCorrect: "The `@track` decorator was used in older LWC versions, but now all properties are reactive by default."
        },
        {
            id: 12,
            question: "How do you pass data from a parent to a child component in LWC?",
            options: { a: "Using events", b: "Using public properties (@api)", c: "Using cookies" },
            correctAnswer: "b",
            whyCorrect: "Public properties (`@api`) are used to pass data from parent to child components."
        },
        {
            id: 13,
            question: "What does API stand for?",
            options: { a: "Application Programming Interface", b: "Automated Process Integration", c: "Advanced Processing Input" },
            correctAnswer: "a",
            whyCorrect: "API stands for Application Programming Interface, allowing different software to communicate."
        },
        {
            id: 14,
            question: "Which HTTP method is used to update existing data in a REST API?",
            options: { a: "GET", b: "POST", c: "PUT" },
            correctAnswer: "c",
            whyCorrect: "The `PUT` method is used to update existing data in REST APIs."
        },
        {
            id: 15,
            question: "What is the primary cloud service model of Salesforce?",
            options: { a: "IaaS", b: "PaaS", c: "SaaS" },
            correctAnswer: "c",
            whyCorrect: "Salesforce primarily operates as a SaaS (Software as a Service) provider."
        },
        {
            id: 16,
            question: "Which AWS service is used for hosting static websites?",
            options: { a: "EC2", b: "S3", c: "Lambda" },
            correctAnswer: "b",
            whyCorrect: "Amazon S3 can host static websites."
        },
        {
            id: 17,
            question: "Which database language is commonly used in Salesforce SOQL?",
            options: { a: "SQL", b: "SOQL", c: "NoSQL" },
            correctAnswer: "b",
            whyCorrect: "Salesforce uses SOQL (Salesforce Object Query Language) to fetch records."
        },
        {
            id: 18,
            question: "Which directive is used for iterating over a list in LWC?",
            options: { a: "for:each", b: "for:list", c: "lwc:repeat" },
            correctAnswer: "a",
            whyCorrect: "LWC uses `for:each` to iterate over arrays in templates."
        },
        {
            id: 19,
            question: "How can we bind data dynamically in LWC?",
            options: { a: "Using curly braces {}", b: "Using @bind", c: "Using Lightning Data Service" },
            correctAnswer: "a",
            whyCorrect: "Curly braces `{}` are used for data binding in LWC templates."
        },
        {
            id: 20,
            question: "Which event is used to communicate from child to parent in LWC?",
            options: { a: "Imperative method", b: "Custom event", c: "Local storage" },
            correctAnswer: "b",
            whyCorrect: "Custom events are used to send data from child to parent in LWC."
        }
    ];
    
    /**
     * Handles selection of an answer
     * Updates the selected object with the corresponding question ID and selected option
     * Prevents changes if the quiz is already submitted
     */
    changeHandler(e) {
        if (!this.isSubmitted) {  // Allow changes only before submission
            const { name, value } = e.target;
            this.selected = { ...this.selected, [name]: value };
        }
    }

    /**
     * Submits the quiz and calculates the score
     * Compares selected answers with correct answers and updates correctAnswers count
     */
    submitHandler(event) {
        event.preventDefault();
        
        // Filters out correct answers from selected responses
        let correctOption = this.questions.filter(items => this.selected[items.id] === items.correctAnswer);
        
        this.correctAnswers = correctOption.length; // Updates correct answer count
        this.isSubmitted = true; // Locks the quiz and displays results
        
        console.log("Correct Answers:", this.correctAnswers);
    }

    /**
     * Determines CSS class for score display badge
     * Applies success color if score is 64% or more, otherwise applies error color
     */
    get isScoredFull() {
        return `slds-badge slds-m-vertical_medium ${
            this.percentageScore >= 64 ? 'slds-theme_success' : 'slds-theme_error'
        }`;
    }

    /**
     * Computes the percentage score based on correct answers
     */
    get percentageScore() {
        return (this.correctAnswers / this.questions.length) * 100;
    }

    /**
     * Returns a message based on score percentage
     */
    get resultMessage() {
        if (this.percentageScore < 64) {
            return "Unfortunately, you failed.";
        } else if (this.percentageScore <= 80) {
            return "You passed!";
        } else {
            return "You nailed it!";
        }
    }

     /**
     * Resets the quiz to its initial state
     * Clears selected answers, resets score, and enables the quiz for reattempt
     */
    resetHandler() {
        this.selected = {}; // Clears user responses
        this.correctAnswers = 0; // Resets score count
        this.isSubmitted = false; // Hides result message  

        // Manually uncheck all radio buttons
        const inputs = this.template.querySelectorAll('input[type="radio"]');
        inputs.forEach(input => input.checked = false);
    }
    
     /**
     * Disables the Reset button if no option is selected
     * Returns true if selected object is empty
     */
    get isResetDisabled() {
        return Object.keys(this.selected).length === 0;
    }

    /**
     * Disables the Submit button until all questions are answered
     * Returns true if the number of selected answers is less than total questions
     */
    get allNotSelected() {
        return !(Object.keys(this.selected).length === this.questions.length);
    }
}