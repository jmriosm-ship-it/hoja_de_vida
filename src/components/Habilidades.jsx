function Habilidades({ lista }) {
return (
    <section className="habilidades">
    <h2>Habilidades</h2>
    <div className="habilidades-caja">
        {lista.map((habilidad) => (
        <span className="etiqueta" key={habilidad}>
            {habilidad}
        </span>
        ))}
    </div>
    </section>
)
}

export default Habilidades