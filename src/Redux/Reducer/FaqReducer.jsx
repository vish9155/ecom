import React from 'react'
import { CREATE_FAQ_RED, GET_FAQ_RED, UPDATE_FAQ_RED } from '../Constant';
export default function FaqReducer(state = [], action) {
    switch (action.type) {
        case CREATE_FAQ_RED:
            return [...state, action.payload]
        case GET_FAQ_RED:
            return action.payload
        case UPDATE_FAQ_RED:
            let index = state.findIndex(i => i.id === action.payload.id)
            return state[index] = { ...action.payload }
        case GET_FAQ_RED:
            return state.filter(i => i.id !== action.payload.id)
        default:
            return state
    }
}
