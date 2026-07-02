const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"]; // All arrays containing possible characters that can appear 

// the first password box from the html 
const password1 = document.getElementById("password1");

// the second password box from the html 
const password2 = document.getElementById("password2");

//Generates the password button from the html 
const generateBtn = document.getElementById("generate-btn");

/* creates and returns a random password 

   As we can see the password length is stated to be max 15 characters long 
*/
function generatePassword(length = 15) {
    
    //this is the empty string where the password will be built 
    let password = "";

    // this allows for the password to be generated multiple times 
    for (let i = 0; i < length; i++) {
        let randomIndex = Math.floor(
            Math.random() * characters.length
        );
        //how this works is that math.random generates a decimal between 0-0.99999 but when 
        //we add math.random() * character lenght is will do a random decimal * 91 which is how many characters we have e.g 0.19 * 91 = whatever lets say 71.23
        
        // now we use math.floor which removes decimal and its now 71 it will pick the 71st character in the line which lets say is J  this gets added into the passwod and our for loop allows for this to keep happening until we get to 15 which is our password lenght 
        
        //Adds ramndomly selected characters onto the end of the password 
        password += characters[randomIndex];
    }

    return password;
}
// click function so everytime the button is clicked it will generate both passwords and display them 
generateBtn.addEventListener("click", function() {
    
    // generates a random password and displays it in the first box 
    password1.textContent = generatePassword();
    
     // generates a random password and displays it in the second box 
    password2.textContent = generatePassword();
});



