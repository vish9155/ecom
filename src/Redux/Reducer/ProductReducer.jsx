import React from 'react'
import { CREATE_PRODUCT_RED, DELETE_PRODUCT_RED, GET_PRODUCT_RED, UPDATE_PRODUCT_RED } from '../Constant';
export default function ProductReducer(state = [], action) {
    switch (action.type) {
        case CREATE_PRODUCT_RED:
            return [...state, action.payload]
        case GET_PRODUCT_RED:
            return action.payload
        case UPDATE_PRODUCT_RED:
            let index = state.findIndex(i => i.id === action.payload.id)
            return state[index] = { ...action.payload }
        case DELETE_PRODUCT_RED:
            return state.filter(i => i.id !== action.payload.id)
        default:
            return state
    }
}
