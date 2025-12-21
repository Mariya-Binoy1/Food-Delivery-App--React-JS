# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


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

while doing backend ,create a folder named backend like that of frontend
then use that folder in terminal and use the command npm init to add a .json file to it (use "main":server.js)
then create a server.js file in that folder and install the dependencies using npm install express mongoose jsonwebtoken bcrypt corsdotenv body-parser multer stripe validator nodemon

express:
mongoose:connect with database
jsonwebtoken:authentication system
bycrypt:encrypt user data and store it in the database
cors:give permission for frontend to connect with backend
dotenv:use environment variable in our project
body-parse:parse data from user
multer:create image storage system
stripe:payment gateway
validator:check validity of password and emailid
nodemon:restart the server when the project is restarted

use npm run server to run the backend file
create config folder to store configuration files
create models folder to store models of database
create middleware folder to store the middlewares
create controllers folder to store logic for baackend
create routes folder and uploads folder for image
we create a basic express server of module type feature,so update type = module in the package.json file
we use thunder client extension to check the working of the api
