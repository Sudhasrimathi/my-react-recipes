import { use, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./PracticeUseref.css";

function Practiceuseref() {

  // let i = 10;
  // const addNum = ()=>{
  //     i=i+1;
  //     console.log(i);
  // }


  // return(
  // <div>

  //     <h1>Useref Practice</h1>
  //     <p>num is:{i}</p>
  //     <button onClick={()=> addNum()}>Add Number</button>
  // </div>

  //     const paraRef = useRef();
  //     const [count, setCount] = useState(0);
  //     let i = 10;

  //    const addNum = ()=>{
  //     i=i+1;
  //     console.log(paraRef.current);
  //     paraRef.current.innerText = i;


  // };

  // console.log("'rerender");


  // console.log("rendered");
  // return(
  // <div>
  //     <h1>Useref practice</h1>
  //     <p ref={paraRef}>{i}</p>
  //     <button onClick={()=>addNum()}>Add NUm</button>
  // </div>


  // );
  // const inputRef = useRef(null);

  // return (
  //   <>
  //     <input ref={inputRef} />
  //     <button onClick={() => inputRef.current.fouse()}>
  //       Focus Input
  //     </button>
  //     console(inputRef);
  //   </>
  // );
  /////////////////////////////////////////////////////////////////////////////////////////
  // const countRef = useRef(0);

  // const increase = () => {
  //   countRef.current += 1;
  //   console.log(countRef.current);
  // };
  // console.log("sudha")  // here we dont have re-render

  // return (
  //   <div>
  //     <button onClick={increase}>Increase</button>
  //   </div>
  // );
  ///////////////////////////////////////////////////////////////////////////////////////  
  // let count = 0; // normal variable
  // const [state, setState] = useState(0);

  // const increase = () => {
  //   count = count + 1;
  //   console.log("count:", count);
  //   setState(state + 1);
  // };

  // return <button onClick={increase}>Click</button>;
  ///////////////////////////////////////////////////////////////////////////////////////////

  // const countRef = useRef(0);  //// usestate rerender this value 
  //   const [state, setState] = useState(0);

  //   const increase = () => {
  //     countRef.current += 1;
  //     console.log("count:", countRef.current);
  //     setState(state + 1);
  //   };
  //   console.log("sudha") ///// this will print for every render because we using usesate that trigger the rederder

  //   return <button onClick={increase}>Click</button>;

  ////////////////////////Auto-Focus Input (Login / Search)///////////////////////////////////////////////////////////////

  //   const inputref = useRef();
  //   console.log(inputref.current);

  //   useEffect(() => {
  //     inputref.current.focus();
  //   }, [])

  //   return (
  //     <input ref={inputref} type="text" placeholder="username" />

  //   )
  //////////////////////////////////// Track OLD value without re-render

  //   const prevcount = useRef(0);
  //   const [count, setCount] = useState(0);
  //   useEffect( ()=>{
  //    prevcount.current =count;},[count]
  //   );
  // return(
  //   <div>
  //   <h1> Count : {count} </h1>
  //   <p> Priviouse Count: {prevcount.current}   </p>
  //   <button   onClick={()=>setCount(count+1)}>Click me  </button>
  //   </div>
  // );
  ///////////////////////////////////////////////////////   useref cont not render the whole page
  // const countRef = useRef(0);

  // const increase = () => {
  //   countRef.current += 1;
  //   console.log("Count:", countRef.current);
  // };

  // return (
  //   <div>
  //     <h2>Count: {countRef.current}</h2> {/* This won't update */}
  //     <button onClick={increase}>Increase</button>
  //   </div>
  // );
  ///////////////////////////////////////////////////usesate can  render the whole page
  //   const [count,setCount] = useState(0);

  // const hndilecount = ()=>{
  //       setCount(count+1);
  //   };



  //   return(
  //     <div>
  //     <h1>{count}  </h1>
  //     <button  onClick={()=>hndilecount()} > Click me</button>
  //     </div>
  //   );

  ///////////////////////////////////////////////////////////////

  const navigate = useNavigate();
  const username = useRef("");
  const password = useRef("");
  const [message, setuseMessage] = useState("");
  const [passmessage, setpassMessage] = useState("");
  const [isusernamevalid, setisUsernamevalid] = useState(false);
  const [ispasswordvalid, setisPasswordvalid] = useState(false);

  const handleusername = (e) => {
    const value = e.target.value;
    username.current = value;
    console.log(username.current);
    // if (!username.current) {    ///// here in this process  the message doest not shown 
    // in ui because useref does not change any thing in ui
    //   usermessage.current = "enter the user name";
    //   console.log("enter the user name")
    // } else if (username.current.length < 5) {
    //   usermessage.current = "user name must contain above 5 letter";
    //   console.log("enter the user 5 charactor")
    // } else {
    //   usermessage.current = "username is good";
    //   console.log("good")

    // }

    if (!username.current) {
      setuseMessage("enter the user name")
      setisUsernamevalid(false);
    } else if (username.current.length < 5) {
      setuseMessage("user name must contain above 5 letter")
      setisUsernamevalid(false);
    } else {
      setuseMessage("password is good")
      setisUsernamevalid(true);

    }
  }


  const handlepassword = (e) => {
    const value = e.target.value;
    password.current = value;
    console.log(password.current);

    if (!value) {
      setpassMessage("enter the password");
      setisPasswordvalid(false);

    } else if (value.length < 8) {
      setpassMessage("password is should be above 8 character");
      setisPasswordvalid(false);
    } else if (!/[A-Z]/.test(value)) {
      setpassMessage("Password must contain at least one A-Z letter");
      setisPasswordvalid(false);
    } else if (!/[0-9]/.test(value)) {
      setpassMessage("Password must contain at least one number");
      setisPasswordvalid(false);
    } else {
      setpassMessage("Password is good ")
      setisPasswordvalid(true);
    }


  };

  const handlelogin = () => {
    if (isusernamevalid && ispasswordvalid) {
      alert("login successful ");
      navigate("/FoodPage");

    } else {
      alert("unsuccessful ")
    }
  }




  return (
    <div className="container">
      <div className="form_container">
        <div>
          <input className="input" type="text" placeholder="username" ref={username} onChange={handleusername} />
          <p className="message">{message}</p>
        </div>
        <div>
          <input className="input" type="password" placeholder="password" ref={password} onChange={handlepassword} />
          <p className="message">{passmessage}</p>
        </div>
        <div>
          <button onClick={handlelogin}>Login</button>
        </div>
      </div>

    </div>
  );


}


export default Practiceuseref;