import React from 'react';

const Contact = () => {
    return (
        <div>
            <h1>Contact me</h1>
            <form >
                <input type="text" placeholder='Name' id="" />
                <br />
                <textarea name="" cols={5} rows={3} id=""></textarea>
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default Contact;