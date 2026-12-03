import Button from './Button';
import { MdMessage } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import { IoMdMail } from "react-icons/io";

const ContactForm = () => {
    return (
        <section className="contact-form-section">
            <div className="contact-form">
                <div className="contact-button">
                    <Button text="VIA SUPPORT CHAT" icon={<MdMessage fontSize="24px" />} />
                    <Button text="Via Call" icon={<IoMdCall fontSize="24px" />} />
                </div>

                <Button
                    text="Via Email Form"
                    icon={<IoMdMail fontSize="24px" />}
                    className="email-button"
                />


                <form>
                    <div className="input-container">
                        <label htmlFor="name">Name</label>
                        <input type="text" placeholder="Enter your name" />
                    </div>

                    <div className="input-container">
                        <label htmlFor="email">Email</label>
                        <input type="email" placeholder="Enter your email"/>
                    </div>

                    <div className="input-container">
                        <label htmlFor="message">Message</label>
                        <input type="text-area" placeholder="Enter your message"/>
                    </div>
                </form>

                <Button text="Submit"/>

            </div>

            <div className="contact-image">
                <img src="/images/contact-logo.png" alt="contact logo" />
            </div>
        </section>
    );
}

export default ContactForm;