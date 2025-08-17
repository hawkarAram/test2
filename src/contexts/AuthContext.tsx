import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  register: (email: string, password: string, username: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('animestream_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('animestream_user');
      }
    }

    // Create demo user if no users exist
    const existingUsers = JSON.parse(localStorage.getItem('animestream_users') || '[]');
    if (existingUsers.length === 0) {
      const demoUser = {
        id: 'demo-user',
        email: 'demo@animestream.com',
        username: 'DemoUser',
        password: 'demo123',
        createdAt: new Date().toISOString(),
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=DemoUser'
      };
      localStorage.setItem('animestream_users', JSON.stringify([demoUser]));
    }

    setLoading(false);
  }, []);

  // Save user to localStorage whenever user changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('animestream_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('animestream_user');
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    setLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get users from localStorage
      const users = JSON.parse(localStorage.getItem('animestream_users') || '[]');
      
      // Find user by email
      const foundUser = users.find((u: any) => u.email === email);
      
      if (!foundUser) {
        setLoading(false);
        return { success: false, message: 'User not found. Please check your email or sign up.' };
      }
      
      if (foundUser.password !== password) {
        setLoading(false);
        return { success: false, message: 'Incorrect password. Please try again.' };
      }
      
      // Login successful
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      setLoading(false);
      return { success: true, message: 'Login successful! Welcome back.' };
      
    } catch (error) {
      setLoading(false);
      return { success: false, message: 'An error occurred. Please try again.' };
    }
  };

  const register = async (email: string, password: string, username: string): Promise<{ success: boolean; message: string }> => {
    setLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Get existing users from localStorage
      const users = JSON.parse(localStorage.getItem('animestream_users') || '[]');
      
      // Check if user already exists
      const existingUser = users.find((u: any) => u.email === email);
      if (existingUser) {
        setLoading(false);
        return { success: false, message: 'An account with this email already exists.' };
      }
      
      // Check if username is taken
      const existingUsername = users.find((u: any) => u.username === username);
      if (existingUsername) {
        setLoading(false);
        return { success: false, message: 'This username is already taken.' };
      }
      
      // Create new user
      const newUser = {
        id: Date.now().toString(),
        email,
        username,
        password, // In a real app, this would be hashed
        createdAt: new Date().toISOString(),
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`
      };
      
      // Save to localStorage
      users.push(newUser);
      localStorage.setItem('animestream_users', JSON.stringify(users));
      
      // Set current user (without password)
      const { password: _, ...userWithoutPassword } = newUser;
      setUser(userWithoutPassword);
      setLoading(false);
      return { success: true, message: 'Account created successfully! Welcome to AnimeStream.' };
      
    } catch (error) {
      setLoading(false);
      return { success: false, message: 'An error occurred. Please try again.' };
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
