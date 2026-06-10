# Basic React Application Development

## Project Overview

This project was developed as part of the MERN Stack Internship Program at Main Flow Services and Technologies Pvt. Ltd. The objective of this task was to gain hands-on experience in setting up a React application, understanding the project structure, creating components, and learning the React development workflow.

## Features

* React application setup using Vite
* Understanding of React project structure
* Creation of reusable React components
* Usage of JSX for building user interfaces
* Implementation of State using `useState`
* Implementation of Props for data transfer between components
* Hot reloading during development

## Technologies Used

* ReactJS
* Vite
* JavaScript
* CSS

## Project Structure

```text
basic-react-app
│
├── public/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── StudentCard.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## Components

### App Component (`App.jsx`)

* Serves as the main component of the application.
* Uses the `useState` hook to manage dynamic data.
* Passes data to child components using props.

### StudentCard Component (`StudentCard.jsx`)

* Receives data from the parent component through props.
* Displays the student's name and a welcome message.

## State and Props

### State

State is used to store and manage data that changes over time.

Example:

```jsx
const [name, setName] = useState("Chandra Sai Sri");
```

### Props

Props are used to pass data from a parent component to a child component.

Example:

```jsx
<StudentCard name={name} />
```

## Development Workflow

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### View Application

Open the browser and navigate to:

```text
http://localhost:5173/
```

## Observations and Learnings

* React follows a component-based architecture.
* JSX allows writing HTML-like syntax within JavaScript.
* State enables dynamic updates to the user interface.
* Props facilitate communication between components.
* Hot reloading improves development efficiency by instantly reflecting code changes in the browser.

## Challenges Faced

* Understanding the initial React project structure.
* Differentiating between state and props.
* Setting up the project environment correctly.

## Outcome

This project provided practical exposure to React fundamentals and strengthened the understanding of core concepts such as components, JSX, state management, props, and the React development workflow.

---

**Intern:** Gunapalli Chandra Sai Sri
**Domain:** MERN Stack
**Organization:** Main Flow Services and Technologies Pvt. Ltd.
