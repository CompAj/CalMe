import express from "express";

const router = express.Router();

router.post('/register', async (req, res) => {
    res.send('hello world');
});

router.post('/login', async (req, res) => {
    res.send("greetings world");
})


export default router; 