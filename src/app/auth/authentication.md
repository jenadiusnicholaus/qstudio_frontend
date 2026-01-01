# Authentication API Documentation

## Overview
QStudio uses **JWT (JSON Web Token)** authentication with **email-based login** for securing API endpoints. This guide covers all authentication endpoints and frontend implementation patterns.

## Key Features
- ✅ **Email-based authentication** (no username required)
- ✅ **Automatic free tier** on registration (5,000 credits)
- ✅ **Complete user profile** returned on login
- ✅ **JWT tokens** for secure API access
- ✅ **Separate registration and login** for better security

## Base URL
```
http://localhost:8080/api/auth/
```

---

## Quick Start Guide

### Complete Authentication Flow

```javascript
// 1. Register a new user
const registerResponse = await fetch('http://localhost:8080/api/v1/auth/register/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    first_name: 'John',
    last_name: 'Doe',
    password: 'SecurePass123!',
    password_confirm: 'SecurePass123!'
  })
});
// Response: { message: "...", user: {...} }

// 2. Login to get tokens and profile
const loginResponse = await fetch('http://localhost:8080/api/v1/auth/login/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'user@example.com',
    password: 'SecurePass123!'
  })
});
// Response: { access: "...", refresh: "...", user: {...complete profile...} }

const { access, refresh, user } = await loginResponse.json();
localStorage.setItem('access_token', access);
localStorage.setItem('refresh_token', refresh);

// 3. Use access token for protected endpoints
const profileResponse = await fetch('http://localhost:8080/api/v1/auth/profile/', {
  headers: { 'Authorization': `Bearer ${access}` }
});
```

---

## Authentication Flow

### Register → Login → Store Tokens → Access Protected Endpoints

```
User Registration → Success Message (no tokens)
                         ↓
                    Login with Email + Password
                         ↓
        Get JWT Tokens + Complete User Profile
                         ↓
                Store tokens in localStorage
                         ↓
              Include Bearer token in API requests
```

---

## Endpoints

### 1. User Registration

**POST** `/api/auth/register/`

Register a new user account with email only (no username required).

#### Request Body
```json
{
  "email": "user@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "password": "securePassword123!",
  "password_confirm": "securePassword123!"
}
```

#### Response (201 Created)
```json
{
  "message": "User registered successfully. Please login to continue.",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe"
  }
}
```

**🎁 Automatic Benefits:**
Upon successful registration, users automatically receive:
- ✅ Credit wallet created
- ✅ Free tier subscription (5,000 credits/month)
- ✅ Initial 5,000 credits allocated and ready to use
- ✅ 30-day billing period started

