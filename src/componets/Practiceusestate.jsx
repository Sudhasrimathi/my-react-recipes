import { useRef, useState } from "react";


function PracticeUsestate() {
    //    const [isOn, setIsOn] = useState(false);

    //   return (
    //     <div>
    //       <button onClick={() => setIsOn(!isOn)}>
    //         {isOn ? "ON" : "OFF"}
    //       </button>
    //     </div>
    //   );

    /////////////////////////////////////////////////////////////////////////////////

    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [usermessage, setuserMessage] = useState("");
    const [passmessage, setpassMessage] = useState("");

    const handlusername = (e) => {
        const value = e.target.value;
        setUserName(value);
        console.log(value);
        if (!value) {
            setuserMessage("enter the user name ")
        } else if (value.length < 6) {
            setuserMessage("user name should be contain minimum 6 charactor")
        }
        else {
            setuserMessage("username is good")
        }

    };
    const handlepassword = (e) => {
        const value = e.target.value;
        setPassword(value);
        console.log(value);
        if (!value) {
            setpassMessage("enter the password")
        } else if (value.length < 8) {
            setpassMessage("password should be cointain 8 character")
        } else if (!/[A-Z]/.test(value)) {
            setpassMessage("Password must contain at least one uppercase letter");
        } else if (!/[0-9]/.test(value)) {
            setpassMessage("Password must contain at least one number");
        }
        else {
            setpassMessage("Password looks strong ✅");
        }

    };

  const isuernamevalid = username.length>=6;
  const ispasswordvalid = password.length>=8 &&/[A-Z]/.test(password)&&/[0-9]/.test(password);

const handlesubmit = () =>{
      if(isuernamevalid&&ispasswordvalid){
        alert("login Successful ")
      }else{
        alert("login unsuccessful ")
      }
}

    return (
        <div className="container">
            <div>
                <input  type="text" value={username} placeholder="username" onChange={handlusername}></input>
                <p>{usermessage}</p>
            </div>
            <div>
                <input type="password" value={password} placeholder="password" onChange={handlepassword}></input>
                <p>{passmessage}</p>
            </div>
            <div>
                <button onClick={handlesubmit}>Login</button>
            </div>
        </div>
    );






}
export default PracticeUsestate;