const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const { isEmail } = require('validator');
const bcrypt = require('bcrypt');

const employeeSchema = new Schema({
    username:{
        type: String,
        required: [true, 'Username is required!']
    },
    email:{
        type: String,
        required: [true, 'Email is required!'],
        unique: true,
        lowercase: true,
        validate: [isEmail, 'Please enter a valid email.']
    },
    password:{
        type: String,
        required: [true, 'Password is required!']
    },
    admin:{
        type: Boolean,
        default: false
    },
    active:{
        type: Boolean,
        default: true
    }
}, {timestamps: true});


/* Log-In method */
employeeSchema.statics.login = async function(email, password) {
    const employee = await this.findOne({ email });

    if (employee) {
        const auth = await bcrypt.compare(password, employee.password);
        if (auth) {
            return employee;
        } else {
            throw Error('Password incorrect.');
        }
    } else {
        throw Error('Email not found.');
    }
};

const Employee = mongoose.model('Employee', employeeSchema);
module.exports = Employee;
