# 🏥 Appointment Booking System

A full-stack **MERN Appointment Booking System** that allows patients to discover doctors, book appointments, and manage their bookings. Doctors can manage their schedules and update appointment statuses through their dashboard.

<!-- Tech Stack Badges -->
<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
</p>

---

## 📸 Screenshots

<!-- Replace these paths with your actual screenshot filenames -->

### 🔐 Login Page

![Login Page](./screenshots/login.png)

### 📝 Register Page

![Register Page](./screenshots/register.png)

### Home Page

![Home Page](./screenshots/home.png)

### Doctors Listing

![Doctors Listing](./screenshots/doctors.png)

### Book Appointment

![Book Appointment](./screenshots/book-appointment.png)

### Patient Dashboard

![Patient Dashboard](./screenshots/patient-dashboard.png)

### Doctor Dashboard

![Doctor Dashboard](./screenshots/doctor-dashboard.png)

---

## ✨ Features

### 👤 Authentication & Authorization

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access for patients and doctors.
- Protected routes.

### 🩺 Doctor Management

- Browse available doctors.
- View doctor profiles and specializations.
- View consultation fees.
- Search and filter doctors.

### 📅 Appointment Booking

- Book appointments with doctors.
- Select appointment dates and time slots.
- Enter appointment reasons.
- Prevent duplicate appointment bookings.

### 📊 Patient Dashboard

- View all booked appointments.
- Track appointment statuses.
- View upcoming and completed appointments.
- Manage appointment bookings.

### 👨‍⚕️ Doctor Dashboard

- View patient appointments.
- Manage appointment requests.
- Confirm or reject appointments.
- Update appointment statuses.
- Track completed appointments.

### 🎨 User Interface

- Responsive design.
- Clean and modern interface.
- Separate dashboards for patients and doctors.

---

## 🛠️ Tech Stack

| Technology   | Purpose                 |
| ------------ | ----------------------- |
| React.js     | Frontend user interface |
| React Router | Client-side routing     |
| Axios        | API communication       |
| Node.js      | Backend runtime         |
| Express.js   | REST API development    |
| MongoDB      | Database                |
| Mongoose     | Database modeling       |
| JWT          | Authentication          |
| bcryptjs     | Password hashing        |
| Vite         | Frontend build tool     |
| CSS3         | Styling                 |

---

## 📁 Project Structure

```text
appointment-booking-system-mern/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── seed.js
│   │   └── server.js
│   │
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ajinkya029/appointment-booking-system-mern.git
```

```bash
cd appointment-booking-system-mern
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/appointment_booking
JWT_SECRET=your_secret_key
```

Update the values according to your environment.

### 4. Seed Demo Data

Run the seed command to create demo doctors, patients, and appointments.

```bash
npm run seed
```

### 5. Start Backend Server

```bash
npm run dev
```

The backend server will run at:

```text
http://localhost:5000
```

### 6. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

---

## 🔐 Demo Credentials

The project includes preconfigured demo accounts.

### Doctor Accounts

All doctor accounts use the password: `Doctor123!`

| Name              | Email             |
| ----------------- | ----------------- |
| Dr. Aditi Sharma  | aditi@example.com |
| Dr. Rohan Mehta   | rohan@example.com |
| Dr. Neha Kulkarni | neha@example.com  |

### Patient Accounts

All patient accounts use the password: `Patient123!`

| Name           | Email             |
| -------------- | ----------------- |
| Priya Patil    | priya@example.com |
| Rahul Deshmukh | rahul@example.com |
| Sneha Joshi    | sneha@example.com |
| Arjun Shah     | arjun@example.com |

---

## 🔄 Appointment Workflow

1. Patients register or log in.
2. Patients browse the available doctors.
3. Patients select a doctor and an available time slot.
4. Patients submit an appointment request.
5. Doctors view incoming appointment requests.
6. Doctors confirm or reject appointments.
7. Patients track their appointment status.
8. Doctors update completed appointments.

---

## 📡 API Endpoints

The backend exposes RESTful API endpoints for authentication, doctors, and appointments.

| Method | Endpoint                | Description         |
| ------ | ----------------------- | ------------------- |
| POST   | `/api/auth/register`    | Register a user     |
| POST   | `/api/auth/login`       | Login               |
| GET    | `/api/doctors`          | Get all doctors     |
| GET    | `/api/doctors/:id`      | Get doctor details  |
| POST   | `/api/appointments`     | Book an appointment |
| GET    | `/api/appointments`     | Get appointments    |
| PATCH  | `/api/appointments/:id` | Update appointment  |

_Note: Refer to the backend routes for the exact request parameters and authorization requirements._

---

## 🔒 Security

- Passwords are hashed before storage.
- JWT-based authentication.
- Protected API routes.
- Role-based authorization.
- Environment variables for sensitive configuration.

---

## 🚀 Future Improvements

- Online payment integration.
- Email and SMS appointment notifications.
- Doctor availability calendar.
- Appointment cancellation and rescheduling.
- Admin dashboard.
- Patient medical history.
- Video consultation integration.

---

## 👨‍💻 Author

**Ajinkya Dhatrak**

GitHub: [@ajinkya029](https://github.com/ajinkya029)

---

⭐ If you find this project useful, consider giving it a star!
