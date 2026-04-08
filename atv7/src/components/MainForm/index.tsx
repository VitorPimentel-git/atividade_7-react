import { useState } from 'react';
import { MailIcon, LockIcon, LogInIcon } from 'lucide-react';
import { DefaultInput } from '../DefaultInput';
import { DefaultButton } from '../DefaultButton';
import styles from './styles.module.css';

export function MainForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <form className={`${styles.card} ${styles.form}`} onSubmit={(e) => e.preventDefault()}>

      <div className={styles.header}>
        <h1 className={styles.title}>Seja bem vindo</h1>
        <p className={styles.subtitle}>Faça o seu login abaixo</p>
      </div>

      <div className={styles.divider} />

      <div className={styles.formRow}>
        <DefaultInput
          label="E-mail"
          id="email"
          type="email"
          placeholder="seu@email.com"
          icon={MailIcon}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className={styles.formRow}>
        <DefaultInput
          label="Senha"
          id="password"
          type="password"
          placeholder="••••••••"
          icon={LockIcon}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <a href="#" className={styles.forgotPassword}>Esqueceu a senha?</a>

      <div className={styles.formRow}>
        <DefaultButton
          icon={<LogInIcon size={18} />}
          label="Entrar"
          type="submit"
        />
      </div>

    </form>
  );
}