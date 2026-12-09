import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const ButtonWrapper = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: ${(props) => (props.$fullWidth ? '100%' : 'auto')};
  min-height: 44px;
  padding: 10px 20px;
  background-color: lime;
  color: #1f1f1f;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  border: 1px solid #F4320B;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;

  &:hover:not(:disabled) {
    background-color: lime;
    border-color: #c6dafc;
    box-shadow: 0 1px 3px rgba(60, 64, 67, 0.15);
  }

  &:active:not(:disabled) {
    background-color: #edf2fc;
    box-shadow: 0 1px 2px rgba(60, 64, 67, 0.2);
  }

  &:focus-visible {
    outline: 2px solid #1a73e8;
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Spinner = styled.span`
  width: 16px;
  height: 16px;
  border: 2px solid #dadce0;
  border-top-color: #4285f4;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
`;

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.72z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

/*
 * Componente reutilizável de botão de login com o Google.
 *
 * @param {Object} props
 * @param {Function} props.onClick - Função executada ao clicar no botão.
 * @param {string} [props.children='Entrar com Google'] - Texto do botão.
 * @param {boolean} [props.loading=false] - Exibe spinner e bloqueia cliques.
 * @param {boolean} [props.disabled=false] - Desabilita o botão.
 * @param {boolean} [props.fullWidth=false] - Ocupa 100% da largura do container.
 */
export function GoogleLoginButton({
  onClick,
  children = 'Entrar com Google',
  loading = false,
  disabled = false,
  fullWidth = false,
  ...rest
}) {
  return (
    <ButtonWrapper
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      $fullWidth={fullWidth}
      aria-busy={loading}
      {...rest}
    >
      {loading ? <Spinner /> : <GoogleIcon />}
      <span>{loading ? 'Conectando...' : children}</span>
    </ButtonWrapper>
  );
}

export default GoogleLoginButton;