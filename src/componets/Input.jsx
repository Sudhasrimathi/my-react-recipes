import "./Input.css";

function Input(props){
      

    return( 
        <input className="input-field" placeholder={props.placeholder} type={props.type} value = {props.value} onChange={props.trag_input}></input>
       // console.log(placeholder={placeholder})
    );
}
export default Input;
