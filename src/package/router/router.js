import { initEvents } from "../events/index.js"

let initalRoutData = []

export const useGetPathName = () => {
    const pathName = window.location.hash.slice(1, window.location.hash.length)
    return pathName
}

export const createBrowserRouter = (routData) => {
    // console.log("routData ==>", routData)
    initalRoutData = routData
    rebuildWebPages()
    initEvents()
}


export const rebuildWebPages = () => {
    const initialPathName = useGetPathName()
    // console.log("initialPathName ==>", initialPathName)

    const rootElement = document.getElementById("root")
    rootElement.innerHTML = ""

    initalRoutData.forEach((rout) => {
        if (rout.path == initialPathName) {
            rootElement.innerHTML = rout.element()
        }
    })
}


// export const useNavigation = (hashName, routData) => {
//     window.location.hash = hashName
//     createWebAppRouter()
// }


export const useNavigation = (hashName) => {
    window.location.hash = hashName
    rebuildWebPages()
}

const setInitalHash = () => {
    const initialHash = window.location.hash

    if (initialHash == "") {
        useNavigation("/")
    }

    // console.log("initialHash ==>", initialHash)
}

setInitalHash()