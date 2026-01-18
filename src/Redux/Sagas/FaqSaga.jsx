import { put, takeEvery } from "redux-saga/effects";
import {  CreateRecord, DeleteRecord, GetRecord, UpdateRecord } from "./Services/index";
//import { CreateMultipartRecord, DeleteRecord, GetRecord, UpdateMultipartRecord } from "./Services/index";
import { CREATE_FAQ, CREATE_FAQ_RED, DELETE_FAQ, DELETE_FAQ_RED, GET_FAQ, GET_FAQ_RED, UPDATE_FAQ, UPDATE_FAQ_RED } from "../Constant";

function* CreateSaga(action) {              // worker saga
    let response = yield CreateRecord('faq', action.payload)
    // let response=yield CreateMultipartRecord('faq',action.payload)
    yield put({
        type: CREATE_FAQ_RED,
        payload: response
    })
}
function* GetSaga() {              // worker saga
    let response = yield GetRecord('faq')
    yield put({
        type: GET_FAQ_RED,
        payload: response
    })
}

function* UpdateSaga(action) {              // worker saga
    yield UpdateRecord('faq', action.payload)
    yield put({
        type: UPDATE_FAQ_RED,
        payload: action.payload
    })
    //  let response = yield UpdateMultipartRecord('faq', action.payload)
    // yield put({
    // type: UPDATE_FAQ_RED,
    //     payload:response
    // })
}

function* DeleteSaga(action) {              // worker saga
    yield DeleteRecord('faq', action.payload)

    yield put({
        type: DELETE_FAQ_RED,
        payload: action.payload
    })
}
export default function* FaqSagas() {  //watcher saga
    yield takeEvery(CREATE_FAQ, CreateSaga)
    yield takeEvery(GET_FAQ, GetSaga)
    yield takeEvery(UPDATE_FAQ, UpdateSaga)
    yield takeEvery(DELETE_FAQ, DeleteSaga)
}