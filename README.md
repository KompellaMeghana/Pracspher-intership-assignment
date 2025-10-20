# 🧩 PracSphere — Full-Stack Developer Internship Assignment

This repository contains my submission for the **Full-Stack Developer Internship Assignment** at **Shel-B Technologies Private Limited**.  

**PracSphere** is a full-stack **Task Management Application** designed to help users efficiently manage their daily tasks. Built with a robust and modern tech stack — **Next.js**, **TypeScript**, **Tailwind CSS**, and **MongoDB** — it delivers a seamless, responsive, and intuitive user experience.

---

## ✨ Key Features

- **🔐 User Authentication:** Secure signup and login using **NextAuth**, ensuring safe and persistent user sessions.  
- **🗂️ Task Management:** Complete **CRUD** (Create, Read, Update, Delete) functionality for adding, editing, and organizing tasks.  
- **📊 Interactive Dashboard:** Personalized dashboard displaying task insights and visual statistics for better productivity tracking.  
- **📱 Responsive UI:** Modern and accessible interface optimized for both desktop and mobile devices using **Tailwind CSS**.

---

## 🚀 Local Setup & Installation

Follow the instructions below to run the project locally on your system:

1. **Clone the Repository**
    ```bash
    git clone https://github.com/KompellaMeghana/Pracspher-intership-assignment.git
    cd pracsphere-assignment
    ```

2. **Install Dependencies**  
   The project uses **pnpm** as the package manager.
    ```bash
    pnpm install
    ```

3. **Configure Environment Variables**  
   Create a `.env` file in the project root. Copy the contents from `.env.example` and provide the following:
   - **MONGODB_URI:** Your MongoDB connection string  
   - **NEXTAUTH_SECRET:** A secure random string (can be generated using `openssl rand -base64 32`)

4. **Start the Development Server**
    ```bash
    pnpm run dev
    ```

The application will be available at:  
👉 **http://localhost:3000**

---

## 📸 Application Screenshots

Below are some screenshots showcasing the main features and interface of **PracSphere**:

### 🏠 Landing Page  
![Landing Page](./screenshots/landingpage.png)

### 📝 Signup Page  
![Signup Page](./screenshots/signup.png)

### 🔐 Login Page  
![Login Page](./screenshots/login.png)

### 📊 Dashboard  
![Dashboard](./screenshots/dashboard.png)

### ✅ Task Manager  
![Task Manager](./screenshots/tasks.png)

### 👤 Profile Page  
![Profile](./screenshots/profile.png)

---

## 🛠️ Tech Stack

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS  
- **Backend:** Next.js API Routes + MongoDB (via Mongoose)  
- **Authentication:** NextAuth (Email/Password)  
- **Package Manager:** pnpm  

---

## 💡 Future Enhancements

- Add dark/light theme toggle  
- Implement drag-and-drop task reordering  
- Enable task sharing and collaboration features  
- Integrate notifications and reminders  

---

## 📄 License

This project was developed solely for the **Full-Stack Developer Internship Assignment** at **Shel-B Technologies Pvt. Ltd.** and is intended for evaluation and learning purposes.

---

> _Crafted with precision using Next.js, Tailwind CSS, and MongoDB._
