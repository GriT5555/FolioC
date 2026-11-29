export default function ContactBlock() {
    const mymail = "MathiasSupnCo@gmail.com";
    const subject ="Project inquiry";
    const body = "Hello,\n\nI visited your portfolio and I'm interested in discussing a potential collaboration.\n\nBest regards,";
    const mailtoLink = `mailto:${mymail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    return(
        <section className="ContactBlock" id="Contact">
            <h1>Me contacter</h1>
            <div>
                <div className="CTAtext">
                    <h2>Ouvert aux opportunités</h2>
                        <p>À ce jour, je suis disponible et prêt à répondre à toute expérience qui correspondrait à un service ou domaine de compétences présentés, mais également à apprendre.</p>          
                        <p>En l'occurrence, on parlera d'applications web partielles ou complètes, mono ou multi pages incluant des services nécessitant une OU plusieurs API tierces.</p>
                        <p>Les dépôts de codes, ou repos, des projets en cours sont actualisés. Je développe, par passion et par un certain utilitarisme, paradoxalement également personnel, les compétences dans divers domaines mentionnés <a href="#InProgress">ici</a></p>
                </div>
                <a href={mailtoLink} className="CTAbtn">
                     Alors ? Quels sont vos projets ?<img className="mailpic" src="https://iili.io/oqrPqPV.webp" alt="send me an email!"/>
                </a>
            </div>
        </section>
    )
}