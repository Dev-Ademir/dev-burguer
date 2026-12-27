import { Banner } from "./styles.js";
import { Container } from "./styles.js";
import { Content } from "./styles.js";
import { CategoryCarossel } from "../../components/CategoryCarossel";

export function Home() {
  return (
    <main>
      <Banner>
        <h1>Bem Vindo(a)!</h1>
      </Banner>
      <Container>
        <Content>
          <CategoryCarossel />
          <div> Carrossel de produtos </div>
        </Content>
      </Container>
    </main>
  );
}