import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav>
            <div className='d-flex p-4 bg-dark justify-content-center'>
                <Link className='me-3 text-light text-decoration-none' to="/">Home</Link>
                <Link className='me-3 text-light text-decoration-none' to="/profile">Profile</Link>
                <Link className='me-3 text-light text-decoration-none' to="/create-post">Create Post</Link>
                <Link className='me-3 text-light text-decoration-none' to="/login">Login</Link>
            </div>
        </nav>
    );
};

export default Navbar;
