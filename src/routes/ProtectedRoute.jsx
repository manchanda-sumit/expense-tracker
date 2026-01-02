import { Component } from "react";
import { getCookie } from "../utils/utils";
import { LONG_LIVE_TOKEN } from "../constants/constants";
import { Navigate } from "react-router";

export const ProtectedRoute = ({component}) => {
    const token = getCookie(LONG_LIVE_TOKEN);
    if(!token){
        // redirect login
        return <Navigate to={"/login"} />
    }else{
        return component
    }
}