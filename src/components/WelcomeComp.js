const WelcomeComp = ({ userName, family, age }) => {
    // console.log("data ==>", data)

    // const {userName, family, age} = data

    return `
        <p>Name: ${userName}</p>
        <p>Family: ${family}</p>
        <p>Age: ${age}</p>
    `
}

export { WelcomeComp }