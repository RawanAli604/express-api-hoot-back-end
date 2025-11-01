const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const logger = require('morgan');
const testJwtRouter = require('./controllers/test-jwt');
const authRouter = require('./controllers/auth');
const verifyToken = require('./middleware/verify-token');
const usersController = require('./controllers/users');

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.use(cors());
app.use(express.json());
app.use(logger('dev'));

// Routes go here

//public
app.use('/auth',authRouter);
app.use('/test-jwt', testJwtRouter);

//private aren't accessed unless the user is signed in !
// anything below the verify use should have a verified token 
app.use(verifyToken);
app.use('/users', usersController);

app.listen(3000, () => {
  console.log('The express app is ready!');
});
