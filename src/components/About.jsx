import './About.css'
function About({title, description})
{
    return(
        <section className='about'>
            <h2 className='title-about'>{title}</h2>
            <p className='title-text'>{description}</p>
        </section>
    );
}
export default About