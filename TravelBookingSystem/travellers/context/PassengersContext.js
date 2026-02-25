'use client';

import { createContext, useContext, useState } from 'react';

const PassengersContext = createContext();

export function PassengersProvider({ children }) {
  const [passengers, setPassengers] = useState([]);

  return (
    <PassengersContext.Provider value={{ passengers, setPassengers }}>
      {children}
    </PassengersContext.Provider>
  );
}

export function usePassengers() {
  const context = useContext(PassengersContext);
  if (!context) {
    throw new Error('usePassengers must be used within PassengersProvider');
  }
  return context;
}