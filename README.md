# HICT 32022 - Week 2 Node API Wireframe Assessment

## Topic
Server-Side Evolution: Legacy PHP to Modern Node.js

## Assessment Requirements Completed

- Initialized a Node.js project.
- Created a basic local server.
- Created a reusable data file named `data.js`.
- Created a server file named `server.js`.
- Added a GET route `/api/users` to return mock JSON data.
- Added a POST route `/api/users` to receive JSON data.
- Demonstrated code reuse by importing `data.js` into `server.js`.

## Files

```txt
package.json
server.js
data.js
README.md
```

## How to Run

Open the project folder in VS Code and run:

```bash
npm install
node server.js
```

or

```bash
npm start
```

## Test GET Route

Open your browser:

```txt
http://localhost:3000/api/users
```

Expected output:

```json
[
  {
    "id": 1,
    "name": "Niroshan",
    "role": "Admin"
  },
  {
    "id": 2,
    "name": "Student",
    "role": "User"
  }
]
```

## Test POST Route

Use Postman, Thunder Client, or curl:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"New Student\",\"role\":\"User\"}"
```

## Git Commands

```bash
git checkout -b feature-first-server
git add package.json package-lock.json server.js data.js README.md
git commit -m "Add first Node API server"
git push origin feature-first-server
```
