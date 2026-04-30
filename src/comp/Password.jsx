import React, { useEffect, useState } from 'react';
import '../css/password.css';

const Password = () => {
    const [length, setLength] = useState(6);
    const [isNumber, setIsNumber] = useState(false);
    const [isSymbol, setIsSymbol] = useState(false);
    const [upper, setUpper] = useState(false);
    const [lower, setLower] = useState(false);
    const [password, setPassword] = useState("");

    const generate = () => {
        let charset = "";
        if (upper) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (lower) charset += "abcdefghijklmnopqrstuvwxyz";
        if (isNumber) charset += "0123456789";
        if (isSymbol) charset += "!@#$%^&*_-";
      

        if (!charset) {
            setPassword("Select Options!");
            return;
        }

        let newPassword = "";
        for (let i = 0; i < length; i++) {
            newPassword += charset.charAt(Math.floor(Math.random() * charset.length));
        }
        setPassword(newPassword);
    };

    const reset = () => {
        setIsNumber(false);
        setIsSymbol(false);
        setLower(false);
        setUpper(false);
        setLength(6);
        setPassword("");
    };

    useEffect(()=>{
        reset()
    },[])

    const copyToClipboard = () => {
        if (!password || password === "Select Options!") return;
        navigator.clipboard.writeText(password);
        alert("Copied to clipboard!");
    };

    return (
        <div className='app-wrapper'>
            <div className='glass-card'>
                <h2 className='title'>PassGen</h2>
                
                <div className='display-group'>
                    <input 
                        type="text" 
                        value={password} 
                        placeholder="P@ssword123" 
                        readOnly 
                        className='password-input'
                    />
                    <button className='copy-btn' onClick={copyToClipboard}>Copy</button>
                </div>

                <div className='range-section'>
                    <div className='label-row'>
                        <span>Length</span>
                        <span className='length-val'>{length}</span>
                    </div>
                    <input 
                        type="range" 
                        min={6} 
                        max={30} 
                        value={length} 
                        onChange={(e) => setLength(e.target.value)}
                        className='modern-slider'
                    />
                </div>

                <div className='options-grid'>
                    <label className='option-tile'>
                        <input type="checkbox" checked={isNumber} onChange={() => setIsNumber(!isNumber)} />
                        <span>Numbers</span>
                    </label>
                    <label className='option-tile'>
                        <input type="checkbox" checked={isSymbol} onChange={() => setIsSymbol(!isSymbol)} />
                        <span>Symbols</span>
                    </label>
                    <label className='option-tile'>
                        <input type="checkbox" checked={upper} onChange={() => setUpper(!upper)} />
                        <span>Uppercase</span>
                    </label>
                    <label className='option-tile' >
                        <input type="checkbox" checked={lower}  onChange={() => setLower(!lower)} />
                        <span>Lowercase</span>
                    </label>
                </div>

                <div className='button-group'>
                    <button className='generate-btn' onClick={generate}>
                        Generate
                    </button>
                    <button className='reset-icon-btn' onClick={reset} title="Reset Settings">
                        <img src="../img/reset.png" alt="Reset" className='reset-img' />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Password;