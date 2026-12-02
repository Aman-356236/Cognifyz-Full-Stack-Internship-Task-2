# ConnectSpace – Student Contact & Collaboration Portal

### Cognifyz Full Stack Development Internship

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)

**Level 1 – Beginner | Task 2**

---

## About The Project

**ConnectSpace** is an interactive and responsive student contact and collaboration portal developed as part of the Cognifyz Full Stack Development Internship.

This project extends the basic contact portal by introducing inline JavaScript validation, server-side form validation, and temporary server-side data storage.

Users can submit their contact information, select their areas of interest, choose a preferred contact method, and send collaboration requests through an interactive form.

The application validates submitted information on both the client side and server side before storing valid submissions temporarily in server memory.

## Features

- Clean and responsive user interface.
- Extended student contact and collaboration form.
- Inline JavaScript client-side validation.
- Server-side form validation using Express.js.
- Full name length validation.
- Email format validation.
- Exactly 10-digit phone number validation.
- Subject selection validation.
- Message length validation (10–500 characters).
- Preferred contact method selection.
- Multiple skills selection using checkboxes.
- Consent checkbox validation.
- Error messages for invalid form submissions.
- Successful submission confirmation page.
- Temporary storage of validated submissions.
- Dedicated page to view all stored submissions.
- Character counter for the message field.

## Tech Stack

| **Technology** | **Purpose** |
|---|---|
| HTML5 | Form structure |
| CSS3 | Styling and responsive design |
| JavaScript | Inline client-side validation |
| Node.js | Server-side runtime |
| Express.js | Backend framework |
| EJS | Dynamic server-side rendering |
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
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Visual Studio Code (recommended)

### Installation

**1. Clone the repository.**

```bash
git clone https://github.com/Aman-356236/Cognifyz-Full-Stack-Internship-Task-2.git
```

**2. Open the project directory in the terminal.**

```bash
cd Cognifyz-Full-Stack-Internship-Task-2
```

**3. Install the dependencies.**

```bash
npm install
```

**4. Start the development server.**

```bash
npm run dev
```

Alternatively, use:

```bash
npm start
```

**5. Open the application in your browser.**

```text
http://localhost:3000
```

## Application Screenshots

### 1. Contact Form

![ConnectSpace Contact Form](screenshots/01-Contact-Form.png)

### 2. Server-Side Validation Errors

![Form Validation Errors](screenshots/02-Validation-Errors.png)

### 3. Successful Form Submission

![Successful Form Submission](screenshots/03-Successful-Submission.png)

### 4. Temporary Submissions

![Temporary Submissions Page](screenshots/04-Temporary-Submissions.png)

## How It Works

1. The user opens the ConnectSpace contact form.
2. The user enters personal contact details and selects a subject, preferred contact method, and skills.
3. Inline JavaScript performs client-side validation.
4. The form sends the submitted information to the Express server through a POST request.
5. The server performs additional validation on all submitted fields.
6. If validation fails, the form displays appropriate error messages and invalid data is not stored.
7. If validation succeeds, the submission is stored in a temporary server-side JavaScript array.
8. An EJS success page displays the submitted information.
9. Users can visit the `/submissions` route to view stored submissions.

## Application Routes

| **Route** | **Description** |
|---|---|
| `/` | Displays the contact form |
| `/submit` | Processes and validates form submissions |
| `/submissions` | Displays temporarily stored submissions |

## Validation Details

### Client-Side Validation

Inline JavaScript is used to validate form fields before submission. It provides immediate feedback and prevents incomplete or invalid form submissions.

### Server-Side Validation

Express.js performs additional validation to ensure submitted data meets the required conditions.

- Full name must contain 3–50 characters.
- Email address must follow a valid email format.
- Phone number must contain exactly 10 digits.
- A valid subject must be selected.
- Message must contain 10–500 characters.
- A valid contact method must be selected.
- At least one valid skill must be selected.
- Consent confirmation is required.

Invalid submissions are rejected by the server and are not added to temporary storage.

## Temporary Data Storage

Validated submissions are stored in a server-side JavaScript array.

The `/submissions` route displays the records currently available in server memory.

**Important:** This project uses temporary in-memory storage instead of a database. All stored submissions are cleared when the server restarts.

## Learning Outcomes

Through this task, I practised:

- Extending HTML forms with additional fields and interactions.
- Implementing inline JavaScript validation.
- Performing server-side validation using Express.js.
- Handling and validating form data.
- Using EJS to render dynamic pages.
- Storing validated data temporarily in server memory.
- Displaying dynamically generated submission records.
- Improving the user experience through validation feedback.

## Internship Information

| **Detail** | **Information** |
|---|---|
| Organization | Cognifyz Technologies |
| Internship | Full Stack Development |
| Level | Level 1 – Beginner |
| Task Number | Task 2 |
| Task Name | Inline Styles, Basic Interaction, and Server-Side Validation |

---

**Developed as part of the Cognifyz Full Stack Development Internship.**