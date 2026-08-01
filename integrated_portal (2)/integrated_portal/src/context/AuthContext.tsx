import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

export type UserRole = 'Admin' | 'Moderator' | 'Staff' | 'User';

interface UserData {
  role: UserRole;
  name: string;
  department?: string;
}

interface AuthContextType {
  currentUser: User | null;
  userData: UserData | null;
  loading: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  userData: null,
  loading: true,
  logout: () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch user data from Firestore
        try {
          const userDocRef = doc(db, 'users', user.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            setUserData(userDoc.data() as UserData);
          } else {
            console.warn('User document not found in Firestore. Deriving role from email.');
            const email = user.email || '';
            let assignedRole: UserRole = 'User';
            let assignedName = user.displayName || 'Student';

            if (email.includes('.admin@')) {
              assignedRole = 'Admin';
              assignedName = email.split('.admin@')[0];
            } else if (email.includes('.moderator@')) {
              assignedRole = 'Moderator';
              assignedName = email.split('.moderator@')[0];
            } else if (email.includes('.staff@')) {
              assignedRole = 'Staff';
              assignedName = email.split('.staff@')[0];
            } else if (email.includes('.user@')) {
              assignedRole = 'User';
              assignedName = email.split('.user@')[0];
            }

            if (assignedName && assignedName !== 'Student') {
              assignedName = assignedName.charAt(0).toUpperCase() + assignedName.slice(1);
            }

            setUserData({ role: assignedRole, name: assignedName });
          }
        } catch (error) {
          console.error("Error fetching user role", error);
          const fallbackRole = user.email?.includes('.admin@') ? 'Admin' : 'User';
          setUserData({ role: fallbackRole as UserRole, name: user.displayName || 'Student' });
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  return (
    <AuthContext.Provider value={{ currentUser, userData, loading, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
