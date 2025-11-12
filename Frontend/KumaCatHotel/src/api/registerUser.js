import { authApi } from "./authApi";
import createHttpError from "http-errors"


async function registerUser(userData) {
    try {
        const response = await authApi.post('/register', userData)
        console.log('Register Successfull', response.data)
        return response.data
    } catch (error) {
        console.error('Register Failed', error.response?.data || error.message)
        throw error
    }
}

export default registerUser

