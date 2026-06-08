const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Mock Application Database Storage
let postsDatabase = [
    {
        id: 1,
        title: "Embracing Full-Stack Architecture",
        body: "Building applications using decoupled APIs and fast, responsive interfaces makes full-stack engineering accessible and powerful for modern product delivery.",
        author: "Lead Architect",
        comments: [
            { user: "TechEnthusiast", text: "Completely agree, clean code structures save so much development time." }
        ]
    }
];

// GET API: Fetch all posts along with comments
app.get('/api/posts', (req, res) => {
    res.json(postsDatabase);
});

// POST API: Create a new blog post
app.post('/api/posts', (req, res) => {
    const newPost = {
        id: Date.now(),
        title: req.body.title,
        body: req.body.body,
        author: req.body.author || "Anonymous",
        comments: []
    };
    postsDatabase.unshift(newPost); // Adds newest items to top of feed
    res.status(201).json(newPost);
});

// DELETE API: Remove a blog post by ID
app.delete('/api/posts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    postsDatabase = postsDatabase.filter(post => post.id !== id);
    res.json({ message: "Post deleted successfully" });
});

// POST API: Append a comment to a specific post
app.post('/api/posts/:id/comments', (req, res) => {
    const id = parseInt(req.params.id);
    const targetPost = postsDatabase.find(post => post.id === id);
    if (targetPost) {
        const newComment = {
            user: req.body.user || "Anonymous",
            text: req.body.text
        };
        targetPost.comments.push(newComment);
        res.status(201).json(newComment);
    } else {
        res.status(404).json({ error: "Post not found" });
    }
});

// Catch-all route to serve the application frontend UI
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Blog engine server executing flawlessly on port ${PORT}`);
});
