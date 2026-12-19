import { createSlice } from '@reduxjs/toolkit';

const CART_STORAGE_KEY = 'cart_items';

const normalizeCartItem = (item) => {
    const rawSize = item?.sizeMl ?? item?.size;
    const sizeMl = typeof rawSize === 'number'
        ? rawSize
        : rawSize === 'SIZE_50' ? 50
            : rawSize === 'SIZE_100' ? 100
                : Number.parseInt(rawSize, 10);

    return {
        ...item,
        sizeMl: Number.isFinite(sizeMl) ? sizeMl : rawSize,
    };
};

const loadCartFromStorage = () => {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        const items = raw ? JSON.parse(raw) : [];
        return Array.isArray(items) ? items.map(normalizeCartItem) : [];
    } catch (error) {
        console.error('Failed to parse cart from localStorage', error);
        return [];
    }
};

const saveCartToStorage = (items) => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
};

const initialState = {
    items: loadCartFromStorage(),
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const newItem = action.payload;
            const existing = state.items.find(
                (item) =>
                    item.perfumeId === newItem.perfumeId &&
                    item.sizeMl === newItem.sizeMl
            );

            if (existing) {
                existing.quantity += newItem.quantity;
            } else {
                state.items.push(newItem);
            }

            saveCartToStorage(state.items);
        },

        updateCartItemQuantity: (state, action) => {
            const { id, quantity } = action.payload;
            const item = state.items.find((i) => i.id === id);
            if (!item) return;
            if (quantity < 1) {
                state.items = state.items.filter((i) => i.id !== id);
            } else {
                item.quantity = quantity;
            }
            saveCartToStorage(state.items);
        },

        removeFromCart: (state, action) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
            saveCartToStorage(state.items);
        },

        clearCart: (state) => {
            state.items = [];
            saveCartToStorage(state.items);
        },
    },
});

export const { addToCart, updateCartItemQuantity, removeFromCart, clearCart } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state) =>
    state.cart.items.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

export default cartSlice.reducer;