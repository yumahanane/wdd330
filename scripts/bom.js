const input = document.querySelector("#favchap");
const button = document.querySelector("button");
const list = document.querySelector("#list");

button.addEventListener("click", function () {
    // If there is a value in the input box, then create a list item li
    if (input.value.trim() !== '') { //.trim() method removes space before ou after the value

        const li = document.createElement("li");
        const delBtn = document.createElement("button");

        li.textContent = input.value;
        delBtn.textContent = '❌';
        
        li.appendChild(delBtn);
        list.append(li); 

        delBtn.addEventListener("click", function () {
            list.removeChild(li);
            input.focus();
        });
    
        input.value = "";
        input.focus();

    }
    else {
        input.focus();
    }    
});