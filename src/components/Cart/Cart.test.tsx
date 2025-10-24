import { render } from "@testing-library/react"
import { Cart } from "./Cart"
import { store } from '../../redux/store';
import { Provider } from "react-redux";

describe('Cart > Unit tests', () => {
    it('should render an empty cart correctly', () => {
        render(
            <Provider store={store}>
                <Cart showCart={true} />
            </Provider>
        );
    });
});