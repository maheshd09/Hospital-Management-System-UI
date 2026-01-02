import axios from "axios";
import UserStorageService from "./UserStorageService";
import React, { useState } from 'react';
import AppServices from "./AppServices";

const BASE_REST_API_URL = "http://localhost:8084/users/";
// const BASE_REST_API_URL = "https://cmsbackendtest.onrender.com/users/";

class AuthServices {
    login(user) {
        return axios.post(BASE_REST_API_URL + "login", user);
    }
    register(user) {
        return axios.post(BASE_REST_API_URL + "register", user);
    }

    validateToken = async (token) => {
       if (UserStorageService.getToken()==null || UserStorageService.getUser()==null) {
        return true;
       }
        try {
            const response = await axios.get(BASE_REST_API_URL + "auth/validate-token", { headers: AppServices.getHeaders()});
            console.log("Token validation response:", response.data);
            console.log("Token validation:", response.data.valid);
            if (response.data.valid) {
                return false;
            }
            console.log("Token validation:dieji");
            return true;
        } catch (error) {
            UserStorageService.signOut();
            console.error("Error validating token:", error);
            return true;
        }
    }
}



const authServices = new AuthServices();
export default authServices;
