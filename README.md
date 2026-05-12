<<<<<<< HEAD
# 🍎 Teacher Portal Full-Stack Dashboard

Welcome to the newly updated, professional-grade Teacher Portal. This project has been modernized with a **React.js** frontend, a **Spring Boot** backend, and a **MySQL** database.

## 📁 Project Structure
- `/frontend`: React.js (Vite) dashboard UI.
- `/backend`: Spring Boot REST API.
- `/database`: MySQL schema and seed data.
- `index.html` & `style.css`: Legacy static version (for reference).

---

## 🚀 Running the Project

### Phase 1: Database Setup (MySQL)
1.  **Start MySQL**: Ensure your MySQL server is running.
2.  **Run Schema**: Execute the SQL commands in [`database/schema.sql`](./database/schema.sql) to create the `teacher_portal` database and seed initial records.
    - *Command Line*: `mysql -u root -p < database/schema.sql`
3.  **Check Credentials**: Ensure your root password is correct in the [application.properties](./backend/src/main/resources/application.properties) file.

### Phase 2: Backend Setup (Java Spring Boot)
1.  **Open Backend**: Navigate to the `/backend` directory.
2.  **Run with Maven**:
    - *Using IDE*: Open `backend` as a Maven project and run `TeacherPortalApplication.java`.
    - *Using Terminal*: `mvn spring-boot:run` (if Maven is installed).
3.  **Verify**: Visit `http://localhost:8080/api/dashboard` to see the JSON data.

### Phase 3: Frontend Setup (React.js)
1.  **Navigate to Frontend**:
    ```bash
    cd frontend
    ```
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
3.  **Launch the Dashboard**:
    ```bash
    npm run dev
    ```
4.  **Access UI**: Open the URL displayed (usually `http://localhost:5173`) in your browser.

---

## ✨ Features
- **Responsive Design**: Professional glassmorphism UI that works on all screen sizes.
- **Dynamic Data**: Real-time updates from a MySQL database.
- **RESTful API**: Clean separation of concerns between frontend and backend.
- **Modern Icons**: Polished look using Lucide-React.

*Enjoy your professional Teacher Portal!*
=======
# Teacher_AdminPortal
Admin side web application for teacher
>>>>>>> 46115eb126774cbd12532a0a46df3465a0d11125
