import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Provider } from 'react-redux'
import { store } from './app/store'
import { BoardPage } from './pages/BoardPage/BoardPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ToastContainer } from './components/ui/Toast'

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BoardPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </Provider>
  )
}