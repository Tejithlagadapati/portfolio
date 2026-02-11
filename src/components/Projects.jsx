import ProjectCard from './ProjectCard';
import projects from '../data/projects';
import './Projects.css';
function Projects()
{
    return(
        <section className='projects'>
            <h2 className='project-title'>Projects</h2>
            <div className='project-grid'>
                {projects.map((project,index) => (
                    <ProjectCard 
                        key={index}
                        title={project.title}
                        description={project.description}
                        tech={project.tech}
                        link={project.link}
                    />
                ))}
            </div>
        </section>
    )
}
export default Projects
