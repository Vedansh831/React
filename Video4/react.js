function customRender(reactElement, container) {
    // Method 1: Using innerHTML (not recommended for complex structures)
    // const domElement = document.createElement(reactElement.type)
    // domElement.innerHTML = reactElement.children
    // domElement.setAttribute('href', reactElement.props.href)
    // domElement.setAttribute('target', reactElement.props.target)
    // container.appendChild(domElement)

    //Method 2 : Using loops
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    for (const prop in reactElement.props) {
        if(prop == 'children') {
            continue
        }

        domElement.setAttribute(prop, reactElement.props[prop])
    }

    container.appendChild(domElement)
    
}

const reactElement = {
    type: 'a',
    props: {
        href: 'https://www.google.com',
        target: '_blank'
    },
    children: 'Google pe click kare'
}

const mainContainer = document.querySelector('#root')

customRender(reactElement, mainContainer)