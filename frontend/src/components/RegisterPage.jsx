import { useState } from "react";


function SignupCard({title, description1, description2, button_desc1, button_desc2, onBack}){
    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const[email, setEmail] = useState("");
    const[phoneNumber, setPhoneNumber] = useState("");
    const[birthdate, setBirthdate] = useState("");
    
    function checkPassword(password){
        const check={
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            lowercase: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            symbol: /[^A-Za-z0-9]/.test(password)
        }
    const score = Object.values(check).filter(Boolean).length;

    let strength = "Sangat Lemah";
    if (score === 5) strength = "Sangat Kuat"
    else if(score === 4) strength = "Kuat"
    else if(score === 3) strength = "Medium"
    else if(score === 2) strength = "Lemah"
    else strength = "Sangat Lemah";

    return({check, score, strength})
 
    }
    
    const passwordResult = checkPassword(password);
    const isPasswordValid = passwordResult.score >= 5;

    async function handleSignUp(){
        if(!isPasswordValid){
            alert("Password Masih Lemah")
            return;
        }
        try{
            const response = await fetch("http://localhost:8000/register", {
                method:"POST",
                headers:{
                    "Content-type" : "application/json"
                },
                body:JSON.stringify({
                    username : username,
                    password : password,
                    email : email,
                    phoneNumber : phoneNumber,
                    birthdate: birthdate,
                })
            });
            const data = await response.json();

            console.log("STATUS", response.status);
            console.log("DATA", data);

            if(!response.ok){
                if(Array.isArray(data.detail)){
                    alert(data.detail(0).msg);
                }else {
                    alert(data.detail || "Register Gagal");
                }
                return;
            }
             alert(data.message || "Register Berhasil Silahkan Check Email Anda")
        }catch(error){
            console.error(error);
            alert("Tidak Bisa Terhubung Ke Server")
        }

    }

    return(
        <div className="card-signup">
            <div className="card-title-signup">
                {title}
                </div>
                <div className="container-signup">
                    <input 
                    className="card-input-signup"
                    type="email"
                    value={email}
                    placeholder="Your Email"
                    onChange={(event) => setEmail(event.target.value)}
                    />
                    <input
                    className="card-input-signup"
                    type="text"
                    value={phoneNumber}
                    placeholder="Phone Number"
                    onChange={(event) => setPhoneNumber(event.target.value)}
                    />
                    <input
                    className="card-input-signup"
                    type="date"
                    value={birthdate}
                    placeholder="Your Birthdate"
                    onChange={(event) => setBirthdate(event.target.value)}
                    />
                    <input 
                    className="card-input-signup"
                    type="text"
                    placeholder={description1}
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    />
                    <input
                    className="card-input-signup"
                    type="password"
                    placeholder={description2}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    />
                    {password.length > 0 && (
                        <div className="password-checker">
                            <p>
                                Kekuatan Password Anda {passwordResult.strength}
                            </p>
                        
                        <p>{passwordResult.check.length ? "V": "X"} Minimal 8 Karakter</p>
                        <p>{passwordResult.check.uppercase ? "V" : "X"}Minimal Menggunakan Huruf Besar</p>
                        <p>{passwordResult.check.lowercase ? "V" : "X"}Minimal Menggunakan Huruf Kecil</p>
                        <p>{passwordResult.check.number ? "V" : "X"}Minimal Menggunakan Angka</p>
                        <p>{passwordResult.check.symbol ? "V" : "X"}Minimal Menggunakan Symbol</p>
                        </div>
                    )}
                    <button
                    className="btn-outline-signup"
                    onClick={handleSignUp}
                    disabled={!isPasswordValid}>
                        {button_desc1}
                    </button>
                    <button
                    className="btn-outline-signup"
                    onClick={onBack}>
                        {button_desc2}
                    </button>
            </div>
        </div>
    )
}

export default SignupCard;