let audio = document.getElementById('audio');
let playBtn = document.getElementById('play');
let pauseBtn = document.getElementById('pause');
let progress = document.getElementById('progress');
let timeSpan = document.getElementById('time')

playBtn.onclick = () => audio.play()
pauseBtn.onclick = () => audio.pause();

audio.ontimeupdate = () =>{
    progress.value = (audio.currentTime/ audio.duration) *100;

    let minutes = Math.floor(audio.currentTime / 60);
    let seconds = Math.floor(audio.currentTime % 60);
    timeSpan.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
}
progress.oninput = () =>{
    audio.currentTime = (progress.value / 100)* audio.duration;
}



let audio1 = document.getElementById('audio1');
let playBtn1 = document.getElementById('play1');
let pauseBtn1 = document.getElementById('pause1');
let progress1 = document.getElementById('progress1');
let timeSpan1 = document.getElementById('time1')

playBtn1.onclick = () => audio1.play()
pauseBtn1.onclick = () => audio1.pause();

audio1.ontimeupdate = () =>{
    progress1.value = (audio1.currentTime/ audio1.duration) *100;

    let minutes = Math.floor(audio1.currentTime / 60);
    let seconds = Math.floor(audio1.currentTime % 60);
    timeSpan1.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
}
progress1.oninput = () =>{
    audio1.currentTime = (progress1.value / 100)* audio1.duration;
}


let audio2 = document.getElementById('audio2');
let playBtn2 = document.getElementById('play2');
let pauseBtn2 = document.getElementById('pause2');
let progress2 = document.getElementById('progress2');
let timeSpan2 = document.getElementById('time2')

playBtn2.onclick = () => audio2.play()
pauseBtn2.onclick = () => audio2.pause();

audio2.ontimeupdate = () =>{
    progress2.value = (audio2.currentTime/ audio2.duration) *100;

    let minutes = Math.floor(audio2.currentTime / 60);
    let seconds = Math.floor(audio2.currentTime % 60);
    timeSpan2.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
}
progress2.oninput = () =>{
    audio2.currentTime = (progress2.value / 100)* audio2.duration;
}



let audio3 = document.getElementById('audio3');
let playBtn3 = document.getElementById('play3');
let pauseBtn3 = document.getElementById('pause3');
let progress3 = document.getElementById('progress3');
let timeSpan3 = document.getElementById('time3')

playBtn3.onclick = () => audio3.play()
pauseBtn3.onclick = () => audio3.pause();

audio3.ontimeupdate = () =>{
    progress3.value = (audio3.currentTime/ audio3.duration) *100;

    let minutes = Math.floor(audio3.currentTime / 60);
    let seconds = Math.floor(audio3.currentTime % 60);
    timeSpan3.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
}
progress3.oninput = () =>{
    audio3.currentTime = (progress3.value / 100)* audio3.duration;
}



let audio4= document.getElementById('audio4');
let playBtn4= document.getElementById('play4');
let pauseBtn4 = document.getElementById('pause4');
let progress4 = document.getElementById('progress4');
let timeSpan4= document.getElementById('time4')

playBtn4.onclick = () => audio4.play()
pauseBtn4.onclick = () => audio4.pause();

audio4.ontimeupdate = () =>{
    progress4.value = (audio4.currentTime/ audio4.duration) *100;

    let minutes = Math.floor(audio4.currentTime / 60);
    let seconds = Math.floor(audio4.currentTime % 60);
    timeSpan4.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
}
progress4.oninput = () =>{
    audio4.currentTime = (progress4.value / 100)* audio4.duration;
}



let audio5= document.getElementById('audio5');
let playBtn5= document.getElementById('play5');
let pauseBtn5 = document.getElementById('pause5');
let progress5 = document.getElementById('progress5');
let timeSpan5= document.getElementById('time5')

playBtn5.onclick = () => audio5.play()
pauseBtn5.onclick = () => audio5.pause();

audio5.ontimeupdate = () =>{
    progress5.value = (audio5.currentTime/ audio5.duration) *100;

    let minutes = Math.floor(audio5.currentTime / 60);
    let seconds = Math.floor(audio5.currentTime % 60);
    timeSpan5.textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
}
progress5.oninput = () =>{
    audio5.currentTime = (progress5.value / 100)* audio4.duration;
}