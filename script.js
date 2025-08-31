document.addEventListener('DOMContentLoaded', () => {
    const myParagraph = document.getElementById('myParagraph');
    const changeButton = document.getElementById('changeButton');

    const originalText = "Hello! My name is Jitro P. Nagba. I am a student who enjoys a variety of hobbies in my free time. I love staying active by playing volleyball and riding my bike, but I also enjoy relaxing by playing video games on my computer. These activities help me find a great balance between my studies and personal life.";
    const newText = "In my free time, I love to dive into a variety of hobbies that keep me active. Whether it's playing volleyball, playing video game with online friends in GTA RP, or enjoying a peaceful bike ride, each activity offers a unique way to relax and recharge. These passions are a core part of my life, allowing me to find a balance between physical activity and quiet moments of reflection.";

    changeButton.addEventListener('click', () => {
        if (myParagraph.textContent === originalText) {
            myParagraph.textContent = newText;
        } else {
            myParagraph.textContent = originalText;
        }
        myParagraph.style.textAlign = 'center'
        myParagraph.style.margin = '0 auto'; 
        myParagraph.style.maxWidth = '800px'; 

    });

    changeButton.classList.add('styled-button');
});

document.addEventListener('DOMContentLoaded', () => {
    const myList = document.getElementById('myList');
    const newItemInput = document.getElementById('newItemInput');
    const addButton = document.getElementById('addButton');
    const removeButton = document.getElementById('removeButton');

    addButton.addEventListener('click', () => {
        const newItemText = newItemInput.value.trim();

        if (newItemText !== "") {
            const newListItem = document.createElement('li');

            newListItem.textContent = newItemText;

            myList.appendChild(newListItem);

            newItemInput.value = "";
        }
    });

    removeButton.addEventListener('click', () => {
        const lastItem = myList.lastElementChild;
        if (lastItem) {
            myList.removeChild(lastItem);
        } else {
            alert("No more items to remove.");
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const myHeading = document.getElementById('myHeading');

    myHeading.style.textAlign = 'center';
});

document.addEventListener('DOMContentLoaded', () => {
    const imageContainer = document.getElementById('image-container');

    if (imageContainer) {
        imageContainer.style.display = 'flex';
        imageContainer.style.justifyContent = 'center';
        imageContainer.style.gap = '15px'; 
        imageContainer.style.flexWrap = 'wrap';
        imageContainer.style.marginTop = '20px'; 
        imageContainer.style.marginBottom = '20px'; 
    }

    const images = document.querySelectorAll('#image-container img');

    images.forEach(image => {
        image.style.maxWidth = '30%'; 
        image.style.height = 'auto'; 
        image.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)'; 
        image.style.borderRadius = '8px'; 
    });
});