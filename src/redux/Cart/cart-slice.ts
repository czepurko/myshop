import { createSlice } from '@reduxjs/toolkit';
import { Product } from '../../data/product';

interface CartState {
    cart: Product[];
}

const initialState: CartState = {
    cart: [],
}
export const cartSlice = createSlice({
    initialState,
    name:'cart',
    reducers: {
        addProduct: (state, action) => {
            state.cart = [...state.cart,action.payload,]
        },
        removeProduct: (state, action) => {
            const productRemove = action.payload
            const cartFiltered = state.cart.filter(
            (product) => product.id !== productRemove.id);

            state.cart = cartFiltered
},
},
});

export const{ addProduct, removeProduct } = cartSlice.actions
