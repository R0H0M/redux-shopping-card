import { createSlice, configureStore } from "@reduxjs/toolkit";

const cartState = { show: true }
const cartToggleSlice = createSlice({
    name: "cartToggle",
    initialState: cartState,
    reducers: {
        show(state) {
            state.show = true
        },
        disappear(state) {
            state.show = false
        }
    }
})

const productState = { items: [] }
const productQuantitySlice = createSlice({
    name: "productQuantity",
    initialState: productState,
    reducers: {
        addItem(state, action) {
            console.log(action.payload);
            const item = state.items.find(item => item.id === action.payload.id)
            if (!item) {
                state.items.push({ id: action.payload.id, title: action.payload.title, price: action.payload.price, quantity: 1 })
            }
            else {
                item.quantity += 1
            }
        },
        increment(state, action) {
            const item = state.items.find(item => item.id === action.payload)
            if (item) item.quantity += 1
        },
        decrement(state, action) {
            const item = state.items.find(item => item.id === action.payload)
            if (item) item.quantity -= 1
            if (item.quantity < 1) {
                const itemIndex = state.items.findIndex(item => item.id === action.payload)
                state.items.splice(itemIndex, itemIndex + 1)
            }
        }
    }
})

const store = configureStore({
    reducer: { cartToggle: cartToggleSlice.reducer, productQuantity: productQuantitySlice.reducer }
})

export const cartReducer = cartToggleSlice.actions
export const quantityReducer = productQuantitySlice.actions
export default store