const express = require('express');

const app = express(); // instance of express -> copy

app.use(express.json())// --> middleware use hota server json from me data lene ke liye
let notes =[]

app.post('/notes', (req,res) => {
    notes.push(req.body)
    res.send('notes added successfully')
})

app.get('/notes', (req, res) => {
   res.send(notes)

})

app.delete('/notes/:index', (req, res) => {
    const index = req.params.index;
    delete notes[index];
    res.send('deleted Successfully')
})

app.patch('/notes/:index', (req, res) => {
    const index = req.params.index
    notes[index].description = req.body.description;
    res.send("updated successfully")

})


app.listen(3000, () => {
    console.log("server started on port 3000");

})