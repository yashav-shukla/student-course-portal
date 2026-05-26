const express = require('express');
const app = express();
const port = 3000;
const studentsRouter = require('./routes/students');
const coursesRouter = require('./routes/courses');

//Home Routes
app.get('/', (req, res) => {
  res.send('Welcome to the Student &  Course Portal Api!');
});

//Use Routes
app.use('/students', studentsRouter);
app.use('/courses', coursesRouter);

//404 Handler
app.use((req, res, next) => {
  res.status(404).send('Route not found');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});