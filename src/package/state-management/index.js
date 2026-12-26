import { rebuildWebPages } from "../router/router.js"

let initalState = []

let stateIndex = 0

let element = null

export const useState = (state) => {
    // initalState = state

    // console.log("initalState ==>", initalState)
    const currentIndex = stateIndex

    initalState.push(state)

    // console.log("currentIndex ==>", currentIndex)
    // console.log("stateIndex ==>", stateIndex)


    // console.log("stateIndex ==>", stateIndex)
    // console.log("initalState ==>", initalState[currentIndex])

    const setState = (newState) => {
        initalState[currentIndex] = newState
        stateIndex = 0

        element = document.activeElement

        const elementName = element?.name

        rebuildWebPages()

        console.log("elementName ==>", elementName)

        // console.log("element ==>", element)

        if (elementName) {
            const newElement = document.querySelector(`[name="${elementName}"]`)
            // console.log("newElement ==>", newElement)
            newElement.focus()
        }

        // element.focus()
        // element.checked = true
    }

    stateIndex += 1

    return [initalState[currentIndex], setState]
}