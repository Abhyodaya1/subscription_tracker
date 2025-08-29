import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema ({
    name: {
        type: String,
        required: [true, "Subscription Name is required"],
        trim: true,
        minLength: 3,
        maxLength: 100
    },
    price:{
        type: Number,
        required: [true, "Subscription Price is required"],
        min: [0, 'Price is required'],
    },
    currency: {
        type: String,
        enum: ['USD' , 'EUR' , 'GBP'],
        default: 'USD'
    },
   frequency:{
        type: String,
       enum: ['daily', 'weekly', 'monthly'],
   },
    category: {
        type: String,
        enum: ['sports' , 'news' , 'entertainment' , 'lifestyle' , 'technology' , 'finance'],
        required: true,
    },
    paymentMethod:
        {
            type: String,
            required: [true, "Payment Methods is required"],
            trim: true,
        },
    status: {
      type: String,
      enum: ['activate', 'cancelled' , 'expired'],
      default:'active'
    },
    startDate: {
        type: Date,
        required: [true, "Start date is required"],
        validate: {
            validator: (value) =>
                value <= new Date(),
            message: "Start date cannot be in the past"
        }
    },
    renewalDate: {
        type: Date,
        required: true,
        validate: {
            validator: function(value) {return value > this.startDate()},
            message:"Renewal date is needed"
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
}, {timestamps: true});

subscriptionSchema.pre('save', function(next){
if (!this.renewalDate && this.startDate && this.frequency) {
    const start = new Date(this.startDate);
    let renewal = new Date(start);
    switch (this.frequency) { 
        case 'daily':
            renewal.setDate(start.getDate() + 1);
            break;
        case 'weekly':
            renewal.setDate(start.getDate() + 7);
            break;
        case 'monthly':
            renewal.setMonth(start.getMonth() + 1);
            break;
        default:
            break;
    }
    this.renewalDate = renewal;
}
if (this.renewalDate && this.renewalDate < new Date()) {
    this.status = 'expired';
}

next();
})

const Subscription = mongoose.model("Subscription", subscriptionSchema);

export default Subscription;