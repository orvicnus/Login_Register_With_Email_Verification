function LoginSignup({title, description, onLoginClick, onSignupClick}){

    return(
        <div className="card">
            <div className="card-title">{title}</div>
            <div className="card-description">{description}</div>
            <div className="btn-container">
                <button className="btn-3d" onClick={onLoginClick}>
                    Log in
                </button>
                <button className="btn-3d" onClick={onSignupClick}>
                    Sign Up
                </button>
            </div>
        </div>
    )

}

export default LoginSignup;