import { Container, Image, Button } from './styles';
import { useNavigate } from 'react-router-dom';
import notFoundImage from '../../assets/404.webp';  

export function NotFound() {
  const navigate = useNavigate();

  return (
    <Container>
      <Image src={notFoundImage} alt="Página não encontrada" />
      <Button onClick={() => navigate('/')}>
        Voltar para a Home
      </Button>
    </Container>
  );
}