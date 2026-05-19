(function(){

  const api_Url = "http://localhost:3000/api/chat"

  // current script tag
  const scriptTag = document.currentScript

  const ownerId = scriptTag.getAttribute("data-owner-id")

  if(!ownerId){
    console.error("Owner ID not found.")
    return
  }

  console.log("Owner ID:", ownerId)

  const button = document.createElement("div")
  button.innerHTML = "🗨️"
  Object.assign(button.style, {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    backgroundColor: "#000",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "22px",
    boxShadow: "0 15px 40px rgba(0, 0, 0, 0.35)",
    zIndex: "999999",
  })

  document.body.appendChild(button)

  const box=document.createElement("div")
  Object.assign(box.style,{
    position: "fixed",
    bottom: "90px", 
    right: "24px",
    width: "320px",
    height: "420px",
    backgroundColor: "#fff",
    borderRadius: "14px",
    boxShadow: "0 25px 60px rgba(0, 0, 0, 0.25)",
    display: "none",
    flexDirection: "column",
    overflow: "hidden",
    zIndex: "999999",
    fontFamily: "Inter, system-ui, sans-serif",
  })

  box.innerHTML = `
  <div style="
      background:#000;
      color:#fff;
      padding:12px 16px;
      font-size:14px;
      display:flex;
      justify-content:space-between;
      align-items:center;
      font-weight:500;
  ">
    <span>Customer Support</span>
    <span id="chat-close" style="cursor:pointer;font-size:16px">✕</span>
  </div>

  <div id="chat-messages" style="
      flex:1;
      padding:14px;
      overflow-y:auto;
      background:#f9fafb;
      display:flex;
      flex-direction:column;
      gap:8px;
  "></div>

  <div style="
      display:flex;
      border-top:1px solid #e5e7eb;
      padding:10px;
      gap:8px;
      background:#fff;
  ">
    <input 
      id="chat-input"
      type="text"
      placeholder="Type a message"
      style="
        flex:1;
        padding:10px 12px;
        border:1px solid #d1d5db;
        border-radius:10px;
        font-size:14px;
        outline:none;
        transition:0.2s;
      "
      onfocus="this.style.borderColor='#000'"
      onblur="this.style.borderColor='#d1d5db'"
    />

    <button 
      id="chat-send"
      style="
        padding:10px 16px;
        border:none;
        background:#000;
        color:#fff;
        border-radius:10px;
        font-size:14px;
        cursor:pointer;
        font-weight:500;
      "
    >
      Send
    </button>
  </div>
`;


     document.body.appendChild(box)

     button.onclick=()=>{
      box.style.display = box.style.display === "none" ? "flex" : "none"
     }

     document.querySelector("#chat-close").onclick=()=>{
      box.style.display="none"
     }

     const input = document.querySelector("#chat-input")
     const sendBtn = document.querySelector("#chat-send")
     const messageArea = document.querySelector("#chat-messages")

     function addMessage(text, from){
       const bubble = document.createElement("div")
       bubble.innerHTML = text
        Object.assign(bubble.style,{
          maxWidth:"78%",
          padding:"8px 12px",
          borderRadius:"14px",
          fontsize:"13px",
          lineHeight:"1.4",
          marginBottom:"8px",  
          alignSelf: from === "user" ? "flex-end" : "flex-start",
          background: from === "user" ? "#000" : "#e5e7eb",
          color: from === "user" ? "#fff" : "#111",
          
         borderTopRightRadius: from === "user" ? "4px" : "14px",
         borderTopLeftRadius: from === "user" ? "14px" : "4px",
        })
        
        messageArea.appendChild(bubble)
        messageArea.scrollTop = messageArea.scrollHeight

     }

     sendBtn.onclick=async()=>{
      const text = input.value.trim()
      if(!text)
        {
            return
        }

      addMessage(text,"user")
      input.value=""

      const typing= document.createElement("div")
      typing.innerHTML="Typing..."
      Object.assign(typing.style,{
        fontSize:"12px",
        color:"#6b7280",
        marginBottom:"8px",
        marginBottom:"8px",
        alignSelf:"flex-start",
      })
      messageArea.appendChild(typing)
      messageArea.scrollTop = messageArea.scrollHeight
        try{
      const response = await fetch(api_Url,{
        method:"POST",
        headers:{ 
          "Content-Type":"application/json"
        },
        body: JSON.stringify({
          ownerId,
          message:text
        })
      })

      const data = await response.json()
      messageArea.removeChild(typing)
      addMessage(data||"something went wrong","ai")
     }catch(err){
      console.log("Error:",err)
       messageArea.removeChild(typing)
      addMessage(data||"something went wrong","ai")
     }

    }

   



})()