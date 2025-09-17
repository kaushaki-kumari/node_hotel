const express = require('express')
const app = express();
const db = require('./db');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', function (req, res) {
    res.send('Welcome to my hotel... How i can help you ? , we have list of menus')
})

const personRoutes = require('./routes/personRoutes');
app.use('/person',personRoutes)

const menuRoutes = require('./routes/menuRoutes');
app.use('/menu',menuRoutes)

app.listen(3000, () => {
    console.log('listing on port 3000')
})