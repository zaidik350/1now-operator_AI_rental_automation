import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { CustomerPage }    from './components/customer/CustomerPage'
import { CustomerSignIn }  from './components/customer/CustomerSignIn'
import { CustomerProfile } from './components/customer/CustomerProfile'
import { CustomerRoute }   from './components/customer/CustomerRoute'
import { OperatorRoute }   from './components/admin/OperatorRoute'
import { isCustomerAuthed } from './utils/customerAuth'

function HomeRedirect() {
  return <Navigate to={isCustomerAuthed() ? '/book' : '/signin'} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeRedirect />} />
        <Route path="/signin" element={<CustomerSignIn />} />
        <Route path="/book" element={<CustomerRoute><CustomerPage /></CustomerRoute>} />
        <Route path="/profile" element={<CustomerRoute><CustomerProfile /></CustomerRoute>} />
        <Route path="/operator" element={<OperatorRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
