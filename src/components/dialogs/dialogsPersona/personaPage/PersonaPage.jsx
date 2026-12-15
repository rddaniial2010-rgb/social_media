import "./personaPage.css"
export default function PersonaPage({element, img, text}){
    return(
        <div className="mackhachev"> 
            <h2 className=''>{element}</h2>
            <img src={img} alt="" />
            <p>{text}</p>
        </div>
    )
}