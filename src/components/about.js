import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';  
import ProgressBar from 'react-bootstrap/ProgressBar';

import img1 from '../assets/images/img1.jpg';



export default function AppAbout() { 
      const html = 89; 
      const responsive = 95; 
      const figma = 64;
    return( <section id='about' className='about-block'>
     <Container fluid> 
        <div className='title-holder'>
        <h2>About Us</h2>  
        <div>Learn  more about us</div>
        </div>
      <Row>
        <Col sm={6}>
         <Image src={img1} /> 
         </Col>  
         <Col sm={6}>
      <p> You don't need a separate plugin to generate Lorem Ipsum text in Visual Studio Code             use    Emmet's built-in support. Just type lorem and press Tab to get a dummy text paragraph, or loremN to  generate N words, for example lorem10 for 10 words. 
      </p> 
      <p>
        You don't need a separate plugin to generate Lorem Ipsum text in Visual Studio Code - use Emmet's built-in support. Just type lorem and press Tab to get a dummy text paragraph, or loremN to generate N words, for example lorem10 for 10 words.      
      </p> 
        <div className='progress-block'>
          <h4>HTML/ CSS JAVASCRIPT</h4> 
          <ProgressBar now={html} label={`${html}%`} />
        </div> 
          <div className='progress-block'>
          <h4>HTML/ CSS JAVASCRIPT</h4> 
          <ProgressBar now={responsive} label={`${responsive}%`} />
        </div>  <div className='progress-block'>
          <h4>HTML/ CSS JAVASCRIPT</h4> 
          <ProgressBar now={figma} label={`${figma}%`} />
        </div>
         </Col>  
         <Col sm={6}>
         
         </Col>                   
      </Row>
    </Container>        
    </section>

     )
}