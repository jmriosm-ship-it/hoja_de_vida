import foto from '../assets/foto.jpg'

function About (){
    return(
        <section className="about">
            <img src={foto} alt="Foto de perfil" className="about-foto"/>
            <div className="about-texto">
                <h2>Sobre mi</h2>
                <p>
                    soy estudiante de ingenieria en sistemas curso el tercer semestre de la carrera y estudio en la UFPSO de ocaña y mis tengo habilidades de programacion y trabajo en grupo y creacion de proyectos
                </p>
            </div>
        </section>
    )
}

export default About
