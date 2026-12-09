export const ProductFormUI = ({product, errors, loading, onChange, onFileChange, onSubmit}) => {
    return(
        <section className="contact">
            <div className="contact-container">
                <article className="form-header">
                    <h2>Alta de Productos</h2>
                    <p>Ingrese la informacion del producto a subir</p>
                </article>

                <form onSubmit={onSubmit} className="form-contact">
                    
                    <article className="form-group">
                        <label>Nombre:</label>
                        <input 
                            type="text" 
                            name="nombre" 
                            value={product.nombre} 
                            onChange={onChange}
                        />
                    </article>
                    
                    <article className="form-group">
                        <label>Precio:</label>
                        <input 
                            type="number" 
                            name="precio" 
                            value={product.precio} 
                            onChange={onChange} 
                            min="0"
                        />
                    </article>
                    
                    <article className="form-group">
                        <label>Descripción:</label>
                        <textarea
                            name="descripcion" 
                            value={product.descripcion} 
                            onChange={onChange} 
                        />
                    </article>

                    <article className="form-group">
                        <label>Categoria:</label>
                        <input 
                            type="text" 
                            name="categoria" 
                            value={product.categoria} 
                            onChange={onChange} 
                            min="3"
                        />
                    </article>

                    <article className="form-group">
                        <label>Imagen:</label>
                        <input type="file" accept="image/*" onChange={onFileChange}/>
                    </article>

                    <article className="form-actions">
                        <button 
                            className="btn btn-submit"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Guardando..." : "Guardar"}
                        </button>
                    </article>

                    {Object.entries(errors).some(([key, error]) => key !== "general" && error) && (
                        <article className="form-errors">
                            {Object.entries(errors).map(([key, error]) => (
                                key !== "general" && error && (
                                    <p key={key}>* {error}</p>
                                )
                            ))}
                        </article>
                    )}
                </form>
            </div>
        </section>
    )
};