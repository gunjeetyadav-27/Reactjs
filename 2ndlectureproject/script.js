let nav=React.createElement('nav',
  null,
  
  [
  React.createElement('div',{id:'left'},[   React.createElement('img',{src:'logo.png'}),
    React.createElement('h4',null,'About Me'),
     React.createElement('h4',null,'Portfolio'),
      React.createElement('h4',null,'Services'),
       React.createElement('h4',null,'Blog')]),

 

  React.createElement('div',{id:'right'},[
    React.createElement('h3',null,['Book A Call',React.createElement('i',{className:"ri-arrow-right-up-line"})])
  ])
  ],)



  
let heroLeft = React.createElement(
  'div',
  { className: 'hero-left' },
  [
    React.createElement('h1', null, 'Hello'),
    React.createElement('p', null, '— It’s D.Nova a design wizard')
  ]
);


let heroRight = React.createElement(
  'div',
  { className: 'hero-right' },
  React.createElement('img', {
    src: 'image.jpg',
    alt: 'profile'
  })
);


let hero = React.createElement(
  'section',
  { className: 'hero' },
  [heroLeft, heroRight]
);


let app = React.createElement(
  'div',
  null,
  [nav, hero]
);


let root = ReactDOM.createRoot(
  document.querySelector('main')
);

root.render(app);
