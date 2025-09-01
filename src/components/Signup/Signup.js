import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

const Signup = () => {
    return (
        <div className='signup-form-signup-div'>
            <h1 className='signup-form-signup-heading'>Sign Up</h1>
            <center>
                <div>
                    <TextField type="name" label="Full Name" variant="standard" className="signup-form-input-fields" />
                </div>
                <div>
                    <TextField typer="username" label="User Name" variant="standard" className="signup-form-input-fields" />
                </div>
                <div>
                    <TextField type="email" label="Email" variant="standard" className="signup-form-input-fields" />
                </div>
                <div>
                    <TextField type="password" label="Password" variant="standard" className="signup-form-input-fields" />
                </div>
                <Button variant="contained" className="signup-form-submit-btn">Sign Up</Button>
            </center>
        </div>
    )
}

export default Signup