//Making this part of the script async
//So I can be more flexible.
(async function () {
    //Create and get essential elements
    const downloadLink = document.createElement("a");
    const scriptType = document.getElementById("scriptType");
    const versionDropdown = document.getElementById("libVersion");
    const includeBuildInfo = document.getElementById("includeBuildInfo");
    const mainScrawl = document.getElementById("main");
    const optionsDiv = document.getElementById("options");

    //For downloading the actual dev file
    async function downloadDevFile(settings) {
        let script = await (await fetch(`../dist/${versionDropdown.value}`)).text();
        let comboNumber = "0b";

        for (let key in settings) {
            if (settings[key]) {
                const url = `../dist/extras/${key}`;
                script += `\n//--\\\\  ${url}  //--\\\\\n`;

                script += await (await fetch(url)).text();
                comboNumber += "1";
            }
            else comboNumber += "0";
        }

        //Turn comboNumber from binary to hex;
        comboNumber = Number(comboNumber).toString(16);
        
        let fileType = "js";
        if (scriptType.value == "module") {
            script = script.replace("window.DaveShade", "const DaveShade");
            script += "\n//Export DaveShade.\nexport default DaveShade;\n";
            fileType = "mjs";
        }

        //Finally Add some identfication stuff
        if (includeBuildInfo.checked) {
            const buildDate = new Date(Date.now());

            //Format hour minute second because my OCD is killing me.
            let timestamp = ((buildDate.getHours() < 10) ? "0" : "") + buildDate.getHours();
            timestamp += `:${((buildDate.getMinutes() < 10) ? "0" : "") + buildDate.getMinutes()}`
            timestamp += `:${((buildDate.getSeconds() < 10) ? "0" : "") + buildDate.getSeconds()}`
            
            //Create our build info
            let buildInfo = `//Built on ${buildDate.getDate()}/${buildDate.getMonth()}/${buildDate.getFullYear()}`;
            buildInfo += ` at ${timestamp}`;
            buildInfo += `\n//Built using "${location.href}"`;
            buildInfo += ` with parameters (0b${comboNumber})`;

            //Append it before the script
            script = `${buildInfo}\n\n${script}`;
        }

        //Then download.
        downloadLink.href = `data:text/plain;charset=utf-8,${encodeURIComponent(script.trim())}`;
        downloadLink.download = `DaveShade_${versionDropdown.value}_${comboNumber}.${fileType}`;
        downloadLink.click();
    }

    //Get form data for when we build the form
    const versionJSON = JSON.parse(await (await fetch("versions.json")).text());
    const formJSON = JSON.parse(await (await fetch("form.json")).text());

    //You may ask "Hey alex? Why use (i in arr) instead of (i = 0; i<versionJSON etc. etc)?"
    //Because we don't have to worry about speed. This is a list generation that happens once
    //and it looks nicer, also add versions
    for (let i in versionJSON) {
        const version = document.createElement("option");

        //Set the values, and add it to the dropdown
        version.innerText = versionJSON[i][0];
        version.value = versionJSON[i][1];
        versionDropdown.appendChild(version);

        //Set to the version that has true
        if (versionJSON[i][2] === true) versionDropdown.value = version.value;
    }

    //Add the options from the form JSON
    const selectedOptions = {};
    for (let i in formJSON) {
        const [name, file, defaultValue] = formJSON[i];
        selectedOptions[file] = defaultValue || false;

        //Get the two elements created
        const nameP = document.createElement("p");
        const checkbox = document.createElement("input");

        nameP.innerText = name;

        checkbox.type = "checkbox";
        checkbox.checked = defaultValue || false;

        optionsDiv.appendChild(nameP);
        optionsDiv.appendChild(checkbox);

        //Add functionality
        checkbox.onchange = () => { selectedOptions[file] = checkbox.checked; }
    }

    //Finally setup the download button
    const downloadButton = document.createElement("button");
    downloadButton.innerText = "Download";
    downloadButton.onclick = () => downloadDevFile(selectedOptions);
    mainScrawl.appendChild(downloadButton);
})();