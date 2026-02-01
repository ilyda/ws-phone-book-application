import React, { createContext, useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const WSContext = createContext();

export const WSProvider = ({ children }) => {
  const ws = useRef(null);
  const [username, setUsername] = useState(null);
  const [isOnline, setIsOnline] = useState(false);
  const [wsReady, setWsReady] = useState(false);
  const [loginError, setLoginError] = useState(null); // ⚡ hata mesajı
  const [list, setList] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    ws.current = new WebSocket("ws://127.0.0.1:8000");

    ws.current.onopen = () => {
      ws.current.send(JSON.stringify({ type: "GET_USERS",username:localStorage.getItem("username") }));
      setUsername(localStorage.getItem("username"))
      setIsOnline(true);
      setWsReady(true);
    };

    ws.current.onmessage = (event) => {
      
      const msg = JSON.parse(event.data);
      switch (msg.type) {
 
        case "LOGIN_SUCCESS":
          { setUsername(msg.username);
            console.log(msg.username)
          setLoginError(null);
          let message=msg.username;
          localStorage.setItem("username",message)
          navigate("/");
          break; }
          case "USERS_LIST":
            console.log(msg)
          setList(msg.payload);
          break;
          case "DELETE_USER":
          setList(msg.payload);
          break;
          case "UPDATE_USER":
         case "ADD_USER":
       
    setList(msg.payload);
    break;
        case "LOGIN_FAILED":
          setLoginError(msg.message || "Kullanıcı adı veya şifre hatalı!");
          break;
        default:
          break;
      }
    };

    ws.current.onclose = () => {
      setIsOnline(false);
      setWsReady(false);
        
    };

    return () => ws.current?.close();
  }, [navigate]);

  const login = (username, password) => {
    if (!ws.current || ws.current.readyState !== WebSocket.OPEN) return;

    ws.current.send(
      JSON.stringify({ type: "LOGIN", payload: { username, password } })
    );
  };


    const submitHandler = (data, type) => {
    if (!ws.current || ws.current.readyState !== WebSocket.OPEN) return;

        ws.current.send(  JSON.stringify({
        type: type ? "UPDATE_USER" : "ADD_USER",
        username,
        payload: [{ ...data, id: type?.id || Date.now() }],
      }));
  };

  return (
    <WSContext.Provider
      value={{ ws: ws.current, username, isOnline, wsReady, login, loginError ,list,submitHandler}}
    >
      {children}
    </WSContext.Provider>
  );
};
