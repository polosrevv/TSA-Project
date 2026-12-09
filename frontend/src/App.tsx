import { Route, Routes } from 'react-router'
import Landing from './pages/landing/Landing'
import ComingSoon from './pages/ComingSoon'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      {/* Built in the next feature (auth + class codes). */}
      <Route path="/signup" element={<ComingSoon title="Sign up" />} />
      <Route path="/login" element={<ComingSoon title="Log in" />} />
      <Route path="/join" element={<ComingSoon title="Join a class" />} />
      <Route path="/teach" element={<ComingSoon title="Create a class" />} />
      <Route path="*" element={<ComingSoon title="Page not found" />} />
    </Routes>
  )
}
