let h1 =()=>  React.createElement('h1',null,'hello');//implicit return


let box = ()=>React.createElement(`div`,{id:'chotu'},[h1()]);



// let h1=React.createElement('h1',null,'hello')
// let box=React.createElement(`div`,{id:'chotu'},[h1]);
let root=ReactDOM.createRoot(document.querySelector('#container'))
root.render(box())