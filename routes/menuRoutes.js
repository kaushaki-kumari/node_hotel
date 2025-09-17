const express = require('express')
const router = express.Router();

const MenuItem = require('./../models/MenuItem');
const Menuitem = require('./../models/MenuItem');

router.post('/', async (req, res) => {
    try {
        const data = req.body;
        const newMenu = new MenuItem(data);
        const response = await newMenu.save();
        console.log('data saved')
        res.status(200).json(response)
    } catch (err) {
        console.log('Error saving person', err)
        res.status(500).json({ error: 'Internal server error' })
    }
})

router.get('/', async (req, res) => {
    try {
        const data = await MenuItem.find();
        console.log('data fetched');
        res.status(200).json(data)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal server error' })
    }
})

router.get('/:tasteType', async (req, res) => {
    try {
        const tasteType = req.params.tasteType;
        if (tasteType == 'sweet' || tasteType == 'spicy' || tasteType == 'sour') {
            const response = await MenuItem.find({ taste: tasteType });
            console.log('response.fetched');
            res.status(404).json(response)
        } else {
            res.status(404).json({ error: 'Invalid menu type' })
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal server error' })
    }
})

router.put('/:id', async (req, res) => {
    try {
        const menuItemId = req.params.id;
        const updatedMenuItem = req.body;
        const response = await Menuitem.findByIdAndUpdate(menuItemId, updatedMenuItem, {
            new: true,
            runValidators: true,
        })
        if (!response) {
            res.status(404).json({ message: 'Menu Item Not Found' })
        }
        console.log('Menu item fetched');
        res.status(200).json(response)
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' })
    }
})

router.delete('/:id', async (req, res) => {
    try {
        const menuItemId = req.params.id;
        const response = await MenuItem.findByIdAndDelete(menuItemId)
        if (!response) {
            res.status(404).json({ message: 'Menu Item Not Found' })
        }
        console.log('Menu item deleted');
        res.status(200).json({ Message: 'Menu item deleted' })
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'Internal Server Error' })
    }
})

module.exports = router;