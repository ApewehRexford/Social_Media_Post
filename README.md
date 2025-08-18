# Social_Media_Post what you need
Flask==3.0.3
Flask-Cors==5.0.0
SQLAlchemy==2.0.32
python-dotenv==1.0.1
requests==2.32.3

N# Social Media Post App

A **full-stack CRUD application** built with **React (frontend)**, **Flask (backend)**, and **SQLite (database via SQLAlchemy)**.  
The app allows users to create, view, edit, and delete posts, serving as a minimal prototype of a social media platform.

---

## 📌 Features

- 🔹 **Frontend (React)**
  - Post feed with dynamic updates
  - Create, edit, and delete posts from the UI
  - Styled with **CSS Modules** for scoped styling
  - **Axios** for API calls to the backend

- 🔹 **Backend (Flask)**
  - RESTful API with endpoints for CRUD operations
  - **SQLAlchemy ORM** for interacting with SQLite
  - Handles validation and error responses
  - Cross-Origin Resource Sharing (CORS) enabled

- 🔹 **Database**
  - **SQLite** (lightweight, file-based)
  - Easily portable and integrates well with Flask

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
clone this repository
cd Social_Media_Post

#in the backend folder
cd backend
# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate   # (Linux/Mac)
venv\Scripts\activate      # (Windows)

# Install dependencies
pip install -r requirements.txt

# Run the backend server
flask run

##in the frontend folder
cd frontend

# Install dependencies
npm install

# Run the frontend
npm start


