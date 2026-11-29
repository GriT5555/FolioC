import Skillpic from "../Subcomps/Skillpic"
import Frontech from "../fronttech.json"
import Backtech from "../backtech.json"
import Futuretech from "../futuretech.json"

export default function Skillblocks() {
    return(
        <section className="Vitrine">
            <h1>Stack utilisée et maîtrisée</h1>
            <section className="Skilldisplay">
                    <section className="Skillblock">
                    {Frontech.map((item, index) => (
                        <Skillpic
                            key={index}
                            display={item.display}
                            alt={item.alt}
                            title={item.title}
                        />
                    ))}
                    </section>

                <section className="Skillblock" id="InProgress">  
                    {Backtech.map((item, index) => (
                        <Skillpic
                            key={index}
                            display={item.display}
                            alt={item.alt}
                            title={item.title}
                        />
                    ))}
                </section>   
            </section>
            <h1>Ambitions et loisirs . . .</h1>
            <section className="Skillblock">  
                    {Futuretech.map((item, index) => (
                        <Skillpic
                            key={index}
                            display={item.display}
                            alt={item.alt}
                            title={item.title}
                        />
                    ))}
                </section>  
        </section>
    )
}