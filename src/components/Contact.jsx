import './Contact.css'
import { useState } from 'react';

function Contact() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        alert('message submitted');
    }
    return (
        <section className='contact'>
            <h2 className='contact-title'>contact</h2>
            <form className='contact-form' onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder='your name'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <textarea
                    placeholder='enter message'
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                />

                <button type='submit'>Send Message</button>
            </form>
        </section>
    )
}
export default Contact