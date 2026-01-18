import React from 'react'
import { CREATE_SETTING_RED, GET_SETTING_RED, UPDATE_SETTING_RED } from '../Constant';
export default function BrandReducer(state = [], action) {
    switch (action.type) {
        case CREATE_SETTING_RED:
            return [...state, action.payload]
        case GET_SETTING_RED:
            return action.payload
        case UPDATE_SETTING_RED:
            let index = state.findIndex(i => i.id === action.payload.id)
            return state[index] = { ...action.payload }
        case GET_SETTING_RED:
            return state.filter(i => i.id !== action.payload.id)
        default:
            return state
    }
}
