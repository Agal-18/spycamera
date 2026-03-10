let video = document.getElementById("video")

function startCamera(){

navigator.mediaDevices.getUserMedia({video:true})

.then(stream=>{

video.srcObject = stream
video.play()

})

.catch(err=>{

alert("Camera access denied")

})

}


function detect(){

let canvas = document.createElement("canvas")

canvas.width = video.videoWidth
canvas.height = video.videoHeight

let ctx = canvas.getContext("2d")

ctx.drawImage(video,0,0)

let image = canvas.toDataURL("image/jpeg")

fetch("/detect",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
image:image
})

})

.then(res=>res.json())

.then(data=>{

document.getElementById("result").innerText =
data.result

})

.catch(error=>{

document.getElementById("result").innerText =
"Detection Error"

})

}