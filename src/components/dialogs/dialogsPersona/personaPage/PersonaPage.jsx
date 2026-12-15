import "./personaPage.css"
export default function PersonaPage({element, img, text}){
    return(
        <div className="mackhachev personalPageContainer profile-container"> 
            <h2 className='personalName'>{element}</h2>
            <img className="avatar" src={img} alt="" />
            <p className="personalDesc">{text}</p>
        </div>
    )
}