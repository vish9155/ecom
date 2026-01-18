import { put, takeEvery } from "redux-saga/effects";
import {  CreateRecord, DeleteRecord, GetRecord, UpdateRecord } from "./Services/index";
//import { CreateMultipartRecord, DeleteRecord, GetRecord, UpdateMultipartRecord } from "./Services/index";
import { CREATE_PRODUCT, CREATE_PRODUCT_RED, DELETE_PRODUCT, DELETE_PRODUCT_RED, GET_PRODUCT, GET_PRODUCT_RED, UPDATE_PRODUCT, UPDATE_PRODUCT_RED } from "../Constant";

function* CreateSaga(action) {              // worker saga
    let response = yield CreateRecord('product', action.payload)
    // let response=yield CreateMultipartRecord('product',action.payload)
    yield put({
        type: CREATE_PRODUCT_RED,
        payload: response
    })
  
}
function* GetSaga() {              // worker saga
    let response = yield GetRecord('product')
    yield put({
        type: GET_PRODUCT_RED,
        payload: response
    })
}

function* UpdateSaga(action) {              // worker saga
    yield UpdateRecord('product', action.payload)
    yield put({
        type: UPDATE_PRODUCT_RED,
        payload: action.payload
    })
    //  let response = yield UpdateMultipartRecord('product', action.payload)
    // yield put({
    // type: UPDATE_PRODUCT_RED,
    //     payload:response
    // })
}

function* DeleteSaga(action) {              // worker saga
    yield DeleteRecord('product', action.payload)

    yield put({
        type: DELETE_PRODUCT_RED,
        payload: action.payload
    })
}
export default function* ProductSagas() {  //watcher saga
    yield takeEvery(CREATE_PRODUCT, CreateSaga)
    yield takeEvery(GET_PRODUCT, GetSaga)
    yield takeEvery(UPDATE_PRODUCT, UpdateSaga)
    yield takeEvery(DELETE_PRODUCT, DeleteSaga)
}