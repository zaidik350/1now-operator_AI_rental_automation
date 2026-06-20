import { Navigate } from 'react-router-dom'
import { isCustomerAuthed } from '../../utils/customerAuth'

export function CustomerRoute({ children }) {
  if (!isCustomerAuthed()) {
    return <Navigate to="/signin" replace />
  }
  return children
}
