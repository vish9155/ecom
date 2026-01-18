import { put, takeEvery } from "redux-saga/effects";
import {  CreateRecord, DeleteRecord, GetRecord, UpdateRecord } from "./Services/index";
//import { CreateMultipartRecord, DeleteRecord, GetRecord, UpdateMultipartRecord } from "./Services/index";
import { CREATE_SUBCATEGORY, CREATE_SUBCATEGORY_RED, DELETE_SUBCATEGORY, DELETE_SUBCATEGORY_RED, GET_SUBCATEGORY, GET_SUBCATEGORY_RED, UPDATE_SUBCATEGORY, UPDATE_SUBCATEGORY_RED } from "../Constant";

function* CreateSaga(action) {              // worker saga
    let response = yield CreateRecord('subcategory', action.payload)
    // let response=yield CreateMultipartRecord('subcategory',action.payload)
    yield put({
        type: CREATE_SUBCATEGORY_RED,
        payload: response
    })
}
function* GetSaga() {              // worker saga
    let response = yield GetRecord('subcategory')
    yield put({
        type: GET_SUBCATEGORY_RED,
        payload: response
    })
}

function* UpdateSaga(action) {              // worker saga
    yield UpdateRecord('subcategory', action.payload)
    yield put({
        type: UPDATE_SUBCATEGORY_RED,
        payload: action.payload
    })
    //  let response = yield UpdateMultipartRecord('subcategory', action.payload)
    // yield put({
    // type: UPDATE_SUBCATEGORY_RED,
    //     payload:response
    // })
}

function* DeleteSaga(action) {              // worker saga
    yield DeleteRecord('subcategory', action.payload)

    yield put({
        type: DELETE_SUBCATEGORY_RED,
        payload: action.payload
    })
}
export default function* SubCategorySagas() {  //watcher saga
    yield takeEvery(CREATE_SUBCATEGORY, CreateSaga)
    yield takeEvery(GET_SUBCATEGORY, GetSaga)
    yield takeEvery(UPDATE_SUBCATEGORY, UpdateSaga)
    yield takeEvery(DELETE_SUBCATEGORY, DeleteSaga)
}