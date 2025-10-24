import { useDispatch, useSelector } from 'react-redux';
import * as S from './styles';
import { RootReducer } from '../../redux/root-reducer';
import { removeProduct } from '../../redux/Cart/cart-slice';
import { FaTrash } from 'react-icons/fa';

interface CartProps {
  showCart: boolean;
}

export const Cart: React.FC<CartProps> = ({ showCart }) => {
  const { cart } = useSelector(
    (RootReducer: RootReducer) => RootReducer.cartReducer); // Acessando o estado do carrinho

  const dispatch = useDispatch()

  // Calcula o total dos produtos
  const total = cart.reduce((totalCart, product) => {
    return totalCart + product.price
  }, 0)

  return (
    <S.Container showCart={showCart}>
      <S.Title>Carrinho</S.Title>

      <S.CartProductsList>
        {cart.map((product) => (
          <S.CartProductItem key={product.id}>
            <strong>{product.title}</strong> - ${product.price}
            <FaTrash
              onClick={() => dispatch(removeProduct(product))}
              size={18}
              color="red"
              style={{ cursor: 'pointer', marginLeft: '8px' }}
            />
          </S.CartProductItem>
        ))}
      </S.CartProductsList>

      <S.CartTotal>Total: ${total}</S.CartTotal>
    </S.Container>
  );
};
