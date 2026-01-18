import { put, takeEvery } from "redux-saga/effects";
import {  CreateRecord, DeleteRecord, GetRecord, UpdateRecord } from "./Services/index";
//import { CreateMultipartRecord, DeleteRecord, GetRecord, UpdateMultipartRecord } from "./Services/index";
import { CREATE_FEATURE, CREATE_FEATURE_RED, DELETE_FEATURE, DELETE_FEATURE_RED, GET_FEATURE, GET_FEATURE_RED, UPDATE_FEATURE, UPDATE_FEATURE_RED } from "../Constant";

function* CreateSaga(action) {              // worker saga
    let response = yield CreateRecord('feature', action.payload)
    // let response=yield CreateMultipartRecord('feature',action.payload)
    yield put({
        type: CREATE_FEATURE_RED,
        payload: response
    })
}
function* GetSaga() {              // worker saga
    let response = yield GetRecord('feature')
    yield put({
        type: GET_FEATURE_RED,
        payload: response
    })
}

function* UpdateSaga(action) {              // worker saga
    yield UpdateRecord('feature', action.payload)
    yield put({
        type: UPDATE_FEATURE_RED,
        payload: action.payload
    })
    //  let response = yield UpdateMultipartRecord('feature', action.payload)
    // yield put({
    // type: UPDATE_FEATURE_RED,
    //     payload:response
    // })
}

function* DeleteSaga(action) {              // worker saga
    yield DeleteRecord('feature', action.payload)

    yield put({
        type: DELETE_FEATURE_RED,
        payload: action.payload
    })
}
export default function* FeatureSagas() {  //watcher saga
    yield takeEvery(CREATE_FEATURE, CreateSaga)
    yield takeEvery(GET_FEATURE, GetSaga)
    yield takeEvery(UPDATE_FEATURE, UpdateSaga)
    yield takeEvery(DELETE_FEATURE, DeleteSaga)
}