export const InjectStyle = (href) => {
    const linkElem = `<link rel="stylesheet" href="${href}">`
    const headTag = document.querySelector("head")
    headTag.innerHTML = `${headTag.innerHTML} ${linkElem}`
}