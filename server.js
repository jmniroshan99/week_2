const express = require("express");
const mockData = require("./data"); // Importing our data file

const app = express();
const PORT = 3001;

// Middleware to read JSON request body
app.use(express.json());

// This is a GET route. When the browser visits "/", it sends a message.
app.get("/", (request, response) => {
  response.send("Hello! My Node.js server is running!");
});

// This is an API route. It returns our mock data as JSON.
app.get("/api/users", (request, response) => {
  response.json(mockData);
});

// This is a POST route. It receives JSON data from the client.
app.post("/api/users", (request, response) => {
  const newUser = request.body;

  if (!newUser.name || !newUser.role) {
    return response.status(400).json({
      success: false,
      message: "Name and role are required."
    });
  }

  const createdUser = {
    id: mockData.length + 1,
    name: newUser.name,
    role: newUser.role
  };

  mockData.push(createdUser);

  response.status(201).json({
    success: true,
    message: "User received successfully.",
    user: createdUser
  });
});

// This tells the server to start listening on port 3000
app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
