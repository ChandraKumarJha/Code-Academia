# Code Academia - C++ Teaching Website

An interactive web-based platform for learning intermediate C++ programming with lessons, quizzes, and progress tracking.

## Features

- **Interactive Lessons**: Well-structured C++ lessons with code examples
- **Comprehensive Quizzes**: Multiple-choice quizzes with immediate feedback
- **Progress Tracking**: Track your learning journey with detailed analytics
- **User Authentication**: Secure registration and login system
- **Responsive Design**: Beautiful UI that works on all devices

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Setup

1. Clone the repository
```bash
git clone https://github.com/ChandraKumarJha/Code-Academia.git
cd Code-Academia
```

2. Install dependencies
```bash
npm install
```

3. Create `.env` file
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/code-academia
JWT_SECRET=your_secure_secret_key
NODE_ENV=development
```

5. Start the server
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

6. Open your browser and navigate to `http://localhost:5000`

## Project Structure

```
Code-Academia/
├── public/              # Frontend files
│   ├── index.html      # Home page
│   ├── lessons.html    # Lessons page
│   ├── quiz.html       # Quizzes page
│   ├── dashboard.html  # User dashboard
│   ├── css/
│   │   └── style.css   # Global styles
│   └── js/
│       ├── auth.js     # Authentication logic
│       ├── app.js      # Main app logic
│       ├── lessons.js  # Lessons page logic
│       ├── quiz.js     # Quiz page logic
│       └── dashboard.js # Dashboard logic
├── models/              # Database models
│   ├── User.js
│   ├── Lesson.js
│   └── Quiz.js
├── routes/              # API routes
│   ├── auth.js
│   ├── lessons.js
│   ├── quizzes.js
│   └── progress.js
├── middleware/          # Express middleware
│   └── auth.js         # JWT authentication
├── server.js           # Main server file
├── package.json        # Dependencies
└── README.md          # This file
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Lessons
- `GET /api/lessons` - Get all lessons
- `GET /api/lessons/:id` - Get specific lesson
- `POST /api/lessons` - Create lesson (authenticated)

### Quizzes
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/:id` - Get specific quiz
- `POST /api/quizzes/:id/submit` - Submit quiz answers (authenticated)

### Progress
- `GET /api/progress` - Get user progress (authenticated)

## Sample Data

To add sample lessons and quizzes, you can insert them directly into MongoDB or create an admin endpoint. Example lesson structure:

```json
{
  "title": "Introduction to Pointers",
  "description": "Learn about pointers in C++",
  "content": "Detailed content here...",
  "codeExample": "int* ptr = &variable;",
  "difficulty": "Intermediate",
  "order": 1
}
```

## Future Enhancements

- [ ] Code editor with compiler integration
- [ ] Peer code review system
- [ ] Discussion forum
- [ ] Certificates upon completion
- [ ] Video tutorials
- [ ] Live coding sessions
- [ ] Advanced progress analytics

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

Chandra Kumar Jha

## Support

For support, please open an issue in the GitHub repository.
