import { put, takeEvery } from "redux-saga/effects";
import {  CreateRecord, DeleteRecord, GetRecord, UpdateRecord } from "./Services/index";
//import { CreateMultipartRecord, DeleteRecord, GetRecord, UpdateMultipartRecord } from "./Services/index";
import { CREATE_MAINCATEGORY, CREATE_MAINCATEGORY_RED, DELETE_MAINCATEGORY, DELETE_MAINCATEGORY_RED, GET_MAINCATEGORY, GET_MAINCATEGORY_RED, UPDATE_MAINCATEGORY, UPDATE_MAINCATEGORY_RED } from "../Constant";

function* CreateSaga(action) {              // worker saga
    let response = yield CreateRecord('maincategory', action.payload)
    // let response=yield CreateMultipartRecord('maincategory',action.payload)
    yield put({
        type: CREATE_MAINCATEGORY_RED,
        payload: response
    })
}
function* GetSaga() {              // worker saga
    let response = yield GetRecord('maincategory')
    yield put({
        type: GET_MAINCATEGORY_RED,
        payload: response
    })
}

function* UpdateSaga(action) {              // worker saga
    yield UpdateRecord('maincategory', action.payload)
    yield put({
        type: UPDATE_MAINCATEGORY_RED,
        payload: action.payload
    })
    //  let response = yield UpdateMultipartRecord('maincategory', action.payload)
    // yield put({
    // type: UPDATE_MAINCATEGORY_RED,
    //     payload:response
    // })
}

function* DeleteSaga(action) {              // worker saga
    yield DeleteRecord('maincategory', action.payload)

    yield put({
        type: DELETE_MAINCATEGORY_RED,
        payload: action.payload
    })
}
export default function* MainCategorySagas() {  //watcher saga
    yield takeEvery(CREATE_MAINCATEGORY, CreateSaga)
    yield takeEvery(GET_MAINCATEGORY, GetSaga)
    yield takeEvery(UPDATE_MAINCATEGORY, UpdateSaga)
    yield takeEvery(DELETE_MAINCATEGORY, DeleteSaga)
}