const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const addressSchema = require("./Address");

const clientSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required."],
    },
    email: {
      type: String,
      unique: true,
      required: [true, "Email is required."],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required."],
    },
    password: {
      type: String,
      required: [true, "Password is required."],
    },
    address: {
      type: addressSchema,
      required: [true, "Address is required."],
    },
    active: {
      type: Boolean,
      default: true
    },
    discounts: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Discount'
      }
    ],
    reservations: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Reservation'
      }
    ]
  },
  { timestamps: true }
);

clientSchema.statics.login = async function(email, password) {
  const client = await this.findOne({ email });

  if (client) {
      const auth = await bcrypt.compare(password, employee.password);
      if (auth) {
          return client;
      } else {
          throw Error('Password incorrect.');
      }
  } else {
      throw Error('Email not found.');
  }
};

const Client = mongoose.model("Client", clientSchema);
module.exports = Client;
