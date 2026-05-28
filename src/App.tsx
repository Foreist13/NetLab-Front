import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container, Typography } from '@mui/material';
import Navbar from './login/Navbar';
import LoginForm from './login/loginform';
import AddBookForm from './login/AddBookForm';
import AddUserForm from './login/AddUserForm';
import BookListDisplay from './login/BookListDisplay';
import UserListDisplay from './login/UserListDisplay';

const ProtectedRoute = ({ children, requireStaff }: { children: React.ReactNode, requireStaff?: boolean }) => {
  const token = localStorage.getItem('jwt_token');
  const role = localStorage.getItem('role');

  if (!token) {
    return <Navigate to="/" replace />;
  }

  if (requireStaff && role !== 'STAFF' && role !== 'ADMIN' && role !== 'LIBRARY_STAFF') {
    return <Navigate to="/books" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
      <Router>
        <Navbar />
        <Container maxWidth="md">
          <Routes>
            <Route path="/" element={
              <>
                <Typography variant="h4" gutterBottom align="center">Login</Typography>
                <LoginForm />
              </>
            } />

            <Route path="/add-user" element={
              <ProtectedRoute requireStaff={true}>
                <>
                  <Typography variant="h4" gutterBottom align="center">Add a New User</Typography>
                  <AddUserForm />
                </>
              </ProtectedRoute>
            } />

            <Route path="/add-book" element={
              <ProtectedRoute requireStaff={true}>
                <>
                  <Typography variant="h4" gutterBottom align="center">Add a New Book</Typography>
                  <AddBookForm />
                </>
              </ProtectedRoute>
            } />

            <Route path="/books" element={
              <ProtectedRoute>
                <>
                  <Typography variant="h4" gutterBottom align="center">Current Books</Typography>
                  <BookListDisplay />
                </>
              </ProtectedRoute>
            } />

            <Route path="/users" element={
              <ProtectedRoute>
                <>
                  <Typography variant="h4" gutterBottom align="center">Current Users</Typography>
                  <UserListDisplay />
                </>
              </ProtectedRoute>
            } />
          </Routes>
        </Container>
      </Router>
  );
}

export default App;