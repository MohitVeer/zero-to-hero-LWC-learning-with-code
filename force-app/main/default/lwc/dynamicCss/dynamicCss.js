import { LightningElement } from 'lwc';

export default class DynamicCss extends LightningElement {
    percent = 10;

    handleChange(event) {
        this.percent = Number(event.target.value);
    }

    // Clamp width between 0–100
    get percentageStyle() {
        const safePercentage = Math.min(100, Math.max(0, Math.round(this.percent)));
        return `width: ${safePercentage}%`;
    }

    // Dynamic SLDS class binding (LWC way)
    get alertClass() {
        return `slds-notify slds-notify_alert slds-m-top_small ${
            this.percent > 64 ? 'slds-alert_success' : 'slds-alert_error'
        }`;
    }

    // ✅ Dynamic alert content
    get alertMessage() {
        if (this.percent >= 64) {
            return 'Excellent! Outstanding performance 🚀';
        }else{

            return 'Oops! You did not pass ❌';
        }

        
    }
}