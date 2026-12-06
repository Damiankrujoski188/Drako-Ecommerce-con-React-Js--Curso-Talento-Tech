import "./Item.css";

export const Item = ({nombre, descripcion, precio, imagen, categoria, clase="default", children }) =>{
    return (
        <article className= {`cards ${clase === "row" ? "cards-row" : ""}`}>
            <div className="card-img">
                <img src={imagen} alt={nombre}/>
            </div>

            <div className="card-body">
                <p className="card-categ">{categoria}</p>
                
                <h3 className="card-name">{nombre}</h3>
                <p className="card-description">{descripcion}</p>
                
                <div className="price-row">
                    <p className="card-price">
                        ${Number(precio).toLocaleString("es-AR")}
                    </p>
                </div>

                <div className="card-controls">
                    {children}
                </div>
            </div>
        </article>
    )
}