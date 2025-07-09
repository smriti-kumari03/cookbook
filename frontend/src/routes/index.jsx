import { BrowserRouter, Route, Routes } from 'react-router-dom'


import ProtectedRoutes from './ProtectedRoutes'
import NotFound from '../pages/NotFound'

/* authentication possible routes */
/* 
import AuthenticationLayout from '../components/AuthComp/AutenthicationLayout.jsx'
import SignInSection from '../components/AuthComp/SignInSection.jsx'
import SignUpSection from '../components/AuthComp/SignUpSection.jsx'
import CongratsSection from '../components/AuthComp/CongratsSection.jsx'
import VerificationSection from '../components/AuthComp/VerificationSection.jsx'
 */

import App from '../App.jsx'


const PageRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          {/*
          main public page
          */}
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<ProtectedRoutes />}>
            {/*
            protected pages
            */}
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default PageRoutes
