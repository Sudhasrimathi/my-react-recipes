import Button from "./Button";
import "./Navigate.css";

function Navigate(){

 return(
   <nav className="navbar ">
    <h2>FoodApp</h2>
     <ul className="nav-links" >
    <li>Home</li>
    <li>Menu</li>
    <li>About</li>
     </ul>
    <Button Buttoncss="nav_button" content = "order" />
    </nav>

 );



}
export default Navigate;