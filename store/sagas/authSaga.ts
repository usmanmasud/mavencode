import { call, put, takeEvery } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import { loginRequest, loginSuccess, loginFailure } from '../slices/authSlice';

function* loginSaga(action: PayloadAction<{ email: string; password: string }>) {
  try {
    // Simulate API call
    yield new Promise(resolve => setTimeout(resolve, 1000));
    
    const { email, password } = action.payload;
    
    // Mock authentication - in real app, call actual API
    if (email === 'admin@example.com' && password === 'password') {
      const user = {
        id: '1',
        email: email,
        name: 'Admin User',
      };
      yield put(loginSuccess(user));
    } else {
      yield put(loginFailure('Invalid credentials'));
    }
  } catch (error) {
    yield put(loginFailure('Login failed'));
  }
}

export function* authSaga() {
  yield takeEvery(loginRequest.type, loginSaga);
}