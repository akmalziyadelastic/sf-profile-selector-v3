
var profiles;
chrome.storage.local.get(["profilesToCheckedSF"], function(items){
    profiles = items["profilesToCheckedSF"];
    	var chks = document.getElementsByTagName("INPUT");

	//Loop and count the number of checked CheckBoxes.
	for (var i = 0; i < chks.length; i++) {
		if (chks[i].type=='checkbox' && chks[i].title.includes(',') && chks[i].title.split(',').length >=2 && chks[i].title.split(',')[1].trim() == 'Visible' && profiles.indexOf(chks[i].title.split(',')[0].trim())>-1 ) {
		    chks[i].checked = "checked";
		}
	}
});

