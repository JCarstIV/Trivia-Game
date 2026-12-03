require('dotenv').config()

const express = require("express");

const createClient = require("./supabase.js");

const app = express();
const PORT = process.env.PORT || 80;

app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

const items = [];

app.get("/", async (req, res) => {
    res.redirect("./Home.html");
});

app.post("/", async (req, res) => {
    res.redirect("./Home.html");
});

app.post("/win", async (req, res) => {
    res.redirect("./Win.html");
});

app.get("/home", async (req, res) => {
    res.redirect("./Home.html");
});

app.post("/home", async (req, res) => {
    res.redirect("./Home.html");
});

app.get("/logout", async (req, res) => {
    const supabase = createClient({ req, res })
    const { data, error } = await supabase.auth.signOut();
    return res.redirect("Home.html");
});

app.get("/logout", async (req, res) => {
    const supabase = createClient({ req, res })
    const { data, error } = await supabase.auth.signOut();
    return res.redirect("Home.html");
});

app.get("/save", async (req, res) => {
    
    const supabase = createClient({ req, res })

    const { data, error } = await supabase.auth.signOut();

    console.log(data);
    console.error(error);

    return res.redirect("Win.html");
});

app.get("/leaderboard", async (req, res) => {

    const supabase = createClient({ req, res })

    const { data, error } = await supabase.from('leaderboard').select('*');

    console.log(data);

    return res.json(data);
});

app.post("/sign-up", async (req, res) => {

    const payload = {
        email: req.body.email,
        password: req.body.password,
        options: {
            data: {
                display_name: req.body.name,
            }
        }
    }

    const supabase = createClient({ req, res })

    const { data, error } = await supabase.auth.signUp(payload);

    return res.redirect("home.html");
});

app.post("/login", async (req, res) => {

    const payload = {
        email: req.body.email,
        password: req.body.password,
    }

    const supabase = createClient({ req, res })

    const { data, error } = await supabase.auth.signInWithPassword(payload);

    return res.redirect("home.html");
});

app.post("/save", async (req, res) => {

    if (typeof req.body.time === "string") {
        const time = req.body.time;
        if (!/^(?:\d+:)?[0-5]\d:[0-5]\d\.\d{3}$/.test(time)) {
            return res.status(400).json({ error: "Invalid quiz time." });
        }

        const supabase = createClient({ req, res });
        const { error } = await supabase.from("leaderboard").insert({ time });
        if (error) {
            console.error("Could not save quiz time:", error);
            return res.status(500).json({ error: "Could not save quiz time." });
        }

        return res.status(201).json({ saved: true });
    }

    const name = req.body.name;

    const supabase = createClient({ req, res })

    const { data, error } = await supabase.from('time').insert({ name });

    return res.redirect("Win.html");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});