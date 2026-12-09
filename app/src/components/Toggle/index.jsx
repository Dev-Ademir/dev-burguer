import { ToggleWrapper, ToggleButton } from './styles';

export function Toggle({ value, onChange }) {
  return (
    <ToggleWrapper>
      <ToggleButton
        type="button"
        $active={value === 'login'}
        onClick={() => onChange('login')}
      >
        Logar
      </ToggleButton>
      <ToggleButton
        type="button"
        $active={value === 'register'}
        onClick={() => onChange('register')}
      >
        Cadastrar
      </ToggleButton>
    </ToggleWrapper>
  );
}