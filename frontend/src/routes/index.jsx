import { BrowserRouter, Route, Routes } from 'react-router-dom'
import '../sass/main.scss'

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
import AuthLayout from '../layouts/AuthLayout.jsx'
import GeneralLayout from '../layouts/GeneralLayout.jsx'
import LandingPage from '../pages/LandingPage.jsx'



const PageRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GeneralLayout />}>
          <Route path='' element={<LandingPage/>}/>
          
        </Route>
        <Route path='/auth' element={<AuthLayout/>}>
              {
                /*login form*/
              }
        </Route>
        <Route element={<ProtectedRoutes />}>
            {/*
            protected pages
            */}
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default PageRoutes
