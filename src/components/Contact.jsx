import React from 'react';

const Contact = () => {

    const handleSubmit = (e)=>{
        e.preventDefault();
    }

    return (
        <div>
            <h1 className='text-red-500 mt-2 text-2xl '>Contact me</h1>
            <form onClick={handleSubmit} className='bg-red-300 p-5 text-white rounded-2xl mt-3'>
                <input className='border-1 border-green-200 rounded-xl p-2 outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2' type="text" placeholder='Name' id="" />
                <br />
                <textarea name="" cols='3' rows='5' className='w-full mt-3 outline-none focus:ring-2 rounded-2xl px-5 py-2 focus:ring-green-400 border-1 border-blue-300'></textarea>
                <br />
                <input className=' cursor-pointer p-2 border-1 bg-blue-300 rounded-xl' type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default Contact;