**⚠️ Important:** 
- No tokens are returned on registration
- Users must login separately to obtain JWT tokens
- This is a security best practice (separation of registration and authentication)
```

#### Error Response (400 Bad Request)
```json
{
  "email": ["user with this email already exists."],
  "password": ["This password is too common."]
}
```

---

### 2. User Login

**POST** `/api/auth/login/`

Authenticate user and obtain JWT tokens with user profile data.

#### Request Body
```json
{
  "email": "user@example.com",
  "password": "securePassword123!"
}
```

#### Response (200 OK)
```json
{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "full_name": "John Doe",
    "profile_photo": "http://localhost:8080/media/profile_photos/user.jpg",
    "is_verified": false,
    "permissions": {
      "is_staff": false,
      "is_superuser": false,
      "is_active": true,
      "groups": [],
      "user_permissions": []
    },
    "subscription": {
      "id": 1,
      "plan_name": "Free Trial",
      "plan_type": "free",
      "monthly_credits": 5000,
      "price": "0.00",
      "status": "active",
      "is_active": true,
      "current_period_start": "2025-01-01T10:30:00Z",
      "current_period_end": "2025-02-01T10:30:00Z",
      "auto_renew": true,
      "features": {
        "max_characters_per_generation": 1000,
        "voice_types": ["standard"],
        "max_cloned_voices": 0,
        "api_access": false,
        "priority_support": false
      }
    },
    "wallet": {
      "subscription_credits": 5000,
      "payg_credits": 0,
      "total_credits": 5000
    },
    "created_at": "2025-01-01T10:30:00Z",
    "updated_at": "2025-01-01T10:30:00Z"
  }
}
```

#### Error Response (401 Unauthorized)
```json
{
  "detail": "No active account found with the given credentials"
}
```

**💡 Note:** The login response now includes complete user profile data, eliminating the need for a separate profile API call after login.

**📊 User Profile Data Included:**
- Basic information (email, name, verification status)
- Profile photo URL
- User permissions and roles
- **Current subscription** (plan name, type, credits, features, billing period)
- **Credit wallet** (subscription credits, PAYG credits, total)
- Account timestamps

This means you can immediately display user info, subscription status, and credit balance after login!

---

### 3. Refresh Access Token

**POST** `/api/auth/refresh/`

Get a new access token using the refresh token.

#### Request Body
```json
{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Response (200 OK)
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Error Response (401 Unauthorized)
```json
{
  "detail": "Token is invalid or expired",
  "code": "token_not_valid"
}
```

---

### 4. Verify Token

**POST** `/api/auth/verify/`

Verify if a token is valid.

#### Request Body
```json
{
  "token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Response (200 OK)
```json
{}
```

#### Error Response (401 Unauthorized)
```json
{
  "detail": "Token is invalid or expired",
  "code": "token_not_valid"
}
```

---

### 5. Get User Profile

**GET** `/api/auth/profile/`

Get current authenticated user's profile with subscription, wallet, and permissions.

#### Headers
```
Authorization: Bearer <access_token>
```

#### Response (200 OK)
```json
{
  "id": 1,
  "email": "user@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "full_name": "John Doe",
  "profile_photo": "http://localhost:8080/media/profile_photos/user_123.jpg",
  "is_verified": false,
  "permissions": {
    "is_staff": false,
    "is_superuser": false,
    "is_active": true,
    "groups": [],
    "user_permissions": []
  },
  "subscription": {
    "id": 1,
    "plan_name": "Free Trial",
    "plan_type": "free",
    "monthly_credits": 5000,
    "price": "0.00",
    "status": "active",
    "is_active": true,
    "current_period_start": "2025-01-01T10:30:00Z",
    "current_period_end": "2025-02-01T10:30:00Z",
    "auto_renew": true,
    "features": {
      "max_characters_per_generation": 1000,
      "voice_types": ["standard"],
      "max_cloned_voices": 0,
      "api_access": false,
      "priority_support": false
    }
  },
  "wallet": {
    "subscription_credits": 5000,
    "payg_credits": 0,
    "total_credits": 5000
  },
  "created_at": "2025-01-01T10:30:00Z",
  "updated_at": "2025-01-01T10:30:00Z"
}
```

---

### 6. Update User Profile

**PUT** `/api/auth/profile/`

Update current user's profile information (supports multipart/form-data for photo upload).

#### Headers
```
Authorization: Bearer <access_token>
Content-Type: application/json  (or multipart/form-data for photo upload)
```

#### Request Body (partial update supported)
```json
{
  "first_name": "Jane",
  "last_name": "Smith"
}
```

#### Photo Upload (multipart/form-data)
```
Form Data:
  first_name: Jane
  last_name: Smith
  profile_photo: <file>
```

#### Response (200 OK)
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "last_name": "Smith",
  "full_name": "Jane Smith",
  "profile_photo": "http://localhost:8080/media/profile_photos/user_123_updated.jpg",
  "is_verified": false,
  "permissions": {
    "is_staff": false,
    "is_superuser": false,
    "is_active": true,
    "groups": [],
    "user_permissions": []
  },
  "subscription": {
    "id": 1,
    "plan_name": "Free Trial",
    "plan_type": "free",
    "monthly_credits": 5000,
    "price": "0.00",
    "status": "active",
    "is_active": true,
    "current_period_start": "2025-01-01T10:30:00Z",
    "current_period_end": "2025-02-01T10:30:00Z",
    "auto_renew": true,
    "features": {
      "max_characters_per_generation": 1000,
      "voice_types": ["standard"],
      "max_cloned_voices": 0,
      "api_access": false,
      "priority_support": false
    }
  },
  "wallet": {
    "subscription_credits": 5000,
    "payg_credits": 0,
    "total_credits": 5000
  },
  "created_at": "2025-01-01T10:30:00Z",
  "updated_at": "2025-01-01T12:45:00Z"
}
```

---

### 7. Change Password

**POST** `/api/auth/change-password/`

Change the current user's password.

#### Headers
```
Authorization: Bearer <access_token>
```

#### Request Body
```json
{
  "current_password": "oldPassword123!",
  "new_password": "newSecurePassword456!",
  "new_password_confirm": "newSecurePassword456!"
}
```

#### Response (200 OK)
```json
{
  "message": "Password changed successfully"
}
```

#### Error Response (400 Bad Request)
```json
{
  "current_password": ["Current password is incorrect."],
  "new_password": ["New password fields didn't match."]
}
```

---

### 8. Logout

**POST** `/api/auth/logout/`

Logout user by blacklisting the refresh token.

#### Headers
```
Authorization: Bearer <access_token>
```

#### Request Body
```json
{
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

#### Response (200 OK)
```json
{
  "message": "Logged out successfully"
}
```

---

## Frontend Implementation

### 1. Setting Up Axios Interceptors

```javascript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If error is 401 and we haven't tried to refresh yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(`${API_BASE_URL}/auth/refresh/`, {
          refresh: refreshToken,
        });

        const { access } = response.data;
        localStorage.setItem('access_token', access);

        // Retry original request with new token
        originalRequest.headers.Authorization = `Bearer ${access}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh failed - logout user
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
```

