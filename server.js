'use strict';

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.listen(port, () => {
 console.log('API Server is listening on port ' + port);
 });

 mongoose.connect('mongodb+srv://ada:ada@cluster0.4oljp.mongodb.net/UserList', {
 useNewUrlParser: true,
 useUnifiedTopology: true
})
.then(() => {
 console.log('Connected to MongoDB');
 app.listen(port, () => {
 console.log('API Server is running on port ' + port);
 });
})
.catch((error) => {
 console.error('Error connecting to MongoDB:', error);
});

const Schema = mongoose.Schema;

const userSchema = new Schema({
 email: { type: String, required: true },
 username: { type: String, required: false },
});

const UserList = mongoose.model("users", userSchema);

const router = express.Router();
app.use('/api/users', router);

// getting all users and attributes
router.route("/")
    .get((req, res) => {
    console.log("Fetching all users..."); 
    UserList.find()
    .then((users) => res.json(users)) 
    .catch((err) => res.status(400).json("Error: " + err)); 
    });


// getting all repositories for a specific id.    
router.route("/:id")
 .get((req, res) => {
 UserList.findById(req.params.id)
 .then((user) => res.json(user)) 
 .catch((err) => res.status(400).json("Error: " + err)); 
 });

 
// creating new user
router.route("/newuser")
    .post((req, res) => {
   
        const email = req.body.email;
        const username = req.body.username;


        const newUser = new UserList({
            email,
            username
        });

        // Save the new book store document to the database.
        newUser
        .save()
        .then(() => res.json("User added!")) 
        .catch((err) => res.status(400).json("Error: " + err)); 
    });


// deleting a user with username.
router.route("/delete/:username")
    router.route("/delete/:username")
    .delete((req, res) => {
        UserList.findOneAndDelete({ username: req.params.username })
        .then((deletedUser) => {
            if (!deletedUser) {
            return res.status(404).json("Error: User not found");
            }
            res.json("User deleted.");
        })
        .catch((err) => res.status(400).json("Error: " + err));
    });