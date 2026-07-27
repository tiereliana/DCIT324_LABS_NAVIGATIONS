import React, { createContext, useContext, useState } from 'react';

export const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState({
    name: 'Juliana',
    email: 'juliana@example.com',
    course: 'Computer Science',
    index: '22032091',
    programme: 'Computer Science',
    level: '300',
    bio: 'Campus Connect student profile.',
  });

  const updateProfile = (updates) => {
    setProfile((prevProfile) => ({
      ...prevProfile,
      ...updates,
    }));
  };

  return (
    <ProfileContext.Provider value={{ profile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);

