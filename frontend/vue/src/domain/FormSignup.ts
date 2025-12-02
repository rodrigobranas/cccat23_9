import Observable from "./Observable";

export default class FormSignup extends Observable {
    step = 1;
    name = "";
    email = "";
    document = "";
    password = "";
    confirmPassword = "";
    error = "";
    accountId = "";

    previous () {
        this.step -= 1;
    }

    next () {
        if (this.validate()) {
            this.step += 1;
        }
    }

    async confirm () {
        if (this.validate()) {
            const input = {
                name: this.name,
                email: this.email,
                document: this.document,
                password: this.password
            }
            await this.notifyAll("confirmed", input);
        }
    }

    validate () {
        this.error = "";
        if (this.step === 1) {
            if (!this.name) {
                this.error = "Please type the name"; 
                return false;
            }
            if (!this.email) {
                this.error = "Please type the email";
                return false;
            }
            if (!this.document) {
                this.error = "Please type the document";
                return false;
            }
        }
        if (this.step === 2) {
            if (!this.password) {
                this.error = "Please type the password";
                return false;
            }
            if (!this.confirmPassword) {
                this.error = "Please confirm the password";
                return false;
            }
            if (this.password !== this.confirmPassword) {
                this.error = "Password and confirm password mismatch";
                return false;
            }
        }
        return true;
    }

    getProgress () {
        let progress = 0;
        if (this.name) progress += 25;
        if (this.email) progress += 25;
        if (this.document) progress += 25;
        if (this.password && this.confirmPassword && this.password === this.confirmPassword) progress += 25;
        return progress;
    }

    populate () {
        this.name = "John Doe";
        this.email = "john.doe@gmail.com";
        this.document = "97456321558";
        this.password = "asdQWE123";
        this.confirmPassword = "asdQWE123";
    }

}
