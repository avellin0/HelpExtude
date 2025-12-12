import {createBrowserRouter} from "react-router-dom"
import {HomePage} from "../src/Home/HomePage"
import {App} from "../App"
import { LandingPage } from "../src/LandingPage/LandingPage"
import { About } from "../src/About/About"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePage />
    },
    {
        path: "/login",
        element: <App/>
    },
    {
        path: "/landing",
        element: <LandingPage/>
    },
    {
        path: "/about",
        element: <About/>
    }
])

