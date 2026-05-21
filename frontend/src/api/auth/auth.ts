import sendRequest from '../index';
const LOGIN_URL = '/api/v1/auth/login';
const LOGOUT_URL = '/api/v1/auth/logout';
const SIGNUP_URL = '/api/v1/auth/signup';
const REFRESH_URL = '/api/v1/auth/refresh';
export const login = async (email: string, password: string) => {
    return sendRequest('POST', LOGIN_URL, { email, password });
}
export const refresh = async () => {
    return sendRequest('POST', REFRESH_URL, {});
}
export const logout = async () => {
    return sendRequest('POST', LOGOUT_URL, {});
}
export const signup = async (email: string, password: string, username: string) => {
    return sendRequest('POST', SIGNUP_URL, { email, password, username });
}
