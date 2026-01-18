import React from 'react'
import passwordValidator from 'password-validator'
// Create a schema
var schema = new passwordValidator();

// Add properties to it
schema
    .is().min(8)                                    // Minimum length 8
    .is().max(100)                                  // Maximum length 100
    .has().uppercase(1)                              // Must have uppercase letters
    .has().lowercase(1)                              // Must have lowercase letters
    .has().digits(1)                           // Must have at least 2 digits
    .has().not().spaces()                           // Should not have spaces
    .is().not().oneOf(['Passw0rd', 'Password123']); // Blacklist these values

export default function Form(e) {
    let { name, value } = e.target
    switch (name) {
        case "name":
        case "icon":
        case "username":
            if (!value || value.length == 0) {
                return name + " filed is mandatory"
            }
            else if (value.length < 3 || value.length > 200) {
                return name + "filed must be between 3 to 200 characters."
            }
            else {
                return ""
            }
        case "email":
            if (!value || value.length == 0) {
                return name + " filed is mandatory"
            }
            else if (value.length < 13 || value.length > 200) {
                return name + "filed must be between 13 to 200 characters."
            }
            else {
                return ""
            }
        case "password":
            if (!value || value.length == 0) {
                return name + " filed is mandatory"
            }
            else if (!schema.validate(value)) {
                return (schema.validate(value, { details: true })).map(c => c.message).join()
            }
            else {
                return ""
            }
        case "phone":
            if (!value || value.length == 0) {
                return name + " filed is mandatory"
            }
            else if (value.length < 10 || value.length > 10) {
                return name + "filed must be a 10  digits."
            }
            else if (!(value.startsWith("6") || value.startsWith("7") || value.startsWith("8") || value.startsWith("9"))) {
                return name + "filed must be start with 6,7,8,9"
            }
            else {
                return ""
            }
        case "shortdescription":
        case "answer":
            if (!value || value.length == 0) {
                return name + " filed is mandatory"
            }
            else if (value.length < 50) {
                return "filed must be upto 50 characters."
            }
            else {
                return ""
            }
        case "question":
            if (!value || value.length == 0) {
                return name + " filed is mandatory"
            }
            else if (value.length < 10) {
                return "filed must be upto 20 characters."
            }
            else {
                return ""
            }
        default: {
            return ""
        }

    }
}
