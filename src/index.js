import { InjectStyle } from "./package/inject-style-file/InjectStyle.js"
import { createBrowserRouter, useNavigation } from "./package/router/router.js"
import LoginPage from "./pages/auth/login/LoginPage.js"
import { LandingPage, ProductListPage } from "./pages/index.js"

InjectStyle("./src/index.css")

createBrowserRouter([
    { path: "/", element: () => { return LandingPage() } },
    { path: "/products", element: () => { return ProductListPage() } },
])