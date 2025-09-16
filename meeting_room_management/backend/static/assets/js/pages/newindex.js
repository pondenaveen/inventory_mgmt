function addCard() {

    var sitename = document.getElementById("sitename").value;
    var value = document.getElementById("value").value;
    var floorname = document.getElementById("floorname").value;
    var card = document.createElement("div");
    card.classList.add("col-md-4");
    card.innerHTML = `
<div class="card">
<div class="card-body">
<div class="d-flex justify-content-end">
<div class="ms-auto">

<button type="button" onclick="editCard(this)"> <span class="fas fa-edit"></span></button>
<button type="button" onclick="deleteCard(this)"> <span class="fas fa-trash-alt"></span></button>
</div>
</div>
<h5 class="card-text">Sitename: ${sitename}</h5>
<h5 class="card-text">Value: ${value}</h5>
<h5 class="card-text">Floorname: ${floorname}</h5>
<div class="d-flex justify-content-end mt-2">
<button type="button" class="btn btn-success" onclick="saveCard(this)">Save</button>
</div>        
</div>
</div>
`;
    var container = document.getElementById("card-container");
    container.insertBefore(card, container.firstChild);

    document.getElementById("sitename").value = "";
    document.getElementById("value").value = "Select widget type";
    document.getElementById("floorname").value = "";
}

function deleteCard(button) {
    var card = button.closest(".card");
    card.parentNode.removeChild(card);
}

function editCard(button) {
    var card = button.closest(".card");

    var sitename = card.querySelector(".card-text:nth-of-type(1)").textContent.slice(9);
    var value = card.querySelector(".card-text:nth-of-type(2)").textContent.slice(7);
    var floorname = card.querySelector(".card-text:nth-of-type(3)").textContent.slice(10);

    document.getElementById("sitename").value = sitename;
    document.getElementById("value").value = value;
    document.getElementById("floorname").value = floorname;

    var modal = new bootstrap.Modal(document.getElementById("addWidgetModal"));
    modal.show();

    var saveButton = document.getElementById("add-card-button");
    saveButton.innerHTML = "Update Card";
    saveButton.onclick = function () {
        card.querySelector(".card-text:nth-of-type(1)").textContent = "Sitename: " + document.getElementById("sitename").value;
        card.querySelector(".card-text:nth-of-type(2)").textContent = "Value: " + document.getElementById("value").value;
        card.querySelector(".card-text:nth-of-type(3)").textContent = "Floorname: " + document.getElementById("floorname").value;

        modal.hide();
    };

    var closeButton = document.getElementById("close-button");
    closeButton.onclick = function () {
        modal.hide();
    };
    
}

var addButton = document.getElementById("add-widget-button");
addButton.onclick = function () {
    var modal = new bootstrap.Modal(document.getElementById("addWidgetModal"));
    modal.show();

    var saveButton = document.getElementById("add-card-button");
    saveButton.innerHTML = "Add Card";

    var closeButton = document.getElementById("close-button");
    closeButton.onclick = function () {
        modal.hide();
    };

    saveButton.onclick = function () {
        addCard();
        modal.hide();
    };
};