import React, { useState } from "react";

function Cart(){

    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');

    const [cartItems, setCartItems] = useState([]);

    function handleSubmit(){

        const nameInput = document.getElementById("name").value;
        setName(nameInput);


        const emailInput = document.getElementById("email").value;
        setEmail(emailInput);

        const passwordInput = document.getElementById("password").value;
        setPassword(passwordInput);

        const newItem = { name: nameInput, email: emailInput, password: passwordInput };

        if(emailInput!='' && nameInput!='' && passwordInput!=''){
         setCartItems([...cartItems, newItem]);
         setName("");
         setEmail("");
         setPassword("");
        }else{
            alert('Fill All Data');
        }

    }

    function deleteHandler(index){
        //console.log(i);

        setCartItems(cartItems.filter((_, i) => i !== index));
    }

    return (<div className="container">
            <h1 style={{ color: '#000' }}>Sign up</h1>
            <div className="row">
                <div className="col-md-6">Name :</div>
                <div className="col-md-6"><input type="text" className="form-input" placeholder="Enter your name" id="name" value={name} onChange={(e) => setName(e.target.value)} /></div>
            </div>
            <div className="row">
                <div className="col-md-6">Email :</div>
                <div className="col-md-6"><input type="email" placeholder="Enter your email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            </div>
            <div className="row">
                <div className="col-md-6">Password :</div>
                <div className="col-md-6"><input type="password" placeholder="Enter your password"  id="password" value={password}  onChange={(e) => setPassword(e.target.value)}/></div>
            </div>
            <div className="row">
                <div className="col-md-12"><button onClick={handleSubmit}>Submit</button></div>
            </div>
            

            <div>
                <h2 style={{ color: '#000' }}>Entered Information:</h2>
                <table width="100%" border="1">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Password</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map((item, index) => (
                        <tr key={index}>
                            <td>{item.name}</td>
                            <td>{item.email}</td>
                            <td>{item.password}</td>
                            <td><button onClick={() => deleteHandler(index)}>Delete</button></td>     
                        </tr>
                    ))}
                    </tbody>
                    
                </table>
            </div>
    </div>);


}

export default Cart;