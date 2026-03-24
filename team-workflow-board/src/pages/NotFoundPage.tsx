import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.text}>The page you're looking for doesn't exist.</p>
      <Link to="/">
        <Button variant="primary">Go to Board</Button>
      </Link>
    </div>
  )
}