---

### 2. Authentication Service (React Example)

```javascript
// services/authService.js
import api from './api';

export const authService = {
  // Register new user
  register: async (userData) => {
    const response = await api.post('/auth/register/', userData);
    // No tokens returned - user must login after registration
    return response.data;
  },

  // Login user
  login: async (email, password) => {
    const response = await api.post('/auth/login/', { email, password });
    localStorage.setItem('access_token', response.data.access);
    localStorage.setItem('refresh_token', response.data.refresh);
    return response.data; // Returns { access, refresh, user }
  },

  // Logout user
  logout: async () => {
    const refreshToken = localStorage.getItem('refresh_token');
    if (refreshToken) {
      try {
        await api.post('/auth/logout/', { refresh_token: refreshToken });
      } catch (error) {
        console.error('Logout error:', error);
      }
    }
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },

  // Get user profile
  getProfile: async () => {
    const response = await api.get('/auth/profile/');
    return response.data;
  },

  // Update user profile
  updateProfile: async (profileData) => {
    const response = await api.put('/auth/profile/', profileData);
    return response.data;
  },

  // Change password
  changePassword: async (passwordData) => {
    const response = await api.post('/auth/change-password/', passwordData);
    return response.data;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },

  // Get access token
  getAccessToken: () => {
    return localStorage.getItem('access_token');
  },
};
```

---

### 3. Auth Context (React Context API)

```javascript
// contexts/AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated on mount
    const initAuth = async () => {
      if (authService.isAuthenticated()) {
        try {
          const userData = await authService.getProfile();
          setUser(userData);
        } catch (error) {
          console.error('Failed to fetch user:', error);
          authService.logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const register = async (userData) => {
    const response = await authService.register(userData);
    // Don't set user yet - they need to login
    return response;
  };

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    // User data is now included in login response
    setUser(response.user);
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
  };

  const updateProfile = async (profileData) => {
    const updatedUser = await authService.updateProfile(profileData);
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        updateProfile,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

---

### 4. Protected Route Component

```javascript
// components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
```

---

### 5. Login Component Example

```javascript
// components/Login.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <div className="error">{error}</div>}
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
};

