import { authApi } from "../api/authApi";
// import createHttpError from "http-errors"


export async function registerUser(userData) {
    try {
        console.log('register')
        const response = await authApi.post('/register', userData)
        return response.data
    } catch (error) {
        const status = error.response?.status || 500
        const message = error.response?.data?.message || "Registration failed."
        // error obj
        const apiError = new Error(message)
        apiError.status = status
        throw apiErrors
    }
}
        
    
// export async function loginUser(loginData) {
//     try {
//         const response = await authApi.post('/login', loginData);
//         return response.data;
        
//     } catch (error) {
//         // ตรวจสอบ Error จาก Axios Response
//         const status = error.response?.status || 500;
//         const message = error.response?.data?.message || "Login failed due to an unknown server error.";
        
//         // Throw Error ที่ถูกสร้างด้วย http-errors
//         throw createHttpError(status, message);
//     }
// }