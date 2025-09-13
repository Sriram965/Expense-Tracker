import axios from "axios"
import { BASE_URL } from "./apiPaths"
import { AuthContext } from "../context/AuthContext"

export const axiosInstance=axios.create({
    baseURL:BASE_URL,
})