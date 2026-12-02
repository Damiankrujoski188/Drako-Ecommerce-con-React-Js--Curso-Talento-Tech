import "./ModalSuccess.css"

export const ModalSucces = ({titulo, mensaje}) => {
    return (
        <div className="modal-success">
            <div className="modal-content">
                <h2>{titulo}</h2>
                <p>{mensaje}</p>
            </div>
        </div>
    )
}