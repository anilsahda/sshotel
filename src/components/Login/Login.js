import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const Login = () => {
    return (
        <div className='login-form-login-div'>
            <h1 className='login-form-login-heading'>Log In</h1>
            <center>
                <div>
                    <TextField type="email" label="Email" variant="standard" className="login-form-input-fields" />
                </div>
                <div>
                    <TextField type="password" label="Password" variant="standard" className="login-form-input-fields" />
                </div>
                <Button variant="contained" className="login-form-submit-btn">Log In</Button>
            </center>
        </div>
    )
}

export default Login