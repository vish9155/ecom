import React from 'react'
import { CREATE_MAINCATEGORY_RED, GET_MAINCATEGORY_RED, UPDATE_MAINCATEGORY_RED } from '../Constant';
export default function MainCategoryReducer(state = [], action) {
    switch (action.type) {
        case CREATE_MAINCATEGORY_RED:
            return [...state, action.payload]
        case GET_MAINCATEGORY_RED:
            return action.payload
        case UPDATE_MAINCATEGORY_RED:
            let index = state.findIndex(i => i.id === action.payload.id)
            return state[index] = { ...action.payload }
        case GET_MAINCATEGORY_RED:
            return state.filter(i => i.id !== action.payload.id)
        default:
            return state
    }
}
