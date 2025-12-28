import "./Button.css";



function Button({ content, btnActive,Buttoncss}) {
    return (
        <div>
        <button className={`btn ${Buttoncss}`}
  onClick={() => btnActive()} >
            {content}
        </button>

     
        
        </div>

    )
}

export default Button;




