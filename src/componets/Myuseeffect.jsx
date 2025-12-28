import { useEffect, useState } from "react";

function Myuseeffect() {
     console.log("rendered useEffect component");/// ithu  frist rn akum 
    const [Count, setCount] = useState(0);
     const [S, setS] = useState(100);

      useEffect(() => {
        console.log("insede use a effect");   ///ithu next run akum
    }, [S]);
//     console.log("sudha");    //// ithu secobd run akum





//  vvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvv
  
}
export default Myuseeffect;