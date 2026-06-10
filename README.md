# URL-Shortener
A Web Service that converts a long, complex web address into a concise, manageable link. When a user clicks the shortened URL, the system automatically redirects them to the original destination

This project is a URL shortening service built using Node.js, Express.js, MongoDB, and EJS. It allows users to convert long URLs into short links that are easier to share and manage.

The application also tracks the number of visits to each shortened URL and stores visit history for basic analytics.

## Features

* Generate short URLs from long URLs
* Redirect users to the original URL
* Track URL visits
* User authentication using JWT
* Cookie-based login sessions
* MongoDB database integration

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* EJS
* JWT Authentication

## Getting Started

### Clone the repository

```bash
git clone https://github.com/potladeepak49-arch/URL-Shortener.git
cd URL-Shortener
```

### Install dependencies

```bash
npm install
```

### Create environment variables

Create a `.env` file and add the required values:

```env
MONGODB_URI=your_connection_string
JWT_SECRET=your_secret_key
```

### Start the application

```bash
npm start
```

The application will be available on your local machine.

## What I Learned

While building this project, I gained practical experience with:

* Backend development using Express.js
* Database design using MongoDB and Mongoose
* Authentication using JWT
* Middleware implementation
* Route handling and MVC architecture
* Git and GitHub version control

## Future Improvements

Some features that can be added in future versions:

* Custom short URLs
* QR code generation
* Advanced analytics dashboard
* URL expiration support
* Rate limiting and security enhancements

## Author

Deepak Potla

GitHub: https://github.com/potladeepak49-arch

LinkedIn: https://www.linkedin.com/in/deepak-potla-a344b93a7/
