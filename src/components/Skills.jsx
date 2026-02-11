import './Skills.css'
function Skills(){
    const skills = [
  'C',
  'Java',
  'Python',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'MySQL'
];

    return(
        <section className="skills">
            <h2 className="skills-title">Skills</h2>
             <div className="skills-grid">
            {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
           {skill}
          </div>
        ))}
      </div>
        </section>
    )
}
export default Skills