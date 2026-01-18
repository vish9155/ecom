import React from 'react'
import { CREATE_BRAND_RED, GET_BRAND_RED, UPDATE_BRAND_RED } from '../Constant';
export default function BrandReducer(state = [], action) {
    switch (action.type) {
        case CREATE_BRAND_RED:
            return [...state, action.payload]
        case GET_BRAND_RED:
            return action.payload
        case UPDATE_BRAND_RED:
            let index = state.findIndex(i => i.id === action.payload.id)
            return state[index] = { ...action.payload }
        case GET_BRAND_RED:
            return state.filter(i => i.id !== action.payload.id)
        default:
            return state
    }
}
