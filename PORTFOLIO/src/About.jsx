import aboutImage from './assets/1785572016414 (1).png'
import { Link } from 'react-router-dom'
function About(){

    const content = [
        {number:"1",mytitle:"Hear from me", contentTitle:"Who’s Denis ?",tag:"#Innovating Your Digital Experience"},
        ];
    

    
    return(

        <section>
            <div className="about"id='about'>
                <br /><br />
                <h1>About <span className='den'>Me</span></h1>
<br /><br />
    
                <div className="about-wrapper">

                    <div className="aboutimage">
                        <img src={aboutImage} alt="Denis Ondeyo, full-stack developer - DenovaTech" />
                    </div>
                    <div className="about-content">
                        
                        {content.map((content)=>(
                            <div className="about-card"key={content.number}>
                                <p className='mytitle'>{content.mytitle}<i className='fas fa-layer-group'></i></p>
                                <h1>{content.contentTitle}</h1>
                                
                                <p>I'm Denis Ondeyo, an aspiring full-stack developer passionate about technology, creativity, and problem-solving.
                                    I'm currently pursuing a Bachelor of Science in Information Technology at Kibabii University while gaining practical experience through personal projects and continuous learning. 
                                    I specialize in web development, combining front-end creativity with back-end functionality to build modern, responsive, and user-focused digital solutions.
                                    <br /> Through DenovaTech, I aim to turn ideas into meaningful digital experiences that help individuals and businesses grow.
                                    My goal is to keep evolving as a developer, solve real-world problems through technology, and build a career around innovation and impactful digital solutions.</p>
                                <h3>{content.tag}</h3>
                                <br />
                                <Link to="/Projects"id='employme'>Explore My Projects <i className='fas fa-globe'></i></Link>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
                
        </section>
    )
}
export default About;