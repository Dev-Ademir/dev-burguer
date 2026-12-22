import { useNavigate } from 'react-router-dom';
import { Container, LeftContainer, RightContainer, Title, Form, InputContainer, ButtonContainer } from './styles';
import lunnar from '../../assets/lunnar.webp';
import { GlowingButton } from '../../components/Button/GlowingButton.js';
import { GlowingLabel } from '../../components/Button/GlowingButton.jsx';
import { Card } from '../../components/Card';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { api } from '../../services/api.js';
import { toast } from 'react-toastify';

export function Register() {
  const navigate = useNavigate();

  const schema = yup.object().shape({
    name: yup.string().required('Nome é obrigatório'),
    email: yup.string().email('Email inválido').required('Email é obrigatório'),
    password: yup.string().min(12, 'Senha deve ter pelo menos 12 caracteres').required('Senha é obrigatória'),
    confirmPassword: yup.string()
      .oneOf([yup.ref('password')], 'Senhas não coincidem')
      .required('Confirme sua senha.'),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      await toast.promise(
        api.post('/users', {
          name: data.name,
          email: data.email,
          password: data.password,
        }),
        {
          pending: 'Cadastrando...',
          success: 'Cadastro realizado com sucesso!',
          error: 'Erro ao realizar cadastro. Verifique os dados.',
        },
      );
      navigate('/login');
    } catch (err) {
      console.error('Status:', err.response?.status);
      console.error('Resposta do backend:', err.response?.data);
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
            Crie sua conta.
          </Title>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <InputContainer>
              <label>Nome</label>
              <input type="text" placeholder="Digite seu nome" {...register('name')} />
              {errors.name && <span>{errors.name.message}</span>}
            </InputContainer>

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

            <InputContainer>
              <label>Confirmar senha</label>
              <input type="password" placeholder="Confirme sua senha" {...register('confirmPassword')} />
              {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
            </InputContainer>

            <ButtonContainer >
              <GlowingButton type="submit">
                <GlowingLabel text="CADASTRAR" groupSize={3} />
              </GlowingButton>
            </ButtonContainer>
          </Form>
        </Card>
      </RightContainer>
    </Container>
  );
}