# My Website Project

This project is a web application that includes user authentication features such as login and registration. It is structured with a backend implemented in Python using Flask and a frontend built with HTML.

## Project Structure

```
my-website-project
├── backend
│   ├── app.py
│   ├── routes
│   │   ├── auth.py
│   │   └── __init__.py
│   ├── models
│   │   └── user.py
│   └── requirements.txt
├── frontend
│   ├── public
│   │   └── index.html
│   └── src
│       ├── login.html
│       └── register.html
└── README.md
```

## Backend

The backend is built using Flask and handles user authentication. It includes:

- **app.py**: The entry point of the application that initializes the Flask app and sets up routes.
- **routes/auth.py**: Contains routes for user login and registration.
- **models/user.py**: Defines the User model for managing user data.
- **requirements.txt**: Lists the dependencies required for the backend.

## Frontend

The frontend consists of HTML files for user interaction:

- **public/index.html**: The main entry point for the web application.
- **src/login.html**: The login page where users can enter their credentials.
- **src/register.html**: The registration page for new users to create an account.

## Setup Instructions

1. Clone the repository to your local machine.
2. Navigate to the `backend` directory and install the required dependencies:
   ```
   pip install -r requirements.txt
   ```
3. Run the backend server:
   ```
   python app.py
   ```
4. Open the `frontend/public/index.html` file in your web browser to access the application.

## Features

- User registration and login functionality.
- Simple and clean user interface.
- Built with Flask for the backend and HTML for the frontend.

## License

This project is licensed under the MIT License.