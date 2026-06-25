import express from 'express';
import cors from 'cors';
import messagesRouter from './features/messages/messages.router';
// import authRouter from './features/auth/auth.router';
// import usersRouter from './features/users/users.router';
// import productsRouter from './features/products/products.router';
// import employeeRouter from './features/employee/employee.router';

const app = express();
app.use(express.json());
app.use(cors());

app.use('/api/messages', messagesRouter);
// app.use('/api/auth', authRouter);
// app.use('/api/users', usersRouter);
// app.use('/api/products', productsRouter);
// app.use('/api/employee', employeeRouter);

app.listen(9595, () => {
  console.log('Server running on http://localhost:9595');
});