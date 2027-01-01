import { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from 'axios'

const LoginPopup = ({ setShowLogin }) => {
  const { url, setToken, setUser, showToast } = useContext(StoreContext);

  const [currState, setCurrState] = useState("Login");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setErrorMsg("");
    setData(data => ({ ...data, [name]: value }));
  };

  const onLogin = async (event) => {
    event.preventDefault();
    setErrorMsg("");
    setLoading(true);

    let newUrl = url;
    if (currState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }

    try {
      const response = await axios.post(newUrl, data);

      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        if (response.data.user) {
          setUser(response.data.user);
        }
        showToast(currState === "Login" ? "Welcome back to QuickBite! 🎉" : "QuickBite account created! 🎉", "success");
        setShowLogin(false);
      } else {
        const msg = response.data.message || "Invalid credentials. Please check and try again.";
        setErrorMsg(msg);
        showToast(msg, "error");
      }
    } catch (error) {
      console.error(error);
      const msg = "Unable to connect to server. Please try again.";
      setErrorMsg(msg);
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  const onDemoLogin = async () => {
    setErrorMsg("");
    setLoading(true);
    try {
      const response = await axios.post(`${url}/api/user/demo-login`);
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        if (response.data.user) {
          setUser(response.data.user);
        }
        showToast("Signed in as HR Demo User ⚡", "success");
        setShowLogin(false);
      } else {
        setErrorMsg(response.data.message || "Demo login failed");
      }
    } catch (error) {
      console.error(error);
      setErrorMsg("Unable to reach server for Demo Login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='login-popup'>
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="close" />
        </div>

        {errorMsg && (
          <div style={{
            padding: '10px 12px',
            borderRadius: '8px',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            color: '#b91c1c',
            fontSize: '13px',
            fontWeight: 500
          }}>
            ⚠️ {errorMsg}
          </div>
        )}

        <div className="login-popup-inputs">
          {currState === "Login" ? null : (
            <input
              name='name'
              onChange={onChangeHandler}
              value={data.name}
              type="text"
              placeholder='Your name'
              required
            />
          )}
          <input
            name='email'
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder='Your email'
            required
          />
          <input
            name='password'
            onChange={onChangeHandler}
            value={data.password}
            type="password"
            placeholder='Password'
            required
          />
        </div>

        <button type='submit' disabled={loading}>
          {loading ? "Please wait..." : currState === "Sign Up" ? "Create account" : "Login"}
        </button>

        <button
          type='button'
          onClick={onDemoLogin}
          disabled={loading}
          style={{
            background: 'linear-gradient(135deg, #0f172a, #1e293b)',
            color: '#00ffcc',
            border: '1px solid #00ffcc',
            marginTop: '-6px'
          }}
        >
          ⚡ Demo Login (1-Click Test)
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, I agree to the terms of use &amp; privacy policy.</p>
        </div>

        {currState === "Login"
          ? <p>Create a new account? <span onClick={() => { setCurrState("Sign Up"); setErrorMsg(""); }}>Click here</span></p>
          : <p>Already have an account? <span onClick={() => { setCurrState("Login"); setErrorMsg(""); }}>Login here</span></p>
        }
      </form>
    </div>
  )
}

export default LoginPopup;
