// require mongoose 
const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
    username:{
        type: String,
        required: true,
    }, 
    hashedPassword:{
        type: String,
        required: true,
    },
});

// the user object is returned only eith the username and deleting the hashedpassword 
// the hashed paassword still exists in the back end of the server wherelse it makes sure that the password doesn't leave the back end server of the system where the json has a public info 
UserSchema.set('toJSON', {
    transform: (document, returnedObject) => {
        delete returnedObject.hashedPassword;
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;
