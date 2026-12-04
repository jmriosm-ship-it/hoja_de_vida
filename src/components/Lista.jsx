function Lista ({ titulo, items}){
    return(
        <section className="lista">
            <h2>{titulo}</h2>
            {items.map((item) =>(
                <div className="lista-item" key={item.titulo}>
                    <h3>{item.titulo}</h3>
                    <span>{item.lugar} · {item.fecha}</span>
                    <p>{item.descripcion}</p>
                </div>
            ))}
        </section>
    )
}

export default Lista