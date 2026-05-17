let tasks = [];

function addTask() {

  const input = document.getElementById("taskInput");

  if(input.value.trim() === "") {
    alert("Please enter task");
    return;
  }

  tasks.push(input.value);

  input.value = "";

  renderTasks();
}

function renderTasks() {

  const taskList = document.getElementById("taskList");

  taskList.innerHTML = "";
   tasks.forEach((task, index) => {

    taskList.innerHTML += `
      <div class="task">
        <span>${task}</span>

        <div>
          <button onclick="editTask(${index})">Edit</button>
          <button onclick="deleteTask(${index})">Delete</button>
        </div>
      </div>
    `;
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function editTask(index) {

  let newTask = prompt("Edit task", tasks[index]);
  if(newTask !== null && newTask.trim() !== "") {
    tasks[index] = newTask;
    renderTasks();
  }
}


// ================= COLOR GENERATOR =================

function randomColor() {

  let letters = '0123456789ABCDEF';

  let color = '#';

  for(let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

function generatePalette() {
const palette = document.getElementById("palette");

  palette.innerHTML = "";

  for(let i = 0; i < 5; i++) {

    let color = randomColor();

    let box = document.createElement("div");

    box.classList.add("color-box");

    box.style.background = color;

    box.innerText = color;
   box.onclick = function() {
      navigator.clipboard.writeText(color);
      alert("Copied: " + color);
    }

    palette.appendChild(box);
  }
}

// ================= TABLE GENERATOR =================

function generateTable() {

  const tableContainer =
    document.getElementById("tableContainer");

  tableContainer.innerHTML = "";

  // Create Table
  const table = document.createElement("table");

  table.classList.add("data-table");

  // Header Data
  const headers = ["ID", "Name", "Role", "Status"];

  // Create Header Row
  const headerRow = document.createElement("tr");

  headers.forEach(header => {

    const th = document.createElement("th");

    th.textContent = header;

    headerRow.appendChild(th);
  });

  table.appendChild(headerRow);

  // Table Data
  const data = [

    [1, "John Doe", "Developer", "Active"],

    [2, "Jane Smith", "Designer", "Pending"],

    [3, "Bob Johnson", "Manager", "Active"],

    [4, "Alice Brown", "QA Engineer", "Inactive"]

  ];

  // Create Rows
  data.forEach(rowData => {

    const row = document.createElement("tr");

    rowData.forEach(cellData => {

      const td = document.createElement("td");

      td.textContent = cellData;

      // Status Colors
      if(cellData === "Active"){
        td.classList.add("active");
      }

      if(cellData === "Pending"){
        td.classList.add("pending");
      }

      if(cellData === "Inactive"){
        td.classList.add("inactive");
      }

      row.appendChild(td);
    });

    table.appendChild(row);
  });

  tableContainer.appendChild(table);
}