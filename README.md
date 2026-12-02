# ConnectSpace – Student Contact & Collaboration Portal

A responsive student contact portal built using HTML, CSS, JavaScript, Node.js, Express.js, and EJS. This project demonstrates client-side validation, server-side validation, and temporary server-side data storage.

## Project Overview

ConnectSpace allows students to submit contact and collaboration requests through an interactive form. It validates user input on both the client and server sides and stores valid submissions temporarily in server memory.

## Features

- Responsive and user-friendly contact form
- Inline JavaScript client-side validation
- Server-side form validation using Express.js
- Name, email, phone, subject, and message validation
- Skills selection using checkboxes
- Preferred contact method selection
- Consent checkbox validation
- Error messages for invalid submissions
- Successful submission confirmation page
- Temporary in-memory storage of valid submissions
- Page to view all stored submissions

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Form structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Client-side validation |
| Node.js | Server runtime |
| Express.js | Backend framework |
| EJS | Dynamic page rendering |
| Nodemon | Automatic server restart during development |

## Project Structure

```text
Task-2-Inline-Validation-Temporary-Storage/
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   ├── success.ejs
│   └── submissions.ejs
│
├── screenshots/
│   ├── 01-Contact-Form.png
│   ├── 02-Validation-Errors.png
│   ├── 03-Successful-Submission.png
│   └── 04-Temporary-Submissions.png
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## Installation and Setup

### 1. Clone or download the project

### 2. Open the project folder in VS Code

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

```text
http://localhost:3000
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Displays the contact form |
| `/submit` | Processes and validates form submissions |
| `/submissions` | Displays temporarily stored submissions |

## Validation Details

### Client-Side Validation
Inline JavaScript validates form inputs before submission and provides feedback for invalid entries.

### Server-Side Validation
Express.js validates submitted data, including:

- Full name length
- Email format
- Exactly 10 phone digits
- Valid subject selection
- Message length
- Preferred contact method
- Selected skills
- Consent confirmation

Invalid submissions are rejected and are not stored.

## Temporary Data Storage

Valid submissions are stored in a server-side JavaScript array.

**Note:** This project uses temporary in-memory storage instead of a database. Stored records are cleared whenever the server restarts.

## Screenshots

The `screenshots` folder contains images demonstrating:

1. Contact form interface
2. Server-side validation errors
3. Successful form submission
4. Temporary submissions page

## Learning Outcomes

- Working with Express.js routes and middleware
- Rendering dynamic pages using EJS
- Implementing inline JavaScript validation
- Performing server-side form validation
- Handling form data using Express
- Managing temporary server-side storage
- Building a responsive web interface

## Internship Information

**Organization:** Cognifyz Technologies  
**Internship Domain:** Full Stack Development  
**Level:** Level 1 – Beginner  
**Task:** Task 2 – Inline Styles, Basic Interaction, and Server-Side Validation

---

**Developed as part of the Cognifyz Full Stack Development Internship.**