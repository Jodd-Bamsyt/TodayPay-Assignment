# Quiz App

A clean, responsive quiz application built with the **MERN stack** (MongoDB, Express, React, Node.js) and enhanced with **Framer Motion** animations.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [How to Use](#how-to-use)
- [Design Decisions](#design-decisions)
- [Future Improvements](#future-improvements)
- [Live Demo](#live-demo)
- [Contact](#contact)

---

## Overview

This Quiz App allows users to take multiple-choice quizzes, tracking their score and showing detailed results upon completion. It supports dynamic question loading, clean UX/UI, and smooth animations.

---

## Features

- Responsive UI compatible with desktop and mobile.
- Displays one question at a time with four options.
- Navigation controls: Next, Previous, and Submit.
- Real-time score and progress display.
- Loads questions from a backend API (MongoDB) or local JSON fallback.
- Tracks correct and incorrect answers.
- Results summary with answer comparison.
- Restart quiz option.
- Animations powered by **Framer Motion** for smooth transitions.
- Bonus: React Router for `/quiz` and `/results` routes.
- Handles loading states and error handling gracefully.

---

## Tech Stack

- **Frontend:** React (Functional components, Hooks), React Router, Framer Motion, CSS/Tailwind (whichever you used)
- **Backend:** Node.js, Express
- **Database:** MongoDB (for question storage and potentially user scores)
- **Others:** Axios or Fetch API for data fetching

---

## Getting Started

### Prerequisites

- Node.js and npm installed
- MongoDB installed and running or access to MongoDB Atlas

### Installation

1. Clone the repo

```bash
git clone https://github.com/your-username/your-repo.git
cd your-repo



cd backend
npm install
npm start



cd ../frontend
npm install
npm start
