import { Container, LeftContainer, RightContainer, Title, Form, InputContainer, ButtonContainer } from './styles';
import lunnar from '../../assets/lunnar.webp';
import { GlowingButton } from '../../components/Button/GlowingButton.js';
import { GlowingLabel } from '../../components/Button/GlowingButton.jsx';
import { Card } from '../../components/Card';
import GoogleLoginButton from '../../components/Button/GoogleLoginButton.jsx';
import {yupResolver} from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { api } from '../../services/api.js'
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

export function Login() {
  const navigate = useNavigate();

  const schema = yup.object().shape({
  email: yup.string().email('Email inválido').required('Email é obrigatório'),
  password: yup.string().min(12, 'Senha deve ter pelo menos 12 caracteres').required('Senha é obrigatória'),
  confirmPassword: yup.string().oneOf([yup.ref('password'), null], 'Senhas não coincidem')
});

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    const response = await toast.promise(
      api.post('/sessions', {
        email: data.email,
        password: data.password,
      }), {
        pending: 'Verificando credenciais...',
        success: 'Login realizado com sucesso!',
        error: 'Erro ao realizar login. Verifique suas credenciais.',
      },
    );
    console.log(response.data);
    navigate('/cadastro');
  };



  return (
    <Container>
      <LeftContainer>
        <img src={lunnar} alt="Logo" />
      </LeftContainer>

      <RightContainer>
        <Card>
          <Title>
            Bem-vindo ao
            <br />
            <span>Lunnar Burger</span>
          </Title>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <InputContainer>
              <label>Email</label>
              <input type="email" placeholder="Digite seu email" {...register('email')} />
              {errors.email && <span>{errors.email.message}</span>}
            </InputContainer>

            <InputContainer>
              <label>Senha</label>
              <input type="password" placeholder="Digite sua senha" {...register('password')} />
              {errors.password && <span>{errors.password.message}</span>}
            </InputContainer>
            <ButtonContainer type="submit">
            <GlowingButton >
              <GlowingLabel text="ENTRAR" groupSize={2} />
            </GlowingButton>
            <GoogleLoginButton
              onClick={() => {
              window.location.href = "http://localhost:3000/auth/google";
              }}
            />
            </ButtonContainer>
            <p>
              Não possui conta? <Link to="/cadastro">CADASTRAR</Link>
            </p>
          </Form>

        </Card>
      </RightContainer>
    </Container>
  );
}