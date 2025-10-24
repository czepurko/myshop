import { FiLogIn, FiLogOut, FiShoppingCart } from "react-icons/fi";

import * as S from "./styles";
import { Cart } from "../Cart/Cart";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootReducer } from '../../redux/root-reducer';
import { login, logout } from "../../redux/UserReducer/user-slice";


export const Header: React.FC = () => {
  const { user } = useSelector((rootReducer: RootReducer) => rootReducer.userReducer)

  const dispatch = useDispatch()

  const [showCart, setShowCart] = useState(false);

  const isLogged = user !== null;

  function handleUserAuth() {
    if (user === null) {

      dispatch(login({
        name: 'Marcos Czepurko',
        email: 'czepurko81@gamil.com'
      },))

      // Usuario não está logado
    } else {
      dispatch(logout({}))
    }
  }

  return (
    <S.StyledHeader>
      <S.Wrapper>
        <S.HeaderTitle>My Shop</S.HeaderTitle>

        <S.ButtonsWrapper>
          <S.AuthButton isLogged={isLogged} onClick={handleUserAuth}>
            {isLogged ? "Logout" : "Login"}
            {isLogged ? <FiLogOut /> : <FiLogIn />}
          </S.AuthButton>

          <S.CartButton onClick={() => setShowCart(!showCart)}>
            Carrinho
            <FiShoppingCart />
          </S.CartButton>
        </S.ButtonsWrapper>
      </S.Wrapper>

      <Cart showCart={showCart} />
    </S.StyledHeader>
  );
};