export default Login;
```

---

### 6. Register Component Example

```javascript
// components/Register.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    password: '',
    password_confirm: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      await register(formData);
      // Registration successful - redirect to login
      alert('Registration successful! Please login to continue.');
      navigate('/login');
    } catch (err) {
      setErrors(err.response?.data || { general: 'Registration failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {errors.email && <span className="error">{errors.email[0]}</span>}
        </div>
        
        <div>
          <label>Username:</label>
          <input
            type="text"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div>
          <label>Last Name:</label>
          <input
            type="text"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {errors.password && <span className="error">{errors.password[0]}</span>}
        </div>
        
        <div>
          <label>Confirm Password:</label>
          <input
            type="password"
            name="password_confirm"
            value={formData.password_confirm}
            onChange={handleChange}
            required
          />
        </div>
        
        {errors.general && <div className="error">{errors.general}</div>}
        
        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
};

export default Register;
```

---

### 7. Profile Component with Photo Upload

```javascript
// components/Profile.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { authService } from '../services/authService';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
      });
      setPhotoPreview(user.profile_photo);
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('first_name', formData.first_name);
      formDataToSend.append('last_name', formData.last_name);
      if (photoFile) {
        formDataToSend.append('profile_photo', photoFile);
      }

      // Use FormData for file upload
      const response = await api.put('/auth/profile/', formDataToSend, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      await updateProfile(response.data);
      alert('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.detail || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div>Loading...</div>;

  return (
    <div className="profile-container">
      <h2>My Profile</h2>
      
      {/* Profile Photo */}
      <div className="profile-photo-section">
        {photoPreview && (
          <img 
            src={photoPreview} 
            alt="Profile" 
            className="profile-photo"
            style={{ width: 150, height: 150, borderRadius: '50%', objectFit: 'cover' }}
          />
        )}
        <input 
          type="file" 
          accept="image/*"
          onChange={handlePhotoChange}
        />
      </div>

      {/* User Info */}
      <div className="user-info">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Username:</strong> {user.username}</p>
        <p>strong>Verified:</strong> 
          {user.is_verified ? ' ✅ Yes' : ' ❌ No'}
        </p>
      </div>

      {/* Subscription Info */}
      {user.subscription && (
        <div className="subscription-info">
          <h3>Subscription</h3>
          <p><strong>Plan:</strong> {user.subscription.plan_name}</p>
          <p><strong>Monthly Credits:</strong> {user.subscription.monthly_credits.toLocaleString()}</p>
          <p><strong>Price:</strong> ${user.subscription.price}/month</p>
          <p><strong>Status:</strong> {user.subscription.status}</p>
          <p><strong>Auto Renew:</strong> {user.subscription.auto_renew ? 'Yes' : 'No'}</p>
        </div>
      )}

      {/* Wallet Info */}
      {user.wallet && (
        <div className="wallet-info">
          <h3>Credit Balance</h3>
          <p><strong>Subscription Credits:</strong> {user.wallet.subscription_credits.toLocaleString()}</p>
          <p><strong>PAYG Credits:</strong> {user.wallet.payg_credits.toLocaleString()}</p>
          <p><strong>Total Credits:</strong> {user.wallet.total_credits.toLocaleString()}</p>
        </div>
      )}

      {/* Permissions */}
      {user.permissions && (
        <div className="permissions-info">
          <h3>Account Status</h3>
          <p><strong>Active:</strong> {user.permissions.is_active ? 'Yes' : 'No'}</p>
          <p><strong>Staff:</strong> {user.permissions.is_staff ? 'Yes' : 'No'}</p>
          {user.permissions.groups.length > 0 && (
            <p><strong>Groups:</strong> {user.permissions.groups.join(', ')}</p>
          )}
        </div>
      )}

      {/* Edit Form */}
      <form onSubmit={handleSubmit}>
        <h3>Update Profile</h3>
        
        <div>
          <label>First Name:</label>
          <input
            type="text"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div>
          <label>Last Name:</label>
          <input
            type="text"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            required
          />
        </div>
        
        {error && <div className="error">{error}</div>}
        
        <button type="submit" disabled={loading}>
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
```

---

## Security Best Practices

### 1. Token Storage
- **Recommended:** Store tokens in `localStorage` or `sessionStorage`
- **Not Recommended:** Cookies (unless httpOnly and secure)
- Clear tokens on logout

### 2. Token Expiration
- **Access Token:** Short-lived (typically 5-15 minutes)
- **Refresh Token:** Long-lived (typically 1-7 days)
- Implement automatic refresh before expiration

### 3. HTTPS
- Always use HTTPS in production
- Never send tokens over HTTP

### 4. Error Handling
- Don't expose sensitive error details to users
- Log authentication errors for monitoring
- Redirect to login on authentication failures

### 5. CORS Configuration
- Configure CORS properly on backend
- Only allow trusted origins in production

---

## Common Error Codes

| Status Code | Meaning | Action |
|-------------|---------|--------|
| 200 | Success | Continue |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Check request payload |
| 401 | Unauthorized | Token expired/invalid - refresh or login |
| 403 | Forbidden | User doesn't have permission |
| 404 | Not Found | Endpoint doesn't exist |
| 500 | Server Error | Contact support |

---

## Testing Authentication

### Using cURL

```bash
# 1. Register (No username needed!)
curl -X POST http://localhost:8080/api/v1/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "first_name": "Test",
    "last_name": "User",
    "password": "TestPass123!",
    "password_confirm": "TestPass123!"
  }'

# Response:
# {
#   "message": "User registered successfully. Please login to continue.",
#   "user": { "id": 1, "email": "test@example.com", ... }
# }

# 2. Login (Get tokens + complete profile)
curl -X POST http://localhost:8080/api/v1/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123!"
  }'

# Response:
# {
#   "refresh": "eyJ...",
#   "access": "eyJ...",
#   "user": {
#     "email": "test@example.com",
#     "subscription": { "plan_name": "Free", "monthly_credits": 5000, ... },
#     "wallet": { "total_credits": 5000, ... },
#     ...
#   }
# }

# 3. Get Profile (if you need to refresh user data later)
curl -X GET http://localhost:8080/api/v1/auth/profile/ \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# 4. Refresh Token
curl -X POST http://localhost:8080/api/v1/auth/refresh/ \
  -H "Content-Type: application/json" \
  -d '{
    "refresh": "YOUR_REFRESH_TOKEN"
  }'
