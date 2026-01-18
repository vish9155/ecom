import React from 'react'
import { CREATE_SUBCATEGORY_RED, GET_SUBCATEGORY_RED, UPDATE_SUBCATEGORY_RED } from '../Constant';
export default function SubCategoryReducer(state = [], action) {
    switch (action.type) {
        case CREATE_SUBCATEGORY_RED:
            return [...state, action.payload]
        case GET_SUBCATEGORY_RED:
            return action.payload
        case UPDATE_SUBCATEGORY_RED:
            let index = state.findIndex(i => i.id === action.payload.id)
            return state[index] = { ...action.payload }
        case GET_SUBCATEGORY_RED:
            return state.filter(i => i.id !== action.payload.id)
        default:
            return state
    }
}
