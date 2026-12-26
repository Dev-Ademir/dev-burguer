import { Container, LeftContainer, RightContainer, Title, Form, InputContainer, ButtonContainer } from './styles';
import lunnar from '../../assets/lunnar.webp';
import { GlowingButton } from '../../components/Button/GlowingButton.js';
import { GlowingLabel } from '../../components/Button/GlowingButton.jsx';
import { Card } from '../../components/Card';
import GoogleLoginButton from '../../components/Button/GoogleLoginButton.jsx';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { api } from '../../services/api.js';
import { toast } from 'react-toastify';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';

export function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Lê o token do Google OAuth na URL
  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      localStorage.setItem("token", token);
      navigate("/");
    }
  }, [searchParams, navigate]);

  const schema = yup.object().shape({
    email: yup.string().email('Email inválido').required('Email é obrigatório'),
    password: yup.string()
      .min(12, 'Senha deve ter pelo menos 12 caracteres')
      .required('Senha é obrigatória'),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await toast.promise(
        api.post('/sessions', {
          email: data.email,
          password: data.password,
        }),
        {
          pending: 'Verificando credenciais...',
          success: 'Seja bem-vindo(a)! AO LUNNAR BURGER',
          error: 'Erro ao realizar login. Verifique suas credenciais.',
        },
      );

      // Salva o token do login manual
      if (response.data?.token) {
        localStorage.setItem("token", response.data.token);
      }

      // Redireciona para a Home
      navigate("/");
    } catch (err) {
      console.error(err);
    }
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
              <GlowingButton>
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