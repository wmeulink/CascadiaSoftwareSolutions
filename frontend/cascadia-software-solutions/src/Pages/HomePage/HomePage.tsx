import Services from '../../Services/Services';
import Testimonials from '../../Testimonials/Testimonials';
import WhoWeAre from '../../WhoWeAre/WhoWeAre';
import HeroSection from '../../HeroSection/HeroSection';
import './HomePage.css'
import ProcessList from '../OurApproachPage/ProcessList';

const HomePage = () => {

    return (
        <div>
            <HeroSection title='Empowering Your Business with Custom Software Solutions' pitchType='homepage'/>
            <div className='middle'>
                <div className='middle-one'>
                    <Services style={{width: '90%'}} />
                </div>
                <div className='middle-two'>
                    <WhoWeAre />
                </div>
            </div>
                <ProcessList />
                <Testimonials />
                
        </div>
    )
}

export default HomePage;