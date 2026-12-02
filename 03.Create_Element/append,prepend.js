let newElement = document.createElement("h3");

        newElement.innerText = "Welcome";

        let parent = document.body;
        let existing = document.getElementById("heading");
        parent.insertBefore(newElement , existing);
        parent.replaceWith(newElement, existing);