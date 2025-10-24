import { FiShoppingCart } from "react-icons/fi"
import * as S from "./styles"
import { Product } from '../../data/product';

import { AiFillStar, AiOutlineStar } from "react-icons/ai"
import { useDispatch, useSelector } from "react-redux";
import { RootReducer } from '../../redux/root-reducer';
import { addProduct, removeProduct } from "../../redux/Cart/cart-slice";

interface ProductCardProps {
    product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const { cart } = useSelector((rootReducer: RootReducer) => rootReducer.cartReducer)
    const dispatch = useDispatch()

    // verifica se o produto está no carrinho

    const isProductOnCart = cart.find((productOnCart) => product.id === productOnCart.id
    ) !== undefined

    // despachar a action de adicionar 

    function handleAddProductToCart() {
        dispatch(addProduct(product));
    }

    // despachar a action de remover

    function handleRemoveProductFromCart() {
        dispatch(removeProduct(product))

    }


    return (
        <S.Card>
            <S.ProductImage
                src={
                    product.image.startsWith('http')
                        ? product.image
                        : `https://fakestoreapi.com/products/${product.image}`
                }
                alt={product.description}
            />


            <S.ProductTitle>{product.title}</S.ProductTitle>
            <S.ReviewPriceContainer>
                <S.Review>
                    {Array.from({ length: 5 }).map((_, index) => index < Math.round(product.rating.rate) ? (
                        <AiFillStar key={index} />
                    ) : (
                        <AiOutlineStar key={index} />
                    )
                    )}
                    ({`${product.rating.rate}`})
                </S.Review>
                <S.Price>$ {product.price}</S.Price>
            </S.ReviewPriceContainer>


            <S.AddToCartButtonWrapper>
                {isProductOnCart ? (
                    <S.RemoveFromCartButton onClick={handleRemoveProductFromCart}>
                        remover do carrinho
                        <FiShoppingCart />
                    </S.RemoveFromCartButton>
                ) : (
                    <S.AddToCartButton onClick={handleAddProductToCart} >
                        adicionar ao carrinho
                        <FiShoppingCart />
                    </S.AddToCartButton>
                )}
            </S.AddToCartButtonWrapper>
        </S.Card>
    );
};