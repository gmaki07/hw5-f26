var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;

	// Set the initial volume
	document.querySelector("#volume").textContent = video.volume * 100 + "%";

	// Play button and update volume display
	document.querySelector("#play").addEventListener("click", function() {
		console.log("Play Video");
		video.play();
		document.querySelector("#volume").textContent = video.volume * 100 + "%";
	});
	
	// Pause button
	document.querySelector("#pause").addEventListener("click", function () {
		console.log("Pause Video");
		video.pause();
	});

	// Slow down button
	document.querySelector("#slower").addEventListener("click", function () {
		video.playbackRate = video.playbackRate * 0.9;
		console.log("New speed: " + video.playbackRate);
	});

	// Speed up button
	document.querySelector("#faster").addEventListener("click", function () {
		video.playbackRate = video.playbackRate / 0.9;
		console.log("New speed: " + video.playbackRate);
	});

	// Skip ahead button
	document.querySelector("#skip").addEventListener("click", function () {
		if (video.currentTime + 10 > video.duration) {
			video.currentTime = 0;
		} else {
			video.currentTime = video.currentTime + 10;
		}
		console.log("Current location: " + video.currentTime);
	});

	// Mute button
	document.querySelector("#mute").addEventListener("click", function () {
		if (video.muted) {
			video.muted = false;
			this.textContent = "Mute";
		} else {
			video.muted = true;
			this.textContent = "Unmute";
		}
	});

	// Volume slider
	document.querySelector("#slider").addEventListener("input", function () {
		video.volume = this.value / 100;
		document.querySelector("#volume").textContent = video.volume * 100 + "%";
	});

	// Change video style to old school
	document.querySelector("#vintage").addEventListener("click", function () {
		video.classList.add("oldSchool");
	});

	// Change video style back to original
	document.querySelector("#orig").addEventListener("click", function () {
		video.classList.remove("oldSchool");
	});
	
});