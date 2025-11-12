import ContactForm from '../../ContactForm/ContactForm'
import PageHeader from '../../PageHeader/PageHeader';
import './ContactPage.css'

const ContactPage = () => {

    return (
        <div>
            <PageHeader title='NEW CLIENT INFORMATION FORM' />
            <ContactForm />
        </div>
    )
}

export default ContactPage;