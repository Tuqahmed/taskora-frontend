// src/components/SignInForm/SignInForm.jsx

import { useState } from 'react';
import { useNavigate, Link } from 'react-router';

import { signIn } from '../../services/authService';
import { useAuth } from '../../context/AuthContext';
import '../../styles/auth.css'


const SignInForm = ({}) => {
  const {setUser} = useAuth()
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event){
    setFormData({ ...formData, [event.target.name]: event.target.value });


  }

  async function handleSubmit(event){
    event.preventDefault();
    setError('')
    setSubmitting(true)
    try {
      const signedInUser = await signIn(formData);

      setUser(signedInUser);
      navigate('/dashboard');
    } catch (err) {
      console.log(`Error: ${err}`)
      setError(err?.response?.data?.message);
      setSubmitting(false)
    }
  };

  return (
    <div className='auth-page'>
      <form className='card auth-card' onSubmit={handleSubmit}>
        <h1>Welcome back</h1>
        <p className='auth-subtitle'>Log in to continue to Taskora.</p>

        {error && <div className="form-error">{error}</div>}

        <div className='form-group'>
          <label htmlFor='username'>Username</label>
          <input
            id='username'
            name='username'
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

        <div className='form-group'>
          <label htmlFor='password'>Password</label>
          <input
            id='password'
            name='password'
            type='password'
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button className='btn-primary' type='submit' disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>

        <p className='auth-switch'>
          New here? <Link to='/sign-up'>Create an account</Link>
        </p>
      </form>
    </div>
  );
};

export default SignInForm;

