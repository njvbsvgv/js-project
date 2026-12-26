import { html } from "../../../package/events/index.js"
import { useNavigation } from "../../../package/router/router.js"

const LoginPage = () => {

    const handler = () => {
        useNavigation("/")
    }

    return (html`
        <div class="login-page">
            <p>welcome To Login Page...</p>
            <button onclick=${() => {handler()}}>Goto Landing Page</button>
        </div>
    `)
}

export default LoginPage