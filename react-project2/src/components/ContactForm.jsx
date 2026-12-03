import Button from './Button';
import { MdMessage } from "react-icons/md";
import { IoMdCall } from "react-icons/io";
import { IoMdMail } from "react-icons/io";

const ContactForm = () => {
    return (
        <section>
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

            </div>

            <div className="contact-image"></div>
        </section>
    );
}

export default ContactForm;