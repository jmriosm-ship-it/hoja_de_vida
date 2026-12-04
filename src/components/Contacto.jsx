function Contacto({ correo, github, linkedin }) {
return (
    <footer className="contacto">
    <h2>Contacto</h2>
    <div className="contacto-links">
        <a href={`mailto:${correo}`}>Correo</a>
        <a href={github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
    </div>
    </footer>
)
}

export default Contacto