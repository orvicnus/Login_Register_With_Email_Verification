import {useState} from 'react'

function LoginCard({title, description1, description2, button_desc1, button_desc2, onBack}){
    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");

    async function handleLogin(){
        try{
            const response = await fetch("http://localhost:8000/login", {
                method : "POST",
                headers : {
                    "Content-type" : "application/json"
                },
                body: JSON.stringify({
                    username : username,
                    password : password
                })
            })
            const data = await response.json();
            
            if (!response.ok || data.success === false){
                alert(data.detail || data.message || "Login Gagal");
                return;
            }
            alert(data.message || "Login Berhasil");
        }catch(error){
            console.error(error);
            alert("Tidak Bisa terhubung ke server");
        }
    }

    return(
        <div className="card-login">
            <div className="card-title-login">
                {title}
                <div className="input-container-login">
                    <input 
                    className="card-input-login"
                    type="text"
                    placeholder={description1}
                    value={username}
                    onChange={(event) => setUsername(event.target.value)} 
                    />
                    <input 
                    className="card-input-login"
                    type="password"
                    placeholder={description2}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    />
                    <button
                    className="btn-outline-login" 
                    onClick={(handleLogin)}
                    >
                        {button_desc1}
                    </button>
                    <button
                    className="btn-outline-login"
                    onClick={onBack}
                    >
                        {button_desc2}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default LoginCard;

