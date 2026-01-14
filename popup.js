function hello() {
  chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    chrome.scripting.executeScript({
      target: {tabId: tabs[0].id, allFrames: true},
      files: ['alert.js']
    });
  }); 
  document.getElementById("sucessCheck").style.display='block'; 
}
var globalProfiles;
function addProfiles() {
	var profile = document.getElementById("profileName").value;

	if(globalProfiles)
	{
		globalProfiles.push(profile);
	}
	else
	{
		globalProfiles = [];
		globalProfiles.push(profile);	
	}

	var node = document.createElement("LI");                
	var textnode = document.createTextNode(profile);         
	node.appendChild(textnode);                              
	document.getElementById("listOfProfiles").appendChild(node);
	document.getElementById("profileName").value=''; 
	chrome.storage.local.set({ "profilesToCheckedSF": globalProfiles }, function(){
    //  Data's been saved boys and girls, go on home
	});

	
}

function deleteProf() {
	var profile = document.getElementById("profileName").value;

	if(globalProfiles)
	{
		let index = globalProfiles.indexOf(profile);
		if (index > -1) {
			globalProfiles.splice(index, 1);
		}
	}

	var lis = document.querySelectorAll('#listOfProfiles li');
	for(var k=0; k<lis.length; k++) {
		if(profile==lis[k].innerHTML)
		{
			lis[k].parentNode.removeChild(lis[k]);
		}
	}
	document.getElementById("profileName").value=''; 
	chrome.storage.local.set({ "profilesToCheckedSF": globalProfiles }, function(){
    //  Data's been saved boys and girls, go on home
	});

	
}

chrome.storage.local.get(["profilesToCheckedSF"], function(items){
    var profiles = items["profilesToCheckedSF"];
    globalProfiles = profiles;
    if(profiles)
    {
    	for(var i = 0; i < profiles.length; i++)
    	{
    		var node = document.createElement("LI");                
			var textnode = document.createTextNode(profiles[i]);         
			node.appendChild(textnode);                              
			document.getElementById("listOfProfiles").appendChild(node); 
    	}
    }
});




document.getElementById('clickme').addEventListener('click', hello);
document.getElementById('addProfileStorage').addEventListener('click', addProfiles);
document.getElementById('deleteProfile').addEventListener('click', deleteProf);
