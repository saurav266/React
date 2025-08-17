import React from 'react'
import AppRoutes from './routes/AppRoute'
import { UserProvider } from './context/user.context';

const App=()=> {
  return (
    <UserProvider>
      <div className="App">
        <AppRoutes/>
      </div>
    </UserProvider>
  )
}

export default App
// Compare this snippet from frontend/src/index.js: