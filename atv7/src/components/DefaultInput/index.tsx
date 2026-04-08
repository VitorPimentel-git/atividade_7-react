import type { LucideProps } from 'lucide-react'
import styles from './styles.module.css'

interface Props {
  id: string
  label: string
  type?: string
  placeholder?: string
  icon: React.FC<LucideProps>
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
}

export function DefaultInput({ id, label, type = 'text', placeholder, icon: Icon, value, onChange, error }: Props) {
  return (
    <div className={styles.group}>
      <label htmlFor={id} className={styles.label}>{label}</label>
      <div className={`${styles.wrapper} ${error ? styles.wrapperError : ''}`}>
        <span className={styles.icon}><Icon size="1.25rem" /></span>
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={styles.input}
        />
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}