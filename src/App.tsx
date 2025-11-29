import React, { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { Dashboard } from './components/Dashboard';
import { VerifyEmailPage } from './components/VerifyEmailPage';
import { ForgotPasswordPage } from './components/ForgotPasswordPage';
import { ResetPasswordPage } from './components/ResetPasswordPage';
import { IndustryLoginPage } from './components/IndustryLoginPage';
import { IndustryDashboard } from './components/IndustryDashboard';
import { ProfessionalDashboard } from './components/ProfessionalDashboard';

export type Page = 'landing' | 'login' | 'signup' | 'dashboard' | 'verify-email' | 'forgot-password' | 'reset-password' | 'industry-login' | 'industry-dashboard';

export interface User {
  id: string;
  _id?: string; // For industry users
  name: string;
  companyName?: string; // For industry users
  email: string;
  role: string;
  status: string;
  userType?: string; // 'regular' or 'industry'
  organization?: {
    name?: string;
    type?: string;
  };
  profile?: {
    avatar?: string;
    phone?: string;
  };
  // Industry-specific fields
  companyType?: string;
  industry?: string;
  carbonCredits?: number;
  complianceStatus?: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in on app start
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Verify token and get user info
      fetch('http://localhost:5000/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setUser(data.data.user);
          setIsLoggedIn(true);
          setCurrentPage('dashboard');
        } else {
          localStorage.removeItem('token');
        }
      })
      .catch(() => {
        localStorage.removeItem('token');
      })
      .finally(() => {
        setIsLoading(false);
      });
    } else {
      setIsLoading(false);
    }

    // Handle URL parameters for verification and reset
    const urlParams = new URLSearchParams(window.location.search);
    const urlToken = urlParams.get('token');
    
    if (window.location.pathname === '/verify-email' || urlParams.get('verify')) {
      setCurrentPage('verify-email');
    } else if (window.location.pathname === '/reset-password' || urlParams.get('reset')) {
      setCurrentPage('reset-password');
    }
  }, []);

  const handleLogin = (userData: User, token: string) => {
    console.log('🔐 Login successful, user data:', userData);
    console.log('🔑 Token:', token ? 'Received' : 'Missing');
    console.log('🏢 User type:', userData.userType);
    
    localStorage.setItem('token', token);
    setUser(userData);
    setIsLoggedIn(true);
    
    // Redirect to appropriate dashboard based on user type
    if (userData.userType === 'industry') {
      console.log('🏦 Redirecting to industry dashboard');
      setCurrentPage('industry-dashboard');
    } else {
      console.log('📊 Redirecting to regular dashboard');
      setCurrentPage('dashboard');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setIsLoggedIn(false);
    setCurrentPage('landing');
  };

  const handleNavigation = (page: Page) => {
    setCurrentPage(page);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage
            onNavigate={handleNavigation}
            isLoggedIn={isLoggedIn}
            onLogout={handleLogout}
            user={user}
          />
        );
      case 'login':
        return (
          <LoginPage
            onNavigate={handleNavigation}
            onLogin={handleLogin}
          />
        );
      case 'signup':
        return (
          <SignupPage
            onNavigate={handleNavigation}
            onLogin={handleLogin}
          />
        );
      case 'dashboard':
        return isLoggedIn ? (
          <Dashboard
            onNavigate={handleNavigation}
            onLogout={handleLogout}
            user={user}
          />
        ) : (
          <LoginPage onNavigate={handleNavigation} onLogin={handleLogin} />
        );
      case 'verify-email':
        return (
          <VerifyEmailPage
            onNavigate={handleNavigation}
            onLogin={handleLogin}
          />
        );
      case 'forgot-password':
        return (
          <ForgotPasswordPage
            onNavigate={handleNavigation}
          />
        );
      case 'reset-password':
        return (
          <ResetPasswordPage
            onNavigate={handleNavigation}
          />
        );
      case 'industry-login':
        return (
          <IndustryLoginPage
            onNavigate={handleNavigation}
            onLogin={handleLogin}
          />
        );
      case 'industry-dashboard':
        return isLoggedIn && user?.userType === 'industry' ? (
          <IndustryDashboard
            onNavigate={handleNavigation}
            onLogout={handleLogout}
            user={user}
          />
        ) : (
          <IndustryLoginPage onNavigate={handleNavigation} onLogin={handleLogin} />
        );
      default:
        return (
          <LandingPage
            onNavigate={handleNavigation}
            isLoggedIn={isLoggedIn}
            onLogout={handleLogout}
            user={user}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderPage()}
    </div>
  );
}
