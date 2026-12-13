import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { signUp } from "../../services/authService";
import '../../styles/auth.css'

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });
  const [ submitting, setSubmitting ] = useState(false)

  const { username, password, passwordConf } = formData;

  function handleChange(event){
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });

  }


  async function handleSubmit(event){
    event.preventDefault();
    setError('')
    setSubmitting(true)
    try {
      await signUp(formData);
      navigate('/sign-in')
    } catch (err) {
      setError(err.response.data.message);
      setSubmitting(false)
    }
  }

  function isFormInvalid(){
    return !(username && password && password === passwordConf);
  };

  return (
    <div className='auth-page'>
      <form className='card auth-card' onSubmit={handleSubmit}>
        <h1>Create account</h1>
        <p className='auth-subtitle'>Plan it. Prioritize it. Get it done.</p>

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
          <label htmlFor='email'>Email</label>
          <input
            id='email'
            name='email'
            value={formData.email}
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
            minLength={6}
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button className='btn-primary' type='submit' disabled={submitting}>
          {submitting ? 'Creating account...' : 'Sign up'}
        </button>

        <p className='auth-switch'>
          Already have an account? <Link to='/sign-in'>Log in</Link>
        </p>
      </form>
    </div>
  );
}
export default Signup;
