npm create vite@latest
project name:frontend
cd frontend
npm install
npm install react-router-dom
npm run dev to run the project
default count project is found in the src>app.jsx file
replace the whole with rafce
deleted app.css
rewrite index.css
create two new folders in the src folder ,components to add the components and pages
firstly in the components folder add the navbar folder and inside it create nabvbar.jsx and navbar.css file and write rafce in it
assets folder contains all the images and icons for the frontend,so add images to src folder
import css to jsx file
import navbar to app.jsx and make changes for navbar in navbar.jsx
font outfit is used here and imported to index.css
//const [menu, setMenu] = useState("home");// added to navbar.jsx which means that It creates a variable called menu whose value starts as "home", and a function setMenu to change that value.
position relative moves from its origial position based on the rules given while position absolute moves with relative to its parent. if it doesnot have a parent then it moves wrto the browser.
removed strict mode from the main.jsx and imported browser router and wrapped <App/> in browser router
then import route and routes and also home,cart,placeorder in app.jsx and add the routes for home,cart and placeorder
import header into home
import menulist from assets folder to exploremenu.jsx file
the details of the storecontext.jsx file is given in itself
then add the storecontextprovider in main.jsx