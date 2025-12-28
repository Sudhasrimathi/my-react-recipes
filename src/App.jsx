import { useState,useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'




import Button from './componets/Button';
import Form from './componets/Form';
import Myuseeffect from './componets/Myuseeffect';
import Recipes from './componets/Recipes';
import Practiceuseref from './componets/PracticeUseref';
import PracticeUsestate from './componets/Practiceusestate';
import Navigate from './componets/Navigate';
import { BrowserRouter, Routes, Route } from "react-router-dom";

//import { FlatESLint } from 'eslint/use-at-your-own-risk';

// import Input from './componets/Input';


//  import { useState } from 'react';
// //import { useState } from 'react';



function App() {
  // const [num, setNum] = useState(10);
  // const [cliked, setCliked] = useState(false);
  // const [paragraph1,setparagraph1] = useState(false);
  //  const [num ,setNum] = useState(1);
  // const [show, setShow] = useState(true);
  // let  num=10;
  // const func = () => {
  //     setparagraph1(!paragraph1)
  // };
  ///console.log("sri")


 // const shoot = () =>{
  //  alert("enter the shoot");
 // }


//  const handlechange =()=>{
//   alert("form submitted");
//  }

   //return (
  //   //     <div>
  //   // {/* //       {/* <p>the number is : {num}</p> */}
  //   // //       {/* <button onClick={() => func()}>Click me</button> */}\
  //   // //       {/* //  <Button content ="click to add" /> */}
  //   // //       <Button content={cliked? "item in cart" : "click"} 
  //   // //       btnActive={()=>setCliked(true)}/>

  //   // //       <Button content={paragraph1 ? "hide" :"show para" }
  //   // //       btnActive={()=>setparagraph1 (!paragraph1)}/>


  //   // //        {/* //{paragraph1&& <p>Lorem ipsum  </p> }  */}
  //   // //        {/* {paragraph1? <p>vdfvjafb</p> : null}  */}

  //   //  <button  onClick={()=>
  //   //        setNum(value=> 
  //   //     value +1)
  //   //      }>  click </button>  
  //   //     <div>

  //   //        <Button content="sudha" btnActive = {()=>setNum(value => value+1)} />
  //   //        <Button content={num} />





  //   //       {/* //<button className="fourth-btn">{num}</button> */}


  //   // </div>
  //   //    );

  //   //   const [userName,setuserName] = useState("");
  //   //   const [userPassword,setuserPassword] = useState("");
  //   //  return(
  //   //      <form>
  //   //        <Input type='email'placeholder='enter email' value={userName}  
  //   //        trag_input ={(e) => setuserName(e.target.value)}
  //   //          />

  //   //          <Input type='password' placeholder='enter the Password' value={userPassword}  
  //   //             trag_input ={(e) => setuserPassword(e.target.value)} />

  //   //      </form>
  //   ////////////////////////////////////////// useeffect example

  //   // <div>
  //   //   <button onClick={() => setShow(!show)}>click</button>
  //   //   {show && <Myuseeffect />}

  //   // </div>

  //  // <button onClick={shoot}>submot</button>

  //  <form onSubmit={handlechange}>
  //          <input type='text' placeholder='username' onChange={(e)=> console.log(e.target.value)}></input>
           
  //          <button >submit</button>
  //  </form>

 //////// main  );
//// create one button and hide and visible the text
  
//  const [text,setText ] = useState(false)
//  const [count,setCount] = useState(0);

//  const para = ()=> {
//   // return  <p>hii i am sudha</p>
//    setText(!text);
//    setCount(count+1);
//  };
  
//  return(
//   <div>
//   <button onClick={()=> {setText(!text),setCount(count+1)}}>{count}</button>
//   {text&& <p>hi am sudha from kgisl</p>}
//   </div>
//  );
//////////////// change the backgroud color when i click the button
//  const [color,setColor] = useState(false);
    
//  console.log("sudha");

// return(
//  <button style={{ backgroundColor: color ? "red" : "blue",}}
// onClick={()=>setColor(!color)} >Click me</button>
     
// );     
//  const [likes, setLikes] = useState(0);
  
//   const likecount =()=>{
//     setLikes(likes+1);
//   }
     
//   return(
//    <div>
//     <button  onClick={likecount} >  ❤️</button>
//     <p>{likes}</p>

    

 
//    </div>
  // );
///////////////////like code 

//   const [liked, setLiked] = useState(false);
//   const [count, setCount] = useState(0);

     
//   const handlelike =() =>{
//        if(!liked){
//         setCount(count+1);
//        }
//   }
//  return(
//   <>
//   <button onClick={handlelike}>❤️</button>
//    <div style={{ marginTop: "10px", fontSize: "24px" }}>
//         {liked ? `Liked ❤️ ${count}` : <p> {count} </p>}
//       </div>

//    </>           
//  );
////////////////// API
// const [recipes,setRecipes] = useState([]);

// useEffect(()=>{
//  const fetchdata  = async()=>{
//   const response = await fetch("https://dummyjson.com/recipes");
//   const data = await response.json();
//  // console.log(data);
//  setRecipes(data.recipes);
// };
// fetchdata()
  
// } ,[]);

 return(
  <BrowserRouter>
      <Routes>
        <Route path="/" element={<Practiceuseref />} />
        <Route path="/FoodPage" element={<Recipes />} />
      </Routes>
    </BrowserRouter>
  //  <div >
  //   <Navigate/>
  //   <Recipes />
  //  </div>
   
 


);
    
//////////////////// useRef

//  return (
  
//     <div>
//       <Practiceuseref />
//     </div>
//   );

/////////////////////////////////////
// return(
//   <div>
//      <PracticeUsestate/>
//   </div>
// );




}



export default App;