```

### Using Python

```python
import requests

BASE_URL = 'http://localhost:8080/api/v1/auth'

# Register
register_data = {
    'email': 'test@example.com',
    'first_name': 'Test',
    'last_name': 'User',
    'password': 'TestPass123!',
    'password_confirm': 'TestPass123!'
}
response = requests.post(f'{BASE_URL}/register/', json=register_data)
print(response.json())

# Login
login_data = {
    'email': 'test@example.com',
    'password': 'TestPass123!'
}
response = requests.post(f'{BASE_URL}/login/', json=login_data)
tokens = response.json()

# Access token and user data available immediately
access_token = tokens['access']
user_data = tokens['user']
print(f"Credits: {user_data['wallet']['total_credits']}")
print(f"Plan: {user_data['subscription']['plan_name']}")

# Use token for protected endpoints
headers = {'Authorization': f'Bearer {access_token}'}
profile = requests.get(f'{BASE_URL}/profile/', headers=headers)
print(profile.json())
```

### Complete Test Flow

```bash
# Run this complete test
python -c "
import requests, uuid

# 1. Register
email = f'test_{uuid.uuid4().hex[:6]}@test.com'
reg = requests.post('http://localhost:8080/api/v1/auth/register/', json={
    'email': email, 
    'first_name': 'Test', 
    'last_name': 'User',
    'password': 'Test123!', 
    'password_confirm': 'Test123!'
})
print(f'✅ Registration: {reg.status_code}')

# 2. Login
login = requests.post('http://localhost:8080/api/v1/auth/login/', 
    json={'email': email, 'password': 'Test123!'})
data = login.json()
print(f'✅ Login: {login.status_code}')
print(f'✅ User: {data[\"user\"][\"email\"]}')
print(f'✅ Credits: {data[\"user\"][\"wallet\"][\"total_credits\"]}')
print(f'✅ Plan: {data[\"user\"][\"subscription\"][\"plan_name\"]}')
"
```

---

## Troubleshooting

### Issue: "username field is required" error
**Solution:** Username is not used anymore. Remove any `username` field from your requests. Only `email`, `first_name`, `last_name`, and `password` are required for registration.

### Issue: No tokens after registration
**Solution:** This is intentional! Registration and login are separate for security. After registration, call the login endpoint to get tokens.

### Issue: Token Refresh Loop
**Solution:** Check if refresh token is properly stored and not expired. Implement a retry limit in your interceptor.

### Issue: CORS Errors
**Solution:** Ensure backend has proper CORS configuration. Check `django-cors-headers` settings in Django settings.

### Issue: 401 on All Requests
**Solution:** 
- Verify token format is `Bearer <token>` (with space)
- Check token is not expired
- Ensure you're using the access token, not refresh token
- Try refreshing the token using the refresh endpoint

### Issue: Registration Fails with Password Error
**Solution:** Password must meet Django's validation requirements:
- At least 8 characters
- Not entirely numeric
- Not too common
- Not too similar to user information

### Issue: Email Already Exists
**Solution:** Use a different email or login with existing credentials. Each email can only be registered once.

### Issue: User data not showing after login
**Solution:** Make sure you're using the latest version of the API. The user data is in the `user` key of the login response.

---

## Additional Resources

- [JWT.io](https://jwt.io/) - JWT debugger
- [Django REST Framework SimpleJWT Docs](https://django-rest-framework-simplejwt.readthedocs.io/)
- Project Swagger Documentation: `http://localhost:8080/swagger/`
- [QStudio Billing API](./BILLING_API.md) - Credit and subscription management

---

## Summary

### What You Get Out of the Box

✅ **Email-Based Authentication**
- No username required, just email + password
- Simple and modern authentication flow

✅ **Automatic Free Tier**
- 5,000 credits on registration
- Free subscription plan
- Ready to use immediately

✅ **Complete User Profile on Login**
- No need for separate profile API call
- Subscription details included
- Wallet balance included
- Permissions included

✅ **Security Best Practices**
- Separate registration and login
- JWT with refresh tokens
- Password validation
- Token expiration handling

### Implementation Checklist

- [ ] Store tokens securely (localStorage/sessionStorage)
- [ ] Implement token refresh interceptor
- [ ] Handle authentication errors gracefully
- [ ] Show user profile data (from login response)
- [ ] Display credit balance and subscription
- [ ] Implement logout functionality
- [ ] Use HTTPS in production
- [ ] Handle token expiration

---

## Support

For issues or questions, please contact the development team or create an issue in the project repository.

**Last Updated:** December 31, 2025
