import { useEffect, useState } from "react";
import { api } from "../../services/api"
import CarouselModule from "react-multi-carousel"
import { Container, Title, ContainerItems } from "./styles";

const Carousel = CarouselModule.default || CarouselModule;
export function CategoryCarossel() {
    const [categories, setCategories] = useState([]);

    useEffect(() =>{
        async function loadCategory(){
            const response = await api.get("/category");
            setCategories(response.data)
        }
        loadCategory();
    }, []);

    const responsive = {
        superLargeDesktop: {
            breakpoint: {max: 4000, min: 3000},
            items: 4,
        },
        desktop: {
            breakpoint: {max: 3000, min: 1280},
            items: 4,
        },
        tablet: {
            breakpoint: {max: 1280, min: 690},
            items: 3,
        },
        mobile: {
            breakpoint: {max: 690, min: 0},
            items: 2,
        },
    };

    return (
        <Container>
            <Title>Categorias</Title>
            <Carousel
                responsive={responsive}
                infinite={true}
                partialVisible={false}
                itemClass="caroussel-item"
            >
                {categories.map((category) => (
                <ContainerItems key={category.id} imageUrl={category.url}>
                    <p>{category.name}</p>
                </ContainerItems>
                ))}
            </Carousel>
        </Container>
    );
}