import { Product } from '../../data/product';

interface CartState {
    cart: Product[];
}

const initialState: CartState = {
    cart: [],
}

interface CartAction {
    type: string;
    payload: Product;
}

export function cartReducer(state = initialState, action: CartAction) {
    switch (action.type) {
        case 'cart/add-product':
            return {
                ...state,
                cart: [
                    ...state.cart,
                    action.payload, // produto que deseja add no carrinho
                ],
            }
        
        // logica para remover o produto

        case 'cart/remove-product':
            const productRemove = action.payload
            const cartFiltered = state.cart.filter(product => product.id !== productRemove.id)

            return {
                ...state,
                cart: cartFiltered,
            }
        default:
            return state;
    }
}