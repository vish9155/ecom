import { put, takeEvery } from "redux-saga/effects";
import {  CreateRecord, DeleteRecord, GetRecord, UpdateRecord } from "./Services/index";
//import { CreateMultipartRecord, DeleteRecord, GetRecord, UpdateMultipartRecord } from "./Services/index";
import { CREATE_BRAND, CREATE_BRAND_RED, DELETE_BRAND, DELETE_BRAND_RED, GET_BRAND, GET_BRAND_RED, UPDATE_BRAND, UPDATE_BRAND_RED } from "../Constant";

function* CreateSaga(action) {              // worker saga
    let response = yield CreateRecord('brand', action.payload)
    // let response=yield CreateMultipartRecord('brand',action.payload)
    yield put({
        type: CREATE_BRAND_RED,
        payload: response
    })
}
function* GetSaga() {              // worker saga
    let response = yield GetRecord('brand')
    yield put({
        type: GET_BRAND_RED,
        payload: response
    })
}

function* UpdateSaga(action) {              // worker saga
    yield UpdateRecord('brand', action.payload)
    yield put({
        type: UPDATE_BRAND_RED,
        payload: action.payload
    })
    //  let response = yield UpdateMultipartRecord('brand', action.payload)
    // yield put({
    // type: UPDATE_BRAND_RED,
    //     payload:response
    // })
}

function* DeleteSaga(action) {              // worker saga
    yield DeleteRecord('brand', action.payload)

    yield put({
        type: DELETE_BRAND_RED,
        payload: action.payload
    })
}
export default function* BrandSagas() {  //watcher saga
    yield takeEvery(CREATE_BRAND, CreateSaga)
    yield takeEvery(GET_BRAND, GetSaga)
    yield takeEvery(UPDATE_BRAND, UpdateSaga)
    yield takeEvery(DELETE_BRAND, DeleteSaga)
}