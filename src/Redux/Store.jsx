import { configureStore } from "@reduxjs/toolkit";
import RootSagas from "./Sagas/RootSaga";
import RootReducer from "./Reducer/RootReducer";
import CreateSagaMiddleware from 'redux-saga'
let Saga = CreateSagaMiddleware()
let store = configureStore({
    reducer: RootReducer,
    middleware: () => [Saga]
})
export default store;
Saga.run(RootSagas)