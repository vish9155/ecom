import { put, takeEvery } from "redux-saga/effects";
import {  CreateRecord, DeleteRecord, GetRecord, UpdateRecord } from "./Services/index";
//import { CreateMultipartRecord, DeleteRecord, GetRecord, UpdateMultipartRecord } from "./Services/index";
import { CREATE_SETTING, CREATE_SETTING_RED, DELETE_SETTING, DELETE_SETTING_RED, GET_SETTING, GET_SETTING_RED, UPDATE_SETTING, UPDATE_SETTING_RED } from "../Constant";

function* CreateSaga(action) {              // worker saga
    let response = yield CreateRecord('setting', action.payload)
    // let response=yield CreateMultipartRecord('setting',action.payload)
    yield put({
        type: CREATE_SETTING_RED,
        payload: response
    })
}
function* GetSaga() {              // worker saga
    let response = yield GetRecord('setting')
    yield put({
        type: GET_SETTING_RED,
        payload: response
    })
}

function* UpdateSaga(action) {              // worker saga
    yield UpdateRecord('setting', action.payload)
    yield put({
        type: UPDATE_SETTING_RED,
        payload: action.payload
    })
    //  let response = yield UpdateMultipartRecord('setting', action.payload)
    // yield put({
    // type: UPDATE_SETTING_RED,
    //     payload:response
    // })
}

function* DeleteSaga(action) {              // worker saga
    yield DeleteRecord('setting', action.payload)

    yield put({
        type: DELETE_SETTING_RED,
        payload: action.payload
    })
}
export default function* SettingSagas() {  //watcher saga
    yield takeEvery(CREATE_SETTING, CreateSaga)
    yield takeEvery(GET_SETTING, GetSaga)
    yield takeEvery(UPDATE_SETTING, UpdateSaga)
    yield takeEvery(DELETE_SETTING, DeleteSaga)
}