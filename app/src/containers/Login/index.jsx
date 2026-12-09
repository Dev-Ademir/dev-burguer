import { useState } from 'react';
import { Container, LeftContainer, RightContainer, Title, Form, InputContainer, ButtonContainer } from './styles';
import lunnar from '../../assets/lunnar.webp';
import { GlowingButton } from '../../components/Button/GlowingButton.js';
import { GlowingLabel } from '../../components/Button/GlowingButton.jsx';
import { Card } from '../../components/Card';
import { Toggle } from '../../components/Toggle';
import GoogleLoginButton from '../../components/Button/GoogleLoginButton.jsx';

export function Login() {
  const [mode, setMode] = useState('login'); 

  return (
    <Container>
      <LeftContainer>
        <img src={lunnar} alt="Logo" />
      </LeftContainer>

      <RightContainer>
        <Card>
          {mode === 'login' && (
          <Title>
            Bem-vindo ao
            <br />
            <span>Lunnar Burger</span>
          </Title>
  )}

          <Toggle value={mode} onChange={setMode} />

          <Form>
            <InputContainer>
              <label>Email</label>
              <input type="email" placeholder="Digite seu email" />
            </InputContainer>

            <InputContainer>
              <label>Senha</label>
              <input type="password" placeholder="Digite sua senha" />
            </InputContainer>

            {mode === 'register' && (
              <InputContainer>
                <label>Confirmar senha</label>
                <input type="password" placeholder="Confirme sua senha" />
              </InputContainer>
            )}
            <ButtonContainer>
            <GlowingButton type="submit">
              {mode === 'login' ? (
              <GlowingLabel text="ENTRAR" groupSize={2} />
              ) : (
              <GlowingLabel text="CADASTRAR" groupSize={3} />
              )}
            </GlowingButton>
            {mode === 'login' && <GoogleLoginButton type="button" />}
            </ButtonContainer>
          </Form>

        </Card>
      </RightContainer>
    </Container>
  );
}