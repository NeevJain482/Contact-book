let nameInput = document.getElementById("name");
let numberInput = document.getElementById("number");
let list = document.getElementById("list");
contact = [];

function addToContact() {
  let name = nameInput.value.trim();
  let number = numberInput.value.trim();
  if (!name && !number) return;
  let find = contact.filter((el) => el.name == name);
  if (find.length > 0) return;
  contact.push({ name, number });
  render();
}

function deleteContact(name) {
  contact = contact.filter((el) => el.name != name);
  render();
}

function render() {
  let tableStr = `<tr>
          <th>S.No.</th>
          <th>Name</th>
          <th colspan="2">Contact Number</th>
        </tr>`;
  for (let i = 0; i < contact.length; i++) {
    tableStr += `
        <tr>
            <td>${i + 1}</td>
            <td>${contact[i].name}</td>
            <td>${contact[i].number}</td>
            <td><button class="delete-btn" onclick="deleteContact('${
              contact[i].name
            }')">Delete</button></td>
        </tr>
        `;
  }
  list.innerHTML = tableStr;
}

render();