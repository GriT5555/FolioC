import { useEffect, useRef } from "react"
import Modcontent from "../Subcomps/Modcontent"

export default function Modal({project, onClose}) {

    const dialogRef = useRef(null)

    useEffect(() => {
        const dialog = dialogRef.current
        dialog.showModal()

        const handleClose = () => onClose()
        dialog.addEventListener("close", handleClose)

        return () => dialog.removeEventListener("close", handleClose)
    }, [onClose])

    const handleBackdropClick = (e) => {
        if(e.target === dialogRef.current) onClose() 
    }

    return(
        <dialog ref={dialogRef} className="ModalBody" onClick={handleBackdropClick}>
            <div className="ModCont">
                <button className="CloseMod" onClick={onClose} aria-label="Fermer">&times;</button>
                <Modcontent
                    title={project.title}
                    desc={project.description}
                    stack={project.stack}
                    src={project.github}
                    goal={project.goal}
                    imp={project.improvement}
                />
            </div>
        </dialog>
    )
}